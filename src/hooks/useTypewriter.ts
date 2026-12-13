"use client";

import { useState, useEffect, useCallback } from "react";

export function useTypewriter(
  lines: string[],
  options: { typeSpeed?: number; deleteSpeed?: number; pauseMs?: number; loop?: boolean } = {}
) {
  const { typeSpeed = 50, deleteSpeed = 30, pauseMs = 2000, loop = true } = options;
  const [currentLine, setCurrentLine] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const fullText = lines[currentLine];

    if (!isDeleting) {
      setCurrentText(fullText.substring(0, currentText.length + 1));
      if (currentText === fullText) {
        setTimeout(() => setIsDeleting(true), pauseMs);
        return;
      }
    } else {
      setCurrentText(fullText.substring(0, currentText.length - 1));
      if (currentText === "") {
        setIsDeleting(false);
        setCurrentLine((prev) => (loop ? (prev + 1) % lines.length : Math.min(prev + 1, lines.length - 1)));
        return;
      }
    }
  }, [currentText, isDeleting, currentLine, lines, pauseMs, loop]);

  useEffect(() => {
    const speed = isDeleting ? deleteSpeed : typeSpeed;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, typeSpeed, deleteSpeed]);

  return currentText;
}
