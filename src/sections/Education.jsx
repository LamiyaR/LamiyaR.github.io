import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, ChevronDown } from "lucide-react";
import { TiltCard } from "../components/TiltCard";
import { COLORS } from "../theme";
import { SCHOOLS, COURSE_TO_PROJECT } from "../data/education";

function SchoolCard({ school, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <TiltCard light className="text-navy-900" intensity={3}>
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-xl font-display font-extrabold" style={{ color: COLORS.navy900 }}>
            {school.school}
          </h3>
          <p className="text-[13px] mt-1">{school.degree}</p>
          <p className="text-[12px] opacity-70 mt-1">
            {school.dates} · {school.location} ·{" "}
            <span style={{ color: COLORS.burgundy, fontWeight: 600 }}>{school.standing}</span>
          </p>
        </div>
      </div>

      <p className="text-[13.5px] leading-relaxed mt-3 text-navy-900/85">{school.notes}</p>

      <button
        onClick={() => setOpen((v) => !v)}
        className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-widest underline underline-offset-4"
        style={{ color: COLORS.burgundy }}
      >
        <ChevronDown className={`w-4 h-4 transition ${open ? "rotate-180" : ""}`} />
        {open ? "Hide coursework" : "Show coursework"}
      </button>

      {open && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px]">
          {school.coursework.map((c, i) => (
            <div key={i} className="flex items-start gap-2 py-1">
              {c.code && (
                <span className="font-mono text-[11px] opacity-70 shrink-0 mt-0.5">{c.code}</span>
              )}
              <span className={c.planned ? "opacity-60 italic" : ""}>
                {c.name}{c.term ? ` · ${c.term}` : ""}{c.planned ? " (planned)" : ""}
              </span>
            </div>
          ))}
        </div>
      )}
    </TiltCard>
  );
}

export function Education() {
  return (
    <section id="education" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              EDUCATION & COURSEWORK
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
              <GraduationCap className="w-9 h-9" />
              The transcript, edited.
            </h2>
          </div>
          <p className="text-white/70 text-sm max-w-md">
            Mumbai built the foundation. Sacramento sharpened the edge.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SCHOOLS.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <SchoolCard school={s} defaultOpen={i === 0} />
            </motion.div>
          ))}
        </div>

        {/* Course-to-project mapping */}
        <div className="mt-10">
          <h3 className="text-xl font-display font-extrabold mb-1">
            What I built out of what I studied
          </h3>
          <p className="text-white/70 text-sm mb-4">
            Every project on this site traces back to a course or two. Here's the line.
          </p>
          <div className="grid sm:grid-cols-2 gap-2 text-[13.5px]">
            {COURSE_TO_PROJECT.map((row, i) => (
              <div
                key={i}
                className="flex items-baseline gap-3 py-2 border-b border-white/10"
              >
                <span className="font-mono text-[11px] uppercase tracking-widest opacity-70 w-44 shrink-0">
                  {row.course}
                </span>
                <span className="text-white/90 font-semibold">{row.project}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
