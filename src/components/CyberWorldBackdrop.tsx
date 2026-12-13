"use client";

import { motion } from "framer-motion";

// Stylized dotted continent clusters for a clean cyber-ops world map backdrop
const MAP_DOTS: [number, number][] = [
  // North America
  [14, 24], [18, 22], [22, 20], [26, 22], [30, 24],
  [16, 28], [20, 28], [24, 27], [28, 29], [32, 28],
  [18, 33], [22, 33], [26, 34], [29, 35],
  [21, 38], [24, 39], [27, 40],
  // South America
  [29, 50], [32, 52], [35, 54], [31, 56], [34, 58],
  [37, 58], [33, 63], [35, 66], [33, 71], [32, 76],
  // Europe
  [46, 20], [50, 19], [54, 20], [48, 24], [52, 24], [56, 24],
  [47, 29], [51, 29], [55, 29], [50, 33], [54, 33],
  // Africa
  [47, 41], [51, 40], [55, 41], [59, 43],
  [46, 46], [50, 46], [54, 47], [58, 48],
  [50, 52], [54, 53], [57, 54], [53, 59], [56, 61], [54, 66],
  // Asia
  [61, 21], [65, 20], [69, 21], [73, 22], [77, 23], [81, 25],
  [60, 27], [64, 27], [68, 28], [72, 28], [76, 29], [80, 30], [84, 31],
  [62, 33], [66, 34], [70, 34], [74, 35], [78, 36], [82, 37],
  [65, 40], [69, 41], [73, 42], [77, 43],
  [71, 47], [75, 48], [79, 50],
  // Australia
  [79, 63], [83, 62], [86, 64], [81, 67], [85, 68],
];

const PULSE_NODES: [number, number][] = [
  [24, 28], // North America
  [52, 24], // Europe
  [71, 41], // South Asia (Bangladesh region)
  [79, 35], // East Asia
  [54, 48], // Africa
  [83, 65], // Australia
];

export default function CyberWorldBackdrop() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
      {/* Soft mint/emerald radial aura */}
      <motion.div
        animate={{ opacity: [0.45, 0.75, 0.45], scale: [0.98, 1.05, 0.98] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[640px] h-[640px] rounded-full bg-emerald-400/20 blur-[120px]"
      />
      <div className="absolute w-[380px] h-[380px] rounded-full bg-cyan-400/15 blur-[90px]" />

      {/* Dotted World Map SVG */}
      <svg
        viewBox="0 0 100 85"
        className="w-[95%] max-w-4xl h-auto opacity-30"
        aria-hidden="true"
      >
        {/* Subtle network connection arcs */}
        <g stroke="#059669" strokeWidth="0.2" strokeOpacity="0.45" fill="none">
          <path d="M24,28 Q45,12 52,24" />
          <path d="M52,24 Q62,22 71,41" />
          <path d="M71,41 Q76,34 79,35" />
          <path d="M52,24 Q50,36 54,48" />
          <path d="M71,41 Q80,52 83,65" />
        </g>

        {/* Continent dots */}
        {MAP_DOTS.map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="0.55"
            fill="#059669"
            fillOpacity={0.55}
          />
        ))}

        {/* Pulsing active security nodes */}
        {PULSE_NODES.map(([cx, cy], idx) => (
          <g key={`node-${idx}`}>
            <circle cx={cx} cy={cy} r="1.4" fill="#059669" fillOpacity="0.25">
              <animate
                attributeName="r"
                values="1;2.6;1"
                dur={`${2.5 + idx * 0.4}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.5;0;0.5"
                dur={`${2.5 + idx * 0.4}s`}
                repeatCount="indefinite"
              />
            </circle>
            <circle cx={cx} cy={cy} r="0.65" fill="#059669" />
          </g>
        ))}
      </svg>

      {/* Main Glowing Emerald Halo Ring behind portrait */}
      <motion.div
        animate={{ scale: [1, 1.025, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] md:w-[420px] md:h-[420px] rounded-full border-2 border-emerald-500/50 shadow-[0_0_50px_rgba(16,185,129,0.22),inset_0_0_35px_rgba(16,185,129,0.12)]"
      />

      {/* Secondary Outer Dashed Cyber Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute w-[360px] h-[360px] sm:w-[430px] sm:h-[430px] md:w-[490px] md:h-[490px] rounded-full border border-dashed border-emerald-600/25"
      />

      {/* Tilted Orbital Ring 1 */}
      <motion.div
        animate={{ rotate: [12, 16, 12] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[380px] h-[140px] sm:w-[460px] sm:h-[165px] md:w-[540px] md:h-[190px] rounded-[100%] border border-emerald-500/45 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
        style={{ transform: "rotate(-14deg)" }}
      />

      {/* Tilted Orbital Ring 2 */}
      <motion.div
        animate={{ rotate: [-8, -12, -8] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[350px] h-[120px] sm:w-[420px] sm:h-[145px] md:w-[490px] md:h-[165px] rounded-[100%] border border-cyan-600/35 shadow-[0_0_16px_rgba(8,145,178,0.18)]"
        style={{ transform: "rotate(16deg)" }}
      />
    </div>
  );
}
