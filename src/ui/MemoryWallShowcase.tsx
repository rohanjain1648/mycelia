import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, Heart } from "lucide-react";
import { SEED_PHRASES, textToGenome, type Genome } from "../lib/genome";
import { playHoverTone, stopHoverTone } from "../lib/audio";

export function MemoryWallShowcase() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  // Generate genomes for seed phrases
  const memoryItems = SEED_PHRASES.map((phrase, idx) => {
    const genome = textToGenome(phrase);
    return { phrase, genome, index: idx };
  });

  const handleHoverPlay = (genome: Genome) => {
    playHoverTone(genome);
    setPlayingId(genome.id);
  };

  const handleHoverStop = () => {
    stopHoverTone();
    setPlayingId(null);
  };

  return (
    <section className="py-24 px-4 relative z-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-pink-300 font-mono text-xs mb-4 border-pink-400/30">
          <Heart className="w-3.5 h-3.5" />
          <span>Living Memory Tapestry</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
          Planted Memories in the Garden
        </h2>
        <p className="max-w-2xl mx-auto text-slate-300 font-light text-base sm:text-lg">
          Hover over any memory seed below to hear its unique Web Audio emotional frequency tone.
        </p>
      </div>

      {/* Grid of Memory Seed Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {memoryItems.map(({ phrase, genome, index }) => (
          <motion.div
            key={genome.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            onMouseEnter={() => handleHoverPlay(genome)}
            onMouseLeave={handleHoverStop}
            className="glass-card p-6 rounded-2xl flex flex-col justify-between border-white/15 relative overflow-hidden group hover:border-white/30"
          >
            {/* Ambient Hue Glow */}
            <div
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[40px] pointer-events-none opacity-20 group-hover:opacity-60 transition-opacity"
              style={{ backgroundColor: `hsl(${genome.hue}, 85%, 60%)` }}
            />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/10 text-emerald-300 border border-emerald-400/30">
                  {genome.archetype}
                </span>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Volume2 className={`w-3.5 h-3.5 ${playingId === genome.id ? "text-cyan-300 animate-pulse" : "text-slate-500"}`} />
                  <span>{(genome.warmth * 100).toFixed(0)}% warmth</span>
                </span>
              </div>

              <p className="font-serif italic text-base sm:text-lg text-slate-100 mb-6 group-hover:text-white transition-colors">
                "{phrase}"
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: `hsl(${genome.hue}, 85%, 60%)` }}
                />
                <span>Hue {Math.round(genome.hue)}°</span>
              </span>
              <span className="text-emerald-400 group-hover:underline">
                {playingId === genome.id ? "Playing Synth..." : "Hover to Hear"}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
