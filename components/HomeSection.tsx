"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Code2,
  Download,
  FolderGit2,
  Github,
  Layers,
  Linkedin,
  MapPin,
  Smartphone,
  Sparkles,
} from "lucide-react";

const stats = [
  { icon: FolderGit2, value: 7, suffix: "+", label: "Projects Shipped" },
  { icon: BrainCircuit, value: 2, suffix: "", label: "AI & Algorithm Projects" },
  { icon: Award, value: 3, suffix: "", label: "Certificates" },
  { icon: Layers, value: 4, suffix: "", label: "Tech Domains" },
];

const floatingBadges = [
  { icon: BrainCircuit, title: "AI Engineer", sub: "Computer Vision · ML", className: "-left-6 md:-left-16 top-10", delay: 0 },
  { icon: Smartphone, title: "Flutter", sub: "Cross-platform apps", className: "-right-4 md:-right-12 top-1/2", delay: 1.2 },
  { icon: Code2, title: "Python", sub: "Automation & tools", className: "-left-4 md:-left-10 bottom-36", delay: 2.4 },
];

function Counter({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let frame = 0;
    const total = 40;
    const id = setInterval(() => {
      frame += 1;
      setN(Math.round((to * frame) / total));
      if (frame >= total) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [to]);
  return <>{n}</>;
}

export default function HomeSection() {
  // subtle 3D tilt on the portrait card
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(useSpring(y, { stiffness: 120, damping: 20 }), [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(useSpring(x, { stiffness: 120, damping: 20 }), [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-32 pb-16 px-6 lg:px-12 bg-[#020617] overflow-hidden">
      {/* Background: grid + glows */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_40%,transparent_100%)]"
      />
      <div aria-hidden className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[140px]" />
      <div aria-hidden className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-10 items-center">
        {/* ---------- TEXT ---------- */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-slate-900/70 border border-white/10 backdrop-blur-md mb-8">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 text-[10px] font-black uppercase tracking-widest">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-teal-400" />
              </span>
              Open to work
            </span>
            <span className="text-xs text-slate-400">AI roles · Freelance projects</span>
          </div>

          <p className="text-slate-400 text-lg mb-2 font-medium">Hi, I&apos;m</p>
          <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[0.95] mb-6">
            Ibrahim{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-blue-500">
              Mohamed
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-7">
            <span className="flex items-center gap-2 text-xl md:text-2xl font-bold text-white">
              <Sparkles size={22} className="text-cyan-400" />
              AI Engineer
            </span>
            <span className="text-slate-600 text-xl">/</span>
            <TypeAnimation
              sequence={[
                "Computer Vision Developer", 2200,
                "Flutter Developer", 2200,
                "Python Developer", 2200,
                "Full-Stack Builder", 2200,
              ]}
              wrapper="span"
              speed={55}
              repeat={Infinity}
              className="text-xl md:text-2xl font-mono text-cyan-300/90"
            />
          </div>

          <p className="text-slate-400 text-base md:text-lg mb-10 max-w-xl leading-relaxed">
            I build <span className="text-slate-100 font-medium">AI-powered software</span>: computer-vision
            systems, smart algorithms, <span className="text-slate-100 font-medium">Flutter apps</span> and{" "}
            <span className="text-slate-100 font-medium">full-stack platforms</span>. Real products that solve
            real problems, engineered with clean architecture.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="#contact"
              className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-teal-400 to-cyan-400 shadow-[0_10px_40px_-10px_rgba(45,212,191,0.6)] hover:shadow-[0_10px_50px_-8px_rgba(45,212,191,0.8)] transition-shadow overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative">Hire Me</span>
              <ArrowRight size={17} className="relative group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="/cv.pdf"
              download="Ibrahim-Mohamed-CV.pdf"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.07] transition-all backdrop-blur-sm"
            >
              <Download size={17} className="text-cyan-400" /> Download CV
            </a>
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-slate-300 hover:text-white transition-colors"
            >
              View Projects <ArrowRight size={16} />
            </Link>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {[
              { href: "https://github.com/Hema2006127", icon: Github, label: "GitHub" },
              { href: "https://www.linkedin.com/in/ibrahim-mohamed-702006127/", icon: Linkedin, label: "LinkedIn" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-11 h-11 rounded-xl flex items-center justify-center bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
              >
                <Icon size={19} />
              </a>
            ))}
            <span className="h-6 w-px bg-white/10 mx-1" />
            <span className="flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin size={15} className="text-teal-400" /> Egypt · Remote friendly
            </span>
          </div>
        </motion.div>

        {/* ---------- PORTRAIT ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          className="order-1 lg:order-2 flex justify-center [perspective:1200px]"
        >
          <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative w-[290px] sm:w-[340px] xl:w-[380px]">
            {/* rotating ring */}
            <div aria-hidden className="absolute -inset-10 rounded-full border border-dashed border-cyan-400/15 animate-[spin_40s_linear_infinite]" />
            <div aria-hidden className="absolute -inset-4 rounded-[2.75rem] bg-gradient-to-br from-teal-400/30 via-cyan-500/10 to-blue-600/30 blur-2xl" />

            {/* card with gradient border */}
            <div className="relative p-[2px] rounded-[2.5rem] bg-gradient-to-br from-teal-300 via-cyan-500/40 to-blue-600">
              <div className="relative aspect-[4/5] rounded-[2.4rem] overflow-hidden bg-slate-900">
                <Image
                  src="/profile.jpg"
                  alt="Ibrahim Mohamed"
                  fill
                  priority
                  sizes="(max-width: 640px) 290px, 380px"
                  className="object-cover object-[50%_30%] scale-[1.35]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/10 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6" style={{ transform: "translateZ(40px)" }}>
                  <p className="text-white font-black text-xl tracking-tight">Ibrahim Mohamed</p>
                  <p className="text-cyan-300 text-sm font-medium">AI Engineer · Software Developer</p>
                </div>
              </div>
            </div>

            {/* floating badges */}
            {floatingBadges.map(({ icon: Icon, title, sub, className, delay }) => (
              <motion.div
                key={title}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
                style={{ transform: "translateZ(60px)" }}
                className={`absolute ${className} hidden sm:flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl bg-slate-900/85 border border-white/10 backdrop-blur-xl shadow-2xl`}
              >
                <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-slate-950">
                  <Icon size={18} />
                </span>
                <span>
                  <span className="block text-white text-sm font-bold leading-tight">{title}</span>
                  <span className="block text-slate-400 text-[11px] leading-tight">{sub}</span>
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ---------- STATS ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20"
      >
        {stats.map(({ icon: Icon, value, suffix, label }) => (
          <div
            key={label}
            className="group flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-5 rounded-2xl bg-slate-900/40 border border-white/[0.06] hover:border-cyan-400/30 backdrop-blur-md transition-colors"
          >
            <span className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400/15 to-blue-500/15 border border-cyan-400/20 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
              <Icon size={22} />
            </span>
            <span>
              <span className="block text-3xl font-black text-white leading-none">
                <Counter to={value} />
                {suffix}
              </span>
              <span className="block mt-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 leading-snug">{label}</span>
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
