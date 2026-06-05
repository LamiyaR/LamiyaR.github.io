import React from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, BadgeCheck, ExternalLink } from "lucide-react";
import { COLORS } from "../theme";
import { PUBLICATIONS, CERTIFICATIONS, RECOGNITIONS } from "../data/achievements";
import { PROJECTS } from "../data/projects";
import { useCountUp } from "../hooks/useCountUp";

function StatCounter({ to, label, suffix = "" }) {
  const [ref, value] = useCountUp(to);
  return (
    <div ref={ref} className="rounded-xl p-4 border border-white/15 bg-white/5">
      <div className="text-3xl md:text-4xl font-display font-extrabold" style={{ color: COLORS.cream }}>
        {value}{suffix}
      </div>
      <div className="text-[10px] uppercase tracking-widest opacity-70 mt-1">{label}</div>
    </div>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              ON RECORD
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
              <Award className="w-9 h-9" />
              Publications & receipts.
            </h2>
          </div>
          <p className="text-white/70 text-sm max-w-md">
            The paper, the certifications, the receipts that survive a recruiter screen.
          </p>
        </div>

        {/* By the numbers — animated counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatCounter to={PUBLICATIONS.length} label="Publications" />
          <StatCounter to={PROJECTS.length} label="Projects shipped" />
          <StatCounter to={CERTIFICATIONS.length} label="Certifications" />
          <StatCounter to={3} label="Years of leadership" suffix="+" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Publications */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-3 rounded-2xl border border-white/15 p-6"
            style={{ background: "rgba(122,31,43,0.12)" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4" style={{ color: COLORS.cream }} />
              <span
                className="text-[10px] font-extrabold tracking-editorial uppercase"
                style={{ color: COLORS.cream }}
              >
                PUBLICATION
              </span>
            </div>
            {PUBLICATIONS.map((p, i) => (
              <div key={i}>
                <h3 className="text-xl md:text-2xl font-display font-extrabold leading-snug">
                  {p.title}
                </h3>
                <p className="text-white/80 text-sm mt-2">{p.venue}</p>
                <p className="text-white/70 text-sm">
                  {p.citation} · DOI:{" "}
                  <a
                    href={p.doiUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline decoration-white/40 underline-offset-4 hover:decoration-white inline-flex items-center gap-1"
                  >
                    {p.doi} <ExternalLink className="w-3 h-3" />
                  </a>
                </p>
                <span
                  className="inline-block mt-3 px-2 py-1 text-[10px] font-extrabold tracking-widest uppercase rounded"
                  style={{ background: COLORS.burgundy, color: "#fff" }}
                >
                  {p.role}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Certifications */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <BadgeCheck className="w-4 h-4" style={{ color: COLORS.cream }} />
              <span
                className="text-[10px] font-extrabold tracking-editorial uppercase"
                style={{ color: COLORS.cream }}
              >
                CERTIFICATIONS
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="rounded-xl p-4 border border-white/15 bg-white/5"
                >
                  <p className="text-sm font-semibold leading-snug">{c.name}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {c.issuer} · {c.date}
                    {c.hours ? ` · ${c.hours}` : ""}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recognitions */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4" style={{ color: COLORS.cream }} />
              <span
                className="text-[10px] font-extrabold tracking-editorial uppercase"
                style={{ color: COLORS.cream }}
              >
                RECOGNITIONS
              </span>
            </div>
            <ul className="space-y-2 text-sm">
              {RECOGNITIONS.map((r, i) => (
                <li
                  key={i}
                  className="rounded-lg p-3 border border-white/15 bg-white/5 flex justify-between items-baseline"
                >
                  <span>{r.name}</span>
                  <span className="text-xs opacity-60 font-mono">{r.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
