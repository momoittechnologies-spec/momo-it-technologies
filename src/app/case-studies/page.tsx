import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Laptop,
  Layers,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Database,
  Smartphone,
  Car,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Client Case Studies & Live Deployments | MOMO IT Technologies",
  description:
    "Explore real-world software engineering case studies from MOMO IT Technologies: ReviewSmart AI in-house SaaS platform, AS REFRIGERATIONS multi-city appliance service platform, and MANA Tours fleet booking automation.",
  alternates: {
    canonical: "https://www.momoittechnologies.com/case-studies",
  },
  openGraph: {
    title: "Client Case Studies & Live Deployments | MOMO IT Technologies",
    description:
      "Real-world enterprise systems engineered by MOMO IT Technologies in Kadapa, AP. Featuring ReviewSmart AI, AS REFRIGERATIONS, and MANA Tours & Travels.",
    url: "https://www.momoittechnologies.com/case-studies",
  },
};

const caseStudies = [
  {
    slug: "reviewsmart-ai",
    client: "ReviewSmart AI (Proprietary SaaS)",
    category: "AI SaaS & Reputation Tech",
    tagline: "Contactless QR standees, AI sentiment triage, WhatsApp review automation, and instant 5-star Google review acceleration.",
    location: "Global & Pan-India Commercial SaaS",
    status: "Active SaaS Deployment",
    impact: [
      "Sub-15 second contactless QR review submission requiring zero app install or login",
      "Automated sentiment triage routing 4-5★ directly to Google and complaints to private triage",
      "Automated WhatsApp review follow-ups converting 3x more satisfied in-store customers",
      "Gemini AI review generation assistance prompting relevant keyword-rich customer feedback",
    ],
    techStack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Gemini AI", "Supabase", "WhatsApp Business API"],
    href: "/case-studies/reviewsmart-ai",
  },
  {
    slug: "as-refrigerations",
    client: "AS REFRIGERATIONS",
    category: "Home Services & Field Ops Tech",
    tagline: "Multi-city dual-hub appliance service booking portal, dynamic 0% fee NPCI UPI QR payments, and dual-app mobile shells.",
    location: "Kadapa HQ & Bangalore Hub",
    status: "Live Production System",
    impact: [
      "Zero payment gateway commissions via direct NPCI dynamic UPI QR generation",
      "Seamless multi-city dual branch switching covering 19 Kadapa wards & 25 Bangalore localities",
      "Zero-SMS authentication eliminating recurring OTP gateway costs with 4-digit PIN access",
      "Urban Company-standard mobile native app shells with 6-stage doorstep service tracking",
    ],
    techStack: ["React 19", "Vite", "TypeScript", "Tailwind CSS v4", "Capacitor Mobile", "NPCI UPI Engine", "Firestore"],
    href: "/case-studies/as-refrigerations",
  },
  {
    slug: "mana-tours",
    client: "MANA Tours & Travels",
    category: "Logistics & Fleet Management",
    tagline: "Automated fleet reservation platform, dynamic fare calculator, driver dispatch, and instant WhatsApp ticketing engine.",
    location: "Andhra Pradesh & Regional Corridors",
    status: "Live Production System",
    impact: [
      "100% automated booking workflow replacing manual phone bookings",
      "Instant WhatsApp ticket generation with driver & vehicle details",
      "Transparent dynamic route & vehicle pricing calculator",
      "Unified operations dashboard for fleet management and trip assignments",
    ],
    techStack: ["Next.js", "React", "PostgreSQL", "WhatsApp Cloud API", "Google Maps Matrix API", "Tailwind CSS"],
    href: "/case-studies/mana-tours",
  },
];

