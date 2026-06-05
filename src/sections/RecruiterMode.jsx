import React from "react";
import { motion } from "framer-motion";
import { X, Download, Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { COLORS } from "../theme";
import { PROJECTS } from "../data/projects";

const PROOF = [
  {
    title: "Pancreatic tumor detection",
    metric: "Dice 94/91 · ~9s · IJARSCT '25",
    tag: "Healthcare AI",
  },
  {
    title: "Real-time surveillance (Spector)",
    metric: "30 FPS · 50+ tracked/frame · −28% false positives",
    tag: "Computer Vision",
  },
  {
    title: "MedConnect community platform",
    metric: "Local LLM (Deepseek-r1) · 3 NLP layers · zero API cost",
    tag: "Full-Stack · NLP",
  },
  {
    title: "Financial-analysis AI (AL Hatimi)",
    metric: "+60% throughput · +40% adoption (internship deploy)",
    tag: "Production ML",
  },
];

export function RecruiterMode({ open, onClose }) {
  if (!open) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Recruiter mode — 30-second tour"
      className="fixed inset-0 z-[60] overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ background: COLORS.paper, color: COLORS.ink }}
    >
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <span
            className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase rounded-full"
            style={{ background: COLORS.burgundy, color: "#fff" }}
          >
            RECRUITER MODE · 30-SECOND TOUR
          </span>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-black/5 focus-ring"
            aria-label="Close recruiter mode"
          >
            <X className="w-4 h-4" /> Close
          </button>
        </div>

        <h1 className="font-display text-5xl md:text-6xl font-black leading-[0.95]" style={{ color: COLORS.navy900 }}>
          Lamiya Rampurawala
        </h1>
        <p className="mt-3 text-lg">
          M.S. Computer Science (AI Specialization) · CSU Sacramento · May 2027
        </p>
        <p className="text-sm opacity-80 mt-1">
          Open: SWE / ML internships Summer '26 · Full-time 2027 · Based in Sacramento, CA
        </p>

        <div
          className="mt-8 rounded-2xl p-5 border"
          style={{ borderColor: "rgba(122,31,43,0.2)", background: "rgba(122,31,43,0.05)" }}
        >
          <h2 className="font-display text-xl font-extrabold mb-2" style={{ color: COLORS.burgundy }}>
            TL;DR
          </h2>
          <p className="text-[15px] leading-relaxed">
            Published ML researcher (<em>IJARSCT '25</em>). Two internships shipping production AI. Six projects
            spanning computer vision, NLP, healthcare ML, and full-stack systems. Mumbai → Sacramento.
            Currently building a multimodal salary-prediction pipeline and a .NET schema-mapping API.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-3 mt-6">
          {PROOF.map((p, i) => (
            <div
              key={i}
              className="rounded-xl border p-4"
              style={{ borderColor: "rgba(0,0,0,0.1)", background: "#fff" }}
            >
              <span className="text-[10px] font-extrabold tracking-editorial uppercase" style={{ color: COLORS.burgundy }}>
                {p.tag}
              </span>
              <h3 className="font-display text-lg font-extrabold mt-1">{p.title}</h3>
              <p className="font-mono text-[13px] mt-1 opacity-80">{p.metric}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-3 mt-6">
          <div className="rounded-xl border p-4" style={{ borderColor: "rgba(0,0,0,0.1)", background: "#fff" }}>
            <span className="text-[10px] font-extrabold tracking-editorial uppercase opacity-70">STRONGEST</span>
            <p className="font-mono text-sm mt-1">
              Python · TensorFlow · React · Node · MongoDB
            </p>
          </div>
          <div className="rounded-xl border p-4" style={{ borderColor: "rgba(0,0,0,0.1)", background: "#fff" }}>
            <span className="text-[10px] font-extrabold tracking-editorial uppercase opacity-70">PRODUCTION</span>
            <p className="font-mono text-sm mt-1">
              AWS · GCP · REST APIs · MongoDB · MySQL · RBAC/SSL
            </p>
          </div>
          <div className="rounded-xl border p-4" style={{ borderColor: "rgba(0,0,0,0.1)", background: "#fff" }}>
            <span className="text-[10px] font-extrabold tracking-editorial uppercase opacity-70">SPECIALTY</span>
            <p className="font-mono text-sm mt-1">
              Computer Vision · NLP · Local LLMs (Ollama, Deepseek)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-8">
          <a
            href="/Final_Resume_Lamiya.pdf"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-white focus-ring"
            style={{ background: COLORS.burgundy }}
          >
            <Download className="w-4 h-4" /> Download résumé
          </a>
          <a
            href="https://github.com/LamiyaR"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-navy-900/20 hover:bg-navy-900 hover:text-white transition focus-ring"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/lamiya-rampurawala/"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-navy-900/20 hover:bg-navy-900 hover:text-white transition focus-ring"
          >
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a
            href="mailto:rampurawallamiya@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-navy-900/20 hover:bg-navy-900 hover:text-white transition focus-ring"
          >
            <Mail className="w-4 h-4" /> Email
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full underline underline-offset-4"
          >
            Read the full portfolio <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-10 text-[12px] opacity-60 italic text-center">
          You've been seen. <em>XOXO.</em>
        </p>
      </div>
    </motion.div>
  );
}
