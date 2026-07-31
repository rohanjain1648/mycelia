import { useState, useRef, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send } from "lucide-react";
import { GlassPanel } from "./GlassPanel";
import { SEED_PHRASES } from "../lib/genome";

interface ContributePanelProps {
  onSubmit: (text: string) => void;
  planting?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

export function ContributePanel({
  onSubmit,
  planting = false,
  isOpen = false,
  onClose,
}: ContributePanelProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [placeholder] = useState(
    () => SEED_PHRASES[Math.floor(Math.random() * SEED_PHRASES.length)]
  );

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = value.trim();
    if (!text || planting) return;
    onSubmit(text);
    setValue("");
    if (onClose) onClose();
  }

  return (
    <>
      {/* Modal Popup overlay when triggered from Nav / Hero */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-lg glass-card p-6 sm:p-8 rounded-3xl border-white/20 relative shadow-2xl"
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full glass bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-2 text-emerald-300 font-mono text-xs">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Plant a Visual Memory</span>
              </div>

              <h3 className="text-2xl font-display font-bold text-white mb-2">
                Grow Your Memory Seed
              </h3>

              <p className="text-xs text-slate-300 font-light mb-6">
                Type any sentence or memory below. It will be procedurally converted into a 3D living organism in the garden canvas.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder={`e.g., "${placeholder}"`}
                  maxLength={140}
                  disabled={planting}
                  className="w-full px-5 py-4 rounded-2xl glass-input text-sm font-sans placeholder:text-slate-500 focus:outline-none"
                />

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] font-mono text-slate-400">
                    {value.length}/140 chars
                  </span>

                  <button
                    type="submit"
                    disabled={planting || !value.trim()}
                    className="px-6 py-3 rounded-full font-semibold text-xs tracking-wide bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(126,242,205,0.4)] hover:shadow-[0_0_30px_rgba(126,242,205,0.7)] transition-all disabled:opacity-50 flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{planting ? "Growing Seed..." : "Plant Memory"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Bottom Quick Bar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center px-3 sm:bottom-8 sm:px-6">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto w-full max-w-xl"
        >
          <GlassPanel className="flex items-center gap-2 p-2 pl-3.5 sm:gap-3 sm:p-2.5 sm:pl-5 shadow-2xl">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={placeholder}
              maxLength={140}
              disabled={planting}
              className="flex-1 bg-transparent font-sans text-xs sm:text-sm text-mist-100 outline-none placeholder:text-mist-500 disabled:opacity-50"
            />
            <motion.button
              type="submit"
              disabled={planting || !value.trim()}
              whileTap={{ scale: 0.94 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 transition-all hover:shadow-[0_0_20px_rgba(126,242,205,0.5)] disabled:opacity-50 whitespace-nowrap flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{planting ? "Growing…" : "Plant"}</span>
            </motion.button>
          </GlassPanel>
        </motion.form>
      </div>
    </>
  );
}
