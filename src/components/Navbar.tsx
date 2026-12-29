"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { BRAND } from "@/data/hydratec";

const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Portals", href: "#portals" },
  { label: "Modules", href: "#modules" },
  { label: "App Screens", href: "#screens" },
  { label: "Solutions", href: "#solutions" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#071B36]/95 backdrop-blur-xl border-b border-cyan-400/20 shadow-[0_10px_35px_rgba(4,18,37,0.55)]"
          : "bg-[#071B36] border-b border-cyan-400/15"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex shrink-0 items-center gap-3 group">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#071B36]">
            <img
              src="/images/hydratec-logo.png"
              alt="Hydratec Solutions Logo"
              className="h-full w-full object-contain mix-blend-lighten transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="whitespace-nowrap text-sm font-extrabold tracking-[0.1em] text-white sm:text-[15px]">
                HYDRATEC SOLUTIONS
              </span>
              <span className="hidden whitespace-nowrap rounded-md border border-cyan-400/35 bg-[#2563EB]/25 px-2 py-0.5 text-[10px] font-extrabold tracking-widest text-[#22D3EE] xl:inline-block">
                CAMPUS ERP
              </span>
            </div>
            <p className="hidden whitespace-nowrap text-[11px] font-medium text-slate-400 sm:block">
              {BRAND.tagline}
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-slate-300 transition-colors hover:text-[#22D3EE]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <a
            href={BRAND.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-500/40 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:border-[#22D3EE]/60 hover:bg-white/10"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
            <span>{BRAND.phone}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] transition hover:bg-[#1D4ED8] hover:shadow-[0_0_25px_rgba(34,211,238,0.45)]"
          >
            <span>Book Free Demo</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#contact"
            className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-bold text-white"
          >
            Demo
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-600/40 bg-white/5 text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-cyan-400/15 bg-[#041225] md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/5 hover:text-[#22D3EE]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-800 pt-3">
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-white/5 py-2.5 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4 text-[#22D3EE]" />
                  {BRAND.phone}
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] py-2.5 text-sm font-bold text-white"
                >
                  Book a Free Live Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
