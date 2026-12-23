"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

export const homeFaqs = [
  {
    q: "How do you estimate project costs and delivery timelines?",
    a: "We work on transparent, fixed-milestone pricing or dedicated monthly engineering pods. Following a free 30-minute discovery consultation, our solutions architects audit your specifications and provide a detailed technical roadmap with defined deliverables, milestones, and guarantees—ensuring zero unexpected scope creep or hidden fees.",
  },
  {
    q: "Who owns the source code and intellectual property?",
    a: "You retain 100% ownership of all source code, database architectures, system configurations, and intellectual property from day one. Upon final sprint milestone sign-off, full repository access and cloud credentials are transferred directly to your organization with zero proprietary locks.",
  },
  {
    q: "What is your primary technology stack and why modern stacks?",
    a: "We engineer using modern, enterprise-grade stacks: Next.js 15, React 19, and TypeScript on the frontend; Java 21, Spring Boot 3, and Python FastAPI on the backend; and PostgreSQL, Supabase, and Redis for storage. We avoid outdated PHP or monolithic CMS architectures because modern stacks deliver sub-second edge speeds, fault-tolerant high availability, and long-term maintainability.",
  },
  {
    q: "How does your QA automation prevent production regressions?",
    a: "Our dedicated QA engineering pods integrate Selenium WebDriver 4 and Playwright automated regression suites directly into GitHub Actions CI/CD pipelines. Every code commit runs through hundreds of automated functional, API, and cross-browser assertions before deployment, preventing production downtime.",
  },
  {
    q: "Can you modernize or re-architect an existing legacy system?",
    a: "Yes. We frequently modernize legacy monolithic applications (PHP, ASP.NET, Java EE) using the Strangler Fig pattern. We decouple monolithic databases into modern PostgreSQL / Supabase, rebuild frontends in Next.js 15, and execute zero-downtime cutovers without interrupting daily operations.",
  },
  {
    q: "How does MOMO Academy relate to MOMO IT Technologies?",
    a: "MOMO Academy is our specialized in-house R&D talent incubator. Under the direct leadership of founder Mohan Damerla, we train and mentor top engineering talent in automation testing, Java, and modern web architectures. This talent engine powers our production client squads, guaranteeing thoroughly vetted engineers with deep testing discipline.",
  },
  {
    q: "Do you provide post-launch maintenance, SLAs, and cloud support?",
    a: "Yes. Every deployment includes an initial 30-day warranty period covering bug fixes and performance tuning. Afterward, we offer flexible Service Level Agreements (SLAs) including 24/7 uptime monitoring, security patching, cloud database backups, and feature sprint enhancements.",
  },
  {
    q: "Can we hire a dedicated developer or engineering squad?",
    a: "Yes. We provide dedicated engineering pods consisting of full-stack developers, UI/UX designers, and QA automation engineers who integrate directly with your company's Slack/Jira. Squads operate on agile 2-week sprint cadences with daily standups and transparent commit histories.",
  },
  {
    q: "How do you work with international clients across US, UK, UAE, and APAC time zones?",
    a: "Our engineering pods operate with dedicated daily overlap hours across US Eastern (EST), UK/Europe (GMT/CET), UAE (GST), and APAC time zones. We collaborate asynchronously inside your Slack, GitHub, and Linear/Jira workflows with live weekly Google Meet/Zoom sprint demos and accept international billing in USD, EUR, GBP, AED, and INR via SWIFT wire or card.",
  },
  {
    q: "What engagement models do you offer for startups and enterprises?",
    a: "We offer three flexible engagement models: Fixed-Scope Milestone Builds (ideal for SaaS MVPs, custom portals, and defined releases), Dedicated Monthly Engineering Pods (senior full-stack + QA engineers embedded in your team), and Bounded AI & QA Automation Sprints. Every engagement begins with a free 30-minute technical discovery call and Mutual NDA.",
  },
  {
    q: "What makes MOMO IT Technologies different from typical agencies?",
    a: "We are an engineering-first technology company, not a template agency. We build production systems with automated Playwright/Selenium test coverage, modern cloud-native stacks, zero-lock-in 100% source code ownership, and direct architect-led communication—combining high Indian engineering efficiency with international delivery standards.",
  },
  {
    q: "What are LEAD PRO MAX and MOMO AI?",
    a: "LEAD PRO MAX is MOMO IT Technologies' flagship in-house SaaS platform in active development—delivering compliant zero-scraping B2B discovery, local Ollama & cloud AI qualification, role-based closing workflows, and CEO funnel telemetry. MOMO AI is our on-site bilingual (English & తెలుగు) intelligent technology consultant grounded strictly in verified company documentation.",
  },
];

export default function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
              08 / Questions &amp; Answers
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-heading leading-tight">
              Frequently asked questions.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Clear answers regarding project pricing, source code ownership, automated QA, and ongoing support.
            </p>

            <div className="mt-8 p-5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-sm font-bold text-slate-950 mb-1">
                Need a custom NDA or architecture review?
              </div>
              <p className="text-xs text-slate-600 mb-3">
                Speak directly with our lead engineers about your requirements.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                <span>Schedule Discovery Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Minimalist Hairline Accordion */}
          <div className="lg:col-span-8 border-t border-slate-200 divide-y divide-slate-200">
            {homeFaqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={i} className="py-1">
                  <button
                    type="button"
                    onClick={() => toggleFaq(i)}
                    className="w-full py-5 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none group"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                  >
                    <span className="text-base sm:text-lg font-bold text-slate-950 group-hover:text-blue-600 transition-colors flex items-baseline gap-3 font-heading">
                      <span className="text-xs font-mono font-semibold text-slate-500 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-blue-600" : "text-slate-400"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${i}`}
                      className="pb-5 pl-7 sm:pl-8 pr-6 text-sm text-slate-600 leading-relaxed"
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
