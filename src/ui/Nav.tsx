import { GlassPanel } from "./GlassPanel";

interface NavProps {
  seedCount: number;
}

export function Nav({ seedCount }: NavProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-30 flex justify-center px-4 sm:top-6 sm:px-6">
      <GlassPanel
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto flex items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-6 sm:py-3"
      >
        <span className="font-serif text-sm sm:text-lg tracking-[0.18em] uppercase text-mist-100">
          Mycelia
        </span>
        <span className="h-4 w-px bg-white/15" />
        <span className="font-sans text-xs tracking-wide text-mist-500">
          <span className="font-medium text-bloom-glow">{seedCount.toLocaleString()}</span>{" "}
          <span className="hidden sm:inline">memories growing</span>
          <span className="sm:hidden">growing</span>
        </span>
      </GlassPanel>
    </div>
  );
}
