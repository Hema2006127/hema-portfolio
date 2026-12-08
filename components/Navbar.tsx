"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { Download } from "lucide-react";
import { useScrollSpy } from "@/hooks/useScrollSpy";

export default function Navbar() {
  const sections = [
    "home",
    "about",
    "projects",
    "skills",
    "education",
    "certificates",
    "services",
    "contact"
  ];

  const activeSection = useScrollSpy(sections);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-[100] transition-all duration-300">
      {/* Progress bar — teal/emerald */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-300 origin-left"
        style={{ scaleX }}
      />

      <div className={`max-w-5xl mx-auto px-6 py-3 transition-all duration-500 ${isScrolled ? "scale-[0.97]" : "scale-100"}`}>
        <nav
          className={`relative flex items-center justify-between px-5 py-2.5 rounded-xl border transition-all duration-500 ${
            isScrolled
              ? "bg-slate-950/50 backdrop-blur-xl border-teal-500/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <Link href="#home" className="relative group flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-teal-500 flex items-center justify-center font-black text-white text-sm group-hover:rotate-12 transition-transform duration-300 shadow-[0_0_14px_rgba(20,184,166,0.5)]">
              I
            </div>
            <span className="text-base font-black tracking-tighter text-white">
              ibrahim<span className="text-teal-400">.</span>DEV
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center bg-slate-900/50 px-1.5 py-1 rounded-full border border-white/5 backdrop-blur-md gap-0.5">
            {sections.map((section) => (
              <Link
                key={section}
                href={`#${section}`}
                className="relative px-3.5 py-1.5 group"
              >
                <span
                  className={`relative z-10 text-[9px] uppercase font-bold tracking-[0.18em] transition-colors duration-300 ${
                    activeSection === section
                      ? "text-white"
                      : "text-slate-500 group-hover:text-slate-300"
                  }`}
                >
                  {section}
                </span>

                {activeSection === section && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-teal-500/10 border border-teal-400/25 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}
          </div>

          <a
            href="/cv.pdf"
            download="Ibrahim-Mohamed-CV.pdf"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-teal-500 hover:text-white transition-colors"
          >
            <Download size={12} /> CV
          </a>
        </nav>
      </div>
    </header>
  );
}