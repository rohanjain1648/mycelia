import { useEffect, useRef, useState } from "react";
import { supabase, isBackendConfigured } from "../lib/supabase";

export interface RemoteCursor {
  x: number;
  y: number;
  updatedAt: number;
}

function randomId(): string {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
}

const STALE_MS = 8000;
const BROADCAST_INTERVAL_MS = 70;

export function usePresence(): Record<string, RemoteCursor> {
  const [cursors, setCursors] = useState<Record<string, RemoteCursor>>({});
  const clientId = useRef(randomId());

  useEffect(() => {
    if (!isBackendConfigured || !supabase) return;
    const client = supabase;

    const channel = client.channel("presence-garden", {
      config: { presence: { key: clientId.current } },
    });

    channel
      .on("broadcast", { event: "cursor" }, ({ payload }) => {
        if (payload.id === clientId.current) return;
        setCursors((prev) => ({
          ...prev,
          [payload.id]: { x: payload.x, y: payload.y, updatedAt: Date.now() },
        }));
      })
      .on("presence", { event: "leave" }, ({ key }) => {
        setCursors((prev) => {
          if (!(key in prev)) return prev;
          const next = { ...prev };
          delete next[key];
          return next;
        });
      })
      .subscribe((status) => {
        if (status === "SUBSCRIBED") void channel.track({ online_at: Date.now() });
      });

    let lastSent = 0;
    function handleMove(e: PointerEvent) {
      const now = performance.now();
      if (now - lastSent < BROADCAST_INTERVAL_MS) return;
      lastSent = now;
      channel.send({
        type: "broadcast",
        event: "cursor",
        payload: {
          id: clientId.current,
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: (e.clientY / window.innerHeight) * 2 - 1,
        },
      });
    }
    window.addEventListener("pointermove", handleMove);

    const pruneInterval = window.setInterval(() => {
      setCursors((prev) => {
        const now = Date.now();
        const next: Record<string, RemoteCursor> = {};
        for (const [id, cursor] of Object.entries(prev)) {
          if (now - cursor.updatedAt < STALE_MS) next[id] = cursor;
        }
        return next;
      });
    }, 4000);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.clearInterval(pruneInterval);
      client.removeChannel(channel);
    };
  }, []);

  return cursors;
}
