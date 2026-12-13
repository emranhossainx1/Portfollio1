"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Award, GraduationCap, Trophy, Rocket, BookOpen, Users } from "lucide-react";

const CERTIFICATIONS = [
  {
    title: "Top 1% Global Ranking",
    subtitle: "TryHackMe & PortSwigger Web Security Academy",
    icon: Trophy,
    holographic: true,
  },
  {
    title: "Google Cybersecurity Certificate",
    subtitle: "Google Career Certificates",
    icon: Award,
    holographic: false,
  },
  {
    title: "Google IT Support Professional Certificate",
    subtitle: "Google Career Certificates",
    icon: Award,
    holographic: false,
  },
  {
    title: "Google Prompting Essentials Specialization",
    subtitle: "Google Career Certificates",
    icon: BookOpen,
    holographic: false,
  },
];

const EDUCATION = {
  degree: "B.Sc. in Computer Science & Engineering (CSE)",
  institution: "Varendra University (VU), Rajshahi, Bangladesh",
  period: "Sep 2022 – Sep 2026",
  coursework: [
    "Object-Oriented Programming",
    "Data Structures & Algorithms",
    "Computer Networks",
    "Cryptography & Network Security",
    "Operating Systems",
    "Database Management Systems",
    "Software Engineering",
    "Parallel Processing",
  ],
};

const LEADERSHIP = [
  {
    title: "Team Lead — NASA Space Apps Challenge (2026)",
    description: "Team VU_Sirius: Led a five-member team in developing a NASA data-driven agricultural decision-support solution using Earth observation data.",
    icon: Rocket,
  },
  {
    title: "Team Lead — Blockchain Olympiad (2026)",
    description: "Team Error 404: Contributed to the development of Guardian AI, a blockchain-related project.",
    icon: Trophy,
  },
  {
    title: "Project Contributor — DEIED & YOUReach (2025)",
    description: "Team Udbhob: Participated in StartupCon Rajshahi 2026 and collaborated on the Guardian AI project for the blockchain domain.",
    icon: Users,
  },
];

export default function CredentialsSection() {
  return (
    <section id="credentials" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading number="04" title="CREDENTIALS" />
        <p className="text-slate-600 text-base md:text-lg max-w-2xl mt-4 mb-12">
          Certifications, academic foundation, and leadership in competitive challenges.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Certifications & Ranks */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-mono text-emerald-700 tracking-wider mb-4 flex items-center gap-2">
              <Award className="w-4 h-4" /> CERTIFICATIONS & RANKS
            </h3>
            {CERTIFICATIONS.map((cert, i) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass-card p-4 rounded-xl border ${
                    cert.holographic
                      ? "border-emerald-500/35 hover:border-emerald-500/55"
                      : "border-slate-200 hover:border-slate-300"
                  } transition-all group`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        cert.holographic ? "bg-emerald-500/15" : "bg-slate-100"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          cert.holographic ? "text-emerald-600" : "text-slate-600"
                        }`}
                      />
                    </div>
                    <div>
                      <h4
                        className={`text-sm font-semibold ${
                          cert.holographic
                            ? "holographic"
                            : "text-slate-900 group-hover:text-emerald-700"
                        } transition-colors`}
                      >
                        {cert.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">{cert.subtitle}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h3 className="text-sm font-mono text-cyan-700 tracking-wider mb-4 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> ACADEMIC FOUNDATION
            </h3>
            <div className="glass-card p-6 rounded-xl border border-slate-200 hover:border-cyan-500/40 transition-all h-[calc(100%-2rem)]">
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-slate-900">{EDUCATION.degree}</h4>
                <p className="text-sm text-slate-600 mt-1">{EDUCATION.institution}</p>
                <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-700 bg-cyan-500/10 border border-cyan-500/20">
                  {EDUCATION.period}
                </span>
              </div>

              <h5 className="text-xs font-mono text-slate-500 mb-3 tracking-wider">KEY COURSEWORK</h5>
              <div className="flex flex-wrap gap-2">
                {EDUCATION.coursework.map((course, j) => (
                  <span
                    key={j}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700 font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Leadership & Hackathons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-sm font-mono text-violet-700 tracking-wider mb-4 flex items-center gap-2">
              <Rocket className="w-4 h-4" /> LEADERSHIP & HACKATHONS
            </h3>
            <div className="space-y-4">
              {LEADERSHIP.map((lead, i) => {
                const Icon = lead.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className="glass-card p-4 rounded-xl border border-slate-200 hover:border-violet-500/40 transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-violet-500/10">
                        <Icon className="w-5 h-5 text-violet-600" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900 group-hover:text-violet-700 transition-colors">
                          {lead.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1">{lead.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
