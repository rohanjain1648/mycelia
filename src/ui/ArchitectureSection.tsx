import { motion } from "framer-motion";
import { ArrowRight, Code, Database, Sparkles, Layers, Volume2, ShieldCheck } from "lucide-react";

interface PipelineStep {
  step: string;
  name: string;
  sub: string;
  detail: string;
  icon: any;
  color: string;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    step: "01",
    name: "Text Sentiment Input",
    sub: "Memory Seed Submission",
    detail: "User inputs a memory sentence via form or realtime WebSocket stream",
    icon: Code,
    color: "text-emerald-400",
  },
  {
    step: "02",
    name: "textToGenome()",
    sub: "PRNG & Hashing Engine",
    detail: "Mulberry32 PRNG extracts Warmth, Energy, Archetype, Hue, and Scale",
    icon: Sparkles,
    color: "text-cyan-400",
  },
  {
    step: "03",
    name: "generateBranches()",
    sub: "Procedural L-System",
    detail: "Recursively constructs 3D vector paths parameterized by archetype rules",
    icon: Layers,
    color: "text-purple-400",
  },
  {
    step: "04",
    name: "WebGL Tube Geometry",
    sub: "Three.js Mesh Rendering",
    detail: "Renders smooth parametric tube geometries with terminal flower caps",
    icon: Database,
    color: "text-pink-400",
  },
  {
    step: "05",
    name: "Web Audio Tone Synth",
    sub: "Harmonic Sound Synthesis",
    detail: "Oscillator frequency generated on mouse hover based on genome warmth",
    icon: Volume2,
    color: "text-amber-400",
  },
];

const TECH_STACK = [
  { name: "React 19.2", role: "UI Framework" },
  { name: "Three.js 0.185", role: "3D Engine" },
  { name: "React Three Fiber 9.6", role: "R3F Bridge" },
  { name: "@react-three/postprocessing", role: "Bloom & Shaders" },
  { name: "Lenis", role: "Smooth Parallax Scroll" },
  { name: "Framer Motion", role: "UI Physics Animations" },
  { name: "Tailwind CSS v4", role: "Glassmorphism Styling" },
  { name: "Supabase Realtime", role: "Presence & Database" },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 px-4 relative z-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-cyan-300 font-mono text-xs mb-4 border-cyan-400/30">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Full-Stack Data Pipeline & Architecture</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
          How Memories Become Living Organisms
        </h2>
        <p className="max-w-2xl mx-auto text-slate-300 font-light text-base sm:text-lg">
          From raw human text input to deterministic 3D WebGL geometry and Web Audio harmonics in real-time.
        </p>
      </div>

      {/* Pipeline Diagram Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-16">
        {PIPELINE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-5 rounded-2xl relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-slate-400">STAGE {step.step}</span>
                  <Icon className={`w-4 h-4 ${step.color}`} />
                </div>
                <h4 className="text-base font-display font-bold text-white mb-1">
                  {step.name}
                </h4>
                <div className="text-xs font-mono text-emerald-300/80 mb-2">
                  {step.sub}
                </div>
                <p className="text-[12px] text-slate-300 font-light leading-relaxed">
                  {step.detail}
                </p>
              </div>

              {idx < PIPELINE_STEPS.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                  <div className="w-6 h-6 rounded-full glass bg-slate-900 flex items-center justify-center border-white/20 text-slate-400">
                    <ArrowRight className="w-3 h-3 text-cyan-400" />
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Tech Stack Matrix */}
      <div className="glass-card p-8 rounded-3xl border-white/15">
        <div className="text-center mb-6">
          <h3 className="text-xl font-display font-bold text-white mb-2">
            Technology Stack Infrastructure
          </h3>
          <p className="text-xs font-mono text-slate-400">
            Engineered with modern WebGL, React 19, and spatial audio primitives
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="glass p-3.5 rounded-xl border-white/10 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors"
            >
              <span className="text-xs font-semibold text-white mb-0.5">{tech.name}</span>
              <span className="text-[10px] font-mono text-emerald-400">{tech.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
