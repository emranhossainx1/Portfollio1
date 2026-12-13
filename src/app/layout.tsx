import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MD. Emran Hossain — Cybersecurity & Network Operations",
  description:
    "Portfolio of MD. Emran Hossain — CSE Graduate, NOC Engineer, Cybersecurity Vulnerability Researcher, and Network Infrastructure Engineer. Top 1% TryHackMe & PortSwigger Researcher.",
  keywords: [
    "cybersecurity",
    "NOC engineer",
    "vulnerability researcher",
    "network engineer",
    "portfolio",
    "Emran Hossain",
    "TryHackMe",
    "PortSwigger",
  ],
  authors: [{ name: "MD. Emran Hossain" }],
  openGraph: {
    title: "MD. Emran Hossain — Cybersecurity Portfolio",
    description:
      "CSE Graduate, NOC Engineer & Cybersecurity Vulnerability Researcher. Top 1% Global Ranking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
