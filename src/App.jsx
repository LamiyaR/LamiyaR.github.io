import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info } from "lucide-react";

import { ThemeProvider } from "./contexts/ThemeContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Modal } from "./components/Modal";
import { CommandPalette, CommandPaletteHint } from "./components/CommandPalette";
import { KonamiCode } from "./components/KonamiCode";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { About } from "./sections/About";
import { Projects } from "./sections/Projects";
import { Timeline } from "./sections/Timeline";
import { Experience } from "./sections/Experience";
import { Education } from "./sections/Education";
import { Skills } from "./sections/Skills";
import { GithubDashboard } from "./sections/GithubDashboard";
import { Achievements } from "./sections/Achievements";
import { Community } from "./sections/Community";
import { Contact } from "./sections/Contact";
import { RecruiterMode } from "./sections/RecruiterMode";
import { QUOTES } from "./data/quotes";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { COLORS } from "./theme";

function AppInner() {
  const reduced = useReducedMotion();

  const [crownOpen, setCrownOpen] = useState(false);
  const [recruiter, setRecruiter] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const randomQuote = useMemo(
    () => QUOTES[Math.floor(Math.random() * QUOTES.length)],
    []
  );

  async function onContactSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const endpoint = form.action || "https://formspree.io/f/mjkaowyq";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setConfirmOpen(true);
        form.reset();
      } else {
        alert("Something went wrong. Please email me directly: rampurawallamiya@gmail.com");
      }
    } catch (err) {
      alert("Network error. Please try again or email me directly.");
    }
  }

  return (
    <div
      className="min-h-screen text-white relative"
      style={{ background: `linear-gradient(180deg, ${COLORS.navy900} 0%, ${COLORS.navy800} 100%)` }}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-white focus:text-navy-900 px-3 py-2 rounded z-50"
      >
        Skip to content
      </a>

      <Header onCrownClick={() => setCrownOpen(true)} onRecruiterMode={() => setRecruiter(true)} />

      <main id="content" className="max-w-6xl mx-auto px-6">
        <Hero onRecruiterMode={() => setRecruiter(true)} />
        <Projects scope="featured" />
        <About />
        <Journey />
        <Timeline />
        <Experience />
        <Education />
      </main>

      <Skills />

      <main className="max-w-6xl mx-auto px-6">
        <GithubDashboard />
        <Achievements />
        <Community />
        <Contact onSubmit={onContactSubmit} />
      </main>

      <Footer />

      {/* Floating ⌘K hint */}
      <CommandPaletteHint />

      {/* Recruiter Mode overlay */}
      <AnimatePresence>
        {recruiter && <RecruiterMode open={recruiter} onClose={() => setRecruiter(false)} />}
      </AnimatePresence>

      {/* Command palette */}
      <CommandPalette
        onRecruiterMode={() => setRecruiter(true)}
        onCrown={() => setCrownOpen(true)}
      />

      {/* Konami code easter egg */}
      <KonamiCode />

      {/* Crown / fun-facts modal */}
      <Modal
        open={crownOpen}
        onClose={() => setCrownOpen(false)}
        title={
          <span className="inline-flex items-center gap-2">
            <Info className="w-5 h-5" /> A Note from Lamiya
          </span>
        }
      >
        <div className="space-y-3">
          <p className="text-[15px]">
            You found the crown. Of course you did. A few things they don't put on résumés:
          </p>
          <ul className="space-y-2 text-sm">
            <li>· Trilingual: English, Hindi, Gujarati.</li>
            <li>· Will defend the Oxford comma in a public forum.</li>
            <li>· Built her own portfolio's quote ticker because a CV should read like a magazine.</li>
            <li>· Believes <em>latency is UX</em> and good UIs are a moral position.</li>
            <li>· Coffee chat? Yes. Anywhere she can reach in under 24 hours.</li>
            <li className="pt-2 border-t border-black/10">
              <strong>Easter egg:</strong> try the Konami code — <span className="font-mono text-xs">↑↑↓↓←→←→ B A</span>.
            </li>
            <li>
              <strong>Or:</strong> hit <span className="font-mono text-xs border px-1 py-0.5 rounded">⌘K</span> and type <em>spotted</em>.
            </li>
          </ul>
          <blockquote
            className="italic p-3 rounded-lg mt-3"
            style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)" }}
          >
            “{randomQuote}”
          </blockquote>
        </div>
      </Modal>

      {/* Contact confirmation modal */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={
          <span className="inline-flex items-center gap-2">
            <Info className="w-5 h-5" /> Spotted: a message in my inbox.
          </span>
        }
      >
        <div className="space-y-3">
          <p>Thanks for reaching out. I'll get back to you within 48 hours — usually faster. Meanwhile, here's a thought I love:</p>
          <blockquote
            className="italic p-3 rounded-lg"
            style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)" }}
          >
            “{randomQuote}”
          </blockquote>
          <p className="text-sm opacity-80">
            P.S. Click the crown in the header anytime for more.
            <br />
            <em>You know you love me. XOXO.</em>
          </p>
        </div>
      </Modal>

      {!reduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          transition={{ duration: 1.2 }}
          className="fixed -z-10 inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(24rem 24rem at 10% 20%, rgba(255,255,255,0.1), transparent), radial-gradient(20rem 20rem at 80% 70%, rgba(122,31,43,0.18), transparent)",
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
