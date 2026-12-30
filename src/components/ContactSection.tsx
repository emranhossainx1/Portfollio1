"use client";

import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import SectionHeading from "./SectionHeading";
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle2, Copy,
  ExternalLink, Link2, Globe
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const INQUIRY_TYPES = [
  "VAPT Audit",
  "Network Infrastructure",
  "Consultation",
  "Hiring",
];

export default function ContactSection() {
  const [copied, setCopied] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiry: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const copyToClipboard = useCallback((text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.from("contact_messages").insert({
        name: formData.name,
        email: formData.email,
        inquiry_type: formData.inquiry,
        message: formData.message,
      });
    } else {
      await new Promise((r) => setTimeout(r, 1200));
    }

    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: "", email: "", inquiry: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeading number="07" title="CONTACT" />
        <p className="text-slate-600 text-base md:text-lg max-w-2xl mt-4 mb-12">
          Ready to discuss security assessments, infrastructure projects, or collaboration opportunities.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left — Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <h3 className="text-sm font-mono text-emerald-700 tracking-wider mb-6">
              ENCRYPTED CHANNELS
            </h3>

            {/* Email */}
            <button
              onClick={() => copyToClipboard("emranhossainx01@gmail.com", "email")}
              className="w-full glass-card p-4 rounded-xl border border-slate-200 hover:border-emerald-500/40 transition-all flex items-center justify-between group text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/10">
                  <Mail className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono">EMAIL</p>
                  <p className="text-sm text-slate-900 font-medium">emranhossainx01@gmail.com</p>
                </div>
              </div>
              {copied === "email" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
              )}
            </button>

            {/* Phone */}
            <button
              onClick={() => copyToClipboard("+8801758242100", "phone")}
              className="w-full glass-card p-4 rounded-xl border border-slate-200 hover:border-cyan-500/40 transition-all flex items-center justify-between group text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-cyan-500/10">
                  <Phone className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono">PHONE</p>
                  <p className="text-sm text-slate-900 font-medium">+880 1758 242100</p>
                </div>
              </div>
              {copied === "phone" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 transition-colors" />
              )}
            </button>

            {/* Location */}
            <div className="glass-card p-4 rounded-xl border border-slate-200 flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-violet-500/10">
                <MapPin className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-mono">LOCATION</p>
                <p className="text-sm text-slate-900 font-medium">Rajshahi, Bangladesh</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5 text-xs font-mono text-slate-500">
                <Clock className="w-3 h-3" />
                UTC+6
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-3 pt-2">
              {[
                { icon: Link2, label: "LinkedIn", href: "https://www.linkedin.com/in/emranhossainx1/", color: "hover:text-blue-600 hover:border-blue-500/40" },
                { icon: Globe, label: "GitHub", href: "https://github.com/emranhossainx1", color: "hover:text-slate-900 hover:border-slate-400" },
                { icon: ExternalLink, label: "TryHackMe", href: "https://tryhackme.com/p/3mr4n", color: "hover:text-emerald-700 hover:border-emerald-500/40" },
              ].map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-slate-200 text-sm text-slate-600 ${color} transition-all`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 rounded-2xl border border-slate-200 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-500">NAME</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none neon-focus transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-500">EMAIL</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none neon-focus transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-500">INQUIRY TYPE</label>
                <select
                  required
                  value={formData.inquiry}
                  onChange={(e) => setFormData({ ...formData, inquiry: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none neon-focus transition-all appearance-none cursor-pointer"
                >
                  <option value="" className="bg-white text-slate-500">
                    Select inquiry type
                  </option>
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-500">MESSAGE</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none neon-focus transition-all resize-none"
                  placeholder="Describe your project or inquiry..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={sending || sent}
                className="relative w-full px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-500 shadow-[0_8px_20px_rgba(5,150,105,0.2)] transition-all disabled:opacity-60 overflow-hidden"
              >
                {/* Progress bar animation */}
                {sending && (
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.8, ease: "easeInOut" }}
                    className="absolute left-0 top-0 h-full bg-emerald-400/30 rounded-xl"
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {sent ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Transmission Complete
                    </>
                  ) : sending ? (
                    "Transmitting..."
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Transmit Message
                    </>
                  )}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
