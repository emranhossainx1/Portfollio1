"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  number: string;
  title: string;
  className?: string;
}

export default function SectionHeading({ number, title, className = "" }: SectionHeadingProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight flex items-baseline gap-3 ${className}`}
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      <span className="text-emerald-600 font-mono text-lg md:text-xl font-semibold">
        {number} {"//"}
      </span>
      <span className="text-slate-900">{title}</span>
    </motion.h2>
  );
}
