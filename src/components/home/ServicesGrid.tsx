import React from "react";
import Link from "next/link";
import {
  Code2,
  Bot,
  Smartphone,
  Cloud,
  ArrowRight,
  ArrowUpRight,
  Calculator,
} from "lucide-react";

const pillars = [
  {
    num: "01",
    title: "Custom Software & SaaS Platforms",
    subtitle: "Multi-tenant web systems, APIs, and modern cloud microservices.",
    description:
      "We architect and ship scalable web applications using Next.js 15, React 19, TypeScript, and Spring Boot—backed by PostgreSQL ACID schemas, strict type safety, and edge performance.",
    icon: Code2,
    features: [
      "Multi-Tenant SaaS & Subscription Billing",
      "Next.js 15 App Router & Edge Rendering",
      "Java 21, Spring Boot 3 & Node.js Backends",
      "PostgreSQL & Supabase Row-Level Security",
    ],
    tech: ["Next.js 15", "React 19", "TypeScript", "Spring Boot", "PostgreSQL"],
    primaryLink: "/services/web-development",
    primaryLabel: "Web & SaaS Engineering",
    secondaryLink: "/services/software-development",
    secondaryLabel: "Enterprise Systems",
  },
  {
    num: "02",
    title: "AI Solutions & Intelligent Automation",
    subtitle: "Agentic workflows, enterprise RAG, and automated WhatsApp pipelines.",
    description:
      "Turn manual bottlenecks into autonomous operations. We deploy structured LLM tool-calling agents, private document RAG over your databases, and 24/7 WhatsApp Business workflows.",
    icon: Bot,
    features: [
      "Structured Agentic Workflows & Tool Calling",
      "Enterprise RAG & pgvector Retrieval",
      "WhatsApp Cloud API Customer Automation",
      "OCR & Automated Invoice/Document Pipelines",
    ],
    tech: ["Gemini API", "LangGraph", "Python", "FastAPI", "pgvector"],
    primaryLink: "/services/ai-automation",
    primaryLabel: "AI & Automation",
    secondaryLink: "/services/business-software",
    secondaryLabel: "Business ERPs",
  },
  {
    num: "03",
    title: "Mobile Applications & Quality Engineering",
    subtitle: "Cross-platform mobile apps paired with CI/CD automated QA pods.",
    description:
      "Ship fluid iOS and Android applications from a single Dart/Flutter codebase with offline sync, backed by dedicated SDET QA pods running Playwright and Selenium 4 test suites.",
    icon: Smartphone,
    features: [
      "Flutter 3.x iOS & Android Native Builds",
      "Offline Caching, Biometrics & Push Alerts",
      "Playwright & Selenium 4 CI/CD Suites",
      "RestAssured API Contract Verification",
    ],
    tech: ["Flutter", "Dart", "Playwright", "Selenium 4", "RestAssured"],
    primaryLink: "/services/mobile-app-development",
    primaryLabel: "Mobile Engineering",
    secondaryLink: "/services/qa-automation",
    secondaryLabel: "QA Automation Pods",
  },
  {
    num: "04",
    title: "Cloud Infrastructure, Commerce & POS",
    subtitle: "Containerized cloud releases, custom storefronts, and billing hardware.",
    description:
      "Reliable Docker deployments, zero-commission dynamic NPCI UPI checkout flows, custom storefronts, and ESC/POS thermal billing software engineered for commercial throughput.",
    icon: Cloud,
    features: [
      "Docker Orchestration & Zero-Downtime Releases",
      "Custom E-Commerce & Direct NPCI UPI Checkout",
      "58mm/80mm ESC/POS Thermal Receipt Engines",
      "Technical SEO & Core Web Vitals Optimization",
    ],
    tech: ["Docker", "Vercel Edge", "AWS", "Redis", "ESC/POS"],
    primaryLink: "/architecture",
    primaryLabel: "Systems Architecture",
    secondaryLink: "/services/ecommerce-development",
    secondaryLabel: "E-Commerce Platforms",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
              01 / Engineering Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-slate-950 tracking-tight leading-[1.12] font-heading">
              Systems built for production load, not prototypes.
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-md">
              We operate as dedicated engineering pods rather than ticket-takers. Every system is engineered with clean domain models, automated tests, and 100% source code ownership.
            </p>

            {/* Key Quick Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-colors"
              >
                <span>Explore All 10 Disciplines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services#estimator"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 font-semibold text-xs sm:text-sm border border-slate-200 transition-colors"
              >
                <Calculator className="w-4 h-4 text-blue-600" />
                <span>Scope Calculator</span>
              </Link>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 max-w-sm">
              <div>
                <div className="text-2xl font-extrabold text-slate-950 font-heading">2-Week</div>
                <div className="text-xs text-slate-500 mt-0.5">Verified Agile Sprint Cadence</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-950 font-heading">100%</div>
                <div className="text-xs text-slate-500 mt-0.5">Client Repository Ownership</div>
              </div>
            </div>
          </div>

          {/* Right Architectural Capability List */}
          <div className="lg:col-span-7 space-y-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.num}
                  className="rounded-2xl border border-slate-200 bg-white hover:border-blue-600/40 hover:bg-slate-50/40 p-6 sm:p-8 transition-all duration-200 group"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-slate-950 text-white flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono font-semibold text-blue-600 uppercase tracking-wider block">
                          Pillar {pillar.num}
                        </span>
                        <h3 className="text-xl font-bold text-slate-950 tracking-tight font-heading">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-slate-800 mb-2">
                    {pillar.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {pillar.description}
                  </p>

                  {/* Compact 2-Col Feature Specs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 py-4 border-y border-slate-100 mb-5">
                    {pillar.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stack & Action Links */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <Link
                        href={pillar.secondaryLink}
                        className="text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        {pillar.secondaryLabel}
                      </Link>
                      <Link
                        href={pillar.primaryLink}
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        <span>{pillar.primaryLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
