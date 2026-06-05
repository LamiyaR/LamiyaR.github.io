import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crown } from "lucide-react";

const SEQUENCE = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

export function KonamiCode() {
  const [armed, setArmed] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    let i = 0;
    function onKey(e) {
      const expected = SEQUENCE[i];
      // case-insensitive for letters
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const want = expected.length === 1 ? expected.toLowerCase() : expected;
      if (key === want) {
        i += 1;
        if (i === SEQUENCE.length) {
          i = 0;
          trigger();
        }
      } else {
        i = key === SEQUENCE[0] ? 1 : 0;
      }
    }
    function trigger() {
      const html = document.documentElement;
      const isOn = html.classList.toggle("uppereast");
      setArmed(isOn);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3800);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full shadow-xl flex items-center gap-3 border"
          style={{
            background: armed ? "#7a1f2b" : "#0b1a3a",
            color: "#fff",
            borderColor: "rgba(255,255,255,0.25)",
          }}
          role="status"
        >
          <Crown className="w-4 h-4" />
          <span className="text-sm">
            {armed ? (
              <>
                <strong>Spotted: an Upper East Side moment.</strong> <em>You know you love me.</em>
              </>
            ) : (
              <>Back to standard programming. <em>Behave.</em></>
            )}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
