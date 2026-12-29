"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { ONBOARDING_STEPS, ROLE_PORTALS } from "@/data/hydratec";

const TONE_STYLES = {
  emerald: "bg-emerald-100 text-emerald-700",
  blue: "bg-blue-100 text-blue-700",
  amber: "bg-amber-100 text-amber-700",
  violet: "bg-violet-100 text-violet-700",
} as const;

export default function OnboardingAndPortals({
  onSelectDemoContext,
}: {
  onSelectDemoContext?: (context: string) => void;
}) {
  const [activeId, setActiveId] = useState("headmaster");
  const activePortal =
    ROLE_PORTALS.find((p) => p.id === activeId) ?? ROLE_PORTALS[1];

  return (
    <>
      {/* 3-Step Campus Onboarding */}
      <section id="how-it-works" className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-block rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 px-4 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#2563EB] uppercase">
              Go Live in Days, Not Months
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071B36] sm:text-4xl">
              Launch Your Digital Campus in 3 Simple Steps
            </h2>
            <p className="mt-3 text-base text-slate-600">
              No heavy local servers or complicated setup—configured, branded,
              and ready for your school or college.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ONBOARDING_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="inline-block rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-extrabold tracking-widest text-[#2563EB]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#071B36]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 5-Portal Role Switcher */}
      <section id="portals" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-block rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 px-4 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#2563EB] uppercase">
              Role-Based Architecture
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071B36] sm:text-4xl">
              Five Dedicated Portals. Zero Clutter.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Click each role below to preview how trustees, principals,
              accounts staff, teachers, and families work in sync.
            </p>
          </motion.div>

          {/* Animated Role Tabs */}
          <div className="mt-9 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1.5">
              {ROLE_PORTALS.map((portal) => {
                const isActive = portal.id === activeId;
                return (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => setActiveId(portal.id)}
                    className={`relative cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:px-5 sm:text-sm ${
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-[#071B36]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeRolePill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#071B36] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{portal.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Portal Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePortal.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="mt-8 grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10 lg:grid-cols-12"
            >
              {/* Left Details */}
              <div className="lg:col-span-6">
                <span
                  className="inline-block rounded-md px-3 py-1 text-[11px] font-extrabold tracking-wider uppercase"
                  style={{
                    backgroundColor: activePortal.badgeBg,
                    color: activePortal.badgeText,
                  }}
                >
                  {activePortal.badge}
                </span>

                <h3 className="mt-3 text-2xl font-extrabold text-[#071B36] sm:text-3xl">
                  {activePortal.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activePortal.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {activePortal.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/12 text-[#2563EB]">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <a
                    href="#contact"
                    onClick={() =>
                      onSelectDemoContext?.(
                        `School & College ERP (${activePortal.label})`
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8]"
                  >
                    <span>Request {activePortal.shortLabel} Demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right Interactive UI Card */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-300/80 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                    <p className="text-sm font-extrabold text-[#071B36]">
                      {activePortal.previewTitle}
                    </p>
                    <span className="rounded-lg bg-[#071B36] px-3 py-1.5 text-[11px] font-bold text-white">
                      {activePortal.previewAction}
                    </span>
                  </div>

                  {/* Mini KPI Row */}
                  <div className="mt-3.5 grid grid-cols-2 gap-3">
                    {activePortal.previewStats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5"
                      >
                        <p className="text-[11px] font-semibold text-slate-500">
                          {st.label}
                        </p>
                        <p className="text-lg font-extrabold text-[#071B36]">
                          {st.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Preview Rows */}
                  <div className="mt-3.5 space-y-2.5">
                    {activePortal.previewRows.map((row) => (
                      <div
                        key={row.title}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 transition hover:border-blue-300"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#0F172A] sm:text-sm">
                            {row.title}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500">
                            {row.subtitle}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                            TONE_STYLES[row.tone]
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
