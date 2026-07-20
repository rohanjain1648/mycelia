import { AnimatePresence, motion } from "framer-motion";
import type { Genome } from "../lib/genome";

interface HoverCaptionProps {
  genome: Genome | null;
}

export function HoverCaption({ genome }: HoverCaptionProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-30 flex justify-center px-4 sm:bottom-28 sm:px-6">
      <AnimatePresence mode="wait">
        {genome && (
          <motion.div
            key={genome.id}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass max-w-sm rounded-full px-4 py-2 text-center sm:max-w-md sm:px-5 sm:py-2.5"
          >
            <span className="font-serif text-xs sm:text-sm italic text-mist-100 line-clamp-2">
              "{genome.text}"
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
