import { motion } from "framer-motion";

export function Hero() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[12%] z-20 flex flex-col items-center px-4 text-center sm:top-[13%] sm:px-6">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mb-2 text-[10px] sm:mb-4 sm:text-xs uppercase tracking-[0.35em] text-mist-500"
      >
        a living canvas grown from human words
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="text-balance-pretty font-serif text-[clamp(1.8rem,5vw,4.6rem)] font-light leading-[1.05] text-mist-100"
      >
        Speak a memory.
        <br />
        <span className="italic text-bloom-glow">Watch it bloom.</span>
      </motion.h1>
    </div>
  );
}
