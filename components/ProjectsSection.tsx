"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Project, ProjectKind, projectsData } from "./data/projectsData";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const filters: { key: "all" | ProjectKind; label: string }[] = [
  { key: "all", label: "All" },
  { key: "desktop", label: "Desktop & AI" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<"all" | ProjectKind>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = filter === "all" ? projectsData : projectsData.filter((p) => p.kind === filter);
  const count = (key: "all" | ProjectKind) =>
    key === "all" ? projectsData.length : projectsData.filter((p) => p.kind === key).length;

  return (
    <section id="projects" className="relative py-32 bg-[#020617] scroll-mt-20">
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 font-mono text-xs font-bold uppercase tracking-[0.2em]"
          >
            Selected Work
          </motion.span>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
            Featured <span className="text-blue-500">Projects</span>
          </h2>
          <p className="text-slate-400 font-light text-lg max-w-2xl mx-auto">
            Real products I designed and built, from desktop tools and AI to full-stack web platforms and
            mobile apps. Open any project to see the idea behind it.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`relative px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${
                filter === f.key ? "text-white" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {filter === f.key && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.35)]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative">
                {f.label} <span className="opacity-60">({count(f.key)})</span>
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
