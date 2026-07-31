import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Magnetic } from "../components/Magnetic";

interface CTASectionProps {
  onOpenPlantModal: () => void;
}

export function CTASection({ onOpenPlantModal }: CTASectionProps) {
  return (
    <section className="py-24 px-4 relative z-10 max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-card p-10 sm:p-16 rounded-3xl relative overflow-hidden border-white/20 shadow-2xl flex flex-col items-center justify-center text-center"
      >
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/10 to-purple-500/10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-400/20 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-emerald-300 font-mono text-xs mb-6 border-emerald-400/30">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Join the Living Garden</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-6 leading-tight">
            Ready to Plant Your Visual Memory?
          </h2>

          <p className="text-slate-300 font-light text-base sm:text-lg mb-10 leading-relaxed">
            Your words will germinate into a 3D procedural organism with its own emotional frequency, growing alongside memories from around the world.
          </p>

          <Magnetic strength={0.4}>
            <button
              onClick={onOpenPlantModal}
              className="px-9 py-4 rounded-full font-semibold text-sm tracking-wide bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 shadow-[0_0_35px_rgba(126,242,205,0.5)] hover:shadow-[0_0_55px_rgba(126,242,205,0.8)] transition-all flex items-center gap-2.5 transform hover:scale-[1.04]"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Plant a Seed Now</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>
          </Magnetic>
        </div>
      </motion.div>
    </section>
  );
}
