import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BookText, Github, ExternalLink, ArrowRight, FileText, Tag } from "lucide-react";
import { TiltCard } from "../components/TiltCard";
import { Modal } from "../components/Modal";
import { COLORS } from "../theme";
import { PROJECTS, PROJECT_CATEGORIES } from "../data/projects";

function ProjectCard({ project, onOpenDetails }) {
  return (
    <TiltCard light className="text-navy-900 h-full flex flex-col" intensity={5}>
      <div className="flex items-start justify-between gap-4 mb-3">
        <span
          className="px-2 py-1 text-[10px] font-black tracking-widest uppercase rounded"
          style={{ background: "rgba(11,26,58,0.08)", color: COLORS.navy900 }}
        >
          {project.tag}
        </span>
        {project.badge && (
          <span
            className="px-2 py-1 text-[10px] font-extrabold tracking-widest uppercase rounded"
            style={{ background: COLORS.burgundy, color: "#fff" }}
          >
            {project.badge}
          </span>
        )}
      </div>

      <h3 className="text-2xl font-display font-extrabold leading-snug" style={{ color: COLORS.navy900 }}>
        {project.title}
      </h3>
      <p className="text-[12px] uppercase tracking-widest opacity-70 mt-1">
        {project.subtitle}
      </p>

      <button
        onClick={() => onOpenDetails(project.id)}
        className="group mt-4 w-full relative rounded-xl overflow-hidden border border-black/10 focus-ring"
        aria-label={`Open details for ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className="w-full h-48 object-cover bg-cream"
          onError={(e) => {
            // graceful fallback for missing images
            e.currentTarget.style.background = "linear-gradient(135deg, #ede7d3, #f7f7f2)";
            e.currentTarget.style.opacity = "0.4";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-2 right-2 text-white text-xs bg-black/50 px-2 py-1 rounded-full flex items-center gap-1">
          Read the story <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </button>

      <ul className="mt-4 space-y-1.5 text-[14px] flex-grow">
        {project.bullets.slice(0, 3).map((b, i) => (
          <li key={i} className="flex gap-2">
            <span style={{ color: COLORS.burgundy }}>·</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-4 text-[11px] text-navy-900/70">
        {project.stack.slice(0, 6).map((s) => (
          <span key={s} className="font-mono">{s}</span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-black/10 text-sm">
        {project.repo && project.repo !== "#" && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 underline decoration-navy-900/30 underline-offset-4 hover:no-underline"
          >
            <Github className="w-4 h-4" /> Repo <ExternalLink className="w-3 h-3" />
          </a>
        )}
        {project.paper && (
          <a
            href={project.paper}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 underline decoration-burgundy/40 underline-offset-4 hover:no-underline"
            style={{ color: COLORS.burgundy }}
          >
            <FileText className="w-4 h-4" /> Paper <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </TiltCard>
  );
}

export function Projects({ scope = "featured" }) {
  const initial = scope === "featured" ? PROJECTS.filter((p) => p.featured) : PROJECTS;
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState(null);

  const visible = useMemo(() => {
    if (scope === "featured") return initial;
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(filter));
  }, [filter, scope, initial]);

  const openProject = useMemo(
    () => PROJECTS.find((p) => p.id === openId),
    [openId]
  );

  return (
    <section id="projects" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              {scope === "featured" ? "FEATURED · CASE FILES" : "ALL WORK"}
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
              <BookText className="w-9 h-9" />
              {scope === "featured" ? "Case Files" : "Every File on Record"}
            </h2>
          </div>
          {scope === "all" && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {PROJECT_CATEGORIES.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  onClick={() => setFilter(c)}
                  className={`px-3 py-1 rounded-full text-xs tracking-widest uppercase font-semibold border transition focus-ring ${
                    filter === c
                      ? "bg-white text-navy-900 border-white"
                      : "bg-white/5 border-white/20 hover:bg-white/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {scope === "featured" && (
          <p className="text-white/70 text-sm max-w-2xl mb-6">
            Three projects that ship the story: a published medical-imaging pipeline, a real-time computer-vision system, and a community platform with local-LLM moderation.
            <a href="#allprojects" className="ml-2 underline decoration-white/40 underline-offset-4 hover:decoration-white">
              See all six →
            </a>
          </p>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {visible.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <ProjectCard project={p} onOpenDetails={setOpenId} />
            </motion.div>
          ))}
        </div>
      </div>

      <Modal
        open={!!openProject}
        onClose={() => setOpenId(null)}
        title={openProject ? openProject.title : ""}
        wide
      >
        {openProject && (
          <div className="space-y-5">
            <p className="text-[15px] leading-relaxed">
              <strong>The story.</strong> {openProject.story}
            </p>

            <div>
              <h4 className="font-display text-lg font-bold mb-2 flex items-center gap-2">
                <Tag className="w-4 h-4" style={{ color: COLORS.burgundy }} /> Metrics
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {openProject.metrics.map((m, i) => (
                  <div key={i} className="rounded-lg p-3 border border-black/10">
                    <div className="text-2xl font-display font-extrabold" style={{ color: COLORS.burgundy }}>
                      {m.value}
                    </div>
                    <div className="text-[11px] uppercase tracking-widest opacity-70 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display text-lg font-bold mb-2">Highlights</h4>
              <ul className="list-disc list-inside space-y-1 text-[14px]">
                {openProject.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg font-bold mb-2">Stack</h4>
              <div className="flex flex-wrap gap-2">
                {openProject.stack.map((s) => (
                  <span key={s} className="px-2 py-1 rounded text-xs font-mono bg-cream/60 border border-black/5">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-3 border-t border-black/10">
              {openProject.repo && openProject.repo !== "#" && (
                <a href={openProject.repo} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 underline decoration-navy-900/30 underline-offset-4 hover:no-underline">
                  <Github className="w-4 h-4" /> Repository
                </a>
              )}
              {openProject.paper && (
                <a href={openProject.paper} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 underline underline-offset-4" style={{ color: COLORS.burgundy }}>
                  <FileText className="w-4 h-4" /> Paper (DOI)
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
