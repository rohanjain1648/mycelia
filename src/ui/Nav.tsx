import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Volume2, VolumeX, Layers, Cpu, Eye, PlusCircle } from "lucide-react";
import { Magnetic } from "../components/Magnetic";

interface NavProps {
  seedCount: number;
  onOpenPlantModal: () => void;
  audioMuted: boolean;
  onToggleAudio: () => void;
  interactiveCanvas: boolean;
  onToggleInteractiveCanvas: () => void;
}

export function Nav({
  seedCount,
  onOpenPlantModal,
  audioMuted,
  onToggleAudio,
  interactiveCanvas,
  onToggleInteractiveCanvas,
}: NavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none px-4 py-3 sm:py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <motion.div
          initial={{ y: -25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto"
        >
          <Magnetic strength={0.25}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-full glass transition-all duration-300 ${
                scrolled ? "bg-black/60 shadow-2xl border-white/20" : "bg-white/5"
              }`}
            >
              <div className="relative flex items-center justify-center w-6 h-6">
                <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-ping" />
                <span className="relative w-3 h-3 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-300 shadow-[0_0_12px_#7ef2cd]" />
              </div>
              <span className="font-serif font-medium tracking-[0.2em] text-base uppercase text-white">
                MYCELIA
              </span>
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider bg-white/10 text-emerald-300 border border-emerald-400/30">
                v2.0
              </span>
            </a>
          </Magnetic>
        </motion.div>

        {/* Section Navigation Links */}
        <motion.nav
          initial={{ y: -25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass bg-black/40 border-white/15 backdrop-blur-xl"
        >
          <button
            onClick={() => scrollToSection("archetypes")}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            Archetypes
          </button>
          <button
            onClick={() => scrollToSection("simulator")}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Simulator
          </button>
          <button
            onClick={() => scrollToSection("features")}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            Features
          </button>
          <button
            onClick={() => scrollToSection("architecture")}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
          >
            Architecture
          </button>
        </motion.nav>

        {/* Right Actions: Seed Count Badge, Audio Mute, Live Canvas Toggle, CTA Button */}
        <motion.div
          initial={{ y: -25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto flex items-center gap-2.5"
        >
          {/* Seed Counter Badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass bg-white/5 border-white/15 text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono font-semibold text-emerald-300">{seedCount}</span>
            <span className="text-slate-400 text-[11px]">seeds</span>
          </div>

          {/* Interactive Canvas Toggle */}
          <button
            onClick={onToggleInteractiveCanvas}
            title={interactiveCanvas ? "Exit 3D Exploration Mode" : "Enter Full 3D Exploration Mode"}
            className={`p-2.5 rounded-full glass transition-all ${
              interactiveCanvas
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40 shadow-[0_0_15px_rgba(126,242,205,0.3)]"
                : "bg-white/5 text-slate-300 hover:text-white hover:bg-white/15"
            }`}
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Audio Tone Synth Toggle */}
          <button
            onClick={onToggleAudio}
            title={audioMuted ? "Unmute Audio Synth" : "Mute Audio Synth"}
            className="p-2.5 rounded-full glass bg-white/5 text-slate-300 hover:text-white hover:bg-white/15 transition-all"
          >
            {audioMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-300" />}
          </button>

          {/* Plant Seed Primary CTA Button */}
          <Magnetic strength={0.3}>
            <button
              onClick={onOpenPlantModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-xs tracking-wide bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(126,242,205,0.4)] hover:shadow-[0_0_30px_rgba(126,242,205,0.7)] transition-all transform hover:scale-[1.03]"
            >
              <PlusCircle className="w-4 h-4 text-slate-950" />
              <span>Plant Memory</span>
            </button>
          </Magnetic>
        </motion.div>
      </div>
    </header>
  );
}
