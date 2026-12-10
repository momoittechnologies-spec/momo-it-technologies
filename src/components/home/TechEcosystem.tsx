"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Code2,
  Server,
  Smartphone,
  ShieldCheck,
  Bot,
  Database,
  ArrowUpRight,
} from "lucide-react";

const techCategories = [
  {
    id: "frontend",
    num: "01",
    category: "Frontend & Edge Web",
    icon: Code2,
    href: "/services/web-development",
    description:
      "Reactive web platforms engineered for sub-second TTFB, static edge caching, and strict TypeScript maintainability.",
    technologies: [
      { name: "Next.js 15 App Router", role: "Hybrid SSR & Static Edge Caching", badge: "Edge Ready" },
      { name: "React 19 & TypeScript", role: "Component Systems & Type Safety", badge: "Strict Types" },
      { name: "Tailwind CSS", role: "Zero-Runtime Design Token Layer", badge: "Design Tokens" },
      { name: "Vercel Edge Network", role: "Global CDN & Zero-Downtime Previews", badge: "Global CDN" },
    ],
  },
  {
    id: "backend",
    num: "02",
    category: "Backend & Microservices",
    icon: Server,
    href: "/services/software-development",
    description:
      "High-concurrency APIs, resilient payment engines, and clean domain architectures built for commercial load.",
    technologies: [
      { name: "Java 21 & Spring Boot 3", role: "Enterprise Microservices & ERPs", badge: "Enterprise" },
      { name: "Node.js / Express", role: "Asynchronous REST & Webhook Gateways", badge: "High I/O" },
      { name: "Python FastAPI", role: "LLM Orchestration & Data Pipelines", badge: "AI Services" },
      { name: "Supabase Edge Functions", role: "Low-Latency Serverless Compute", badge: "Serverless" },
    ],
  },
  {
    id: "database",
    num: "03",
    category: "Databases & Caching",
    icon: Database,
    href: "/services/software-development",
    description:
      "ACID transactional databases, sub-millisecond session caches, and pgvector embeddings for semantic search.",
    technologies: [
      { name: "PostgreSQL & Supabase", role: "ACID Relational Storage & RLS", badge: "ACID Core" },
      { name: "MySQL 8", role: "Relational Schemas & Query Tuning", badge: "Enterprise SQL" },
      { name: "Redis", role: "In-Memory Caching & Rate Limiting", badge: "< 1ms Cache" },
      { name: "pgvector", role: "Vector Similarity Search for RAG", badge: "Embeddings" },
    ],
  },
  {
    id: "mobile",
    num: "04",
    category: "Cross-Platform Mobile",
    icon: Smartphone,
    href: "/services/mobile-app-development",
    description:
      "Fluid 60 FPS iOS and Android applications delivered from one clean codebase with offline-first sync.",
    technologies: [
      { name: "Google Flutter & Dart", role: "Compiled Native iOS & Android", badge: "60 FPS" },
      { name: "Capacitor App Shells", role: "Hybrid Customer & Technician Apps", badge: "Field Ops" },
      { name: "Firebase Cloud Messaging", role: "Realtime Dispatch & Push Alerts", badge: "Realtime" },
      { name: "SQLite Offline Cache", role: "Resilient Low-Network Field Mode", badge: "Offline Sync" },
    ],
  },
  {
    id: "ai",
    num: "05",
    category: "AI & Workflow Automation",
    icon: Bot,
    href: "/services/ai-automation",
    description:
      "Structured LLM pipelines, WhatsApp Cloud API bots, and hardware ESC/POS thermal billing integrations.",
    technologies: [
      { name: "Google Gemini API & OpenAI", role: "Multimodal & Structured JSON AI", badge: "Frontier LLM" },
      { name: "LangChain & LangGraph", role: "Tool-Calling Agent Orchestration", badge: "Agentic" },
      { name: "WhatsApp Cloud API", role: "Automated Booking & Support Flows", badge: "24/7 Bot" },
      { name: "ESC/POS Hardware Engine", role: "58mm/80mm Thermal POS Printing", badge: "Retail POS" },
    ],
  },
  {
    id: "qa",
    num: "06",
    category: "Quality & CI/CD Pipelines",
    icon: ShieldCheck,
    href: "/services/qa-automation",
    description:
      "Continuous regression testing and API contract verification built directly into deployment pipelines.",
    technologies: [
      { name: "Playwright", role: "Cross-Browser End-to-End Suites", badge: "E2E QA" },
      { name: "Selenium WebDriver 4", role: "Java / TestNG / Cucumber BDD", badge: "Enterprise QA" },
      { name: "RestAssured & Postman", role: "Automated API Schema Assertions", badge: "API Testing" },
      { name: "GitHub Actions", role: "Automated PR Gates & Releases", badge: "CI/CD" },
    ],
  },
];

export default function TechEcosystem() {
  const [activeId, setActiveId] = useState<string>("frontend");
  const current = techCategories.find((c) => c.id === activeId) || techCategories[0];
  const ActiveIcon = current.icon;

  return (
    <section id="tech-stack" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
            04 / Technology Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-heading">
            Production stack built for longevity.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Inspect the modern tools and architectural standards our engineering squads deploy across web, mobile, AI, and QA layers.
          </p>
        </div>

        {/* Interactive Split Stack Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
          {/* Left Navigation Column */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/70 divide-y divide-slate-200/80">
            {techCategories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveId(cat.id)}
                  className={`w-full px-5 py-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-white text-slate-950 border-l-4 border-l-blue-600"
                      : "text-slate-600 hover:bg-white/70 hover:text-slate-950 border-l-4 border-l-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? "text-blue-600" : "text-slate-400"
                      }`}
                    />
                    <span className="text-sm font-semibold truncate">{cat.category}</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 shrink-0">
                    {cat.num}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Specification Panel */}
          <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between bg-white">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-slate-950 text-white flex items-center justify-center">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-blue-600 uppercase tracking-wider">
                      Layer {current.num}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-950 font-heading">
                      {current.category}
                    </h3>
                  </div>
                </div>

                <Link
                  href={current.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  <span>Explore Service Spec</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
                {current.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {current.technologies.map((t) => (
                  <div
                    key={t.name}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold text-slate-950">{t.name}</span>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white text-blue-700 border border-slate-200 shrink-0">
                        {t.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{t.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 font-mono">
              <span>Standardized CI/CD + TypeScript Baseline</span>
              <Link href="/architecture" className="text-slate-900 hover:text-blue-600 font-semibold">
                Full System Architecture Blueprint →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
