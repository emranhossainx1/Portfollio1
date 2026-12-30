"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { Building2, Calendar, Briefcase } from "lucide-react";
import { EXPERIENCES, type ExperienceItem } from "@/data/portfolioData";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const colorClasses: Record<string, { dot: string; border: string; glow: string }> = {
  emerald: {
    dot: "bg-emerald-600",
    border: "border-slate-200 hover:border-emerald-500/40",
    glow: "shadow-emerald-500/10",
  },
  cyan: {
    dot: "bg-cyan-600",
    border: "border-slate-200 hover:border-cyan-500/40",
    glow: "shadow-cyan-500/10",
  },
  violet: {
    dot: "bg-violet-600",
    border: "border-slate-200 hover:border-violet-500/40",
    glow: "shadow-violet-500/10",
  },
};

export default function ExperienceSection() {
  const ref = useRef(null);
  const [items, setItems] = useState<ExperienceItem[]>(EXPERIENCES);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    supabase
      .from("experiences")
      .select("id, role, organization, period, employment_type, highlights, is_active")
      .order("sort_order", { ascending: true })
      .then(({ data }) => {
        if (data && data.length > 0) {
          const colors: ("emerald" | "cyan" | "violet")[] = ["emerald", "cyan", "violet"];
          setItems(
            data.map((d, idx) => ({
              id: d.id,
              role: d.role,
              organization: d.organization,
              period: d.period,
              type: d.employment_type,
              highlights: Array.isArray(d.highlights) ? d.highlights : [],
              color: colors[idx % colors.length],
              active: Boolean(d.is_active),
            }))
          );
        }
      });
  }, []);

  return (
    <section id="experience" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeading number="01" title="EXPERIENCE" />
        <p className="text-slate-600 text-base md:text-lg max-w-2xl mt-4 mb-14">
          Professional roles spanning NOC operations, vulnerability research,
          network engineering, and cybersecurity education.
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Spine */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[2px] timeline-spine opacity-50" />

          <div className="space-y-8">
            {items.map((exp, i) => {
              const colors = colorClasses[exp.color] || colorClasses.emerald;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative pl-12 md:pl-20"
                >
                  {/* Timeline Node */}
                  <div className="absolute left-2.5 md:left-6.5 top-6 z-10">
                    <div
                      className={`w-4 h-4 rounded-full ${colors.dot} ring-4 ring-[#F8FAFC] ${
                        exp.active ? "pulse-dot" : ""
                      }`}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`glass-card p-5 md:p-6 rounded-2xl border ${colors.border} transition-all group scanline`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg md:text-xl font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-slate-600">
                          <Building2 className="w-3.5 h-3.5 text-slate-500" />
                          <span>{exp.organization}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-0.5 rounded-full ${
                          exp.active
                            ? "text-emerald-700 bg-emerald-500/10 border border-emerald-500/25"
                            : "text-slate-600 bg-slate-100 border border-slate-200"
                        }`}>
                          <Briefcase className="w-3 h-3" />
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed">
                          <span className="text-emerald-600 mt-1.5 text-[8px]">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
