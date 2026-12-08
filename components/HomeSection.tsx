"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, ArrowRight, Download } from "lucide-react";
import AnimatedAvatar from "@/components/AnimatedAvatar";
import Link from "next/link";

export default function HomeSection() {
  const [count, setCount] = useState(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX / rect.width - 0.5);
    y.set(e.clientY / rect.height - 0.5);
  };

  useEffect(() => {
    let start = 0;
    const end = 7;
    const duration = 2000;
    const increment = end / (duration / 16);
    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(counter);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(counter);
  }, []);

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-center pt-20 px-6 lg:px-20 bg-[#020617] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-teal-500/[0.08] blur-[130px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/[0.08] blur-[130px] rounded-full animate-pulse delay-700" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT — IMAGE */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-start group"
        >
          <div className="absolute inset-0 border-2 border-teal-500/10 rounded-full scale-125 animate-[ping_5s_infinite]" />
          <div className="absolute inset-0 border border-emerald-500/15 rounded-full scale-110" />
          <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
            <AnimatedAvatar />
          </div>
        </motion.div>

        {/* RIGHT — TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/5 border border-teal-500/20 text-teal-400 text-xs font-bold tracking-widest uppercase mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            Available for Freelance
          </motion.div>

          {/* Name */}
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4 leading-tight">
            Ibrahim <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400">
              Mohamed<span className="text-teal-400">.</span>
            </span>
          </h1>

          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-slate-700" />
            <TypeAnimation
              sequence={["Flutter Developer", 2000, "Python Developer", 2000, "Full-Stack Builder", 2000]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="text-lg md:text-xl text-slate-400 font-medium font-mono"
            />
          </div>

          <p className="text-slate-400 text-base mb-10 max-w-xl leading-relaxed">
            I build <span className="text-white">Flutter mobile apps</span>,{" "}
            <span className="text-white">Python desktop &amp; AI tools</span> and{" "}
            <span className="text-white">full-stack web platforms</span>: real products that solve real
            problems, built on clean architecture.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Link href="#contact" scroll={true}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-7 py-3.5 bg-teal-600 text-white rounded-2xl font-bold flex items-center gap-2 overflow-hidden shadow-[0_0_20px_rgba(20,184,166,0.3)]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span>Hire Me Now</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>

            <a href="/cv.pdf" download="Ibrahim-Mohamed-CV.pdf">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-7 py-3.5 border border-teal-500/30 hover:border-teal-400 text-teal-300 rounded-2xl font-bold transition-all backdrop-blur-sm"
              >
                <Download size={16} /> Download CV
              </motion.span>
            </a>

            <Link href="#projects" scroll={true}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3.5 border border-slate-800 hover:border-teal-500/30 text-slate-200 rounded-2xl font-bold transition-all backdrop-blur-sm"
              >
                View Projects
              </motion.button>
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            <a
              href="https://github.com/Hema2006127"
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-slate-900/50 border border-white/5 text-slate-500 hover:text-white transition-all hover:border-teal-500/25 hover:-translate-y-1"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/ibrahim-mohamed-702006127/"
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-slate-900/50 border border-white/5 text-slate-500 hover:text-teal-400 transition-all hover:border-teal-500/25 hover:-translate-y-1"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* STATS */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto w-full grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24 p-7 rounded-[2.5rem] border border-teal-500/[0.08] bg-slate-900/20 backdrop-blur-md"
      >
        {[
          { label: "Projects Shipped", value: `${count}+` },
          { label: "Certificates", value: "3" },
          { label: "Platforms · Mobile, Desktop, Web", value: "3" },
          { label: "Graduation Project", value: "Smart Route" },
        ].map((stat, i) => (
          <div key={i} className="text-center lg:text-left space-y-1">
            <h3 className="text-3xl font-black text-white">{stat.value}</h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}