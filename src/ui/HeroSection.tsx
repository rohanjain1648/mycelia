import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Layers, Activity, Database, Radio } from "lucide-react";
import { Magnetic } from "../components/Magnetic";

interface HeroSectionProps {
  onOpenPlantModal: () => void;
  seedCount: number;
}

export function HeroSection({ onOpenPlantModal, seedCount }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden flex flex-col items-center justify-center text-center px-4">
      {/* Glow Orbs Backdrop */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-purple-500/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-4xl mx-auto z-10 flex flex-col items-center">
        {/* Status Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-pill border-emerald-400/30 bg-emerald-950/30 text-emerald-300 text-xs font-mono tracking-wide"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <span>Procedural 3D Memory Ecosystem • Supabase Realtime</span>
        </motion.div>

        {/* Hero Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-slate-100 leading-[1.08] text-balance mb-6"
        >
          Speak a memory.
          <br />
          <span className="font-serif italic font-normal gradient-text-emerald">
            Watch it bloom into 3D art.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed mb-10 text-balance"
        >
          MYCELIA transforms your written thoughts into living, branching procedural organisms with deterministic growth genomes, Web Audio harmonic synthesis, and multi-user spatial presence.
        </motion.p>

        {/* Action CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <Magnetic strength={0.4}>
            <button
              onClick={onOpenPlantModal}
              className="px-8 py-4 rounded-full font-semibold text-sm tracking-wide bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 shadow-[0_0_30px_rgba(126,242,205,0.4)] hover:shadow-[0_0_50px_rgba(126,242,205,0.7)] transition-all flex items-center gap-2 group"
            >
              <Sparkles className="w-4 h-4 text-slate-950 group-hover:rotate-12 transition-transform" />
              <span>Plant Your Memory Seed</span>
              <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
            </button>
          </Magnetic>

          <Magnetic strength={0.3}>
            <button
              onClick={() => scrollToSection("simulator")}
              className="px-7 py-4 rounded-full font-semibold text-sm tracking-wide glass-card hover:bg-white/10 text-slate-200 border-white/20 transition-all flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Test Seed Simulator</span>
            </button>
          </Magnetic>
        </motion.div>

        {/* Glass Metrics Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 px-2"
        >
          <div className="glass-card p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-1.5 mb-1 text-emerald-400 font-mono text-xs uppercase tracking-wider">
              <Database className="w-3.5 h-3.5" />
              <span>Live Memory Garden</span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {seedCount > 0 ? seedCount : 7}+
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Procedural seeds grown</div>
          </div>

          <div className="glass-card p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-1.5 mb-1 text-cyan-400 font-mono text-xs uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Archetypes</span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              5 Forms
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Coral, Vine, Mycelium...</div>
          </div>

          <div className="glass-card p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-1.5 mb-1 text-purple-400 font-mono text-xs uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5" />
              <span>Particle Layers</span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              4 Depth Strata
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Spatial blue/pink particle field</div>
          </div>

          <div className="glass-card p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-1.5 mb-1 text-pink-400 font-mono text-xs uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5" />
              <span>Realtime Latency</span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              &lt; 12ms
            </div>
            <div className="text-[11px] text-slate-400 mt-1">Supabase cursor presence</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
