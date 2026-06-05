import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Users } from "lucide-react";
import { TiltCard } from "../components/TiltCard";
import { COLORS } from "../theme";
import { INTERNSHIPS, LEADERSHIP } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              EXPERIENCE
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
              <Briefcase className="w-9 h-9" />
              The work that hired itself.
            </h2>
          </div>
          <p className="text-white/70 text-sm max-w-md">
            Two production internships, three years of chapter leadership, two years TAing for AWS and Oracle academies.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.4fr,0.6fr] gap-8">
          <div className="space-y-6">
            {INTERNSHIPS.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <TiltCard intensity={3}>
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <span
                        className="text-[10px] font-extrabold tracking-editorial uppercase"
                        style={{ color: COLORS.cream }}
                      >
                        {job.eyebrow}
                      </span>
                      <h3 className="text-2xl font-display font-extrabold mt-1">
                        {job.role}
                      </h3>
                      <p className="text-white/80 text-sm">
                        {job.company} · {job.location} · <em>{job.mode}</em>
                      </p>
                    </div>
                    <span className="text-xs text-white/60 font-mono whitespace-nowrap">{job.dates}</span>
                  </div>

                  <p className="mt-3 text-[15px] leading-relaxed text-white/90">{job.summary}</p>

                  <ul className="mt-3 space-y-1.5 text-sm text-white/85" style={{ paddingLeft: "1.25em" }}>
                    {job.bullets.map((b, j) => (
                      <li key={j} className="list-disc list-outside leading-relaxed">{b}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/10 border border-white/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <div>
            <TiltCard light className="text-navy-900" intensity={3}>
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4" style={{ color: COLORS.burgundy }} />
                <span
                  className="text-[10px] font-extrabold tracking-editorial uppercase"
                  style={{ color: COLORS.burgundy }}
                >
                  LEADERSHIP ARC
                </span>
              </div>
              <h3 className="text-xl font-display font-extrabold mb-1" style={{ color: COLORS.navy900 }}>
                Three years. Four titles. One chapter built into something.
              </h3>
              <p className="text-[13px] text-navy-900/70 mb-4">
                ACM at MHSSCOE, IEEE involvement, and TA work at AWS and Oracle academies.
              </p>

              <ul className="space-y-3">
                {LEADERSHIP.map((l, i) => (
                  <li key={i} className="border-l-2 pl-3" style={{ borderColor: COLORS.burgundy }}>
                    <div className="flex items-baseline justify-between gap-2">
                      <strong className="text-[14px]">{l.role}</strong>
                      <span className="text-[11px] font-mono opacity-70">{l.dates}</span>
                    </div>
                    <div className="text-[12px] opacity-80">{l.org}</div>
                    <p className="text-[13px] mt-1">{l.description}</p>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