export default function CaseStudiesIndexPage() {
  return (
    <div className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 bg-surface-light min-h-screen">
      <div className="max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs font-semibold text-gray-500">
            <li>
              <Link href="/" className="hover:text-brand-600 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li className="text-navy-950 font-bold">Case Studies</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1 rounded-full border border-brand-200/60">
            Proven Commercial Engineering
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-navy-950 tracking-tight leading-tight mt-3 mb-4">
            Real Software Solutions for Real Businesses
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            We don&apos;t just build demo prototypes. MOMO IT TECHNOLOGIES designs, engineers, and operates mission-critical digital systems for businesses that demand reliability, speed, and clean architecture.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="space-y-12 mb-16">
          {caseStudies.map((cs, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-gray-100">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200/60">
                      {cs.category}
                    </span>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>{cs.status}</span>
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500">
                      {cs.location}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                    {cs.client}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl leading-relaxed">
                    {cs.tagline}
                  </p>
                </div>

                <Link
                  href={cs.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md transition-all shrink-0 cursor-pointer"
                >
                  <span>Explore Architecture</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Key Impact & Tech Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
                <div className="lg:col-span-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                    Key Deliverables &amp; Business Impact
                  </h3>
                  <ul className="space-y-2.5">
                    {cs.impact.map((imp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                      Production Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {cs.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-gray-50 text-navy-950 border border-gray-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Visual Interface Preview */}
                <div className="lg:col-span-7">
                  {cs.slug === "reviewsmart-ai" ? (
                    <div className="bg-slate-950 rounded-2xl p-5 text-white border border-cyan-800/60 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                          <span className="font-mono text-cyan-300 font-bold">ReviewSmart AI Engine</span>
                          <span className="text-[10px] bg-cyan-900/60 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-700/50">
                            SaaS Telemetry
                          </span>
                        </div>
                        <a
                          href="https://www.reviewsmart.online"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono hover:underline"
                        >
                          <span>reviewsmart.online</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs mb-4">
                        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                          <div className="text-[10px] text-cyan-400 font-mono uppercase font-bold">Submission</div>
                          <div className="text-sm font-bold text-white mt-0.5">&lt; 15s</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">Zero friction</div>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                          <div className="text-[10px] text-emerald-400 font-mono uppercase font-bold">Review Lift</div>
                          <div className="text-sm font-bold text-white mt-0.5">300%+</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">Google 5★</div>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                          <div className="text-[10px] text-purple-400 font-mono uppercase font-bold">AI Triage</div>
                          <div className="text-sm font-bold text-white mt-0.5">Sentiment</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">Auto routing</div>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                          <div className="text-[10px] text-amber-400 font-mono uppercase font-bold">Delivery</div>
                          <div className="text-sm font-bold text-white mt-0.5">QR Standees</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">Physical kits</div>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-950/60 to-slate-900 border border-cyan-800/40 text-xs flex items-center justify-between">
                        <span className="text-slate-300">
                          Proprietary in-house SaaS built &amp; maintained by MOMO IT Technologies
                        </span>
                        <a
                          href="https://www.reviewsmart.online"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:text-white font-bold flex items-center gap-1 shrink-0 ml-3"
                        >
                          <span>Explore SaaS</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ) : cs.slug === "as-refrigerations" ? (
                    <div className="bg-slate-900 rounded-2xl p-4 text-white border border-slate-800 shadow-lg">
                      <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800 text-xs">
                        <span className="font-mono text-cyan-300 font-bold">Doorstep Service &amp; Field Ops Matrix</span>
                        <span className="text-emerald-400 font-mono text-[11px]">0% Fee Dynamic UPI</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                          <div className="text-[10px] text-gray-400 font-mono">Kadapa Flagship HQ</div>
                          <div className="text-sm font-bold text-white mt-0.5">19 Municipal Wards</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                          <div className="text-[10px] text-gray-400 font-mono">Bangalore East Hub</div>
                          <div className="text-sm font-bold text-white mt-0.5">25 Field Localities</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                          <div className="text-[10px] text-gray-400 font-mono">Payment Engine</div>
                          <div className="text-sm font-bold text-emerald-400 mt-0.5">NPCI Dynamic UPI QR</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                          <div className="text-[10px] text-gray-400 font-mono">Dispatch Logic</div>
                          <div className="text-sm font-bold text-cyan-300 mt-0.5">Priority 1 Auto Routing</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-900 rounded-2xl p-4 text-white border border-slate-800 shadow-lg">
                      <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800 text-xs">
                        <span className="font-mono text-cyan-300 font-bold">Fleet Routing &amp; Dispatch Matrix</span>
                        <span className="text-emerald-400 font-mono text-[11px]">Real-Time Quotations</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                          <div className="text-[10px] text-gray-400 font-mono">Tirupati Airport &amp; Darshan</div>
                          <div className="text-sm font-bold text-white mt-0.5">₹3,200 Sedan</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                          <div className="text-[10px] text-gray-400 font-mono">Bangalore Airport (BLR)</div>
                          <div className="text-sm font-bold text-white mt-0.5">₹5,800 Sedan</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                          <div className="text-[10px] text-gray-400 font-mono">Hyderabad Corridor (RGI)</div>
                          <div className="text-sm font-bold text-white mt-0.5">₹6,500 SUV</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                          <div className="text-[10px] text-gray-400 font-mono">Gandikota Day Tour</div>
                          <div className="text-sm font-bold text-white mt-0.5">₹3,500 Full Day</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 p-3.5 rounded-xl bg-brand-50/50 border border-brand-100 text-xs text-brand-900 leading-relaxed">
                    <strong>Practical Attachment:</strong> MOMO IT Academy students inspect and test features on this live codebase under senior SDET supervision.
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-brand-600 to-navy-950 text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Have a Complex Software Project in Mind?
          </h2>
          <p className="text-brand-100 text-sm sm:text-base max-w-xl mx-auto mb-8">
            From Kadapa, Andhra Pradesh to global startups, we deliver battle-tested software systems on time and within budget.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-white text-brand-700 hover:bg-brand-50 font-bold text-sm shadow-md transition-all"
            >
              Request Free Technical Consultation
            </Link>
            <a
              href="https://wa.me/918639831132?text=Hello%20MOMO%20IT%20Technologies!%20I%20would%20like%20to%20discuss%20a%20software%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm border border-brand-500/40 transition-all"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
