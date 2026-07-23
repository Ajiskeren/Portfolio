"use client";

import { motion } from "framer-motion";

interface OverlapPanelsProps {
  show: boolean;
  color?: string;
  panelCount?: number;
  direction?: "up" | "down";
  onAnimationComplete?: () => void;
  zIndex?: number;
  position?: "fixed" | "absolute"; // BARU
}

export default function OverlapPanels({
  show,
  color = "#1a1a1a",
  panelCount = 6,
  direction = "up",
  onAnimationComplete,
  zIndex = 100,
  position = "fixed", // default tetap fixed (buat intro)
}: OverlapPanelsProps) {
  return (
    <div
      className={`${position} inset-0 flex pointer-events-none`}
      style={{ zIndex }}
    >
      {Array.from({ length: panelCount }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "0%" }}
          animate={{ y: show ? "0%" : direction === "up" ? "-100%" : "100%" }}
          transition={{
            duration: 0.8,
            ease: [0.76, 0, 0.24, 1],
            delay: show ? (panelCount - i) * 0.06 : i * 0.06,
          }}
          onAnimationComplete={i === panelCount - 1 ? onAnimationComplete : undefined}
          style={{ backgroundColor: color }}
          className="flex-1"
        />
      ))}
    </div>
  );
}