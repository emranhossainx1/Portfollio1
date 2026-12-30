"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Shield,
  ArrowDown,
  Download,
  Copy,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useState, useCallback, useEffect } from "react";
import CyberWorldBackdrop from "./CyberWorldBackdrop";

const ROLES = [
  "Network Operations Center Engineer",
  "Security Researcher",
  "Network & Infrastructure Engineer",
  "Junior Cybersecurity Engineer",
];

const TOP_METRICS = [
  { label: "Global Rank", prefix: "Top ", target: 1, suffix: "%", sub: "TryHackMe & PortSwigger", accent: "text-emerald-600" },
  { label: "Industry Roles", prefix: "", target: 4, suffix: "", sub: "NOC & Cybersecurity", accent: "text-cyan-600" },
  { label: "Tools Built", prefix: "", target: 4, suffix: "+", sub: "VAPT & Scanners", accent: "text-violet-600" },
  { label: "Certifications", prefix: "", target: 34, suffix: "+", sub: "Google, Cisco, IBM", accent: "text-emerald-600" },
];

function AnimatedCounter({ prefix, target, suffix }: { prefix: string; target: number; suffix: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target]);

  return (
    <span>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const currentRole = useTypewriter(ROLES, { typeSpeed: 55, deleteSpeed: 30, pauseMs: 2400 });
  const [copied, setCopied] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  const portraitMoveX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitMoveY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText("emranhossainx01@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-[#F8FAFC]"
    >
      {/* Subtle Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />

      {/* Full-Scale Background Portrait + Cyber World Backdrop */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] xl:w-[58%] flex items-end justify-center lg:justify-end pointer-events-none select-none overflow-hidden">
        <CyberWorldBackdrop />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ x: portraitMoveX, y: portraitMoveY }}
          className="relative z-10 w-[92%] sm:w-[78%] lg:w-[92%] max-w-[780px] flex items-end justify-center lg:mr-4 xl:mr-10"
        >
          <Image
            src="/emran-portrait.png"
            alt="MD. Emran Hossain"
            width={615}
            height={406}
            priority
            className="w-full h-auto max-h-[84vh] object-contain object-bottom opacity-35 sm:opacity-45 lg:opacity-90 drop-shadow-[0_18px_40px_rgba(15,23,42,0.16)]"
          />
        </motion.div>

        {/* Left & bottom readability gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/75 lg:via-[#F8FAFC]/30 to-transparent z-20" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/70 to-transparent z-20" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl space-y-6"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-emerald-500/25 shadow-sm text-xs font-mono text-slate-700">
            <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold text-slate-900">MD. EMRAN HOSSAIN</span>
            <span className="text-slate-300">|</span>
            <span className="text-emerald-700 font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-dot" />
              AVAILABLE FOR OPS
            </span>
          </div>

          {/* Crisp Headline */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Securing{" "}
            <span className="text-emerald-600">Infrastructure</span>
            <br />
            &amp; Hunting{" "}
            <span className="text-emerald-600">Vulnerabilities.</span>
          </h1>

          {/* Role Typewriter + Summary */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-sm sm:text-base font-mono text-slate-700 bg-emerald-50/95 border border-emerald-200 px-3.5 py-1.5 rounded-lg shadow-sm">
              <Terminal className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-semibold text-emerald-800">
                {currentRole}
                <span className="terminal-cursor ml-0.5">|</span>
              </span>
            </div>
            <p className="text-base text-slate-700 max-w-xl leading-relaxed bg-[#F8FAFC]/65 sm:bg-transparent rounded-lg">
              CSE graduate and Networking &amp; Cybersecurity Professional with practical
              experience in IT support, network operations, infrastructure management, and
              vulnerability research. Skilled in troubleshooting, system administration, and
              security testing to ensure secure and reliable IT environments.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() =>
                document.querySelector("#arsenal")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-500 transition-all shadow-[0_8px_20px_rgba(5,150,105,0.22)] active:scale-95"
            >
              Explore Security Arsenal
            </button>
            <a
              href="/Emran_Hossain_Resume.pdf"
              download="Emran_Hossain_Resume.pdf"
              className="px-5 py-3 rounded-xl bg-white/95 border border-slate-200 text-slate-800 font-medium text-sm hover:border-emerald-500/40 hover:text-emerald-700 transition-all shadow-sm flex items-center gap-2 active:scale-95"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <button
              onClick={copyEmail}
              className="px-5 py-3 rounded-xl bg-white/95 border border-slate-200 text-slate-700 font-medium text-sm hover:border-cyan-500/40 hover:text-cyan-700 transition-all shadow-sm flex items-center gap-2 active:scale-95"
            >
              {copied ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              {copied ? "Copied!" : "Copy Email"}
            </button>
          </div>

          {/* 4 Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {TOP_METRICS.map((m, i) => (
              <div
                key={i}
                className="bg-white/95 border border-slate-200 rounded-xl p-3.5 shadow-sm hover:border-emerald-500/40 transition-all"
              >
                <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                  {m.label}
                </div>
                <div className={`text-xl font-bold ${m.accent} mt-0.5`}>
                  <AnimatedCounter prefix={m.prefix} target={m.target} suffix={m.suffix} />
                </div>
                <div className="text-[11px] text-slate-500 truncate mt-0.5">{m.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Prompt */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
        <motion.button
          type="button"
          onClick={() =>
            document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" })
          }
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-emerald-600 transition-colors"
          aria-label="Scroll to experience"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </section>
  );
}
