"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { ShieldCheck, X, Maximize2 } from "lucide-react";

interface BadgeItem {
  id: number;
  src: string;
  title: string;
  issuer: string;
}

const BADGES: BadgeItem[] = [
  {
    id: 1,
    src: `/badges/${encodeURIComponent("google-cybersecurity-professional-certificate-v2.png")}`,
    title: "Google Cybersecurity Certificate",
    issuer: "Google / Coursera",
  },
  {
    id: 2,
    src: `/badges/${encodeURIComponent("opswat-introduction-to-critical-infrastructure-protection-icip.png")}`,
    title: "Introduction to Critical Infrastructure Protection (ICIP)",
    issuer: "OPSWAT Academy",
  },
  {
    id: 3,
    src: `/badges/${encodeURIComponent("cybersecurity-fundamentals (1).png")}`,
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
  },
  {
    id: 4,
    src: `/badges/${encodeURIComponent("cybersecurity-fundamentals (2).png")}`,
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
  },
  {
    id: 5,
    src: `/badges/${encodeURIComponent("introduction-to-cybersecurity.png")}`,
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
  },
  {
    id: 6,
    src: `/badges/${encodeURIComponent("networking-basics.png")}`,
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
  },
  {
    id: 7,
    src: `/badges/${encodeURIComponent("securing-api-servers-2-hours.png")}`,
    title: "Securing API Servers",
    issuer: "APIsec University",
  },
  {
    id: 8,
    src: `/badges/${encodeURIComponent("google-prompting-essentials.1.png")}`,
    title: "Google Prompting Essentials",
    issuer: "Google / Coursera",
  },
];

const ROW_1 = BADGES.slice(0, 4);
const ROW_2 = BADGES.slice(4, 8);

function BadgeMarqueeRow({
  items,
  reverse = false,
  duration = "32s",
  onSelect,
}: {
  items: BadgeItem[];
  reverse?: boolean;
  duration?: string;
  onSelect: (item: BadgeItem) => void;
}) {
  // Repeat enough times so the track fills wide viewports seamlessly
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden py-2">
      <div
        className="flex gap-5 marquee-track"
        style={{
          animationDirection: reverse ? "reverse" : "normal",
          animationDuration: duration,
          width: "max-content",
        }}
      >
        {repeated.map((badge, i) => (
          <button
            key={`${badge.id}-${i}`}
            type="button"
            onClick={() => onSelect(badge)}
            className="group relative w-[220px] sm:w-[250px] md:w-[270px] shrink-0 rounded-2xl bg-white/90 border border-slate-200 hover:border-cyan-500/45 p-4 transition-all duration-300 shadow-[0_6px_22px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_30px_rgba(8,145,178,0.12)] text-center"
          >
            {/* Badge Image Container */}
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100/90 border border-slate-200/80 flex items-center justify-center p-4">
              <Image
                src={badge.src}
                alt={badge.title}
                width={220}
                height={165}
                unoptimized
                className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_4px_12px_rgba(15,23,42,0.12)]"
              />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white/95 border border-cyan-500/30 text-cyan-700 shadow-sm">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Title & Issuer */}
            <div className="mt-3 px-1">
              <h3 className="text-xs md:text-sm font-semibold text-slate-900 group-hover:text-cyan-700 transition-colors truncate">
                {badge.title}
              </h3>
              <p className="text-[11px] font-mono text-slate-500 mt-0.5 truncate">
                {badge.issuer}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function BadgesSection() {
  const [selected, setSelected] = useState<BadgeItem | null>(null);

  return (
    <section id="badges" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        {/* Top Accent Bar */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-1 rounded-full bg-gradient-to-r from-cyan-600 to-violet-600" />
          <span className="text-xs font-mono text-cyan-700 tracking-wider uppercase flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            {BADGES.length} Digital Badges
          </span>
        </div>

        <SectionHeading number="06" title="BADGES" />
        <p className="text-slate-600 text-base md:text-lg max-w-2xl mt-4">
          Verified digital badges earned across Google, Cisco, IBM, and OPSWAT security
          programs. Click any badge to view details.
        </p>
      </div>

      {/* Dual-Row Marquee with Edge Fades */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />

        <div className="space-y-4">
          <BadgeMarqueeRow items={ROW_1} duration="34s" onSelect={setSelected} />
          <BadgeMarqueeRow items={ROW_2} reverse duration="38s" onSelect={setSelected} />
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 rounded-2xl border border-cyan-500/30 max-w-md w-full text-center bg-white"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-cyan-700 tracking-wider">
                  VERIFIED DIGITAL BADGE
                </span>
                <button
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="rounded-xl bg-slate-100 border border-slate-200 p-6 mb-4 flex items-center justify-center">
                <Image
                  src={selected.src}
                  alt={selected.title}
                  width={400}
                  height={300}
                  unoptimized
                  className="max-h-64 w-auto object-contain drop-shadow-[0_6px_18px_rgba(15,23,42,0.12)]"
                />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{selected.title}</h3>
              <p className="text-sm font-mono text-slate-500 mt-1">{selected.issuer}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
