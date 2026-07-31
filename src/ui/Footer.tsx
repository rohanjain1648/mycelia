import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 px-4 relative z-10 border-t border-white/10 glass-hairline bg-black/40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Brand Details */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#7ef2cd]" />
            <span className="font-serif font-medium tracking-[0.2em] text-lg uppercase text-white">
              MYCELIA
            </span>
          </div>
          <p className="text-xs text-slate-400 font-light max-w-sm">
            A visual memory exploration interface where personal narratives grow into living, branching 3D organisms.
          </p>
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap justify-center items-center gap-2 text-xs font-mono text-slate-400">
          <span className="px-3 py-1 rounded-full glass bg-white/5 border-white/10">
            Three.js & R3F
          </span>
          <span className="px-3 py-1 rounded-full glass bg-white/5 border-white/10">
            Web Audio API
          </span>
          <span className="px-3 py-1 rounded-full glass bg-white/5 border-white/10">
            Lenis Scroll
          </span>
          <span className="px-3 py-1 rounded-full glass bg-white/5 border-white/10">
            Supabase Realtime
          </span>
        </div>

        {/* Copyright */}
        <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          <span>for visual memory art</span>
        </div>
      </div>
    </footer>
  );
}
