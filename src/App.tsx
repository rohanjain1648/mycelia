import { useCallback, useEffect, useRef, useState } from "react";
import { Scene } from "./canvas/Scene";
import { Nav } from "./ui/Nav";
import { HeroSection } from "./ui/HeroSection";
import { ArchetypesShowcase } from "./ui/ArchetypesShowcase";
import { GardenSimulator } from "./ui/GardenSimulator";
import { FeaturesGrid } from "./ui/FeaturesGrid";
import { ArchitectureSection } from "./ui/ArchitectureSection";
import { MemoryWallShowcase } from "./ui/MemoryWallShowcase";
import { CTASection } from "./ui/CTASection";
import { Footer } from "./ui/Footer";
import { ContributePanel } from "./ui/ContributePanel";
import { HoverCaption } from "./ui/HoverCaption";
import { PresenceLayer } from "./ui/PresenceLayer";
import { textToGenome, SEED_PHRASES, type Genome } from "./lib/genome";
import { fetchSeeds, plantSeed, subscribeToSeeds } from "./lib/api";
import { isBackendConfigured } from "./lib/supabase";
import { playHoverTone, stopHoverTone } from "./lib/audio";
import { usePresence } from "./hooks/usePresence";
import { useLenis } from "./hooks/useLenis";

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
  const [plantModalOpen, setPlantModalOpen] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const [interactiveCanvas, setInteractiveCanvas] = useState(false);

  const knownIds = useRef(new Set<string>());
  const remoteCursors = usePresence();

  // Initialize Lenis smooth scroll
  useLenis();

  const handleHover = useCallback((genome: Genome | null) => {
    setHovered(genome);
    if (genome && !audioMuted) {
      playHoverTone(genome);
    } else {
      stopHoverTone();
    }
  }, [audioMuted]);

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
    <div className="relative min-h-screen w-full bg-[#04060a] text-slate-100 selection:bg-emerald-400/30 selection:text-white font-sans">
      {/* 3D WebGL Canvas Fixed Background */}
      <div className={`fixed inset-0 transition-opacity duration-700 ${interactiveCanvas ? "z-40" : "z-0 opacity-80"}`}>
        <Scene genomes={genomes} onHover={handleHover} interactiveMode={interactiveCanvas} />
      </div>

      {/* Spatial Presence Layer for Remote User Cursors */}
      <PresenceLayer cursors={remoteCursors} />

      {/* Hover Caption Overlay when hovering over a 3D organism */}
      <HoverCaption genome={hovered} />

      {/* Main Glass Navbar */}
      <Nav
        seedCount={genomes.length}
        onOpenPlantModal={() => setPlantModalOpen(true)}
        audioMuted={audioMuted}
        onToggleAudio={() => setAudioMuted(!audioMuted)}
        interactiveCanvas={interactiveCanvas}
        onToggleInteractiveCanvas={() => setInteractiveCanvas(!interactiveCanvas)}
      />

      {/* Landing Page Content Sections */}
      <main className={`relative z-10 ${interactiveCanvas ? "pointer-events-none opacity-10" : ""}`}>
        <HeroSection
          seedCount={genomes.length}
          onOpenPlantModal={() => setPlantModalOpen(true)}
        />

        <ArchetypesShowcase />

        <GardenSimulator onPlantSeed={handleSubmit} />

        <FeaturesGrid />

        <ArchitectureSection />

        <MemoryWallShowcase />

        <CTASection onOpenPlantModal={() => setPlantModalOpen(true)} />

        <Footer />
      </main>

      {/* Plant Seed Input Panel (Floating bottom bar & Modal dialog) */}
      <ContributePanel
        onSubmit={handleSubmit}
        planting={planting}
        isOpen={plantModalOpen}
        onClose={() => setPlantModalOpen(false)}
      />
    </div>
  );
}
