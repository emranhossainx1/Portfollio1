"use client";

import { Shield } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200 bg-white/60 py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span className="font-mono text-sm text-slate-700">
              {"<EH />"} — MD. Emran Hossain
            </span>
          </div>

          <div className="text-xs font-mono text-slate-500 flex items-center gap-3">
            <span>© {year} All Rights Reserved</span>
            <span className="text-slate-300">|</span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 pulse-dot" />
              SYS_STATUS: OPERATIONAL
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-600">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors">
              LinkedIn
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors">
              GitHub
            </a>
            <a href="https://tryhackme.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors">
              TryHackMe
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
