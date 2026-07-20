export type Archetype = "coral" | "mycelium" | "vine" | "crystal" | "bloom";

export interface Genome {
  id: string;
  text: string;
  hue: number;
  warmth: number;
  energy: number;
  scale: number;
  archetype: Archetype;
  depth: number;
  position: [number, number, number];
  essence?: number[];
  strength?: number;
  createdAt?: string;
}

export const ARCHETYPES: Archetype[] = [
  "coral",
  "mycelium",
  "vine",
  "crystal",
  "bloom",
];

function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h) || 1;
}

// mulberry32: deterministic PRNG so identical text always grows into the identical structure
function mulberry32(seed: number) {
  let s = seed;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let seedCounter = 0;

// Stand-in for the Claude-driven genome extraction (sentiment/imagery/archetype) —
// same interface, so swapping in the real AI call later doesn't touch any consumer.
export function textToGenome(
  text: string,
  position: [number, number, number] = [0, 0, 0]
): Genome {
  const h = hashString(text.trim().toLowerCase() || "seed");
  const rand = mulberry32(h);
  const warmth = rand();
  const energy = 0.3 + rand() * 0.7;
  const hue = warmth > 0.5 ? 14 + rand() * 42 : 188 + rand() * 64;
  const archetype = ARCHETYPES[Math.floor(rand() * ARCHETYPES.length)];

  seedCounter += 1;
  return {
    id: `${h}-${seedCounter}`,
    text,
    hue,
    warmth,
    energy,
    scale: 0.75 + rand() * 0.55,
    archetype,
    depth: 3 + Math.floor(rand() * 2),
    position,
  };
}

export const SEED_PHRASES = [
  "the smell of rain on my grandmother's porch",
  "the first time I saw the ocean",
  "a song that still makes me cry",
  "the quiet after everyone left",
  "learning to ride a bike alone",
  "the last text I never sent",
  "waking up before the city does",
  "a stranger's kindness on a bad day",
  "the year everything changed at once",
  "how the light looked that summer",
];
