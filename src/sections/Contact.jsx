import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { TiltCard } from "../components/TiltCard";
import { SealLink } from "../components/SealLink";
import { COLORS } from "../theme";

export function Contact({ onSubmit }) {
  return (
    <section id="contact" className="py-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start">
        <div>
          <span
            className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
            style={{ background: COLORS.burgundy, color: "#fff" }}
          >
            LET'S TALK
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black leading-tight">
            Drop the brief.
          </h2>
          <p className="opacity-90 mt-3 max-w-prose text-[15px]">
            Recruiting for SWE / ML internships or full-time? Want to collaborate on healthcare ML,
            developer tooling, or anything that ships weekly? Send a note — I reply within 48 hours.
            Usually faster.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <SealLink href="mailto:rampurawallamiya@gmail.com" label="Email" icon={Mail} />
            <SealLink href="https://github.com/LamiyaR" label="GitHub" icon={Github} />
            <SealLink href="https://www.linkedin.com/in/lamiya-rampurawala/" label="LinkedIn" icon={Linkedin} />
          </div>
          <p className="text-[12px] text-white/60 mt-6">
            Or, the old-fashioned way: <a href="mailto:rampurawallamiya@gmail.com" className="underline underline-offset-4">rampurawallamiya@gmail.com</a> · +1 (925) 789-5122
          </p>
        </div>

        <TiltCard light className="text-navy-900" padding="p-6" intensity={3}>
          <form
            action="https://formspree.io/f/mjkaowyq"
            method="POST"
            className="space-y-3"
            aria-label="Contact form"
            onSubmit={onSubmit}
          >
            <label className="block text-sm font-semibold" htmlFor="name" style={{ color: COLORS.ink }}>
              Your Name
            </label>
            <input
              id="name"
              name="name"
              required
              placeholder="Serena van der Woodsen"
              className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 outline-none focus-ring focus:ring-2 focus:ring-burgundy/40"
            />

            <label className="block text-sm font-semibold" htmlFor="email" style={{ color: COLORS.ink }}>
              Your Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="serena@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 outline-none focus-ring focus:ring-2 focus:ring-burgundy/40"
            />

            <label className="block text-sm font-semibold" htmlFor="message" style={{ color: COLORS.ink }}>
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              placeholder="Spotted: an open role with your name on it."
              className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 outline-none focus-ring focus:ring-2 focus:ring-burgundy/40"
            />

            <button
              className="px-5 py-3 rounded-xl font-semibold text-white transition"
              style={{ background: COLORS.burgundy }}
            >
              Send
            </button>
            <p className="text-[12px] opacity-70">You'll see a confirmation popup on success.</p>
          </form>
        </TiltCard>
      </div>
    </section>
  );
}
