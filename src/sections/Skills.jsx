import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Star, FlaskConical, Hammer } from "lucide-react";
import { COLORS } from "../theme";
import { SKILL_GROUPS, CURRENTLY_LEARNING, BUILDING_NOW } from "../data/skills";
import { PROJECTS } from "../data/projects";

function SkillChip({ skill }) {
  const [show, setShow] = useState(false);
  const evidence = (skill.evidence || [])
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      <button
        className="w-full text-left px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition focus-ring flex items-center gap-2"
        aria-describedby={evidence.length ? `evidence-${skill.name}` : undefined}
      >
        {skill.star && <Star className="w-3 h-3 fill-current" style={{ color: COLORS.cream }} />}
        <span className="text-sm font-semibold">{skill.name}</span>
      </button>

      <AnimatePresence>
        {show && evidence.length > 0 && (
          <motion.div
            id={`evidence-${skill.name}`}
            role="tooltip"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute z-20 mt-2 w-72 p-3 rounded-xl shadow-xl"
            style={{ background: COLORS.paper, color: COLORS.ink, border: "1px solid rgba(0,0,0,0.08)" }}
          >
            <div className="text-[11px] uppercase tracking-widest opacity-70 mb-1">Used in</div>
            <ul className="text-[13px] space-y-1">
              {evidence.map((p) => (
                <li key={p.id}>· {p.title}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MarqueeStrip({ items, label, icon: Icon }) {
  // Duplicate items so the marquee loops seamlessly
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 py-3">
      <div className="max-w-6xl mx-auto px-6 flex items-center gap-4">
        <div className="flex items-center gap-2 shrink-0" style={{ color: COLORS.cream }}>
          <Icon className="w-4 h-4" />
          <span className="text-[10px] font-extrabold tracking-editorial uppercase">{label}</span>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="marquee-track flex gap-8 whitespace-nowrap w-max">
            {doubled.map((it, i) => (
              <span key={i} className="text-sm text-white/80 font-mono">
                · {it}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <>
      <section id="skills" className="py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
            <div>
              <span
                className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
                style={{ background: COLORS.burgundy, color: "#fff" }}
              >
                THE TOOLKIT
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
                <Sparkles className="w-9 h-9" />
                Skills, evidenced.
              </h2>
            </div>
            <p className="text-white/70 text-sm max-w-md">
              Hover any chip to see the project that proves it. ★ = strongest / most-used.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SKILL_GROUPS.map((group, gi) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: gi * 0.06 }}
              >
                <h3
                  className="text-[11px] font-extrabold tracking-editorial uppercase mb-3 pb-2 border-b border-white/15"
                  style={{ color: COLORS.cream }}
                >
                  {group.name}
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {group.skills.map((s) => (
                    <SkillChip key={s.name} skill={s} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MarqueeStrip items={CURRENTLY_LEARNING} label="CURRENTLY LEARNING" icon={FlaskConical} />
      <MarqueeStrip items={BUILDING_NOW} label="BUILDING NOW" icon={Hammer} />
    </>
  );
}
