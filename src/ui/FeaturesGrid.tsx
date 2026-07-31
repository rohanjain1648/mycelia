import { motion } from "framer-motion";
import { Cpu, Music, Sparkles, Users, Eye, Database } from "lucide-react";

interface Feature {
  icon: any;
  title: string;
  category: string;
  description: string;
  color: string;
  bgGlow: string;
}

const FEATURES: Feature[] = [
  {
    icon: Cpu,
    category: "Algorithm Engine",
    title: "Deterministic Procedural Growth",
    description: "Every memory phrase is hashed into a mulberry32 PRNG seed. The exact same text will always grow into the exact same 3D structure, preserving emotional geometry across all clients.",
    color: "text-emerald-400",
    bgGlow: "rgba(126,242,205,0.15)",
  },
  {
    icon: Music,
    category: "Web Audio API",
    title: "Hover Audio Frequency Synthesis",
    description: "Hovering over a memory organism triggers a Web Audio API oscillator node that synthesizes a custom harmonic pitch reflecting the seed's warmth and energy levels.",
    color: "text-cyan-400",
    bgGlow: "rgba(108,201,255,0.15)",
  },
  {
    icon: Sparkles,
    category: "WebGL Canvas",
    title: "Multi-Layer Particle Depth",
    description: "Four depth-stratified spatial particle fields (cyan, orange, purple, pink) drift at independent speeds with custom shaders, creating immersive optical depth perception.",
    color: "text-purple-400",
    bgGlow: "rgba(179,136,255,0.15)",
  },
  {
    icon: Users,
    category: "Realtime Channels",
    title: "Real-Time Spatial Presence",
    description: "Explore the living garden alongside other users across the world. Supabase Realtime streams spatial cursor coordinates and live seed additions instantly.",
    color: "text-pink-400",
    bgGlow: "rgba(255,107,157,0.15)",
  },
  {
    icon: Eye,
    category: "Post-Processing",
    title: "Cinematic Shader Pipeline",
    description: "Integrated Three.js post-processing pipeline featuring luminance bloom, chromatic aberration vector displacement, and smooth photographic vignette.",
    color: "text-amber-400",
    bgGlow: "rgba(255,154,108,0.15)",
  },
  {
    icon: Database,
    category: "Cloud Persistence",
    title: "Supabase Genome Database",
    description: "Seamless optional cloud integration with Supabase edge storage. Unconfigured environments seamlessly fall back to local mock data without breaking.",
    color: "text-blue-400",
    bgGlow: "rgba(96,165,250,0.15)",
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="py-24 px-4 relative z-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-purple-300 font-mono text-xs mb-4 border-purple-400/30">
          <Cpu className="w-3.5 h-3.5" />
          <span>System Capabilities & Architecture</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
          Engineered for Visual & Emotional Resonance
        </h2>
        <p className="max-w-2xl mx-auto text-slate-300 font-light text-base sm:text-lg">
          Built on modern graphics technologies, procedural math, and spatial audio to make human memories feel alive.
        </p>
      </div>

      {/* Grid of Glass Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="glass-card p-7 rounded-3xl relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Glow Accent */}
              <div
                className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-[60px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ backgroundColor: feat.bgGlow }}
              />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3 rounded-2xl glass bg-white/5 border-white/10 ${feat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest px-2.5 py-1 rounded-full glass-pill">
                    {feat.category}
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-slate-100 mb-3 group-hover:text-white transition-colors">
                  {feat.title}
                </h3>

                <p className="text-sm font-light text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Feature Module #{idx + 1}</span>
                <span className="text-emerald-400 group-hover:translate-x-1 transition-transform">
                  Active →
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
