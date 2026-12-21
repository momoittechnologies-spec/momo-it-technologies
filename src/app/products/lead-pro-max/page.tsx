import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowRight,
  ShieldCheck,
  Database,
  Bot,
  Users,
  BarChart3,
  CheckCircle2,
  Lock,
  Sparkles,
  Layers,
  Globe2,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "LEAD PRO MAX | Flagship B2B Lead Intelligence & Revenue SaaS — MOMO IT Technologies",
  description:
    "LEAD PRO MAX is MOMO IT Technologies' flagship SaaS platform in active development: compliant zero-scraping B2B discovery, evidence-gated AI qualification, role-based sales workflows, and executive command-centre analytics.",
  alternates: {
    canonical: "https://www.momoittechnologies.com/products/lead-pro-max",
  },
  openGraph: {
    title: "LEAD PRO MAX — Flagship B2B Lead Intelligence & Sales Command SaaS",
    description:
      "Built by MOMO IT Technologies for B2B growth teams: compliant organisation discovery, local & cloud AI research dossiers, configurable scoring rubrics, and human-in-the-loop approval governance.",
    url: "https://www.momoittechnologies.com/products/lead-pro-max",
  },
};

const coreModules = [
  {
    num: "01",
    icon: Database,
    title: "Compliant B2B Discovery (Zero Scraping)",
    desc: "Ingest organisation-level prospects from OpenStreetMap Overpass, Wikidata, and audited CSV pipelines with fuzzy deduplication and sticky opt-out enforcement.",
    specs: [
      "OpenStreetMap Overpass & Wikidata connectors",
      "Dry-run CSV importer with fuzzy duplicate matching",
      "Strict robots.txt checks & automated PII redaction",
      "Permanent DO_NOT_CONTACT suppression protection",
    ],
  },
  {
    num: "02",
    icon: Bot,
    title: "AI Research & Evidence Qualification",
    desc: "Hybrid AI synthesis powered by local Ollama models or cloud LLMs, gated by configurable 100-point scoring rubrics and documented human permission checks.",
    specs: [
      "Local Qwen / Ollama privacy-first inference option",
      "Configurable 6-criteria weighted qualification rubric",
      "Mandatory documented permission-to-contact gate",
      "Source-cited dossiers — zero opaque black-box scoring",
    ],
  },
  {
    num: "03",
    icon: Users,
    title: "Role-Based Workforce & Sales Desk",
    desc: "Dedicated operational workspaces for CEO, Marketing Head, Supervisors, Marketing Executives, Sales Closers, and HR with strict separation of duties.",
    specs: [
      "Campaign-scoped email drafting & manager attestation",
      "Discovery deal stages & milestone quotation revisions",
      "Daily 7-day IST / global executive task workstation",
      "Immutable database-level audit and event ledgers",
    ],
  },
  {
    num: "04",
    icon: BarChart3,
    title: "CEO Command Centre & Office Connect",
    desc: "Executive funnel telemetry, period-over-period conversion tracking, automated backup verification, and Cloudflare Worker + D1 edge synchronization.",
    specs: [
      "All-time & windowed discovery-to-won funnel analytics",
      "Worker heartbeat telemetry & queue diagnostics",
      "Encrypted backup & restore verification workflows",
      "Cloudflare Worker & D1 hybrid edge control plane",
    ],
  },
];

const architecturePillars = [
  {
    label: "Privacy & Compliance",
    value: "Zero Scraping · Sticky Opt-Out · PII Redaction",
  },
  {
    label: "AI Architecture",
    value: "Ollama Local LLMs + Hybrid Cloud API Readiness",
  },
  {
    label: "Cloud & Edge Sync",
    value: "Cloudflare Workers · D1 Database · Encrypted Relays",
  },
  {
    label: "Security Controls",
    value: "RBAC · Segregation of Duties · Immutable Audit Logs",
  },
  {
    label: "Product Status",
    value: "Flagship SaaS in Active Development · Early Access Open",
  },
];

const faqs = [
  {
    q: "What is LEAD PRO MAX?",
    a: "LEAD PRO MAX is MOMO IT Technologies' flagship in-house software product being developed as a multi-tenant B2B SaaS platform. It unifies compliant business discovery, AI-assisted organisation research, evidence-based lead qualification, team task management, and executive sales analytics in one governed workspace.",
  },
  {
    q: "How is LEAD PRO MAX different from automated cold-scraping tools?",
    a: "Unlike bulk scrapers or auto-spammers, LEAD PRO MAX enforces zero-scraping public directory connectors (OpenStreetMap Overpass and Wikidata), mandatory robots.txt compliance, human-attested contact permission gates, immutable audit logs, and sticky DO_NOT_CONTACT suppression.",
  },
  {
    q: "Can we run AI research privately without sending proprietary data to third-party clouds?",
    a: "Yes. Its architecture supports local open-weight models via Ollama (such as Qwen3) alongside hybrid cloud model routing, giving organizations full control over privacy, compliance, and monthly AI expenditure.",
  },
  {
    q: "How can our business request early access or a live technical walkthrough?",
    a: "We are onboarding early-access pilot partners while completing multi-tenant SaaS packaging. Use our Contact page or email info@momoittechnologies.com to schedule a live founder-led walkthrough.",
  },
];

