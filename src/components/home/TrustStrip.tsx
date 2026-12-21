import React from "react";
import Link from "next/link";
import { ShieldCheck, Star, Globe2, Layers, ArrowUpRight } from "lucide-react";

const trustMetrics = [
  {
    icon: Star,
    accent: "text-amber-400",
    metric: "5.0 ★",
    title: "Verified Rating",
    subtitle: "Top-Rated Engineering & Client Satisfaction",
  },
  {
    icon: Globe2,
    accent: "text-blue-400",
    metric: "Global",
    title: "Timezone Overlap",
    subtitle: "US EST · UK/EU GMT · UAE GST · India IST",
  },
  {
    icon: ShieldCheck,
    accent: "text-emerald-400",
    metric: "100%",
    title: "Code & IP Ownership",
    subtitle: "Mutual NDA, Full Git Repo & Cloud Handover",
  },
  {
    icon: Layers,
    accent: "text-cyan-400",
    metric: "LEAD PRO MAX",
    title: "Flagship In-House SaaS",
    subtitle: "B2B Lead Intelligence & Revenue Command Platform",
    href: "/products/lead-pro-max",
    imageSrc: "/brand/lead-pro-max-monogram.png",
  },
];

const techStack = [
  { name: "Next.js 15", category: "Edge Web" },
  { name: "React 19", category: "UI Engine" },
  { name: "TypeScript", category: "Type-Safe" },
  { name: "Flutter 3.x", category: "iOS & Android" },
  { name: "Java 21", category: "Enterprise" },
  { name: "Spring Boot 3", category: "Microservices" },
  { name: "Python FastAPI", category: "AI Backends" },
  { name: "PostgreSQL", category: "ACID Store" },
  { name: "Supabase", category: "Realtime Cloud" },
  { name: "Playwright", category: "E2E QA" },
  { name: "Selenium 4", category: "Automation" },
  { name: "Docker", category: "Containers" },
  { name: "Redis", category: "Cache" },
  { name: "Google Gemini", category: "Agentic AI" },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Verified Engineering Credentials and Stack"
      className="bg-[#040a18] border-y border-white/10 text-white overflow-hidden"
    >
      {/* 4-Column Architectural Hairline Ledger */}
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px sm:bg-white/[0.08] border-x border-white/[0.06]">
          {trustMetrics.map((item, idx) => {
            const Icon = item.icon;
            const inner = (
              <div className="h-full bg-[#040a18] px-5 py-6 sm:px-6 flex items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                    {"imageSrc" in item && item.imageSrc ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.imageSrc}
                        alt=""
                        width={16}
                        height={16}
                        className="w-4 h-4 object-contain shrink-0"
                      />
                    ) : (
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${item.accent}`} />
                    )}
                    <span>{item.title}</span>
                  </div>
                  <div className="text-lg sm:text-xl font-bold tracking-tight text-white font-heading">
                    {item.metric}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                {item.href && (
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors mt-0.5" />
                )}
              </div>
            );

            return item.href ? (
              <Link key={idx} href={item.href} className="group block">
                {inner}
              </Link>
            ) : (
              <div key={idx}>{inner}</div>
            );
          })}
        </div>
      </div>

      {/* Minimalist Monochrome Technology Bar */}
      <div className="border-t border-white/[0.07] bg-[#030712] py-3.5 relative overflow-hidden marquee-container">
        <div className="absolute left-0 top-0 bottom-0 w-14 sm:w-28 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-14 sm:w-28 bg-gradient-to-l from-[#030712] to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee marquee-track items-center gap-6">
          {[...techStack, ...techStack].map((tech, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2.5 text-xs shrink-0 select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70" />
              <span className="text-slate-200 font-semibold tracking-tight">
                {tech.name}
              </span>
              <span className="text-[11px] text-slate-500 font-mono">
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
