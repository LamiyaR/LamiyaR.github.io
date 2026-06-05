import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { QUOTES } from "../data/quotes";

export function QuoteTicker() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(() => Math.floor(Math.random() * QUOTES.length));

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((p) => (p + 1) % QUOTES.length), 5500);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <div
      aria-live="polite"
      className="text-xs md:text-sm italic text-white/85 select-none min-h-[1.5rem]"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.4 }}
        >
          “{QUOTES[i]}”
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
