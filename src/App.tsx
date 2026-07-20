import { useCallback, useEffect, useRef, useState } from "react";
import { Scene } from "./canvas/Scene";
import { Nav } from "./ui/Nav";
import { Hero } from "./ui/Hero";
import { ContributePanel } from "./ui/ContributePanel";
import { HoverCaption } from "./ui/HoverCaption";
import { PresenceLayer } from "./ui/PresenceLayer";
import { textToGenome, SEED_PHRASES, type Genome } from "./lib/genome";
import { fetchSeeds, plantSeed, subscribeToSeeds } from "./lib/api";
import { isBackendConfigured } from "./lib/supabase";
import { playHoverTone, stopHoverTone } from "./lib/audio";
import { usePresence } from "./hooks/usePresence";

function seedFallbackGarden(): Genome[] {
  const phrases = SEED_PHRASES.slice(0, 7);
  const laneWidth = 9.5 / phrases.length;
  return phrases.map((text, i) => {
    const lane = -4.75 + laneWidth * (i + 0.5);
    const position: [number, number, number] = [
      lane + (Math.random() - 0.5) * laneWidth * 0.5,
      -2.6 + Math.random() * 1.2,
      (Math.random() - 0.5) * 3.5 - 1,
    ];
    return textToGenome(text, position);
  });
}

export default function App() {
  const [genomes, setGenomes] = useState<Genome[]>([]);
  const [hovered, setHovered] = useState<Genome | null>(null);
  const [planting, setPlanting] = useState(false);
  const knownIds = useRef(new Set<string>());
  const remoteCursors = usePresence();

  const handleHover = useCallback((genome: Genome | null) => {
    setHovered(genome);
    if (genome) {
      playHoverTone(genome);
    } else {
      stopHoverTone();
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const remote = isBackendConfigured ? await fetchSeeds() : [];
      if (cancelled) return;
      const initial = remote.length > 0 ? remote : seedFallbackGarden();
      initial.forEach((g) => knownIds.current.add(g.id));
      setGenomes(initial);
    }
    load();

    const unsubscribe = subscribeToSeeds((genome) => {
      if (knownIds.current.has(genome.id)) return;
      knownIds.current.add(genome.id);
      setGenomes((prev) => [...prev, genome]);
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  const handleSubmit = useCallback(async (text: string) => {
    setPlanting(true);
    try {
      const genome = await plantSeed(text);
      if (!knownIds.current.has(genome.id)) {
        knownIds.current.add(genome.id);
        setGenomes((prev) => [...prev, genome]);
      }
    } finally {
      setPlanting(false);
    }
  }, []);

  return (
    <div className="relative h-full w-full">
      <div className="fixed inset-0 z-0">
        <Scene genomes={genomes} onHover={handleHover} />
      </div>
      <PresenceLayer cursors={remoteCursors} />
      <Nav seedCount={genomes.length} />
      <Hero />
      <HoverCaption genome={hovered} />
      <ContributePanel onSubmit={handleSubmit} planting={planting} />
    </div>
  );
}
