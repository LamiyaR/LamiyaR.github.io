import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { COLORS } from "../theme";

export function Modal({ open, onClose, title, children, wide = false }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={typeof title === "string" ? title : undefined}
          className="fixed inset-0 z-50 grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70" onClick={onClose} />
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            className={`relative w-full ${wide ? "max-w-4xl" : "max-w-2xl"} rounded-2xl overflow-hidden max-h-[90vh] flex flex-col`}
            style={{ background: COLORS.paper, color: COLORS.ink }}
          >
            <div className="flex items-center justify-between p-4 border-b border-black/10 shrink-0">
              <h3 className="font-display text-2xl font-bold">{title}</h3>
              <button
                onClick={onClose}
                className="p-1 rounded hover:bg-black/5 focus-ring"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 md:p-6 text-[15px] leading-relaxed overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
