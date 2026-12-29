"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { COMPARISON_ROWS, OTHER_SERVICES } from "@/data/hydratec";

export default function ComparisonAndEcosystem({
  onSelectService,
}: {
  onSelectService?: (serviceName: string) => void;
}) {
  return (
    <section id="solutions" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Comparison Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 px-4 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#2563EB] uppercase">
            Why Institutions Switch to Hydratec
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071B36] sm:text-4xl">
            Manual Registers vs. Hydratec Campus ERP
          </h2>
        </motion.div>

        {/* Desktop Table / Mobile Stacked Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-10 overflow-hidden rounded-2xl border border-slate-200 shadow-sm"
        >
          <div className="hidden grid-cols-12 bg-[#071B36] px-6 py-4 text-xs font-extrabold tracking-wider uppercase md:grid">
            <div className="col-span-3 text-slate-300">Campus Workflow</div>
            <div className="col-span-4 text-rose-300">Traditional Process</div>
            <div className="col-span-5 text-[#22D3EE]">With Hydratec Campus ERP</div>
          </div>
          <div className="divide-y divide-slate-200 bg-white">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.workflow}
                className="grid grid-cols-1 gap-2 px-5 py-4 transition-colors hover:bg-slate-50/80 md:grid-cols-12 md:items-center md:gap-4 md:px-6 md:py-5"
              >
                <div className="text-sm font-extrabold text-[#071B36] md:col-span-3">
                  {row.workflow}
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-500 md:col-span-4">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{row.traditional}</span>
                </div>
                <div className="flex items-start gap-2 text-sm font-bold text-emerald-700 md:col-span-5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{row.hydratec}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hydratec Solutions Full Enterprise Suite */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-14 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#2563EB] uppercase">
                More From Hydratec Solutions
              </span>
              <h3 className="mt-1.5 text-2xl font-extrabold text-[#071B36] sm:text-3xl">
                Beyond Education — Complete Business Software Engineering
              </h3>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Alongside our flagship School &amp; College ERP, we engineer
              custom CRM, operations, and enterprise software platforms.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {OTHER_SERVICES.map((srv, idx) => (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#2563EB]">
                    {srv.badge}
                  </span>
                  <h4 className="mt-3 text-lg font-extrabold text-[#071B36]">
                    {srv.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {srv.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  onClick={() => onSelectService?.(srv.title)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2563EB] transition hover:text-[#1D4ED8]"
                >
                  <span>Inquire About {srv.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
