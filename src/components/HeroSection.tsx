"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Smartphone, Bell, Layers, Sparkles } from "lucide-react";

const CAMPUSES = [
  {
    name: "Main Campus • 2026–27",
    students: "1,420",
    studentsSub: "+84 this term",
    attendance: "96.4%",
    collected: "₹18.4L",
    target: "91% target",
    dues: "₹2.1L",
    bars: [
      { label: "Quarterly Tuition • 94% Paid", pct: 94, color: "#2563EB" },
      { label: "Sports & Athletics • 88% Paid", pct: 88, color: "#22D3EE" },
      { label: "IIT / NEET Coaching • 92% Paid", pct: 92, color: "#059669" },
    ],
    classes: [
      { cls: "Grade 10-A", stat: "42/44 Present", tone: "emerald" },
      { cls: "Grade 12-B", stat: "38/39 Present", tone: "emerald" },
      { cls: "B.Sc CS II", stat: "56/60 Present", tone: "blue" },
    ],
  },
  {
    name: "City Junior College • 2026–27",
    students: "860",
    studentsSub: "+52 new admissions",
    attendance: "94.8%",
    collected: "₹14.2L",
    target: "89% target",
    dues: "₹1.7L",
    bars: [
      { label: "Annual College Fee • 90% Paid", pct: 90, color: "#2563EB" },
      { label: "Lab & Library Fee • 96% Paid", pct: 96, color: "#22D3EE" },
      { label: "Entrance Coaching • 86% Paid", pct: 86, color: "#059669" },
    ],
    classes: [
      { cls: "1st Year MPC", stat: "58/60 Present", tone: "emerald" },
      { cls: "2nd Year BiPC", stat: "46/49 Present", tone: "emerald" },
      { cls: "B.Com Honors", stat: "64/68 Present", tone: "blue" },
    ],
  },
  {
    name: "North Wing Academy • 2026–27",
    students: "540",
    studentsSub: "+31 this term",
    attendance: "95.2%",
    collected: "₹9.6L",
    target: "93% target",
    dues: "₹0.8L",
    bars: [
      { label: "Monthly Tuition • 95% Paid", pct: 95, color: "#2563EB" },
      { label: "Cricket & Football • 91% Paid", pct: 91, color: "#22D3EE" },
      { label: "Foundation Batch • 89% Paid", pct: 89, color: "#059669" },
    ],
    classes: [
      { cls: "Grade 8-A", stat: "36/38 Present", tone: "emerald" },
      { cls: "Grade 9-A", stat: "39/40 Present", tone: "emerald" },
      { cls: "Grade 10-C", stat: "34/36 Present", tone: "blue" },
    ],
  },
] as const;

