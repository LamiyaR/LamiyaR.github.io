import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  User,
  Briefcase,
  GraduationCap,
  Sparkles,
  Award,
  Mail,
  Github,
  Linkedin,
  Eye,
  Sun,
  Moon,
  Download,
  Crown,
  Heart,
  BookText,
  Clock,
  MapPin,
} from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { COLORS } from "../theme";

export function CommandPalette({ onRecruiterMode, onCrown }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const { isDark, toggle } = useTheme();

  // Cmd+K / Ctrl+K to open
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function go(hash) {
    setOpen(false);
    requestAnimationFrame(() => {
      if (hash.startsWith("#")) {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", hash);
      } else if (hash.startsWith("http") || hash.startsWith("mailto") || hash.startsWith("/")) {
        window.location.href = hash;
      }
    });
  }

  // Detect spotted easter egg
  useEffect(() => {
    if (value.toLowerCase().trim() === "spotted") {
      // brief delay so user sees it land
      const t = setTimeout(() => {
        setOpen(false);
        alert(
          "Spotted: a guest with excellent taste.\n\nFun fact — Lamiya wrote her first line of Python at 14, and her first commit message was 'fixed it (i think)'.\n\nXOXO."
        );
        setValue("");
      }, 250);
      return () => clearTimeout(t);
    }
  }, [value]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-[70] grid place-items-start pt-[12vh] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />

          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            className="relative w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: COLORS.paper, color: COLORS.ink }}
          >
            <Command label="Command palette">
              <div className="flex items-center gap-2 px-4 border-b border-black/10">
                <Search className="w-4 h-4 opacity-60" />
                <Command.Input
                  placeholder="Jump anywhere. Try typing 'spotted'..."
                  value={value}
                  onValueChange={setValue}
                  autoFocus
                />
                <span className="text-[10px] font-mono opacity-50 border border-black/20 px-1.5 py-0.5 rounded">ESC</span>
              </div>

              <Command.List>
                <Command.Empty>Nothing matches. Try “projects” or “contact.”</Command.Empty>

                <Command.Group heading="Navigate">
                  <Command.Item onSelect={() => go("#content")}>
                    <Home className="w-4 h-4" /> Home
                  </Command.Item>
                  <Command.Item onSelect={() => go("#projects")}>
                    <BookText className="w-4 h-4" /> Featured projects
                  </Command.Item>
                  <Command.Item onSelect={() => go("#about")}>
                    <User className="w-4 h-4" /> About
                  </Command.Item>
                  <Command.Item onSelect={() => go("#journey")}>
                    <MapPin className="w-4 h-4" /> The route — Mumbai → Sacramento
                  </Command.Item>
                  <Command.Item onSelect={() => go("#timeline")}>
                    <Clock className="w-4 h-4" /> Timeline
                  </Command.Item>
                  <Command.Item onSelect={() => go("#experience")}>
                    <Briefcase className="w-4 h-4" /> Experience & leadership
                  </Command.Item>
                  <Command.Item onSelect={() => go("#education")}>
                    <GraduationCap className="w-4 h-4" /> Education & coursework
                  </Command.Item>
                  <Command.Item onSelect={() => go("#skills")}>
                    <Sparkles className="w-4 h-4" /> Skills
                  </Command.Item>
                  <Command.Item onSelect={() => go("#github")}>
                    <Github className="w-4 h-4" /> GitHub dispatch
                  </Command.Item>
                  <Command.Item onSelect={() => go("#achievements")}>
                    <Award className="w-4 h-4" /> Publications & receipts
                  </Command.Item>
                  <Command.Item onSelect={() => go("#community")}>
                    <Heart className="w-4 h-4" /> Community & service
                  </Command.Item>
                  <Command.Item onSelect={() => go("#contact")}>
                    <Mail className="w-4 h-4" /> Contact
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Modes & actions">
                  <Command.Item
                    onSelect={() => {
                      setOpen(false);
                      onRecruiterMode?.();
                    }}
                  >
                    <Eye className="w-4 h-4" /> Open recruiter mode (30-sec tour)
                  </Command.Item>
                  <Command.Item onSelect={toggle}>
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    Switch to {isDark ? "light" : "dark"} mode
                  </Command.Item>
                  <Command.Item onSelect={() => go("/Final_Resume_Lamiya.pdf")}>
                    <Download className="w-4 h-4" /> Download résumé (PDF)
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      setOpen(false);
                      onCrown?.();
                    }}
                  >
                    <Crown className="w-4 h-4" /> A note from Lamiya
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Reach out">
                  <Command.Item onSelect={() => go("mailto:rampurawallamiya@gmail.com")}>
                    <Mail className="w-4 h-4" /> Email — rampurawallamiya@gmail.com
                  </Command.Item>
                  <Command.Item onSelect={() => go("https://github.com/LamiyaR")}>
                    <Github className="w-4 h-4" /> GitHub — @LamiyaR
                  </Command.Item>
                  <Command.Item onSelect={() => go("https://www.linkedin.com/in/lamiya-rampurawala/")}>
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </Command.Item>
                </Command.Group>
              </Command.List>

              <div className="border-t border-black/10 px-4 py-2 text-[11px] opacity-60 flex items-center justify-between">
                <span>⌘K to open · ESC to close · ↑↓ to move · ↵ to select</span>
                <span className="italic">XOXO</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CommandPaletteHint() {
  // Small floating hint in the corner
  return (
    <button
      onClick={() => {
        const ev = new KeyboardEvent("keydown", { key: "k", metaKey: true });
        document.dispatchEvent(ev);
      }}
      className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 px-3 py-2 rounded-full text-xs bg-white/10 backdrop-blur border border-white/20 hover:bg-white hover:text-navy-900 transition focus-ring"
      aria-label="Open command palette"
    >
      <Search className="w-3.5 h-3.5" />
      <span className="font-mono">⌘K</span>
    </button>
  );
}