export default function LeadProMaxPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.momoittechnologies.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "LEAD PRO MAX",
            item: "https://www.momoittechnologies.com/products/lead-pro-max",
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.momoittechnologies.com/products/lead-pro-max#software",
        name: "LEAD PRO MAX",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Windows, Linux, Cloudflare Edge",
        creator: {
          "@id": "https://www.momoittechnologies.com/#organization",
        },
        description:
          "Flagship B2B lead intelligence, AI qualification, role-based sales governance, and CEO command-centre SaaS platform in active development by MOMO IT TECHNOLOGIES.",
        featureList: [
          "Compliant Zero-Scraping B2B Discovery",
          "Local Ollama & Hybrid AI Research",
          "Configurable 100-Point Qualification Rubrics",
          "Human-in-the-Loop Sales & Email Governance",
          "CEO Command Centre & Cloudflare D1 Office Connect",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dark Midnight SaaS Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-20 bg-[#040a18] text-white border-b border-white/10">
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <li>
                <Link href="/" className="hover:text-cyan-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-cyan-300 font-semibold">LEAD PRO MAX</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-xs font-mono text-cyan-300">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>FLAGSHIP SAAS PRODUCT · ACTIVE DEVELOPMENT</span>
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/[0.06] border border-white/15 p-2.5 flex items-center justify-center shrink-0 shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/lead-pro-max-monogram.png"
                    alt="LEAD PRO MAX Monogram"
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight font-heading leading-[1.08]">
                  LEAD PRO MAX
                </h1>
              </div>
              <p className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight font-heading leading-[1.15] text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-sky-100">
                Human-in-the-Loop B2B Lead Intelligence &amp; Revenue Command SaaS
              </p>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                MOMO IT Technologies is packaging our battle-tested enterprise virtual sales office into a multi-tenant SaaS platform—combining zero-scraping discovery, AI research dossiers, permission-gated qualification, and CEO funnel telemetry.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all"
                >
                  <span>Request SaaS Early Access</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`mailto:info@momoittechnologies.com?subject=${encodeURIComponent(
                    "LEAD PRO MAX — Early Access & SaaS Demo Request"
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white font-bold text-sm border border-white/15 transition-all"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Book Live Walkthrough</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-mono text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Zero Cold Scraping
                </span>
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <ShieldCheck className="w-3.5 h-3.5" /> Immutable Audit Ledgers
                </span>
                <span className="inline-flex items-center gap-1.5 text-blue-300">
                  <Lock className="w-3.5 h-3.5" /> Local &amp; Cloud AI Ready
                </span>
              </div>
            </div>

            {/* Technical Specification Panel */}
            <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8 font-mono text-xs">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <span className="uppercase tracking-wider text-slate-400 font-semibold">
                  SaaS Architecture Profile
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                  Early Access
                </span>
              </div>
              <dl className="divide-y divide-white/[0.08]">
                {architecturePillars.map((item) => (
                  <div key={item.label} className="py-3.5 flex flex-col gap-1">
                    <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-sans font-semibold text-white">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Core 4 SaaS Modules */}
      <section className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
              Platform Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-heading">
              Four integrated layers from discovery to executive closing.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {coreModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.num}
                  className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-sm font-bold text-slate-400">
                        MODULE {mod.num}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-950 font-heading mb-2.5">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {mod.desc}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-5 border-t border-slate-100">
                    {mod.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Teams Choose Governed AI Revenue Ops */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
                Governance-First SaaS
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-heading mb-4">
                Built for real organizations—not uncontrolled auto-bots.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Modern B2B companies cannot risk domain blacklisting, compliance violations, or hallucinated AI emails sent directly to prospects. LEAD PRO MAX pairs AI research speed with mandatory human approval gates.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Join Early Access Waitlist</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services/ai-automation"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 text-xs sm:text-sm font-bold border border-slate-200 transition-colors"
                >
                  <Layers className="w-4 h-4 text-blue-600" />
                  <span>Custom AI Engineering</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((item, idx) => (
                <div key={item.q} className="py-6">
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 font-heading mb-2 flex items-baseline gap-3">
                    <span className="text-xs font-mono text-blue-600">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item.q}</span>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed pl-7">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-3">
            <Globe2 className="w-4 h-4" />
            <span>Global Early Access · Multi-Tenant SaaS Onboarding</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-heading mb-4">
            Want LEAD PRO MAX tailored for your sales organization?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mb-8">
            Schedule a private architecture demo with founder Mohan Damerla and our engineering team to preview workflows or reserve early SaaS onboarding.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/20 transition-all"
          >
            <span>Request Private Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
