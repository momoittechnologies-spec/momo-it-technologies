import React from "react";
import Link from "next/link";
import { ExternalLink, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { caseStudiesData } from "@/data/caseStudies";

export default function FlagshipShowcase() {
  const asRef = caseStudiesData.find((c) => c.id === "as-refrigerations")!;
  const manaTours = caseStudiesData.find((c) => c.id === "mana-tours")!;
  const reviewSmart = caseStudiesData.find((c) => c.id === "reviewsmart-ai")!;

  return (
    <section
      id="featured-work"
      className="py-20 lg:py-28 bg-[#040a18] text-white border-b border-white/10"
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-cyan-400 mb-3">
              02 / Production Portfolio &amp; SaaS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-white">
              Commercial software &amp; products running in production.
            </h2>
          </div>

          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors shrink-0"
          >
            <span>View Full Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* ============================================================ */}
        {/* Featured Proprietary SaaS: ReviewSmart AI                    */}
        {/* ============================================================ */}
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-10 lg:p-12 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-md bg-cyan-400/15 text-cyan-300 border border-cyan-400/30 font-semibold">
                  PROPRIETARY IN-HOUSE AI SAAS
                </span>
                <span className="inline-flex items-center gap-2 text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Live · reviewsmart.online
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-heading text-white">
                ReviewSmart AI
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {reviewSmart.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  "Contactless Smart NFC & QR Standees",
                  "Automated AI Sentiment Pre-Screening",
                  "Private Negative Feedback Interception",
                  "Sub-15s Zero-Login Customer Funnel",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://www.reviewsmart.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <span>Visit reviewsmart.online</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/case-studies/reviewsmart-ai"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/15 transition-colors"
                >
                  <span>Architecture &amp; Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-300" />
                </Link>
              </div>
            </div>

            {/* Clean Telemetry Spec Table */}
            <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#030712] p-6 font-mono text-xs">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <span className="text-slate-400 uppercase tracking-wider text-[11px]">
                  System Specifications
                </span>
                <span className="text-emerald-400 font-semibold">300%+ Review Velocity</span>
              </div>

              <dl className="divide-y divide-white/[0.07]">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Verticals</dt>
                  <dd className="text-white text-right">Clinics, Retail, Dining &amp; Auto</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Customer Flow</dt>
                  <dd className="text-cyan-300 text-right">Tap NFC / Scan QR → Google</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Triage Engine</dt>
                  <dd className="text-emerald-300 text-right">AI Sentiment Routing</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Stack</dt>
                  <dd className="text-slate-200 text-right">Next.js 15 · Gemini · Supabase</dd>
                </div>
              </dl>

              <p className="mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-400 font-sans">
                100% owned and operated in-house by MOMO IT TECHNOLOGIES.
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* Commercial Client Deployments (2-Column Architectural Grid)  */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* AS REFRIGERATIONS */}
          <article className="rounded-2xl border border-white/[0.12] bg-white/[0.02] hover:border-white/25 p-7 sm:p-9 flex flex-col justify-between transition-colors">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                  Field Operations &amp; HVAC ERP
                </span>
                <a
                  href="https://asrefrigerations.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                >
                  <span>asrefrigerations.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <h3 className="text-2xl font-extrabold text-white font-heading mb-1">
                AS REFRIGERATIONS
              </h3>
              <p className="text-sm font-medium text-cyan-300 mb-4">
                Multi-City Service &amp; Field Dispatch Platform
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {asRef.description}
              </p>

              {/* Highlight Metrics Strip */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-[#030712] border border-white/10 mb-6 font-mono">
                <div>
                  <div className="text-[11px] text-slate-400">Dual-Hub Coverage</div>
                  <div className="text-sm font-bold text-white mt-0.5">44 Wards &amp; Localities</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">NPCI UPI Settlement</div>
                  <div className="text-sm font-bold text-emerald-400 mt-0.5">0% Gateway Fee</div>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                {[
                  "Kadapa (19 wards) + Bangalore (25 localities) branch routing",
                  "Zero-SMS 4-digit PIN auth eliminating recurring OTP costs",
                  "Dual Customer & Technician mobile app shells",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {asRef.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-white/[0.06] text-slate-200 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href="/case-studies/as-refrigerations"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* MANA Tours & Travels */}
          <article className="rounded-2xl border border-white/[0.12] bg-white/[0.02] hover:border-white/25 p-7 sm:p-9 flex flex-col justify-between transition-colors">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                  Mobility &amp; Fleet Booking
                </span>
                <a
                  href="https://www.manatoursandtravels.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                >
                  <span>manatoursandtravels.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <h3 className="text-2xl font-extrabold text-white font-heading mb-1">
                MANA Tours &amp; Travels
              </h3>
              <p className="text-sm font-medium text-cyan-300 mb-4">
                Kadapa Travel &amp; Cab Booking Portal
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {manaTours.description}
              </p>

              {/* Highlight Metrics Strip */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-[#030712] border border-white/10 mb-6 font-mono">
                <div>
                  <div className="text-[11px] text-slate-400">Customer Reputation</div>
                  <div className="text-sm font-bold text-amber-400 mt-0.5">5.0 ★ Google Rating</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Corridor Dispatch</div>
                  <div className="text-sm font-bold text-cyan-300 mt-0.5">Instant WhatsApp</div>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                {[
                  "Local cab booking, outstation taxi & airport transfer quotes",
                  "Dedicated Tirupati, Srisailam & Ahobilam pilgrimage corridors",
                  "Direct WhatsApp booking flow with structured Local SEO schema",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {manaTours.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-white/[0.06] text-slate-200 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href="/case-studies/mana-tours"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
