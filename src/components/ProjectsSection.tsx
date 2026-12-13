"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { ExternalLink, X, Terminal, Shield, Wifi, Gamepad2 } from "lucide-react";

const PROJECTS = [
  {
    title: "Enterprise VAPT Scanner",
    tag: "Cybersecurity Automation",
    description:
      "Automated vulnerability assessment system built for comprehensive enterprise security testing, risk scoring, and audit reporting.",
    tech: ["Python", "Vulnerability Assessment", "Security Automation", "Reporting"],
    icon: Shield,
    color: "emerald",
  },
  {
    title: "Intelligent Port Scanner",
    tag: "Network Reconnaissance",
    description:
      "High-speed network scanning utility engineered to identify open ports, fingerprint active services, and detect exposed attack surfaces.",
    tech: ["TCP/IP", "Socket Programming", "Network Security", "Linux"],
    icon: Wifi,
    color: "cyan",
  },
  {
    title: "Desktop Diagnostics",
    tag: "System Telemetry & Security",
    description:
      "System utility for real-time monitoring of device health, performance logs, hardware diagnostics, and local security risk detection.",
    tech: ["OS Internals", "Windows/Linux", "Log Analysis", "Diagnostics"],
    icon: Terminal,
    color: "violet",
  },
  {
    title: "GamifyCode",
    tag: "Interactive EdTech Web App",
    description:
      "Gamified web application designed to teach children programming logic and problem-solving through interactive coding challenges.",
    tech: ["Full-Stack Web", "Interactive UI", "Gamification"],
    icon: Gamepad2,
    color: "emerald",
  },
];

const colorMap: Record<string, { border: string; text: string; bg: string; iconBg: string }> = {
  emerald: {
    border: "border-slate-200 hover:border-emerald-500/40",
    text: "text-emerald-700",
    bg: "bg-emerald-500/10",
    iconBg: "bg-emerald-500/10",
  },
  cyan: {
    border: "border-slate-200 hover:border-cyan-500/40",
    text: "text-cyan-700",
    bg: "bg-cyan-500/10",
    iconBg: "bg-cyan-500/10",
  },
  violet: {
    border: "border-slate-200 hover:border-violet-500/40",
    text: "text-violet-700",
    bg: "bg-violet-500/10",
    iconBg: "bg-violet-500/10",
  },
};

function ProjectCard({ project, index, onClick }: { project: typeof PROJECTS[0]; index: number; onClick: () => void }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const colors = colorMap[project.color] || colorMap.emerald;
  const Icon = project.icon;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, rotateY: 2, rotateX: -2 }}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`relative glass-card p-6 rounded-2xl border ${colors.border} transition-all cursor-pointer group scanline overflow-hidden`}
      style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
    >
      {/* Radial spotlight on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(250px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16,185,129,0.08), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${colors.iconBg}`}>
            <Icon className={`w-6 h-6 ${colors.text}`} />
          </div>
          <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
        </div>

        <span className={`inline-block text-xs font-mono ${colors.text} mb-2`}>{project.tag}</span>
        <h3 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t, j) => (
            <span
              key={j}
              className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] text-slate-600 font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: typeof PROJECTS[0]; onClose: () => void }) {
  const colors = colorMap[project.color] || colorMap.emerald;
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card p-8 rounded-2xl border border-emerald-500/25 max-w-lg w-full max-h-[90vh] overflow-y-auto bg-white"
      >
        <div className="flex items-start justify-between mb-6">
          <div className={`p-3 rounded-xl ${colors.iconBg}`}>
            <Icon className={`w-8 h-8 ${colors.text}`} />
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <span className={`inline-block text-xs font-mono ${colors.text} mb-2`}>{project.tag}</span>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
        <p className="text-slate-600 leading-relaxed mb-6">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t, j) => (
            <span
              key={j}
              className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700 font-mono"
            >
              {t}
            </span>
          ))}
        </div>

        {/* CLI Preview */}
        <div className="bg-slate-900 p-4 rounded-xl font-mono text-xs border border-slate-800">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-700/50">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/70" />
              <span className="w-2 h-2 rounded-full bg-yellow-500/70" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/70" />
            </div>
            <span className="text-slate-400 text-[10px]">project-preview</span>
          </div>
          <div className="space-y-1">
            <div className="text-emerald-400">$ cat architecture.md</div>
            <div className="text-slate-400">├── src/</div>
            <div className="text-slate-400">│   ├── scanner/</div>
            <div className="text-slate-400">│   ├── reporter/</div>
            <div className="text-slate-400">│   └── config/</div>
            <div className="text-cyan-400">[+] Build: SUCCESS</div>
            <div className="text-cyan-400">[+] Tests: ALL PASSING</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading number="03" title="PROJECTS" />
        <p className="text-slate-600 text-base md:text-lg max-w-2xl mt-4 mb-12">
          Security tools and engineering solutions built for real-world operations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={i}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
