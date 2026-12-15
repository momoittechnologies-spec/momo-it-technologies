import React from "react";
import Link from "next/link";
import { Globe2, ArrowUpRight } from "lucide-react";

const regions = [
  {
    name: "North America & Europe",
    label: "EST · GMT · CET Overlap",
    desc: "Dedicated SaaS, Next.js, and AI engineering sprints with daily US morning & UK/EU afternoon standups.",
    link: "/services",
    linkText: "Explore Solutions",
  },
  {
    name: "Middle East & APAC",
    label: "UAE · Singapore · Australia",
    desc: "Rapid GST/SGT delivery for FinTech, booking portals, multilingual WhatsApp AI bots, and mobile apps.",
    link: "/services/ai-automation",
    linkText: "AI & Solutions",
  },
  {
    name: "Bengaluru & Pan-India",
    label: "Enterprise Metro Hubs",
    desc: "Microservices, Spring Boot APIs, enterprise ERPs, and dedicated CI/CD QA automation pods.",
    link: "/services/qa-automation",
    linkText: "QA & Enterprise",
  },
  {
    name: "Kadapa Engineering HQ",
    label: "India Delivery Center",
    desc: "Registered HQ & R&D Lab at 4/106, Chowdeswari Temple Lane, Krishnapuram, Kadapa — 516003.",
    link: "/kadapa",
    linkText: "HQ Details",
  },
];

export default function ServiceRegions() {
  return (
    <section className="py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-slate-500">
            <Globe2 className="w-3.5 h-3.5 text-blue-600" />
            <span>Global Delivery Presence</span>
          </div>
          <p className="text-xs text-slate-500">
            Engineering HQ in India · Serving clients across US, UK, EU, UAE, APAC &amp; India
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px sm:bg-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white">
          {regions.map((reg) => (
            <Link
              key={reg.name}
              href={reg.link}
              className="bg-white p-5 flex flex-col justify-between hover:bg-slate-50 transition-colors group"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-blue-600 font-semibold block mb-1">
                  {reg.label}
                </span>
                <h3 className="text-sm font-bold text-slate-950 font-heading mb-1.5 group-hover:text-blue-600 transition-colors">
                  {reg.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {reg.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:text-blue-600">
                <span>{reg.linkText}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
