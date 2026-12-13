"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!?<>{}[]~^";

export function useCipherText(
  finalText: string,
  options: { duration?: number; staggerMs?: number; triggerOnView?: boolean } = {}
) {
  const { duration = 800, staggerMs = 30, triggerOnView = true } = options;
  const [displayText, setDisplayText] = useState(
    finalText.replace(/[^\s]/g, () => CHARS[Math.floor(Math.random() * CHARS.length)])
  );
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const scramble = useCallback(() => {
    const totalFrames = Math.ceil(duration / staggerMs);
    let frame = 0;

    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;

      setDisplayText(
        finalText
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            const charProgress = i / finalText.length;
            if (progress > charProgress + 0.3) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplayText(finalText);
      }
    }, staggerMs);

    return () => clearInterval(interval);
  }, [finalText, duration, staggerMs]);

  useEffect(() => {
    if (!triggerOnView) {
      scramble();
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          scramble();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [triggerOnView, hasTriggered, scramble]);

  return { displayText, ref };
}
