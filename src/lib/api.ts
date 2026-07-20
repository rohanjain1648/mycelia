import { supabase, isBackendConfigured } from "./supabase";
import { textToGenome, type Archetype, type Genome } from "./genome";

interface SeedRow {
  id: string;
  text: string;
  hue: number;
  warmth: number;
  energy: number;
  archetype: string;
  depth: number;
  scale: number;
  essence: string | number[];
  pos: number[];
  strength: number;
  created_at: string;
}

function parseEssence(essence: string | number[]): number[] {
  if (Array.isArray(essence)) return essence;
  try {
    return JSON.parse(essence);
  } catch {
    return essence
      .replace(/[[\]]/g, "")
      .split(",")
      .map(Number);
  }
}

function rowToGenome(row: SeedRow): Genome {
  return {
    id: row.id,
    text: row.text,
    hue: row.hue,
    warmth: row.warmth,
    energy: row.energy,
    archetype: row.archetype as Archetype,
    depth: row.depth,
    scale: row.scale,
    position: [row.pos[0], row.pos[1], row.pos[2]],
    essence: parseEssence(row.essence),
    strength: row.strength,
    createdAt: row.created_at,
  };
}

export async function fetchSeeds(): Promise<Genome[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("seeds")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) {
    console.error("fetchSeeds failed", error);
    return [];
  }
  return (data as SeedRow[]).map(rowToGenome);
}

function fallbackPosition(): [number, number, number] {
  return [
    (Math.random() - 0.5) * 1.6,
    -0.2 + Math.random() * 0.8,
    0.6 + Math.random() * 0.6,
  ];
}

export async function plantSeed(text: string): Promise<Genome> {
  if (!supabase) return textToGenome(text, fallbackPosition());

  try {
    const { data, error } = await supabase.functions.invoke("plant-seed", {
      body: { text },
    });
    if (error) throw error;
    if (data?.error) throw new Error(data.error);
    if (!data?.seed) throw new Error("plant-seed returned no seed");
    return rowToGenome(data.seed as SeedRow);
  } catch (err) {
    console.warn("plant-seed edge function unavailable, using local genome", err);
    return textToGenome(text, fallbackPosition());
  }
}

export function subscribeToSeeds(onInsert: (genome: Genome) => void): () => void {
  const client = supabase;
  if (!client) return () => {};

  const channel = client
    .channel("seeds-changes")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "seeds" },
      (payload) => {
        onInsert(rowToGenome(payload.new as SeedRow));
      }
    )
    .subscribe();

  return () => {
    client.removeChannel(channel);
  };
}

export async function boostSeed(id: string): Promise<void> {
  if (!supabase || !isBackendConfigured) return;
  const { error } = await supabase.rpc("boost_seed", { seed_id: id });
  if (error) console.warn("boost_seed failed", error);
}
