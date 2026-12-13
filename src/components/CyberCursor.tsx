"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CyberCursor() {
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, select, textarea, [role='button']");
      setIsHovering(Boolean(interactive));
    };

    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Outer Spring Ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border transition-colors duration-200"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovering ? 44 : 30,
          height: isHovering ? 44 : 30,
          borderColor: isHovering ? "rgba(8, 145, 178, 0.9)" : "rgba(5, 150, 105, 0.75)",
          backgroundColor: isHovering ? "rgba(16, 185, 129, 0.1)" : "transparent",
          boxShadow: isHovering
            ? "0 0 18px rgba(8, 145, 178, 0.25)"
            : "0 0 10px rgba(5, 150, 105, 0.2)",
        }}
        animate={{
          scale: isClicking ? 0.8 : 1,
        }}
        transition={{ duration: 0.15 }}
      >
        {/* Crosshair ticks */}
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-[1px] h-1.5 bg-emerald-600/80" />
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[1px] h-1.5 bg-emerald-600/80" />
        <span className="absolute -left-1 top-1/2 -translate-y-1/2 h-[1px] w-1.5 bg-emerald-600/80" />
        <span className="absolute -right-1 top-1/2 -translate-y-1/2 h-[1px] w-1.5 bg-emerald-600/80" />
      </motion.div>

      {/* Inner Precision Dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] w-2 h-2 rounded-full bg-emerald-600"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 8px rgba(5, 150, 105, 0.7)",
        }}
        animate={{
          scale: isClicking ? 1.6 : isHovering ? 0.6 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
}
