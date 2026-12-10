import React from "react";
import Link from "next/link";
import { Check, Minus, ArrowRight } from "lucide-react";

const comparisonRows = [
  {
    criteria: "Frontend & Speed",
    category: "Performance",
    traditional: "Monolithic WordPress or legacy PHP templates with 3s–6s load times.",
    momo: "Next.js 15 App Router & React 19 with edge caching and sub-second TTFB.",
  },
  {
    criteria: "Quality & Testing",
    category: "Reliability",
    traditional: "Manual developer spot-checks leading to frequent production regressions.",
    momo: "Automated Playwright, Selenium 4 & RestAssured test suites in CI/CD.",
  },
  {
    criteria: "Payment Architecture",
    category: "Unit Economics",
    traditional: "Third-party gateways taking 2.0%–3.5% commission on every transaction.",
    momo: "Custom dynamic NPCI UPI QR generation for direct 0%-commission settlement.",
  },
  {
    criteria: "Code & IP Ownership",
    category: "Sovereignty",
    traditional: "Vendor lock-in, proprietary builders, or recurring theme licensing hooks.",
    momo: "100% client source ownership—full Git repository and cloud keys transferred.",
  },
  {
    criteria: "AI Integration",
    category: "Automation",
    traditional: "Basic copy-pasted chat widgets disconnected from operational databases.",
    momo: "Structured LLM tool-calling agents, private pgvector RAG & WhatsApp APIs.",
  },
];

export default function AgencyComparison() {
  return (
    <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
              06 / Engineering Standard
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-heading">
              Why engineering-first delivery matters.
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 shrink-0"
          >
            <span>Request Architecture Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean Hairline Comparison Ledger */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
          <div className="hidden md:grid grid-cols-12 bg-slate-50 border-b border-slate-200 px-6 py-4 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500">
            <div className="col-span-3">Dimension</div>
            <div className="col-span-4 text-slate-500">Typical Agency / Template Shop</div>
            <div className="col-span-5 text-slate-950">MOMO IT Technologies Standard</div>
          </div>

          <div className="divide-y divide-slate-200">
            {comparisonRows.map((row) => (
              <div
                key={row.criteria}
                className="grid grid-cols-1 md:grid-cols-12 px-6 py-6 gap-4 md:gap-6 items-start hover:bg-slate-50/50 transition-colors"
              >
                <div className="md:col-span-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-0.5">
                    {row.category}
                  </span>
                  <div className="text-sm font-bold text-slate-950 font-heading">
                    {row.criteria}
                  </div>
                </div>

                <div className="md:col-span-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-500">
                  <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{row.traditional}</span>
                </div>

                <div className="md:col-span-5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-900 font-medium">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{row.momo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
