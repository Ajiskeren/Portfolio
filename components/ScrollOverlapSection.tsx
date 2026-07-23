"use client";

import { ReactNode, useState } from "react";
import { motion } from "framer-motion";
import OverlapPanels from "./OverlapPanels";

export default function ScrollOverlapSection({
  children,
  color = "#0D1117",
}: {
  children: ReactNode;
  color?: string;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.div
      className="relative overflow-hidden" // WAJIB overflow-hidden + relative
      onViewportEnter={() => setRevealed(true)}
      viewport={{ once: true, amount: 0.25 }}
    >
      <OverlapPanels
        show={!revealed}
        color={color}
        panelCount={6}
        direction="up"
        zIndex={20}
        position="absolute" // kunci fix-nya di sini
      />
      {children}
    </motion.div>
  );
}