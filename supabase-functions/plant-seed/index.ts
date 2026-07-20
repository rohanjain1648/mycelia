import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const ANTHROPIC_API_KEY = Deno.env.get("ANTHROPIC_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;

function resolveServiceKey(): string {
  const secretKeys = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (secretKeys) {
    try {
      const parsed = JSON.parse(secretKeys);
      if (parsed.default) return parsed.default;
    } catch {
      // fall through to legacy key
    }
  }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
}

const supabase = createClient(SUPABASE_URL, resolveServiceKey());

const ARCHETYPES = ["coral", "mycelium", "vine", "crystal", "bloom"];

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function clamp01(n: unknown): number {
  const v = Number(n);
  if (Number.isNaN(v)) return 0.5;
  return Math.max(0, Math.min(1, v));
}

interface Genome {
  warmth: number;
  energy: number;
  hue: number;
  archetype: string;
  essence: number[];
}

async function extractGenome(text: string): Promise<Genome> {
  if (!ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY is not configured for this edge function");
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 400,
      tools: [
        {
          name: "record_genome",
          description:
            "Record the emotional and imagery genome extracted from a short personal memory or feeling, for growing it into a bioluminescent organic structure.",
          input_schema: {
            type: "object",
            properties: {
              warmth: {
                type: "number",
                description: "0 = cold, somber, melancholy. 1 = warm, joyful, tender.",
              },
              energy: {
                type: "number",
                description: "0 = calm, still, quiet. 1 = intense, vivid, urgent.",
              },
              hue: {
                type: "number",
                description: "A color hue in degrees (0-360) that matches the emotional tone.",
              },
              archetype: {
                type: "string",
                enum: ARCHETYPES,
                description:
                  "coral = layered/social, mycelium = interconnected/quiet, vine = climbing/hopeful, crystal = sharp/clear memory, bloom = a single vivid moment.",
              },
              essence: {
                type: "array",
                items: { type: "number" },
                minItems: 8,
                maxItems: 8,
                description:
                  "8 numbers 0-1 scoring the memory's emotional fingerprint in this exact order: joy, nostalgia, loss, wonder, calm, tension, love, solitude.",
              },
            },
            required: ["warmth", "energy", "hue", "archetype", "essence"],
          },
        },
      ],
      tool_choice: { type: "tool", name: "record_genome" },
      messages: [
        {
          role: "user",
          content: `A visitor to Mycelia, a shared living-art installation, planted this memory or feeling:\n\n"${text}"\n\nRead its emotional and imagery content closely and record its genome.`,
        },
      ],
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Claude API error ${res.status}: ${body}`);
  }

  const data = await res.json();
  const toolUse = (data.content ?? []).find((c: { type: string }) => c.type === "tool_use");
  if (!toolUse) throw new Error("Claude response did not include a tool_use block");

  const input = toolUse.input as {
    warmth: number;
    energy: number;
    hue: number;
    archetype: string;
    essence: number[];
  };

  return {
    warmth: clamp01(input.warmth),
    energy: clamp01(input.energy),
    hue: ((Number(input.hue) % 360) + 360) % 360,
    archetype: ARCHETYPES.includes(input.archetype) ? input.archetype : "bloom",
    essence: (input.essence ?? []).slice(0, 8).map(clamp01),
  };
}

async function findNeighborPositions(essence: number[]): Promise<number[][]> {
  const { data, error } = await supabase.rpc("match_seeds", {
    query_embedding: essence,
    match_count: 3,
  });
  if (error) {
    console.error("match_seeds error", error);
    return [];
  }
  return (data ?? []).map((row: { pos: number[] }) => row.pos);
}

function randomFallbackPosition(): number[] {
  return [
    (Math.random() - 0.5) * 7.5,
    -2.4 + Math.random() * 1.6,
    (Math.random() - 0.5) * 3.5 - 1,
  ];
}

function computePosition(neighborPositions: number[][]): number[] {
  if (neighborPositions.length === 0) return randomFallbackPosition();

  const avg = [0, 0, 0];
  for (const pos of neighborPositions) {
    avg[0] += pos[0];
    avg[1] += pos[1];
    avg[2] += pos[2];
  }
  const n = neighborPositions.length;
  return [
    avg[0] / n + (Math.random() - 0.5) * 1.1,
    avg[1] / n + (Math.random() - 0.5) * 0.7,
    avg[2] / n + (Math.random() - 0.5) * 0.9,
  ];
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "POST only" }, 405);

  try {
    const body = await req.json();
    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (!text) return jsonResponse({ error: "text is required" }, 400);
    const trimmed = text.slice(0, 280);

    const genome = await extractGenome(trimmed);
    const neighborPositions = await findNeighborPositions(genome.essence);
    const pos = computePosition(neighborPositions);

    const { data, error } = await supabase
      .from("seeds")
      .insert({
        text: trimmed,
        hue: genome.hue,
        warmth: genome.warmth,
        energy: genome.energy,
        archetype: genome.archetype,
        essence: genome.essence,
        pos,
      })
      .select()
      .single();

    if (error) throw error;

    return jsonResponse({ seed: data });
  } catch (err) {
    console.error(err);
    return jsonResponse({ error: err instanceof Error ? err.message : String(err) }, 500);
  }
});
