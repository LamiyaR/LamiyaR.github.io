import React, { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { COLORS } from "../theme";
import { clsx } from "../utils/clsx";

export function TiltCard({
  children,
  className = "",
  padding = "p-6 md:p-8",
  light = false,
  intensity = 6,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [intensity, -intensity]);
  const rotateY = useTransform(x, [-50, 50], [-intensity, intensity]);

  function onMove(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        background: light ? COLORS.paper : "rgba(255,255,255,0.06)",
      }}
      className={clsx(
        "rounded-3xl border shadow-xl",
        light ? "border-black/10" : "border-white/15",
        className
      )}
      role="region"
    >
      <div className={padding} style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </motion.div>
  );
}
