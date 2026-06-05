import React from "react";
import { motion } from "framer-motion";
import { Plane } from "lucide-react";
import { COLORS } from "../theme";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Editorial Mumbai → Sacramento (with Dubai stopover) "journey" — SVG, dependency-free.
 * Lighter than Mapbox/Leaflet and on-brand.
 */
const PINS = [
  { id: "mumbai", label: "Mumbai", x: 705, y: 280, sub: "Where I started.", body: "B.Tech IT, AI minor · ACM chapter (Joint Head → Chapter Secretary) · two internships · the IJARSCT paper." },
  { id: "dubai", label: "Dubai", x: 605, y: 250, sub: "Where I deployed.", body: "Remote ML Developer Intern at AL Hatimi (2024) — built the financial-analysis AI that hit +60% throughput." },
  { id: "sacramento", label: "Sacramento", x: 175, y: 215, sub: "Where I level up.", body: "M.S. CS (AI) at CSU Sacramento · Currently here · Building." },
];

export function Journey() {
  const reduced = useReducedMotion();

  return (
    <section id="journey" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              THE ROUTE
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
              <Plane className="w-9 h-9" />
              Mumbai → Sacramento.
            </h2>
          </div>
          <p className="text-white/70 text-sm max-w-md">
            Two coasts, three cities, one through-line: build the thing, then ship it.
          </p>
        </div>

        <div className="rounded-2xl border border-white/15 p-4 md:p-6 bg-white/5">
          <svg viewBox="0 0 900 380" className="w-full h-auto" role="img" aria-label="Travel route from Mumbai through Dubai to Sacramento">
            <defs>
              <linearGradient id="arc-grad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stop-color="#ede7d3" stop-opacity="0.9" />
                <stop offset="100%" stop-color="#7a1f2b" stop-opacity="0.9" />
              </linearGradient>
              <radialGradient id="pin-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#7a1f2b" stop-opacity="0.5" />
                <stop offset="100%" stop-color="#7a1f2b" stop-opacity="0" />
              </radialGradient>
            </defs>

            {/* faint stylized world outline (very abstract — not a real map) */}
            <g opacity="0.18" fill="none" stroke="#ffffff" stroke-width="1.2">
              {/* simplified continents as soft splines */}
              <path d="M 50,180 Q 130,140 220,170 T 360,200 Q 380,250 320,290 Q 220,310 140,280 T 50,220 Z" />
              <path d="M 380,140 Q 450,100 530,130 Q 600,160 660,150 Q 720,140 770,180 Q 800,220 760,270 Q 700,300 600,290 Q 500,280 440,260 Q 400,220 380,180 Z" />
              <path d="M 480,310 Q 540,340 600,320 Q 660,300 700,330 L 720,350 Q 680,365 600,355 Q 520,350 480,330 Z" />
            </g>

            {/* arcs: Mumbai → Dubai → Sacramento */}
            <motion.path
              d="M 705,280 Q 655,140 605,250"
              fill="none"
              stroke="url(#arc-grad)"
              strokeWidth="2"
              strokeDasharray="4 4"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              whileInView={reduced ? false : { pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
            <motion.path
              d="M 605,250 Q 380,40 175,215"
              fill="none"
              stroke="url(#arc-grad)"
              strokeWidth="2.2"
              strokeDasharray="4 4"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              whileInView={reduced ? false : { pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1.6, ease: "easeInOut", delay: 0.4 }}
            />

            {/* pins */}
            {PINS.map((p, i) => (
              <motion.g
                key={p.id}
                initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                whileInView={reduced ? false : { opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.3 }}
              >
                <circle cx={p.x} cy={p.y} r="32" fill="url(#pin-glow)" />
                <circle cx={p.x} cy={p.y} r="9" fill="#7a1f2b" stroke="#ffffff" strokeWidth="2" />
                <text
                  x={p.x}
                  y={p.y - 18}
                  textAnchor="middle"
                  className="font-display"
                  fontFamily="Fraunces, Georgia, serif"
                  fontSize="20"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {p.label}
                </text>
              </motion.g>
            ))}
          </svg>

          <div className="grid md:grid-cols-3 gap-4 mt-4">
            {PINS.map((p) => (
              <div key={p.id} className="rounded-xl border border-white/15 bg-white/5 p-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-lg font-extrabold">{p.label}</h3>
                  <span className="text-[10px] uppercase tracking-widest" style={{ color: COLORS.cream }}>
                    {p.sub}
                  </span>
                </div>
                <p className="text-[13px] text-white/85 mt-2 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
