import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 mt-8 pt-8 pb-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 items-start">
        <div>
          <div className="font-display text-xl font-extrabold tracking-editorial uppercase">
            Lamiya Rampurawala
          </div>
          <p className="text-xs opacity-70 mt-1">
            M.S. CS (AI) · CSU Sacramento · May 2027
          </p>
        </div>
        <nav className="text-xs opacity-80 flex flex-wrap gap-x-4 gap-y-2 uppercase tracking-widest">
          <a href="#projects" className="hover:opacity-100">Work</a>
          <a href="#about" className="hover:opacity-100">About</a>
          <a href="#experience" className="hover:opacity-100">Experience</a>
          <a href="#education" className="hover:opacity-100">Education</a>
          <a href="#skills" className="hover:opacity-100">Skills</a>
          <a href="#achievements" className="hover:opacity-100">Achievements</a>
          <a href="#contact" className="hover:opacity-100">Contact</a>
        </nav>
        <div className="flex md:justify-end gap-3">
          <a href="mailto:rampurawallamiya@gmail.com" aria-label="Email" className="p-2 rounded-full border border-white/20 hover:bg-white hover:text-navy-900 transition">
            <Mail className="w-4 h-4" />
          </a>
          <a href="https://github.com/LamiyaR" target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="p-2 rounded-full border border-white/20 hover:bg-white hover:text-navy-900 transition">
            <Github className="w-4 h-4" />
          </a>
          <a href="https://www.linkedin.com/in/lamiya-rampurawala/" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="p-2 rounded-full border border-white/20 hover:bg-white hover:text-navy-900 transition">
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
      <p className="text-center text-[11px] opacity-50 mt-8 px-6">
        © {year} Lamiya Rampurawala · Built with React, caffeine, and pure audacity.
        <span className="hidden md:inline"> &nbsp;·&nbsp; </span>
        <span className="block md:inline mt-2 md:mt-0 italic">
          And that's the final word from your one and only source into the scandalous lives of code on the Upper Sac side.
        </span>
      </p>
    </footer>
  );
}
