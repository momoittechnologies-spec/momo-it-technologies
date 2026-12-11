import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowLeft,
  Sparkles,
  Star,
  CheckCircle2,
  ExternalLink,
  QrCode,
  ShieldCheck,
  Zap,
  Bot,
  MessageCircle,
  TrendingUp,
  Building2,
  ArrowRight,
} from "lucide-react";
import { caseStudiesData } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: "ReviewSmart AI Case Study — Automated Google Review & Reputation Platform | MOMO IT Technologies",
  description:
    "How MOMO IT Technologies engineered ReviewSmart AI, an in-house proprietary SaaS platform automating 5-star Google review collection, QR funnels, and AI sentiment triage.",
  alternates: {
    canonical: "https://www.momoittechnologies.com/case-studies/reviewsmart-ai",
  },
  openGraph: {
    title: "ReviewSmart AI Case Study — Automated Google Review & Reputation Platform | MOMO IT Technologies",
    description:
      "Proprietary AI SaaS engineered by MOMO IT Technologies to convert customer footfall into 5-star Google Business ratings with smart QR funnels and automated WhatsApp workflows.",
    url: "https://www.momoittechnologies.com/case-studies/reviewsmart-ai",
  },
};

export default function ReviewSmartAiCaseStudy() {
  const study = caseStudiesData.find((c) => c.id === "reviewsmart-ai")!;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "ReviewSmart AI — Intelligent Reputation Platform",
        operatingSystem: "Web / Cloud SaaS",
        applicationCategory: "BusinessApplication / ReputationManagement",
        url: "https://www.reviewsmart.online",
        author: {
          "@type": "Organization",
          name: "MOMO IT TECHNOLOGIES",
          url: "https://www.momoittechnologies.com",
        },
      },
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
            name: "Case Studies",
            item: "https://www.momoittechnologies.com/case-studies",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "ReviewSmart AI",
            item: "https://www.momoittechnologies.com/case-studies/reviewsmart-ai",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 bg-slate-50 min-h-screen font-sans">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back Navigation */}
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Case Studies</span>
          </Link>

          {/* Hero Banner */}
          <div className="bg-gradient-to-br from-[#040a18] via-[#07132e] to-[#040a18] text-white rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl relative overflow-hidden mb-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-cyan-300 font-mono mb-6 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Proprietary In-House AI SaaS Product</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4 font-heading">
                ReviewSmart AI: Intelligent Google Review Acceleration Platform
              </h1>

              <p className="text-base sm:text-lg text-gray-300 max-w-3xl leading-relaxed mb-8">
                How MOMO IT Technologies engineered an autonomous reputation intelligence SaaS that converts in-store customer experiences into verified 5-star Google Business ratings with smart contactless QR standees and AI sentiment routing.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://www.reviewsmart.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                >
                  <span>Visit ReviewSmart AI Live</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/15 backdrop-blur-md transition-all"
                >
                  <span>Inquire for Your Business</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {study.highlights.map((h, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  {h.label}
                </div>
                <div className="text-base sm:text-lg font-bold text-navy-950">
                  {h.value}
                </div>
              </div>
            ))}
          </div>

          {/* Editorial Content Breakdown */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200/90 shadow-sm space-y-12">
            
            {/* The Challenge */}
            <section>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 mb-2 font-mono">
                <span>01. The Commercial Challenge</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mb-4 font-heading">
                The Asymmetric Google Review Paradox for Local Merchants
              </h2>
              <p className="text-base text-gray-700 leading-relaxed">
                Local commercial businesses—including dental clinics, diagnostic laboratories, restaurants, fashion boutiques, automotive centers, and regional service hubs—routinely deliver high-quality customer experiences. However, their Google Business profiles rarely reflect their true quality.
              </p>
              <div className="mt-4 p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-sm text-amber-900 leading-relaxed">
                <strong>The Core Problem:</strong> While unhappy customers actively seek out online review pages to post negative feedback, over <strong>90% of satisfied customers never leave a review</strong> because the manual process (searching for the business, logging in, writing prose) introduces too much friction.
              </div>
            </section>

            {/* The Engineering Solution */}
            <section className="border-t border-gray-100 pt-10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-2 font-mono">
                <span>02. The Engineered Solution</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mb-4 font-heading">
                Frictionless QR Funnels &amp; AI-Powered Sentiment Routing
              </h2>
              <p className="text-base text-gray-700 leading-relaxed mb-6">
                MOMO IT Technologies designed and deployed <strong>ReviewSmart AI</strong> (<a href="https://www.reviewsmart.online" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold underline">www.reviewsmart.online</a>) to eliminate all customer friction through a 15-second mobile flow:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-slate-50 border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-navy-950 text-sm mb-1">Contactless Smart QR Standees</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Custom acrylic NFC &amp; QR tabletop standees placed at reception and billing counters that launch the review flow in 1 second without app installation.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center mb-3">
                    <Bot className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-navy-950 text-sm mb-1">AI Sentiment Pre-Screening</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Happy ratings (4★ &amp; 5★) are instantly routed to the live Google Business review box with AI-suggested review prompts. Unhappy feedback is routed privately to management for instant service recovery.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-gray-200">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-navy-950 text-sm mb-1">WhatsApp Automated Delivery</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Automated, polite post-purchase WhatsApp review requests triggered following service completion, driving high conversion rates across mobile devices.
                  </p>
                </div>
              </div>
            </section>

            {/* Results & Commercial Impact */}
            <section className="border-t border-gray-100 pt-10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2 font-mono">
                <span>03. Measured Commercial Results</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mb-6 font-heading">
                Accelerated 5-Star Reviews &amp; Google Map 3-Pack Visibility
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {study.results.map((res, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-gray-100">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 font-medium leading-relaxed">{res}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Technology Stack */}
            <section className="border-t border-gray-100 pt-10">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 font-mono">
                Architecture &amp; Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {study.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

          </div>

          {/* CTA Box */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-10 text-white text-center shadow-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3 font-heading">
              Want to Deploy ReviewSmart AI for Your Business?
            </h3>
            <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto mb-6">
              Contact our product engineering team to get custom QR tabletop standees and setup automated review acceleration for your store or clinic.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl bg-white text-blue-700 font-bold text-sm shadow-md hover:bg-blue-50 transition-all"
              >
                Schedule Product Demo
              </Link>
              <a
                href="https://wa.me/918639831132?text=Hi%20MOMO%20IT,%20I%20would%20like%20to%20learn%20more%20about%20ReviewSmart%20AI%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-blue-800/60 hover:bg-blue-800/90 text-white font-bold text-sm border border-white/20 transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
