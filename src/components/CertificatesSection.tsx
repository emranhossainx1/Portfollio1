"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Award, X, Maximize2 } from "lucide-react";
import { CERTIFICATES, type CredentialAssetItem as CertItem } from "@/data/portfolioData";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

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
  const [items, setItems] = useState<CertItem[]>(CERTIFICATES);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    supabase
      .from("certificates")
      .select("id, title, issuer, image_url")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data && data.length > 0) {
          const remote: CertItem[] = data.map((d, i) => ({
            id: 1000 + i,
            src: d.image_url,
            title: d.title,
            issuer: d.issuer,
          }));
          setItems([...remote, ...CERTIFICATES]);
        }
      });
  }, []);

  const mid = Math.ceil(items.length / 2);
  const row1 = items.slice(0, mid);
  const row2 = items.slice(mid);

  return (
    <section id="certificates" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        {/* Top Accent Bar */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-10 h-1 rounded-full bg-gradient-to-r from-emerald-600 to-cyan-600" />
          <span className="text-xs font-mono text-emerald-700 tracking-wider uppercase flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            {items.length} Verified Certificates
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
          <CertificateMarqueeRow items={row1} duration="65s" onSelect={setSelected} />
          <CertificateMarqueeRow items={row2} reverse duration="70s" onSelect={setSelected} />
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