export default function HeroSection() {
  const [campusIndex, setCampusIndex] = useState(0);
  const campus = CAMPUSES[campusIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#071B36] via-[#092244] to-[#041225] text-white">
      {/* Subtle precision dot-grid & rotating rings (matching Hydratec visiting card DNA) */}
      <div className="bg-tech-dots pointer-events-none absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute -top-40 right-[-120px] h-[520px] w-[520px] rounded-full border border-[#22D3EE]/20 animate-spin-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-52 right-[-170px] h-[660px] w-[660px] rounded-full border border-dashed border-[#2563EB]/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#2563EB]/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 right-1/4 h-72 w-72 rounded-full bg-[#22D3EE]/12 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#22D3EE] uppercase"
          >
            <Sparkles className="h-3.5 w-3.5" />
            School &amp; College ERP • Web + Mobile PWA
          </motion.div>

          <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px]">
            Run Your Entire Campus on{" "}
            <span className="bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#22D3EE] bg-clip-text text-transparent">
              One Smart ERP
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Eliminate paper registers and scattered WhatsApp groups. Unify
            Admissions, Smart Attendance, Tuition &amp; Coaching Fees, Exam Marks,
            and Instant Push/SMS Alerts across{" "}
            <strong className="font-bold text-white">5 role-based portals</strong>.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8]"
            >
              <span>Book a Free Live Demo</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#portals"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-400/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-[#22D3EE]/50 hover:bg-white/10"
            >
              <span>Explore 5 Role Portals</span>
            </motion.a>
          </div>

          {/* Trust Pills */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                icon: Layers,
                val: "5 Portals",
                sub: "Correspondent to Parent",
              },
              {
                icon: Smartphone,
                val: "Web + PWA",
                sub: "Android, iOS & Desktop",
              },
              {
                icon: Bell,
                val: "Push + SMS",
                sub: "Real-Time Fee & Notices",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.val}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + idx * 0.08, duration: 0.45 }}
                className="rounded-xl border border-slate-400/20 bg-white/[0.04] px-4 py-3 backdrop-blur-sm transition hover:border-[#22D3EE]/40"
              >
                <div className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-[#22D3EE]" />
                  <span className="text-sm font-extrabold text-[#22D3EE]">
                    {item.val}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-300">
                  {item.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Interactive Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          {/* Main Interactive ERP Dashboard Card */}
          <div className="rounded-2xl border border-[#22D3EE]/35 bg-[#F8FAFC] p-4 text-[#071B36] shadow-[0_28px_70px_rgba(2,6,23,0.65)] sm:mr-14 sm:p-5">
            {/* Window Topbar + Interactive Campus Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="ml-1 text-xs font-bold text-[#071B36] sm:text-sm">
                  Headmaster Command Center
                </span>
              </div>

              <button
                type="button"
                onClick={() => setCampusIndex((i) => (i + 1) % CAMPUSES.length)}
                title="Click to preview Multi-Campus Switching"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#DBEAFE] px-3 py-1 text-[11px] font-bold text-[#2563EB] transition hover:bg-[#BFDBFE] cursor-pointer"
              >
                <span>{campus.name}</span>
                <span className="text-[10px]">↻ Switch</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={campus.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {/* 4 KPI Cards */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    {
                      label: "Students",
                      val: campus.students,
                      sub: campus.studentsSub,
                      color: "text-[#2563EB]",
                    },
                    {
                      label: "Attendance",
                      val: campus.attendance,
                      sub: "Today live",
                      color: "text-emerald-600",
                    },
                    {
                      label: "Fee Collected",
                      val: campus.collected,
                      sub: campus.target,
                      color: "text-[#071B36]",
                    },
                    {
                      label: "Pending Dues",
                      val: campus.dues,
                      sub: "SMS queued",
                      color: "text-amber-600",
                    },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-slate-200 bg-white p-2.5"
                    >
                      <p className="text-[10px] font-semibold text-slate-500">
                        {kpi.label}
                      </p>
                      <p className={`mt-0.5 text-base font-extrabold sm:text-lg ${kpi.color}`}>
                        {kpi.val}
                      </p>
                      <p className="text-[10px] font-semibold text-slate-500">
                        {kpi.sub}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Two Lower Panels */}
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:pr-32">
                  {/* Fee Progress Bars */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="text-xs font-bold text-[#071B36]">
                      Tuition, Sports &amp; Coaching Fees
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {campus.bars.map((bar) => (
                        <div key={bar.label}>
                          <p className="text-[11px] font-semibold text-slate-700">
                            {bar.label}
                          </p>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.pct}%` }}
                              transition={{ duration: 0.65, ease: "easeOut" }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: bar.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Attendance List */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="text-xs font-bold text-[#071B36]">
                      Class Attendance &amp; SMS Alerts
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {campus.classes.map((c) => (
                        <div
                          key={c.cls}
                          className="flex items-center justify-between rounded-lg bg-[#F8FAFC] px-2.5 py-2"
                        >
                          <span className="text-[11px] font-bold text-slate-900">
                            {c.cls}
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                              c.tone === "emerald"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {c.stat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Floating Mobile PWA Preview (Desktop/Tablet overlap, clean stack on tiny mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.55 }}
            className="animate-float-slow mt-4 w-full rounded-2xl border-2 border-[#22D3EE]/60 bg-[#071B36] p-3.5 text-white shadow-[0_24px_55px_rgba(0,0,0,0.65)] sm:absolute sm:right-0 sm:-bottom-10 sm:mt-0 sm:w-52"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold">Parent &amp; Student App</span>
              <span className="rounded-full bg-[#22D3EE]/20 px-2 py-0.5 text-[9px] font-extrabold text-[#22D3EE]">
                PWA
              </span>
            </div>

            <div className="mt-2.5 rounded-xl bg-[#2563EB] p-3">
              <p className="text-[9px] font-bold tracking-wider text-blue-100 uppercase">
                Term Attendance
              </p>
              <div className="mt-0.5 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold">96.8%</span>
                <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
              </div>
              <p className="text-[10px] font-medium text-blue-100">
                Present 88 of 91 Days
              </p>
            </div>

            <div className="mt-2 space-y-1.5">
              {[
                { t: "Homework Due (2)", s: "Physics & Calculus • Today" },
                { t: "Fee Receipt #408", s: "Term 2 Paid • PDF Ready" },
                { t: "Instant Push Alert", s: "Annual Day Schedule Posted" },
              ].map((item) => (
                <div
                  key={item.t}
                  className="rounded-lg border border-white/10 bg-white/[0.07] px-2.5 py-1.5"
                >
                  <p className="text-[10.5px] font-bold text-white">{item.t}</p>
                  <p className="text-[9.5px] text-slate-300">{item.s}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
