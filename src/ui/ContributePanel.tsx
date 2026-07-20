import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { GlassPanel } from "./GlassPanel";
import { SEED_PHRASES } from "../lib/genome";

interface ContributePanelProps {
  onSubmit: (text: string) => void;
  planting?: boolean;
}

export function ContributePanel({ onSubmit, planting = false }: ContributePanelProps) {
  const [value, setValue] = useState("");
  const [placeholder] = useState(
    () => SEED_PHRASES[Math.floor(Math.random() * SEED_PHRASES.length)]
  );

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = value.trim();
    if (!text || planting) return;
    onSubmit(text);
    setValue("");
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center px-3 sm:bottom-8 sm:px-6">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto w-full max-w-xl"
      >
        <GlassPanel className="flex items-center gap-2 p-2 pl-3.5 sm:gap-3 sm:p-2.5 sm:pl-5">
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
            disabled={planting}
            whileTap={{ scale: 0.94 }}
            whileHover={{ scale: 1.03 }}
            className="glass-hairline rounded-full bg-white/10 px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs font-medium uppercase tracking-wider text-mist-100 transition-colors hover:bg-white/15 disabled:opacity-60 whitespace-nowrap"
          >
            {planting ? "Growing…" : "Plant"}
          </motion.button>
        </GlassPanel>
      </motion.form>
    </div>
  );
}
