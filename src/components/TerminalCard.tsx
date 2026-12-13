"use client";

import { useTerminalTyping } from "@/hooks/useTerminalTyping";

const lineColors: Record<string, string> = {
  command: "text-emerald-400",
  output: "text-slate-400",
  success: "text-cyan-400",
  info: "text-violet-400",
};

export default function TerminalCard() {
  const { lines, currentTypingText, currentTypingType, isTyping } = useTerminalTyping(40);

  return (
    <div className="glass-card p-4 md:p-5 font-mono text-xs md:text-sm max-h-[280px] overflow-hidden">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-700/50">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        </div>
        <span className="text-slate-500 text-[10px]">emran@kali:~/security-ops</span>
      </div>

      {/* Lines */}
      <div className="space-y-0.5">
        {lines.map((line, i) => (
          <div key={i} className={`${lineColors[line.type]} leading-relaxed`}>
            {line.text || "\u00A0"}
          </div>
        ))}

        {/* Currently typing line */}
        {isTyping && (
          <div className={`${lineColors[currentTypingType]} leading-relaxed`}>
            {currentTypingText}
            <span className="terminal-cursor text-emerald-400">▌</span>
          </div>
        )}
      </div>
    </div>
  );
}
