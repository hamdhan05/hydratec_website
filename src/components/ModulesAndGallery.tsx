"use client";

import { motion } from "framer-motion";
import {
  Users,
  CheckSquare,
  Wallet,
  Award,
  Calendar,
  Bell,
  Building2,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { ERP_MODULES } from "@/data/hydratec";

const ICON_MAP = {
  users: Users,
  check: CheckSquare,
  wallet: Wallet,
  award: Award,
  calendar: Calendar,
  bell: Bell,
  building: Building2,
  shield: ShieldCheck,
} as const;

export default function ModulesAndGallery() {
  return (
    <>
      {/* 8-Card ERP Modules Bento Grid */}
      <section
        id="modules"
        className="relative overflow-hidden bg-[#071B36] py-16 text-white sm:py-24"
      >
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-block rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-4 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#22D3EE] uppercase">
              Complete School &amp; College ERP Suite
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Everything Your Institution Needs in One Platform
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Engineered on Next.js, React, TypeScript, Cloud PostgreSQL, Web
              Push &amp; TextBee SMS for daily speed and reliability.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ERP_MODULES.map((mod, idx) => {
              const Icon = ICON_MAP[mod.icon];
              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#22D3EE]/20 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-[#22D3EE]/55 hover:bg-white/[0.07]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]/25 text-[#22D3EE] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {mod.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Real Mobile PWA & Platform Screens Showcase */}
      <section id="screens" className="bg-[#F8FAFC] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 px-3.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#2563EB] uppercase">
                <Smartphone className="h-3.5 w-3.5" />
                Mobile-First PWA Experience
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071B36] sm:text-4xl">
                Designed for Everyday Clarity
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Clean mobile views for students and parents, paired with powerful
              desktop command tools—installable on Android, iOS &amp; Desktop.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {[
              {
                src: "/images/mobile-screens-1.webp",
                alt: "Student Home Dashboard, Attendance Trend, Subject Marks, and Timetable",
                title: "Home Dashboard • Attendance Analytics • Marks • Timetable",
                tag: "Student & Parent Portal",
              },
              {
                src: "/images/mobile-screens-2.jpg",
                alt: "Homework Tracker, Fee & Sports History, Anonymous Feedback, Notice Board",
                title: "Homework • Fee & Sports History • Anonymous Feedback • Notices",
                tag: "Real-Time Family Sync",
              },
            ].map((screen, idx) => (
              <motion.div
                key={screen.src}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.12, duration: 0.55 }}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="overflow-hidden bg-slate-100 p-4 sm:p-6">
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    className="mx-auto h-auto w-full rounded-2xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4">
                  <p className="text-xs font-bold text-[#071B36] sm:text-sm">
                    {screen.title}
                  </p>
                  <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#2563EB]">
                    {screen.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5"
          >
            <div>
              <p className="text-xs font-extrabold tracking-widest text-[#2563EB] uppercase">
                Modern Cloud Stack
              </p>
              <p className="text-sm font-bold text-[#071B36] sm:text-base">
                Works everywhere on Android, iOS, Tablet &amp; Desktop — zero app-store delays
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js & React",
                "TypeScript",
                "Supabase PostgreSQL",
                "Web Push API",
                "TextBee SMS",
                "Excel (.xlsx) Export",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-bold text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
