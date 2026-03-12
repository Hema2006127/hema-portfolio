"use client";

import { motion, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import SkillProgress from "./SkillProgress";

type Skill = {
  name: string;
  level: number;
};

type Props = {
  category: string;
  skills: Skill[];
  index?: number;
};

export default function SkillCard({ category, skills, index = 0 }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
      viewport={{ once: true }}
      className="relative group cursor-default"
    >
      {/* Outer glow ring */}
      <motion.div
        className="absolute -inset-[1px] rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: "linear-gradient(135deg, rgba(20,184,166,0.3), rgba(16,185,129,0.1), rgba(6,182,212,0.2))",
        }}
      />

      {/* Card body */}
      <div className="relative bg-[#070d1a] rounded-[2rem] border border-white/[0.06] overflow-hidden">

        {/* Dynamic spotlight following mouse */}
        <motion.div
          className="absolute w-64 h-64 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-1/2 -translate-y-1/2 blur-3xl"
          style={{
            left: glowX,
            top: glowY,
            background: "radial-gradient(circle, rgba(20,184,166,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Top shimmer line */}
        <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />

        {/* Animated side accent */}
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full"
          style={{
            background: "linear-gradient(to bottom, transparent, rgba(20,184,166,0.8), transparent)",
          }}
          initial={{ scaleY: 0, opacity: 0 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1, delay: index * 0.15 + 0.4 }}
          viewport={{ once: true }}
        />

        <div className="relative z-10 p-8" style={{ transform: "translateZ(40px)" }}>

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              {/* Animated pulse dot */}
              <div className="relative flex items-center justify-center w-7 h-7">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-20" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500 shadow-[0_0_12px_rgba(20,184,166,0.8)]" />
              </div>
              <h3 className="text-xs font-black text-slate-300 uppercase tracking-[0.35em]">
                {category}
              </h3>
            </div>

            {/* Skill count badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15 + 0.5, type: "spring" }}
              viewport={{ once: true }}
              className="px-2.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-[10px] font-bold tracking-wider"
            >
              {skills.length} skills
            </motion.div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.15 + i * 0.08 + 0.3,
                  ease: [0.23, 1, 0.32, 1],
                  duration: 0.6,
                }}
                viewport={{ once: true }}
                className="group/skill"
              >
                <SkillProgress name={skill.name} level={skill.level} />
              </motion.div>
            ))}
          </div>

          {/* Bottom footer line */}
          <motion.div
            className="mt-8 pt-5 border-t border-white/[0.04] flex items-center justify-between"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: index * 0.15 + 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-[9px] font-mono text-slate-700 uppercase tracking-widest">
              Technical Layer
            </span>
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 h-1 rounded-full bg-teal-500/30"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}