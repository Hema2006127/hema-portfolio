"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, CalendarDays, Maximize2, X } from "lucide-react";
import { Certificate, certificatesData } from "./data/certificatesData";

export default function CertificatesSection() {
  const [open, setOpen] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="certificates" className="relative py-32 px-6 bg-[#020617] scroll-mt-20 overflow-hidden">
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-amber-500/[0.04] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="h-[1px] w-8 bg-blue-500" />
            <span className="text-blue-500 font-bold tracking-[0.3em] uppercase text-xs">Verified Credentials</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white tracking-tighter"
          >
            CERTIFI<span className="text-blue-500">CATES</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certificatesData.map((cert, i) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="group rounded-[2rem] overflow-hidden bg-slate-900/40 border border-white/5 hover:border-blue-500/30 transition-colors duration-500"
            >
              <button
                onClick={() => setOpen(cert)}
                aria-label={`View ${cert.title} certificate`}
                className="relative block w-full aspect-[1.414] overflow-hidden bg-white"
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-[#020617]/0 group-hover:bg-[#020617]/50 transition-colors duration-500 flex items-center justify-center">
                  <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Maximize2 size={14} /> View full size
                  </span>
                </span>
              </button>

              <div className="p-7">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Award size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white tracking-tight">{cert.title}</h3>
                    <p className="text-slate-400 text-sm mt-1">{cert.issuer}</p>
                    <p className="text-slate-500 text-xs mt-1">{cert.program}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-slate-300 text-[11px] font-mono">
                    <CalendarDays size={12} /> {cert.date}
                  </span>
                  {cert.skills.map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              src={open.image}
              alt={`${open.title} certificate`}
              className="max-w-full max-h-[90vh] rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
