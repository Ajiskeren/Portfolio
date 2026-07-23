"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OverlapPanels from "./OverlapPanels";

const greetings = [
  "Hello", "Halo", "Bonjour", "Hola", "Ciao",
  "こんにちは", "안녕하세요", "你好", "Hallo", "Namaste", "Olá", "Привет",
];

export default function IntroLoader({ onFinish }: { onFinish?: () => void }) {
  const [index, setIndex] = useState(0);
  const [textDone, setTextDone] = useState(false);
  const [showPanels, setShowPanels] = useState(true);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const t = setTimeout(() => setIndex((p) => p + 1), 180);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setTextDone(true);
        setShowPanels(false);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [index]);

  // Fix black screen: paksa browser repaint canvas WebGL
  const handleFinish = () => {
    onFinish?.();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event("resize"));
        // Trik utama: simulasi scroll kecil untuk paksa recomposite
        window.scrollBy(0, 1);
        window.scrollBy(0, -1);
      });
    });
  };

  return (
    <>
      <OverlapPanels
        show={showPanels}
        color="#19222D"
        panelCount={6}
        direction="up"
        onAnimationComplete={handleFinish}
      />
      <AnimatePresence>
        {!textDone && (
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={greetings[index]}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="text-5xl md:text-7xl font-bold text-[#C6F10E]"
              >
                {greetings[index]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}