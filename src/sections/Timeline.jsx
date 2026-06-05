import React from "react";
import { motion } from "framer-motion";
import { Clock, BookOpen, Briefcase, GraduationCap, Users, Award } from "lucide-react";
import { COLORS } from "../theme";
import { TIMELINE } from "../data/experience";

const KIND_ICONS = {
  education: GraduationCap,
  work: Briefcase,
  leadership: Users,
  publication: BookOpen,
  milestone: Award,
};

export function Timeline() {
  return (
    <section id="timeline" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              IN CHRONOLOGY
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
              <Clock className="w-9 h-9" />
              The arc.
            </h2>
          </div>
          <p className="text-white/70 text-sm max-w-md">
            Mumbai built it. Sacramento sharpened it. Next: the team that ships it weekly.
          </p>
        </div>

        <ol className="relative border-l-2 border-burgundy/60 ml-3 md:ml-6 space-y-6">
          {TIMELINE.map((ev, i) => {
            const Icon = KIND_ICONS[ev.kind] || Award;
            return (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="pl-6 relative"
              >
                <span
                  className="absolute -left-[13px] top-1 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: COLORS.burgundy }}
                >
                  <Icon className="w-3.5 h-3.5 text-white" />
                </span>
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <h3 className="text-base font-display font-extrabold">{ev.title}</h3>
                  <span className="text-[11px] opacity-70 font-mono">{ev.date}</span>
                </div>
                <p className="text-sm text-white/80 mt-1 leading-relaxed">{ev.subtitle}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
