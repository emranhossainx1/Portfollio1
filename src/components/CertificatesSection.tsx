"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Award, X, Maximize2 } from "lucide-react";

interface CertItem {
  id: number;
  src: string;
  title: string;
  issuer: string;
}

const CERTIFICATE_DATA: { file: string; title: string; issuer: string }[] = [
  { file: "Screenshot 2026-11-26 234341.png", title: "Technical Support Fundamentals", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234549.png", title: "Use AI as a Creative or Expert Partner", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234627.png", title: "Speed Up Data Analysis and Presentation Building", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234709.png", title: "Design Prompts for Everyday Work Tasks", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234740.png", title: "Start Writing Prompts like a Pro", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234903.png", title: "Google Prompting Essentials", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235049.png", title: "Google Cybersecurity Professional Certificate", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235139.png", title: "Foundations of Cybersecurity", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235212.png", title: "Play It Safe: Manage Security Risks", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235248.png", title: "Connect and Protect: Networks and Network Security", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235324.png", title: "Tools of the Trade: Linux and SQL", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235357.png", title: "Assets, Threats, and Vulnerabilities", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235438.png", title: "Sound the Alarm: Detection and Response", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235513.png", title: "Automate Cybersecurity Tasks with Python", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235547.png", title: "Put It to Work: Prepare for Cybersecurity Jobs", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-27 000432.png", title: "Cybersecurity Fundamentals", issuer: "IBM SkillsBuild" },
  { file: "Screenshot 2026-11-27 001352.png", title: "Securing API Servers (2 hours)", issuer: "APIsec University" },
  { file: "Screenshot 2026-11-27 001428.png", title: "Networking Basics", issuer: "Cisco Networking Academy" },
  { file: "Screenshot 2026-11-27 001452.png", title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy" },
  { file: "Screenshot 2026-11-27 001557.png", title: "Google Prompting Essentials (Credly)", issuer: "Coursera" },
  { file: "Screenshot 2026-11-27 001750.png", title: "Google Cybersecurity Certificate V2", issuer: "Coursera" },
  { file: "Screenshot 2026-11-27 002338.png", title: "Introduction to Critical Infrastructure Protection (ICIP)", issuer: "OPSWAT Academy" },
  { file: "Screenshot 2026-11-27 002644.png", title: "Linux Terminal for Beginners", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002658.png", title: "Cyber Security Fundamentals in Bangla", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002712.png", title: "Ethical Hacking: File Inclusion", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002723.png", title: "Computer Networks Fundamentals", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002737.png", title: "Linux Command Line", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002749.png", title: "PHP REST API Cybersecurity", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002800.png", title: "Linux Modules", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002822.png", title: "Linux 100: Fundamentals", issuer: "TCM Security" },
  { file: "Screenshot 2026-11-27 002925.png", title: "Cyber Hygiene Training", issuer: "Asia Foundation & SAJIDA" },
  { file: "Screenshot 2026-11-27 002947.png", title: "Fundamentals of Network Defense", issuer: "Securium Academy" },
  { file: "Screenshot 2026-11-27 003004.png", title: "GDPR Compliance: Protecting Data in the Digital Age", issuer: "Business Automation Ltd." },
  { file: "Screenshot 2026-11-27 003030.png", title: "ChatGPT for Cybersecurity", issuer: "Simplilearn SkillUP" },
];

const CERTIFICATES: CertItem[] = CERTIFICATE_DATA.map((item, idx) => ({
  id: idx + 1,
  src: `/certificates/${encodeURIComponent(item.file)}`,
  title: item.title,
  issuer: item.issuer,
}));

const ROW_1 = CERTIFICATES.slice(0, 17);
const ROW_2 = CERTIFICATES.slice(17);

function CertificateMarqueeRow({
  items,
  reverse = false,
  duration = "65s",
  onSelect,
}: {
  items: CertItem[];
  reverse?: boolean;
  duration?: string;
  onSelect: (item: CertItem) => void;
}) {
  const doubled = [...items, ...items];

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
        {doubled.map((cert, i) => (
          <button
            key={`${cert.id}-${i}`}
            type="button"
            onClick={() => onSelect(cert)}
            className="group relative w-[240px] sm:w-[270px] md:w-[300px] shrink-0 rounded-2xl bg-white/90 border border-slate-200 hover:border-emerald-500/45 p-3 transition-all duration-300 shadow-[0_6px_22px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_30px_rgba(5,150,105,0.12)] text-left"
          >
            {/* Image Container */}
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80">
              <Image
                src={cert.src}
                alt={cert.title}
                fill
                sizes="300px"
                unoptimized
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-2.5">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/95 border border-emerald-500/30 text-[10px] font-mono text-emerald-700 shadow-sm">
                  <Maximize2 className="w-3 h-3" />
                  INSPECT
                </span>
              </div>
            </div>

            {/* Title & Issuer */}
            <div className="mt-3 px-1">
              <div className="text-xs md:text-sm font-medium text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                {cert.title}
              </div>
              <div className="text-[11px] font-mono text-slate-500 mt-0.5 truncate">
                {cert.issuer}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CertificatesSection() {
  const [selected, setSelected] = useState<CertItem | null>(null);

  return (
    <section id="certificates" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        {/* Top Accent Bar */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-1 rounded-full bg-gradient-to-r from-emerald-600 to-cyan-600" />
          <span className="text-xs font-mono text-emerald-700 tracking-wider uppercase flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            {CERTIFICATES.length} Verified Certificates
          </span>
        </div>

        <SectionHeading number="05" title="CERTIFICATES" />
        <p className="text-slate-600 text-base md:text-lg max-w-2xl mt-4">
          Continuous upskilling across cybersecurity, networking, cloud operations, and
          technical specializations. Click any certificate to inspect in full resolution.
        </p>
      </div>

      {/* Dual-Row Marquee with Edge Fades */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />

        <div className="space-y-4">
          <CertificateMarqueeRow items={ROW_1} duration="65s" onSelect={setSelected} />
          <CertificateMarqueeRow items={ROW_2} reverse duration="70s" onSelect={setSelected} />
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
              className="glass-card p-4 md:p-6 rounded-2xl border border-emerald-500/30 max-w-4xl w-full bg-white"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-slate-900">
                      {selected.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-500">{selected.issuer}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <Image
                  src={selected.src}
                  alt={selected.title}
                  width={1200}
                  height={800}
                  unoptimized
                  className="w-full max-h-[75vh] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
