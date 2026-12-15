import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { servicesData } from "@/data/services";
import SaaSEstimator from "@/components/services/SaaSEstimator";

export const metadata = {
  title: "Custom Software, SaaS, AI & QA Engineering Services | MOMO IT Technologies",
  description:
    "Explore our global software engineering services: Next.js Web & SaaS Platforms, Agentic AI & Workflow Automation, Flutter Mobile Apps, Dedicated QA Automation Pods, Enterprise ERPs, and Digital Growth.",
  alternates: {
    canonical: "https://www.momoittechnologies.com/services",
  },
  openGraph: {
    title: "Custom Software, SaaS, AI & QA Engineering Services | MOMO IT Technologies",
    description:
      "Architect-led Web & SaaS development, AI automation workflows, Playwright/Selenium QA pods, Flutter mobile apps, and custom enterprise software built for global scale.",
    url: "https://www.momoittechnologies.com/services",
  },
};

export default function ServicesIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "MOMO IT Technologies Software Engineering & Digital Services",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Custom Web & SaaS Development",
            url: "https://www.momoittechnologies.com/services/web-development",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Custom Software & Business ERP Systems",
            url: "https://www.momoittechnologies.com/services/software-development",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Cross-Platform Mobile App Development",
            url: "https://www.momoittechnologies.com/services/mobile-app-development",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "QA Automation & Software Testing",
            url: "https://www.momoittechnologies.com/services/qa-automation",
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "AI Solutions & Business Automation",
            url: "https://www.momoittechnologies.com/services/ai-automation",
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "Local SEO & Google Business Profile Management",
            url: "https://www.momoittechnologies.com/services/local-seo",
          },
          {
            "@type": "ListItem",
            position: 7,
            name: "E-Commerce Website Development",
            url: "https://www.momoittechnologies.com/services/ecommerce-development",
          },
          {
            "@type": "ListItem",
            position: 8,
            name: "Web Design & UI/UX Prototyping",
            url: "https://www.momoittechnologies.com/services/web-design",
          },
          {
            "@type": "ListItem",
            position: 9,
            name: "Business ERP & Smart Billing Systems",
            url: "https://www.momoittechnologies.com/services/business-software",
          },
          {
            "@type": "ListItem",
            position: 10,
            name: "Performance Digital Marketing & SEO",
            url: "https://www.momoittechnologies.com/services/digital-marketing",
          },
        ],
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
            name: "Services",
            item: "https://www.momoittechnologies.com/services",
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": "https://www.momoittechnologies.com/services#webpage",
        url: "https://www.momoittechnologies.com/services",
        name: "Custom Software, SaaS, AI & QA Engineering Services | MOMO IT Technologies",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "#services-faq"],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What custom software engineering services does MOMO IT Technologies provide globally?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "MOMO IT Technologies engineers custom Next.js web applications, multi-tenant SaaS platforms, Flutter iOS/Android mobile apps, agentic AI workflows and RAG systems, dedicated Playwright/Selenium QA automation pods, and enterprise ERP software for startups and businesses worldwide.",
            },
          },
          {
            "@type": "Question",
            name: "How do international clients engage with MOMO IT Technologies?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Clients across the US, UK, Europe, UAE, APAC, and India engage via Fixed-Scope Milestone Builds, Dedicated Monthly Engineering Pods, or bounded AI/QA Automation Sprints—with daily timezone overlap, Mutual NDA on day one, 100% source code ownership, and USD, EUR, GBP, AED, or INR billing.",
            },
          },
          {
            "@type": "Question",
            name: "How long does it take to build and launch a SaaS MVP or web platform?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most custom SaaS MVPs and commercial web platforms ship to production in 4 to 8 weeks using iterative 2-week sprints backed by automated CI/CD regression suites.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 bg-surface-light min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200/60">
            Engineering Disciplines
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-navy-950 tracking-tight leading-tight mt-3 mb-4">
            Enterprise Software Engineering &amp; AI Systems
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            From test automation and custom web platforms to cloud ERPs and mobile applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8 mb-16">
          {servicesData.map((s) => (
            <div
              key={s.id}
              id={s.id}
              className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between scroll-mt-36"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200/60">
                    {s.badge || "Featured"}
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold text-navy-950 mb-2">
                  {s.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {s.description}
                </p>

                <div className="space-y-2 mb-6">
                  {s.features.map((f, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-950 hover:text-brand-600 transition-colors"
                >
                  <span>Explore {s.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="text-xs font-bold text-brand-600 hover:text-brand-700"
                >
                  Get Quote →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Scope & Timeline Estimator */}
        <div id="estimator" className="mt-16 scroll-mt-32">
          <SaaSEstimator />
        </div>

        {/* Concise AEO Delivery Q&A Summary */}
        <section
          id="services-faq"
          aria-label="Global Engineering Delivery Answers"
          className="mt-16 bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-card"
        >
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-600">
              Delivery &amp; Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight mt-1">
              How We Deliver Software Globally
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <h3 className="text-sm font-bold text-navy-950 mb-2">
                Global Engineering Scope
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Full-lifecycle Next.js SaaS platforms, Flutter iOS/Android mobile apps, agentic AI &amp; RAG systems, enterprise ERPs, and CI/CD Playwright/Selenium QA pods.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <h3 className="text-sm font-bold text-navy-950 mb-2">
                Timezone Overlap &amp; Billing
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Dedicated overlap for US EST, UK/EU GMT/CET, UAE GST, and APAC via Slack, Linear, and GitHub—supporting USD, EUR, GBP, AED, and INR invoicing.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <h3 className="text-sm font-bold text-navy-950 mb-2">
                100% IP &amp; NDA Protection
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Every engagement starts with a Mutual NDA, milestone roadmap, clean Git ownership transfer, and automated test coverage with zero vendor lock-in.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
