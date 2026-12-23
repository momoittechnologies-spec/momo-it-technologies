import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Database,
  Bot,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const modules = [
  {
    num: "01",
    icon: Database,
    name: "Compliant Discovery",
    detail: "Zero-scraping OpenStreetMap, Wikidata & audited CSV deduplication",
  },
  {
    num: "02",
    icon: Bot,
    name: "AI Qualification",
    detail: "Local Ollama / Cloud LLMs + configurable 100-point scoring rubrics",
  },
  {
    num: "03",
    icon: ShieldCheck,
    name: "Human Governance",
    detail: "Permission gates, immutable audit logs & sticky opt-out blocking",
  },
  {
    num: "04",
    icon: BarChart3,
    name: "CEO Command & Edge",
    detail: "Funnel telemetry, role workspaces & Cloudflare D1 Office Connect",
  },
];

export default function LeadProMaxShowcase() {
  return (
    <section
      id="lead-pro-max"
      aria-label="LEAD PRO MAX Flagship SaaS Product"
      className="py-20 lg:py-28 bg-[#040a18] text-white border-b border-white/10"
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-cyan-400 mb-3">
              02 / Flagship In-House SaaS Product
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-white">
              Building LEAD PRO MAX for modern B2B revenue teams.
            </h2>
          </div>

          <Link
            href="/products/lead-pro-max"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors shrink-0"
          >
            <span>Explore Full Product</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Flagship Product Card */}
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-400/15 text-cyan-300 border border-cyan-400/30 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  FLAGSHIP SAAS IN DEVELOPMENT
                </span>
                <span className="inline-flex items-center gap-2 text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Early Access Open
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/[0.06] border border-white/15 p-2 flex items-center justify-center shrink-0 shadow-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/lead-pro-max-monogram.png"
                    alt="LEAD PRO MAX Monogram"
                    width={52}
                    height={52}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-heading text-white">
                  LEAD PRO MAX
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Our proprietary human-in-the-loop B2B lead intelligence and virtual sales office—being engineered into a multi-tenant SaaS platform with zero cold scraping, evidence-gated qualification, and full CEO funnel visibility.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  "Zero-Scraping Directory Discovery",
                  "Local Ollama + Cloud Hybrid AI",
                  "Documented Consent & Opt-Out Locks",
                  "Role-Based Closing & CEO Telemetry",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/products/lead-pro-max"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <span>Explore LEAD PRO MAX</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/15 transition-colors"
                >
                  <span>Request Early Access</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-300" />
                </Link>
              </div>
            </div>

            {/* Clean SaaS Architecture Modules Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {modules.map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.num}
                    className="rounded-xl border border-white/10 bg-[#030712] p-5 flex flex-col justify-between gap-4 hover:border-cyan-400/35 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-400/25 text-cyan-300 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-[11px] font-bold text-slate-400">
                        {m.num}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white font-heading mb-1">
                        {m.name}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {m.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
