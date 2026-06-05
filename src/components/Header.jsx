import React, { useState } from "react";
import { Crown, Menu, X, Eye, Search } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  ["Work", "#projects"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Skills", "#skills"],
  ["Achievements", "#achievements"],
  ["Contact", "#contact"],
];

export function Header({ onCrownClick, onRecruiterMode }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-navy-900/60 bg-navy-900/80 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <button
          onClick={onCrownClick}
          className="flex items-center gap-3 focus-ring"
          aria-label="Open fun facts"
        >
          <Crown className="w-6 h-6" aria-hidden="true" />
          <span className="font-display font-black tracking-editorial text-sm md:text-base uppercase">
            Lamiya Rampurawala
          </span>
        </button>

        <nav className="hidden md:flex gap-4 items-center text-xs uppercase tracking-widest" aria-label="Primary">
          {NAV.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="hover:text-navy-900 hover:bg-white px-3 py-1 rounded-full transition focus-ring"
            >
              {label}
            </a>
          ))}
          <button
            onClick={onRecruiterMode}
            className="ml-2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-burgundy hover:bg-burgundy-dark transition text-white text-xs font-semibold tracking-widest focus-ring"
            aria-label="Open recruiter mode"
          >
            <Eye className="w-3.5 h-3.5" />
            30-sec tour
          </button>
          <ThemeToggle />
          <button
            onClick={() => {
              const ev = new KeyboardEvent("keydown", { key: "k", metaKey: true });
              document.dispatchEvent(ev);
            }}
            className="hidden lg:inline-flex items-center gap-1 px-2 py-1 rounded-full border border-white/20 hover:bg-white/10 transition text-xs focus-ring"
            aria-label="Open command palette"
            title="Command palette (⌘K)"
          >
            <Search className="w-3 h-3" />
            <span className="font-mono">⌘K</span>
          </button>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 focus-ring"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-navy-900/95">
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-3 text-sm uppercase tracking-widest">
            {NAV.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="py-2 border-b border-white/5"
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onRecruiterMode?.();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-burgundy text-white font-semibold"
            >
              <Eye className="w-4 h-4" />
              30-second tour
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
