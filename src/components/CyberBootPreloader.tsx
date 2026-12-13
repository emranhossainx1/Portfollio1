"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react";

export default function CyberBootPreloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(8px)",
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#F8FAFC] pointer-events-none select-none"
        >
          {/* Subtle cyber grid */}
          <div className="absolute inset-0 cyber-grid opacity-50" />

          {/* Pulsing core glow */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 0.35 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute w-72 h-72 rounded-full bg-emerald-400/30 blur-[90px]"
          />

          <div className="relative z-10 flex flex-col items-center gap-4">
            {/* Animated Shield + Monogram */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl glass border border-emerald-500/30 shadow-[0_12px_40px_rgba(5,150,105,0.18)]"
            >
              <Shield className="w-6 h-6 text-emerald-600" />
              <span className="font-mono text-lg font-bold text-slate-900 tracking-wider">
                {"<EH />"}
              </span>
            </motion.div>

            {/* Progress Sweep Bar */}
            <div className="w-56 h-1 rounded-full bg-slate-200 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-gradient-to-r from-emerald-600 via-cyan-500 to-emerald-500"
              />
            </div>

            {/* Boot Status Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="text-[11px] font-mono tracking-[0.25em] text-emerald-700 uppercase"
            >
              INITIALIZING SECURE_OPS...
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
