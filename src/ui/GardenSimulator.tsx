import React, { useState, useMemo } from "react";
import { Terminal, Volume2, Plus, Sliders, RefreshCw } from "lucide-react";
import { textToGenome, SEED_PHRASES, type Genome } from "../lib/genome";
import { playHoverTone, stopHoverTone } from "../lib/audio";
import { Magnetic } from "../components/Magnetic";

interface GardenSimulatorProps {
  onPlantSeed: (text: string) => Promise<void>;
}

export function GardenSimulator({ onPlantSeed }: GardenSimulatorProps) {
  const [inputText, setInputText] = useState("the first time I saw the ocean");
  const [planting, setPlanting] = useState(false);
  const [playingTone, setPlayingTone] = useState(false);

  const genome: Genome = useMemo(() => {
    return textToGenome(inputText || "seed");
  }, [inputText]);

  // Audio tone frequency calculation formula matching audio.ts
  const estimatedFrequency = Math.round(220 + genome.warmth * 440 + genome.energy * 220);

  const handleTestAudio = () => {
    playHoverTone(genome);
    setPlayingTone(true);
    setTimeout(() => {
      stopHoverTone();
      setPlayingTone(false);
    }, 2000);
  };

  const handlePlant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || planting) return;
    setPlanting(true);
    try {
      await onPlantSeed(inputText);
    } finally {
      setPlanting(false);
    }
  };

  return (
    <section id="simulator" className="py-24 px-4 relative z-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-emerald-300 font-mono text-xs mb-4 border-emerald-400/30">
          <Terminal className="w-3.5 h-3.5" />
          <span>Interactive Live Genome Engine</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
          Test the Memory Seed Generator
        </h2>
        <p className="max-w-2xl mx-auto text-slate-300 font-light text-base sm:text-lg">
          Type any thought or select a memory phrase below to see how its emotional genome is derived in real time through our deterministic PRNG algorithm.
        </p>
      </div>

      <div className="glass-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-white/15">
        {/* Left Column: Input Form & Presets */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Memory Text Input
            </label>
            <form onSubmit={handlePlant} className="flex gap-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type a memory, feeling, or sentence..."
                className="flex-1 px-5 py-3.5 rounded-2xl glass-input text-sm font-sans placeholder:text-slate-500 focus:outline-none"
                maxLength={140}
              />
              <Magnetic strength={0.25}>
                <button
                  type="submit"
                  disabled={planting || !inputText.trim()}
                  className="px-6 py-3.5 rounded-2xl font-semibold text-xs tracking-wide bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 hover:shadow-[0_0_25px_rgba(126,242,205,0.5)] transition-all disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
                >
                  {planting ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  <span>Plant Seed</span>
                </button>
              </Magnetic>
            </form>
          </div>

          {/* Quick Presets */}
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
              Try Seed Presets:
            </div>
            <div className="flex flex-wrap gap-2">
              {SEED_PHRASES.slice(0, 6).map((phrase) => (
                <button
                  key={phrase}
                  onClick={() => setInputText(phrase)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all border ${
                    inputText === phrase
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40 shadow-sm"
                      : "bg-white/5 text-slate-400 border-white/10 hover:text-slate-200 hover:bg-white/10"
                  }`}
                >
                  "{phrase}"
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Calculated Genome Stats Card */}
        <div className="lg:col-span-5 w-full">
          <div className="glass p-6 rounded-2xl border-white/20 space-y-5 bg-black/40">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                Live Derived Genome
              </span>
              <span className="text-[11px] font-mono text-emerald-400">Deterministic</span>
            </div>

            {/* Genome Attributes */}
            <div className="space-y-4 font-mono text-xs">
              {/* Archetype Badge */}
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Archetype Form:</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 text-emerald-300 border border-emerald-400/30">
                  {genome.archetype}
                </span>
              </div>

              {/* Warmth Meter */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-400">Emotional Warmth:</span>
                  <span className="text-amber-300">{(genome.warmth * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-amber-400 to-orange-400 transition-all duration-500"
                    style={{ width: `${genome.warmth * 100}%` }}
                  />
                </div>
              </div>

              {/* Energy Meter */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-400">Kinetic Energy:</span>
                  <span className="text-pink-300">{(genome.energy * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-500"
                    style={{ width: `${genome.energy * 100}%` }}
                  />
                </div>
              </div>

              {/* Color Swatch & Hue */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-400">Hue Color Swatch:</span>
                <div className="flex items-center gap-2">
                  <span
                    className="w-4 h-4 rounded-full border border-white/40 shadow-sm"
                    style={{ backgroundColor: `hsl(${genome.hue}, 85%, 60%)` }}
                  />
                  <span className="text-slate-200">
                    hsl({Math.round(genome.hue)}, 85%, 60%)
                  </span>
                </div>
              </div>

              {/* Audio Frequency Synth */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-400">Synth Frequency:</span>
                <span className="text-cyan-300">{estimatedFrequency} Hz</span>
              </div>
            </div>

            {/* Test Audio Button */}
            <div className="pt-3 border-t border-white/10">
              <button
                onClick={handleTestAudio}
                className="w-full py-2.5 rounded-xl font-mono text-xs text-slate-200 glass hover:bg-white/15 transition-all flex items-center justify-center gap-2"
              >
                <Volume2 className={`w-3.5 h-3.5 text-cyan-300 ${playingTone ? "animate-pulse" : ""}`} />
                <span>{playingTone ? "Playing Synth Tone..." : "Preview Derived Audio Frequency"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
