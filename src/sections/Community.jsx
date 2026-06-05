import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { COLORS } from "../theme";
import { COMMUNITY } from "../data/community";

export function Community() {
  return (
    <section id="community" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              OFF THE CLOCK
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
              <Heart className="w-9 h-9" />
              Community & service.
            </h2>
          </div>
          <p className="text-white/70 text-sm max-w-md">{COMMUNITY.intro}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {COMMUNITY.items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-2xl border border-white/15 p-5 bg-white/5"
            >
              <p
                className="text-[10px] font-extrabold tracking-editorial uppercase mb-2"
                style={{ color: COLORS.cream }}
              >
                {it.role}
              </p>
              <h3 className="text-lg font-display font-extrabold leading-snug">{it.title}</h3>
              <p className="text-sm text-white/85 mt-2 leading-relaxed">{it.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {it.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/8 border border-white/15"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
