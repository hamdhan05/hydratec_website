"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Globe,
} from "lucide-react";
import { BRAND } from "@/data/hydratec";

const SERVICE_OPTIONS = [
  "School & College Management System (Campus ERP)",
  "CRM Solutions",
  "Business Management Systems",
  "Custom Software Development",
];

export default function DemoAndFooter({
  preselectedService,
}: {
  preselectedService?: string;
}) {
  const [institution, setInstitution] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [strength, setStrength] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      if (preselectedService.toLowerCase().includes("crm")) {
        setService(SERVICE_OPTIONS[1]);
      } else if (preselectedService.toLowerCase().includes("business")) {
        setService(SERVICE_OPTIONS[2]);
      } else if (preselectedService.toLowerCase().includes("custom")) {
        setService(SERVICE_OPTIONS[3]);
      } else {
        setService(SERVICE_OPTIONS[0]);
      }
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!institution.trim() || !contactName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappSummaryUrl = `https://wa.me/918760789864?text=${encodeURIComponent(
    `Hello Hydratec Solutions,\nI would like to schedule a live demo.\n\nInstitution/Company: ${institution}\nName & Role: ${contactName}\nPhone: ${phone}\nSolution: ${service}\nSize/Branches: ${
      strength || "Not specified"
    }`
  )}`;

  const mailtoSummaryUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Live Demo Request — ${institution}`
  )}&body=${encodeURIComponent(
    `Institution/Company: ${institution}\nName & Role: ${contactName}\nPhone: ${phone}\nSolution: ${service}\nSize/Branches: ${
      strength || "Not specified"
    }`
  )}`;

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#041225] text-white">
      <div className="bg-tech-dots pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Pitch & Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="inline-block rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-4 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#22D3EE] uppercase">
              Book a Personalized Walkthrough
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl lg:text-[40px]">
              Ready to Digitize Your School, College, or Business?
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              See all 5 Campus ERP portals live, test the installable mobile
              PWA, and get a tailored rollout plan for your institution or
              enterprise team.
            </p>

            {/* Official Contact Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={BRAND.phoneHref}
                className="group rounded-2xl border border-[#22D3EE]/25 bg-white/[0.04] p-4 transition hover:border-[#22D3EE]/60 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-[#22D3EE] uppercase">
                  <Phone className="h-3.5 w-3.5" />
                  <span>Phone / WhatsApp</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-white group-hover:text-[#22D3EE]">
                  {BRAND.phone}
                </p>
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="group rounded-2xl border border-[#22D3EE]/25 bg-white/[0.04] p-4 transition hover:border-[#22D3EE]/60 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-[#22D3EE] uppercase">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Official Email</span>
                </div>
                <p className="mt-1.5 truncate text-base font-extrabold text-white group-hover:text-[#22D3EE]">
                  {BRAND.email}
                </p>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
              <span className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-300">
                <Globe className="h-4 w-4 text-[#22D3EE]" />
                <span>Web • Android &amp; iOS PWA</span>
              </span>
            </div>
          </motion.div>

          {/* Right Demo Request Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1, duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl bg-white p-6 text-[#071B36] shadow-2xl sm:p-8">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="text-xl font-extrabold text-[#071B36]">
                        Schedule Your Free Live Demo
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        Share your details and our team will reach out quickly.
                      </p>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Institution / Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="e.g., St. Xavier's High School or ABC College"
                        className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071B36] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Your Name &amp; Role *
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Principal / Correspondent"
                          className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071B36] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 87607 89864"
                          className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071B36] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Product / Solution Interest
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#071B36] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Student Strength / Branches (Optional)
                      </label>
                      <input
                        type="text"
                        value={strength}
                        onChange={(e) => setStrength(e.target.value)}
                        placeholder="e.g., 500–1,500 Students • 2 Campuses"
                        className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071B36] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1D4ED8]"
                    >
                      <span>Request Free Live Demo</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 py-4 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-extrabold text-[#071B36]">
                      Demo Request Ready to Send!
                    </h3>
                    <p className="text-sm text-slate-600">
                      Thank you, <strong>{contactName}</strong>. Send your
                      details instantly to Hydratec Solutions via WhatsApp or
                      Email:
                    </p>
                    <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={mailtoSummaryUrl}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#071B36] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0B2547]"
                      >
                        <Mail className="h-4 w-4" />
                        Send via Email
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer text-xs font-bold text-[#2563EB] hover:underline"
                    >
                      Edit request details
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Bottom Corporate Footer Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-7 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img
              src="/images/hydratec-logo.png"
              alt="Hydratec Solutions"
              className="h-8 w-8 rounded-md object-contain mix-blend-lighten"
            />
            <span className="text-xs font-bold tracking-wide text-slate-200 sm:text-sm">
              HYDRATEC SOLUTIONS •{" "}
              <span className="text-[#22D3EE]">{BRAND.tagline}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-slate-400">
            <a href={`mailto:${BRAND.email}`} className="hover:text-white">
              {BRAND.email}
            </a>
            <a href={BRAND.phoneHref} className="hover:text-white">
              {BRAND.phone}
            </a>
            <span>© {new Date().getFullYear()} Hydratec Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
