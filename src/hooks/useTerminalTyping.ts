"use client";

import { useState, useEffect, useRef } from "react";

interface TerminalLine {
  text: string;
  type: "command" | "output" | "success" | "info";
}

const TERMINAL_SEQUENCE: TerminalLine[] = [
  { text: "$ nmap -sV -T4 target_infra", type: "command" },
  { text: "Starting Nmap 7.94 ( https://nmap.org )", type: "output" },
  { text: "Scanning target_infra [1000 ports]", type: "output" },
  { text: "[+] 22/tcp   open  ssh     OpenSSH 8.9", type: "success" },
  { text: "[+] 80/tcp   open  http    nginx/1.24", type: "success" },
  { text: "[+] 443/tcp  open  https   TLS 1.3", type: "success" },
  { text: "", type: "output" },
  { text: "$ verify --researcher-rank", type: "command" },
  { text: "[+] Top 1% Global Rank Verified", type: "success" },
  { text: "[+] TryHackMe & PortSwigger Academy", type: "success" },
  { text: "", type: "output" },
  { text: "$ status --noc-uptime", type: "command" },
  { text: "[+] NOC Uptime: 99.98%", type: "success" },
  { text: "[i] SYS_STATUS: ONLINE | ALL CLEAR", type: "info" },
];

export function useTerminalTyping(speed = 35) {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentChar, setCurrentChar] = useState(0);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isTyping = currentLineIndex < TERMINAL_SEQUENCE.length;

  useEffect(() => {
    if (currentLineIndex >= TERMINAL_SEQUENCE.length) {
      // Restart after delay
      const restart = setTimeout(() => {
        setLines([]);
        setCurrentChar(0);
        setCurrentLineIndex(0);
      }, 5000);
      return () => clearTimeout(restart);
    }

    const line = TERMINAL_SEQUENCE[currentLineIndex];

    if (line.text === "") {
      const nextLine = setTimeout(() => {
        setLines((prev) => [...prev, line]);
        setCurrentLineIndex((prev) => prev + 1);
      }, 0);
      return () => clearTimeout(nextLine);
    }

    const typeSpeed = line.type === "command" ? speed : speed * 0.5;

    intervalRef.current = setInterval(() => {
      setCurrentChar((prev) => {
        if (prev >= line.text.length) {
          clearInterval(intervalRef.current!);
          setLines((prevLines) => [...prevLines, line]);
          setTimeout(() => {
            setCurrentChar(0);
            setCurrentLineIndex((prevIdx) => prevIdx + 1);
          }, line.type === "command" ? 400 : 150);
          return prev;
        }
        return prev + 1;
      });
    }, typeSpeed);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentLineIndex, speed]);

  const currentTypingText =
    currentLineIndex < TERMINAL_SEQUENCE.length
      ? TERMINAL_SEQUENCE[currentLineIndex].text.substring(0, currentChar)
      : "";

  const currentTypingType =
    currentLineIndex < TERMINAL_SEQUENCE.length
      ? TERMINAL_SEQUENCE[currentLineIndex].type
      : "output";

  return { lines, currentTypingText, currentTypingType, isTyping };
}
