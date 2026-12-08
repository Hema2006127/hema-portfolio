"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Cpu, Globe, Hammer, Monitor, Smartphone } from "lucide-react";
import { Project } from "./data/projectsData";

const kindIcon = { desktop: Monitor, web: Globe, mobile: Smartphone, embedded: Cpu };

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const Icon = kindIcon[project.kind];
  const isMobile = project.screens === "phone";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      onClick={() => onOpen(project)}
      className={`group relative flex flex-col cursor-pointer rounded-[2rem] overflow-hidden bg-slate-900/40 border border-white/5 hover:border-blue-500/40 transition-colors duration-500 ${
        project.wide ? "lg:col-span-2" : ""
      }`}
    >
      {/* Image */}
      <div
        className="relative h-56 md:h-64 overflow-hidden bg-[#0B1220]"
      >
        {isMobile ? (
          <div className="absolute inset-0 flex items-end justify-center gap-4 pt-8 bg-gradient-to-br from-blue-600/20 via-[#0B1220] to-indigo-900/30">
            {project.gallery.slice(0, 3).map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${project.title} screen ${i + 1}`}
                loading="lazy"
                className={`w-[28%] rounded-t-2xl border-[5px] border-b-0 border-slate-800 object-cover object-top shadow-2xl transition-transform duration-700 group-hover:-translate-y-2 ${
                  i === 1 ? "h-[92%]" : "h-[78%] opacity-80"
                }`}
              />
            ))}
          </div>
        ) : (
          <img
            src={project.cover}
            alt={project.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-80" />

        <div className="absolute top-5 left-5 right-16 flex flex-wrap items-center gap-2">
          {project.badge && (
            <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest shadow-lg">
              {project.badge}
            </span>
          )}
          {project.links?.live && project.status === "completed" ? (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/90 text-white text-[10px] font-black uppercase tracking-widest shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live
            </span>
          ) : project.status === "completed" ? (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-emerald-400/30 text-emerald-300 text-[10px] font-black uppercase tracking-widest shadow-lg">
              <CheckCircle2 size={12} /> Completed
            </span>
          ) : null}
          {project.status === "in-progress" && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-amber-400/30 text-amber-300 text-[10px] font-black uppercase tracking-widest shadow-lg">
              <Hammer size={12} /> In Development
            </span>
          )}
        </div>
        <span className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <ArrowUpRight size={18} />
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-7 gap-4">
        <div className="flex items-center gap-2 text-blue-400">
          <Icon size={15} />
          <span className="text-[11px] font-mono uppercase tracking-widest">{project.category}</span>
        </div>

        <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed">{project.tagline}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-blue-500/10 text-blue-300 text-[10px] font-semibold rounded-full border border-blue-500/20"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 5 && (
            <span className="px-3 py-1 text-slate-500 text-[10px] font-semibold">
              +{project.tags.length - 5}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
