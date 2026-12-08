"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Github, Lightbulb, X } from "lucide-react";
import { Project } from "./data/projectsData";

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [active, setActive] = useState(0);
  const images = project.gallery;
  const isMobile = project.screens === "phone";

  const prev = () => setActive((i) => (i - 1 + images.length) % images.length);
  const next = () => setActive((i) => (i + 1) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + images.length) % images.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, images.length]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ type: "spring", damping: 26, stiffness: 260 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-[2rem] bg-[#0B1220] border border-white/10 shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white transition-colors"
        >
          <X size={18} />
        </button>

        <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          {/* Gallery */}
          <div className="p-6 md:p-8 lg:border-r border-white/5 bg-[#070d19]">
            <div
              className={`relative rounded-2xl overflow-hidden flex items-center justify-center bg-gradient-to-br from-blue-600/10 to-indigo-900/20 ${
                isMobile ? "h-[520px]" : "aspect-[16/10]"
              }`}
            >
              {isMobile ? (
                <div className="relative w-[240px] h-[490px] bg-black rounded-[2.6rem] border-[7px] border-slate-800 shadow-2xl overflow-hidden">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-800 rounded-b-xl z-10" />
                  <img src={images[active]} alt={`${project.title} screen ${active + 1}`} className="w-full h-full object-cover object-top" />
                </div>
              ) : (
                <img src={images[active]} alt={`${project.title} screenshot ${active + 1}`} className="w-full h-full object-contain" />
              )}

              {images.length > 1 && (
                <>
                  <button onClick={prev} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-blue-600 text-white flex items-center justify-center transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={next} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-blue-600 text-white flex items-center justify-center transition-colors">
                    <ChevronRight size={20} />
                  </button>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/60 text-[11px] font-mono text-slate-300">
                    {active + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {images.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setActive(i)}
                    aria-label={`Show image ${i + 1}`}
                    className={`shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                      i === active ? "border-blue-500 opacity-100" : "border-transparent opacity-50 hover:opacity-90"
                    } ${isMobile ? "w-14 h-24" : "w-24 h-16"}`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6 md:p-10 flex flex-col gap-7">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-blue-400">{project.category}</span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    project.status === "completed"
                      ? "text-emerald-300 border-emerald-400/30 bg-emerald-500/10"
                      : "text-amber-300 border-amber-400/30 bg-amber-500/10"
                  }`}
                >
                  {project.status === "completed" ? "Completed" : "In Development"}
                </span>
              </div>
              <h3 className="mt-2 text-3xl md:text-4xl font-black text-white tracking-tight pr-10">{project.title}</h3>
              <p className="mt-2 text-slate-400">{project.tagline}</p>
            </div>

            <div className="p-5 rounded-2xl bg-blue-500/5 border border-blue-500/15">
              <div className="flex items-center gap-2 mb-2 text-blue-300">
                <Lightbulb size={16} />
                <span className="text-xs font-black uppercase tracking-widest">The Idea</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{project.idea}</p>
            </div>

            {project.highlights && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.highlights.map((h) => (
                  <div key={h.label} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <div className="text-xl font-black text-white">{h.value}</div>
                    <div className="text-[9px] uppercase tracking-wide text-slate-500 font-bold mt-1 leading-tight">{h.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Key Features</h4>
              <ul className="space-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-blue-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-blue-500/10 text-blue-300 text-xs font-semibold rounded-full border border-blue-500/20">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {(project.links?.live || project.links?.repo || project.links?.more) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {project.links.live && (
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors">
                    Live Demo <ExternalLink size={16} />
                  </a>
                )}
                {project.links.repo && (
                  <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:border-blue-500/40 text-white font-bold text-sm transition-colors">
                    Source Code <Github size={16} />
                  </a>
                )}
                {project.links.more?.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 hover:border-blue-500/40 text-slate-200 font-bold text-sm transition-colors">
                    {l.label} <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
