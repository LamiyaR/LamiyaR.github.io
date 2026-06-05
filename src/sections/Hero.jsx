import React from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowDown, Download } from "lucide-react";
import { TiltCard } from "../components/TiltCard";
import { SealLink } from "../components/SealLink";
import { QuoteTicker } from "../components/QuoteTicker";
import { COLORS } from "../theme";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function Hero({ onRecruiterMode }) {
  const reduced = useReducedMotion();

  return (
    <section className="grid md:grid-cols-[1.15fr,0.85fr] gap-10 items-center pt-12 pb-16 relative overflow-hidden">
      {!reduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.14 }}
          transition={{ duration: 1.2 }}
          className="absolute -z-10 inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.14), transparent 35%), radial-gradient(circle at 85% 10%, rgba(122,31,43,0.18), transparent 30%)",
          }}
        />
      )}

      <div>
        <span
          className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full"
          style={{ color: COLORS.navy900, background: "#ffffff" }}
        >
          AI · ML SYSTEMS · EDITORIAL ENGINEERING
        </span>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display font-black leading-[0.95] mt-4"
          style={{ fontSize: "clamp(2.4rem, 5.4vw, 4.8rem)" }}
        >
          Ambition,<br />
          compiled.<br />
          <span style={{ color: COLORS.cream }}>Shipped from</span><br />
          <span style={{ color: COLORS.cream }}>Mumbai to Sacramento.</span>
        </motion.h1>

        <motion.p
          className="text-white/90 max-w-2xl mt-6 text-[15px] leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          Discipline in the code. Drama in the outcome. I build ML systems that meet real users —
          pancreatic-tumor detection (published, <em>IJARSCT '25</em>), real-time surveillance at 30 FPS,
          a sentiment-moderated community on a local LLM.
        </motion.p>

        <div className="mt-5"><QuoteTicker /></div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-navy-900 font-semibold focus-ring hover:bg-cream transition"
          >
            See the work <ArrowDown className="w-4 h-4" />
          </a>
          <button
            onClick={onRecruiterMode}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundy-dark text-white font-semibold focus-ring transition"
          >
            30-second tour
          </button>
          <a
            href="/Final_Resume_Lamiya.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm underline decoration-white/40 underline-offset-4 hover:decoration-white/90"
          >
            <Download className="w-4 h-4" /> Résumé (PDF)
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <SealLink href="mailto:rampurawallamiya@gmail.com" label="Email" icon={Mail} />
          <SealLink href="https://github.com/LamiyaR" label="GitHub" icon={Github} />
          <SealLink href="https://www.linkedin.com/in/lamiya-rampurawala/" label="LinkedIn" icon={Linkedin} />
        </div>
        <p className="mt-4 text-[12px] text-white/70">
          Sacramento, CA · Open to SWE / ML internships Summer '26 · Full-time 2027
        </p>
      </div>

      <TiltCard light className="text-navy-900" intensity={4}>
        <div className="overflow-hidden rounded-xl mb-5 -mt-2 -mx-2">
          <img
            src="/images/IMG_7339.JPG"
            alt="Lamiya Rampurawala — portrait"
            className="w-full h-64 object-cover"
            loading="eager"
          />
        </div>
        <span
          className="px-2 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded"
          style={{ color: COLORS.burgundy, background: "rgba(122,31,43,0.08)" }}
        >
          Currently
        </span>
        <h3 className="font-display text-2xl font-extrabold mt-3" style={{ color: COLORS.navy900 }}>
          The dispatch
        </h3>
        <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-navy-900/85">
          <li><strong>Studying:</strong> M.S. CS (AI) at CSU Sacramento</li>
          <li><strong>Open to:</strong> SWE / ML internships, Summer '26</li>
          <li><strong>Building:</strong> A multimodal salary-prediction pipeline on 10k+ postings</li>
          <li><strong>Last shipped:</strong> MedConnect — sentiment moderation on a local Deepseek-r1 LLM</li>
        </ul>
      </TiltCard>
    </section>
  );
}
