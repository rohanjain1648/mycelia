import { motion, type HTMLMotionProps } from "framer-motion";

interface GlassPanelProps extends HTMLMotionProps<"div"> {
  className?: string;
}

export function GlassPanel({ className = "", children, ...props }: GlassPanelProps) {
  return (
    <motion.div className={`glass rounded-3xl ${className}`} {...props}>
      {children}
    </motion.div>
  );
}
