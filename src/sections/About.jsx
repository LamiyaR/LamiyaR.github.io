import React from "react";
import { motion } from "framer-motion";
import { MapPin, Plane, Code2 } from "lucide-react";
import { TiltCard } from "../components/TiltCard";
import { COLORS } from "../theme";

const ACTS = [
  {
    icon: MapPin,
    pin: "MUMBAI — WHERE I LEARNED TO BUILD",
    body: (
      <>
        I grew up in Mumbai and stayed for my B.Tech in Information Technology at the
        University of Mumbai, where I picked up a minor in Artificial Intelligence almost
        as a dare to myself. By second year I was Joint Head of ACM at MHSSCOE; by fourth
        I'd led it as Chapter Secretary through state-level hackathons and back-to-back
        internships. The work I'm proudest of from those years isn't on a transcript — it's
        the surveillance system that ran at 30 FPS on a teaching-lab laptop, and the paper
        on pancreatic-tumor detection that made it into IJARSCT.
      </>
    ),
  },
  {
    icon: Plane,
    pin: "SACRAMENTO — WHERE I LEVELED UP",
    body: (
      <>
        I moved to CSU Sacramento for my M.S. in Computer Science with an AI specialization
        in Fall 2025. The graduate sequence — Algorithms and Paradigms, Programming Language
        Principles, Verification and Validation, Artificial Intelligence — has been the rigor
        I wanted. I'm currently on a five-person team building a multimodal ML pipeline that
        predicts salary ranges from 10,000+ job postings, and a .NET schema-mapping API that
        auto-generates XSLT 1.0 for cross-system product data. Side projects pick up the
        slack: MedConnect with its local-LLM sentiment moderation, the notes app I shipped
        in a weekend because I was bored.
      </>
    ),
  },
  {
    icon: Code2,
    pin: "WHAT'S NEXT",
    body: (
      <>
        Open to SWE and ML roles — internship for Summer 2026, full-time for 2027. I'm drawn
        to teams that ship weekly, care about latency, and believe a good UI is a moral
        position. Healthcare, safety, developer tooling, communication infrastructure — all
        categories that excite me. If your team works on hard problems with real users,
        let's talk.
      </>
    ),
  },
];

const FUN_FACTS = [
  "Trilingual: English, Hindi, Gujarati.",
  "Will defend the Oxford comma in a public forum.",
  "Built her own portfolio's quote ticker because a CV should read like a magazine.",
  "Earliest love language: the git diff.",
  "Will accept a coffee meeting in any city she can reach in under 24 hours.",
];

export function About() {
  return (
    <section id="about" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              A FEW THINGS WORTH KNOWING
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight">
              The long version
            </h2>
          </div>
          <p className="text-white/70 text-sm max-w-md">
            Three acts: where I started, where I am, and what I'm chasing next.
          </p>
        </div>

        <div className="grid md:grid-cols-[1.4fr,0.6fr] gap-8">
          <div className="space-y-8">
            {ACTS.map((act, i) => {
              const Icon = act.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="border-l-2 border-burgundy pl-5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4" style={{ color: COLORS.cream }} />
                    <span
                      className="text-[11px] font-extrabold tracking-editorial uppercase"
                      style={{ color: COLORS.cream }}
                    >
                      {act.pin}
                    </span>
                  </div>
                  <p className="text-[15.5px] leading-relaxed text-white/90">{act.body}</p>
                </motion.div>
              );
            })}
          </div>

          <TiltCard light className="text-navy-900 h-fit" intensity={3}>
            <span
              className="px-2 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded"
              style={{ background: "rgba(122,31,43,0.08)", color: COLORS.burgundy }}
            >
              FUN FACTS
            </span>
            <h3 className="font-display text-xl font-extrabold mt-3 mb-3" style={{ color: COLORS.navy900 }}>
              Off the record.
            </h3>
            <ul className="space-y-2.5 text-[14px] leading-relaxed text-navy-900/85">
              {FUN_FACTS.map((f, i) => (
                <li key={i} className="flex gap-2">
                  <span style={{ color: COLORS.burgundy }}>·</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
