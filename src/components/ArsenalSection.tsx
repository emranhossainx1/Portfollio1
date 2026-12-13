"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import {
  Shield, Wifi, Server, Database, Bug, Globe, Terminal,
  Monitor, Lock, Network, Cpu, FileSearch
} from "lucide-react";

const CATEGORIES = [
  {
    category: "Cybersecurity & Offensive Ops",
    icon: Shield,
    color: "emerald",
    items: [
      "Vulnerability Assessment", "Security Testing", "Risk Analysis",
      "Responsible Reporting", "PortSwigger / Burp Suite", "TryHackMe"
    ],
  },
  {
    category: "Networking & IT Support",
    icon: Network,
    color: "cyan",
    items: [
      "TCP/IP", "DNS", "DHCP", "LAN/WAN", "Network Troubleshooting",
      "Infrastructure Support", "Hardware & OS Troubleshooting"
    ],
  },
  {
    category: "Operating Systems, Database & MIS",
    icon: Database,
    color: "violet",
    items: [
      "Windows & Linux Administration", "SQL & MySQL", "Data Querying & Validation",
      "System Installation & Maintenance", "Microsoft Office (Excel, Outlook, Word)", "MIS & KPI Tracking"
    ],
  },
];

const ALL_SKILLS_ROW1 = [
  "VAPT", "Burp Suite", "TryHackMe", "Nmap", "TCP/IP", "DNS", "DHCP",
  "LAN/WAN", "Linux Admin", "Windows Server", "SQL", "Risk Analysis",
  "Threat Analysis", "PoC Reporting", "Network Monitoring",
];

const ALL_SKILLS_ROW2 = [
  "Wireshark", "Infrastructure Ops", "NOC Operations", "Incident Response",
  "Log Analysis", "Device Config", "MIS Tracking", "KPI Reporting",
  "Hardware Diagnostics", "OS Internals", "Security Automation", "MySQL",
  "Web App Security", "Firewall Config", "Network Troubleshooting",
];

const ICONS_MAP: Record<string, React.ElementType> = {
  "VAPT": Shield, "Burp Suite": Bug, "TryHackMe": Terminal, "Nmap": FileSearch,
  "TCP/IP": Globe, "DNS": Server, "DHCP": Wifi, "LAN/WAN": Network,
  "Linux Admin": Terminal, "Windows Server": Monitor, "SQL": Database,
  "Risk Analysis": Lock, "Threat Analysis": Shield, "PoC Reporting": FileSearch,
  "Network Monitoring": Monitor, "Wireshark": Globe, "Infrastructure Ops": Server,
  "NOC Operations": Cpu, "Incident Response": Shield, "Log Analysis": FileSearch,
  "Device Config": Wifi, "MIS Tracking": Database, "KPI Reporting": Monitor,
  "Hardware Diagnostics": Cpu, "OS Internals": Terminal, "Security Automation": Lock,
  "MySQL": Database, "Web App Security": Globe, "Firewall Config": Shield,
  "Network Troubleshooting": Network,
};

function MarqueeRow({ skills, reverse = false }: { skills: string[]; reverse?: boolean }) {
  const doubled = [...skills, ...skills];
  return (
    <div className="overflow-hidden py-2">
      <div
        className="flex gap-3 marquee-track"
        style={{
          animationDirection: reverse ? "reverse" : "normal",
          width: "max-content",
        }}
      >
        {doubled.map((skill, i) => {
          const Icon = ICONS_MAP[skill] || Shield;
          return (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-slate-200 hover:border-emerald-500/40 transition-all whitespace-nowrap group"
            >
              <Icon className="w-3.5 h-3.5 text-emerald-600/80 group-hover:text-emerald-600 transition-colors" />
              <span className="text-sm text-slate-700 font-medium group-hover:text-emerald-700 transition-colors">
                {skill}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BentoCard({ cat, index }: { cat: typeof CATEGORIES[0]; index: number }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const colorMap: Record<string, { border: string; text: string; bg: string }> = {
    emerald: { border: "border-slate-200 hover:border-emerald-500/40", text: "text-emerald-700", bg: "bg-emerald-500/10" },
    cyan: { border: "border-slate-200 hover:border-cyan-500/40", text: "text-cyan-700", bg: "bg-cyan-500/10" },
    violet: { border: "border-slate-200 hover:border-violet-500/40", text: "text-violet-700", bg: "bg-violet-500/10" },
  };

  const colors = colorMap[cat.color] || colorMap.emerald;
  const Icon = cat.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      className={`relative glass-card p-6 rounded-2xl border ${colors.border} transition-all group overflow-hidden`}
    >
      {/* Radial spotlight */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16,185,129,0.08), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${colors.bg} mb-4`}>
          <Icon className={`w-4 h-4 ${colors.text}`} />
          <span className={`text-xs font-mono font-semibold ${colors.text}`}>
            {cat.category}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {cat.items.map((skill, j) => (
            <span
              key={j}
              className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700 font-medium hover:border-emerald-500/40 hover:text-emerald-700 transition-all cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ArsenalSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="arsenal" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading number="02" title="ARSENAL" />

        <p className="text-slate-600 text-base md:text-lg max-w-2xl mt-4 mb-10">
          Security tools, networking protocols, and system administration technologies
          in my operational toolkit.
        </p>

        {/* Marquee Rows */}
        <div className="mb-12 space-y-2">
          <MarqueeRow skills={ALL_SKILLS_ROW1} />
          <MarqueeRow skills={ALL_SKILLS_ROW2} reverse />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat, i) => (
            <BentoCard key={i} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
