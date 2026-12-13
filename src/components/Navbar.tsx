"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { num: "01", label: "Overview", href: "#hero" },
  { num: "02", label: "Experience", href: "#experience" },
  { num: "03", label: "Arsenal", href: "#arsenal" },
  { num: "04", label: "Projects", href: "#projects" },
  { num: "05", label: "Credentials", href: "#credentials" },
  { num: "06", label: "Certificates", href: "#certificates" },
  { num: "07", label: "Badges", href: "#badges" },
  { num: "08", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    NAV_LINKS.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[96%] max-w-6xl transition-all duration-300 ${
        isScrolled ? "top-2" : "top-4"
      }`}
    >
      <div className="glass rounded-2xl px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => scrollTo("#hero")} className="flex items-center gap-2 group">
          <div className="relative">
            <Shield className="w-5 h-5 text-emerald-600 group-hover:text-emerald-500 transition-colors" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 pulse-dot" />
          </div>
          <span className="font-mono text-sm font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">
            {"<EH />"}
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map(({ num, label, href }) => (
            <button
              key={href}
              onClick={() => scrollTo(href)}
              className="relative px-2.5 py-1.5 text-xs font-medium transition-colors"
            >
              <span
                className={`relative z-10 flex items-center gap-1 ${
                  activeLink === href ? "text-emerald-700 font-semibold" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span className="font-mono text-[10px] text-emerald-600/70">{num}</span>
                {label}
              </span>
              {activeLink === href && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-lg bg-emerald-500/10 border border-emerald-500/25"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo("#contact")}
            className="hidden lg:block px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm transition-all"
          >
            Initiate Contact
          </button>
          <button
            className="lg:hidden text-slate-600 hover:text-emerald-600 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="glass rounded-2xl mt-2 p-4 lg:hidden overflow-hidden"
          >
            {NAV_LINKS.map(({ num, label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className={`flex items-center gap-2 w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeLink === href
                    ? "text-emerald-700 bg-emerald-500/10"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <span className="font-mono text-xs text-emerald-600/80">{num}</span>
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="mt-3 w-full px-4 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-all"
            >
              Initiate Contact
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
