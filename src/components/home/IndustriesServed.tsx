import React from "react";
import Link from "next/link";
import {
  Wrench,
  Car,
  Utensils,
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

const industries = [
  {
    icon: Wrench,
    title: "Field Services & HVAC Maintenance",
    desc: "Multi-city technician dispatch, automated job scheduling, zero-commission direct payment rails, and customer/partner mobile apps.",
    example: "Field Operations & Dispatch",
    href: "/services/business-software",
  },
  {
    icon: Car,
    title: "Travel, Mobility & Fleet Logistics",
    desc: "Automated cab reservation portals, outstation route calculation, and instant WhatsApp dispatch confirmation.",
    example: "Fleet & Booking Portals",
    href: "/services/web-development",
  },
  {
    icon: ShoppingBag,
    title: "Retail, Wholesale & E-Commerce",
    desc: "Direct Next.js storefronts, omnichannel inventory sync, dynamic payment counters, and automated invoicing.",
    example: "E-Commerce & POS Systems",
    href: "/services/ecommerce-development",
  },
  {
    icon: Utensils,
    title: "Hospitality, Dining & Cloud Kitchens",
    desc: "Direct ordering PWAs, Kitchen Display Systems, and automated QR customer feedback workflows bypassing high marketplace cuts.",
    example: "Hospitality & POS Automation",
    href: "/services/ai-automation",
  },
  {
    icon: Stethoscope,
    title: "Healthcare, Clinics & Diagnostics",
    desc: "Appointment scheduling, digital lab report workflows, patient CRM, and automated WhatsApp follow-up.",
    example: "Clinical Portals",
    href: "/services/software-development",
  },
  {
    icon: GraduationCap,
    title: "Education & Career Academies",
    desc: "Admissions pipelines, LMS tracking, batch operations, and public certificate verification registries.",
    example: "MOMO Academy Portal",
    href: "/academy",
  },
  {
    icon: Briefcase,
    title: "Professional Services & Enterprise Ops",
    desc: "Bespoke internal ERPs, multi-role access control, automated client billing, and executive reporting dashboards.",
    example: "Custom Enterprise ERP",
    href: "/services/business-software",
  },
];

export default function IndustriesServed() {
  return (
    <section id="industries" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
              05 / Industry Domains
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-heading">
              Domain software engineered around real operations.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Rather than adapting generic templates, we build industry-specific workflows that eliminate manual bottlenecks and marketplace commissions.
          </p>
        </div>

        {/* Clean 2-Column Editorial Directory Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl border border-slate-200 bg-white overflow-hidden divide-y md:divide-y-0 md:gap-px md:bg-slate-200">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <Link
                key={ind.title}
                href={ind.href}
                className="bg-white p-6 sm:p-8 flex items-start justify-between gap-5 hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-900 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-base sm:text-lg font-bold text-slate-950 font-heading group-hover:text-blue-600 transition-colors">
                        {ind.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2.5">
                      {ind.desc}
                    </p>
                    <span className="text-[11px] font-mono text-slate-500">
                      Reference: {ind.example}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 mt-1 transition-colors" />
              </Link>
            );
          })}

          {/* Final Grid Anchor Slot */}
          <Link
            href="/contact"
            className="bg-slate-950 text-white p-6 sm:p-8 flex items-center justify-between gap-5 hover:bg-slate-900 transition-colors group"
          >
            <div>
              <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider mb-1">
                Custom Architecture
              </div>
              <div className="text-lg font-bold font-heading">
                Need a specialized workflow for your industry?
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Schedule a 30-minute technical discovery call with our engineering leads.
              </p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-cyan-400 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
