import { AnimatePresence, motion } from "framer-motion";
import type { RemoteCursor } from "../hooks/usePresence";

function hueFromId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
  return h;
}

interface PresenceLayerProps {
  cursors: Record<string, RemoteCursor>;
}

export function PresenceLayer({ cursors }: PresenceLayerProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <AnimatePresence>
        {Object.entries(cursors).map(([id, cursor]) => {
          const hue = hueFromId(id);
          return (
            <motion.div
              key={id}
              className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-2.5 sm:w-2.5"
              style={{
                left: `${((cursor.x + 1) / 2) * 100}%`,
                top: `${((cursor.y + 1) / 2) * 100}%`,
                background: `hsl(${hue} 90% 72%)`,
                boxShadow: `0 0 18px 5px hsl(${hue} 90% 65% / 0.55)`,
              }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: 0.85,
                scale: 1,
                left: `${((cursor.x + 1) / 2) * 100}%`,
                top: `${((cursor.y + 1) / 2) * 100}%`,
              }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
