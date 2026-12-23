import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import Image from "next/image";
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  Users,
  Target,
  Sparkles,
  ArrowRight,
  Building2,
  Award,
  Code2,
  FileCheck,
  Briefcase,
  ExternalLink,
  Linkedin,
  GraduationCap,
  BadgeCheck,
  Cpu,
  Mail,
  Globe2,
  MapPin,
  Database,
  Megaphone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us & Leadership | MOMO IT Technologies — Global Software Engineering",
  description:
    "Learn about MOMO IT Technologies: An MSME-registered global software engineering firm led by Founder & CEO Mohan Damerla and CTO Shaik Karimunni, building custom SaaS, AI automation, and mobile platforms from India.",
  alternates: {
    canonical: "https://www.momoittechnologies.com/about",
  },
  openGraph: {
    title: "About Us & Leadership | MOMO IT Technologies",
    description:
      "Meet the leadership team driving MOMO IT Technologies—custom software engineering, dedicated QA pods, flagship SaaS LEAD PRO MAX, and open engineering/marketing careers.",
    url: "https://www.momoittechnologies.com/about",
  },
};

export default function AboutPage() {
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
            name: "About Us",
            item: "https://www.momoittechnologies.com/about",
          },
        ],
      },
      {
        "@type": "AboutPage",
        "@id": "https://www.momoittechnologies.com/about#webpage",
        url: "https://www.momoittechnologies.com/about",
        name: "About MOMO IT Technologies",
        description:
          "Leadership, corporate credentials, mission, and careers at MOMO IT Technologies, headquartered in Kadapa, Andhra Pradesh, India.",
        mainEntity: {
          "@type": ["Organization", "LocalBusiness"],
          name: "MOMO IT TECHNOLOGIES",
          image: "https://www.momoittechnologies.com/brand/logo-symbol.svg",
          telephone: "+918639831132",
          email: "info@momoittechnologies.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "4/106, Chowdeswari Temple Lane, Krishnapuram",
            addressLocality: "Kadapa",
            addressRegion: "Andhra Pradesh",
            postalCode: "516003",
            addressCountry: "IN",
          },
          foundingDate: "2025-04-12",
          founder: {
            "@type": "Person",
            "@id": "https://www.momoittechnologies.com/about#founder",
            name: "Mohan Damerla",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 14.4676915,
            longitude: 78.787534,
          },
          hasMap: "https://share.google/ar7YZvarRrJtzXq70",
          sameAs: [
            "https://share.google/ar7YZvarRrJtzXq70",
            "https://www.reviewsmart.online/r/momo-it-technologies",
            "https://www.linkedin.com/company/momo-it-technologies",
            "https://www.instagram.com/momoit.technologies/",
            "https://github.com/momoittechnologies-spec",
          ],
        },
      },
      {
        "@type": "JobPosting",
        title: "Marketing Executive (Direct Marketing & Lead Generation)",
        description:
          "MOMO IT TECHNOLOGIES is hiring a Full-Time Marketing Executive (0–2 years experience) in Tirupati to collaborate with sales on lead generation strategies, manage social media campaigns, and drive B2B & B2C product growth.",
        datePosted: "2026-12-19",
        validThrough: "2027-03-31T23:59:59Z",
        employmentType: "FULL_TIME",
        baseSalary: {
          "@type": "MonetaryAmount",
          currency: "INR",
          value: {
            "@type": "QuantitativeValue",
            minValue: 300000,
            maxValue: 500000,
            unitText: "YEAR",
          },
        },
        hiringOrganization: {
          "@type": "Organization",
          name: "MOMO IT TECHNOLOGIES",
          sameAs: "https://www.momoittechnologies.com",
          logo: "https://www.momoittechnologies.com/brand/logo-symbol.svg",
        },
        jobLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Tirupati",
            addressRegion: "Andhra Pradesh",
            addressCountry: "IN",
          },
        },
        directApply: true,
        url: "https://www.naukri.com/job-listings-Marketing-Executive-Momo-It-Technologies-0-to-2-years-191226012897",
      },
      {
        "@type": "JobPosting",
        title: "Business Development & Marketing Executive",
        description:
          "MOMO IT TECHNOLOGIES is hiring a target-driven Business Development & Marketing Executive at our Krishnapuram, Kadapa office to lead B2B software/website client acquisition and MOMO Academy campus outreach.",
        datePosted: "2026-09-25",
        validThrough: "2027-03-31T23:59:59Z",
        employmentType: "FULL_TIME",
        hiringOrganization: {
          "@type": "Organization",
          name: "MOMO IT TECHNOLOGIES",
          sameAs: "https://www.momoittechnologies.com",
          logo: "https://www.momoittechnologies.com/brand/logo-symbol.svg",
        },
        jobLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            streetAddress: "4/106, Chowdeswari Temple Lane, Krishnapuram",
            addressLocality: "Kadapa",
            addressRegion: "Andhra Pradesh",
            postalCode: "516003",
            addressCountry: "IN",
          },
        },
        directApply: true,
        url: "https://www.linkedin.com/jobs/view/4470198185/",
      },
      {
        "@type": "JobPosting",
        title: "Junior / Full-Stack Software Developer (AI-Augmented Engineering)",
        description:
          "MOMO IT TECHNOLOGIES is hiring a Junior / Full-Stack Software Developer at our Kadapa HQ (hybrid) to build commercial Next.js / React platforms, MySQL & Python backends, and AI agentic workflows for client deliverables and LEAD PRO MAX.",
        datePosted: "2026-12-19",
        validThrough: "2027-03-31T23:59:59Z",
        employmentType: "FULL_TIME",
        hiringOrganization: {
          "@type": "Organization",
          name: "MOMO IT TECHNOLOGIES",
          sameAs: "https://www.momoittechnologies.com",
          logo: "https://www.momoittechnologies.com/brand/logo-symbol.svg",
        },
        jobLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            streetAddress: "4/106, Chowdeswari Temple Lane, Krishnapuram",
            addressLocality: "Kadapa",
            addressRegion: "Andhra Pradesh",
            postalCode: "516003",
            addressCountry: "IN",
          },
        },
        directApply: true,
        url: "https://www.momoittechnologies.com/about#careers",
      },
      {
        "@type": "Person",
        "@id": "https://www.momoittechnologies.com/about#founder",
        name: "Mohan Damerla",
        jobTitle: "Founder & CEO",
        image: "https://www.momoittechnologies.com/mohan-damerla.png",
        url: "https://www.linkedin.com/in/mohan-damerla/",
        sameAs: ["https://www.linkedin.com/in/mohan-damerla/"],
        worksFor: {
          "@type": "Organization",
          name: "MOMO IT TECHNOLOGIES",
          url: "https://www.momoittechnologies.com",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "B.Tech in Information Technology (2012)",
        },
        knowsAbout: [
          "Software Development",
          "Custom ERP Development",
          "Automation Testing",
          "Mobile Application Development",
          "Selenium WebDriver",
          "Java",
          "AWS",
          "Microsoft MCSE",
        ],
        description:
          "Founder & CEO of MOMO IT Technologies with 10+ years of IT industry experience spanning software development, custom ERP systems, automation testing, and mobile application engineering.",
      },
      {
        "@type": "Person",
        "@id": "https://www.momoittechnologies.com/about#cto",
        name: "Shaik Karimunni",
        jobTitle: "Chief Technology Officer (CTO)",
        image: "https://www.momoittechnologies.com/shaik-karimunni.jpg",
        url: "https://www.momoittechnologies.com/about#cto",
        sameAs: ["https://www.linkedin.com/in/shaik-karimunni-a7748624b"],
        worksFor: {
          "@type": "Organization",
          name: "MOMO IT TECHNOLOGIES",
          url: "https://www.momoittechnologies.com",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "B.Tech in Electronics and Communication Engineering (ECE, 2023)",
        },
        knowsAbout: [
          "Technology Vision",
          "Database Development",
          "MySQL",
          "Software Engineering",
          "Scalable Digital Solutions",
          "Data Security",
          "Python Integration",
        ],
        description:
          "Shaik Karimunni leads the technology vision and engineering initiatives at MOMO IT TECHNOLOGIES. With a background in database development, MySQL, and software engineering, she focuses on building reliable, secure, and scalable digital solutions.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-white min-h-screen">
        {/* ============================================================ */}
        {/* 1. Modern Midnight Navy Architectural Hero                   */}
        {/* ============================================================ */}
        <section className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 bg-[#040a18] text-white border-b border-white/10">
          <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
                <li>
                  <Link href="/" className="hover:text-cyan-300 transition-colors">
                    Home
                  </Link>
                </li>
                <li>/</li>
                <li className="text-cyan-300 font-semibold" aria-current="page">
                  About Us &amp; Leadership
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 border-b border-white/10">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-xs font-mono text-cyan-300">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>GLOBAL ENGINEERING PARTNER · INDIA HQ</span>
                </div>

                <h1 className="text-3xl sm:text-5xl xl:text-[54px] font-extrabold tracking-tight leading-[1.08] font-heading">
                  Building World-Class Software from India{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-sky-100">
                    for Global Businesses.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  Founded with a clear conviction that exceptional software engineering belongs everywhere,{" "}
                  <strong className="text-white">MOMO IT TECHNOLOGIES</strong> combines architect-led SaaS and database engineering with strict delivery discipline for clients worldwide.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:flex-col lg:items-end gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all"
                >
                  <span>Start a Discovery Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#careers"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/10 text-cyan-300 font-semibold text-xs sm:text-sm border border-white/15 transition-all"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Explore Open Positions (3)</span>
                </a>
              </div>
            </div>

            {/* Clean 4-Column Hairline Metrics Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px sm:bg-white/[0.08] border border-white/10 rounded-2xl overflow-hidden mt-10">
              <div className="bg-[#040a18] p-6">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>Verified Reputation</span>
                </div>
                <div className="text-2xl font-extrabold text-white font-heading">5.0 ★ Google</div>
                <div className="text-xs text-slate-400 mt-1">Client &amp; Learner Trust</div>
              </div>

              <div className="bg-[#040a18] p-6">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Delivery Coverage</span>
                </div>
                <div className="text-2xl font-extrabold text-white font-heading">Global Remote</div>
                <div className="text-xs text-slate-400 mt-1">US · UK · EU · UAE · APAC · India</div>
              </div>

              <div className="bg-[#040a18] p-6">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Registered Entity</span>
                </div>
                <div className="text-2xl font-extrabold text-white font-heading">Est. April 2025</div>
                <div className="text-xs text-slate-400 mt-1">Govt. MSME (Udyam) Registered</div>
              </div>

              <div className="bg-[#040a18] p-6">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  <Code2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Sovereignty Policy</span>
                </div>
                <div className="text-2xl font-extrabold text-white font-heading">100% Client IP</div>
                <div className="text-xs text-slate-400 mt-1">Mutual NDA &amp; Full Code Handover</div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 2. Executive Leadership Showcase (Side-by-Side Bento Cards)  */}
        {/* ============================================================ */}
        <section id="leadership" className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200 scroll-mt-24">
          <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
                01 / Executive Leadership
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-heading">
                Founder &amp; Technology Leadership
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Hands-on technical leaders overseeing software architecture, database engineering, automated quality assurance, and strategic delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-stretch">
              {/* Founder & CEO Card */}
              <article
                id="founder"
                className="bg-white rounded-3xl border border-slate-200 shadow-card p-7 sm:p-9 flex flex-col justify-between scroll-mt-32"
              >
                <div>
                  {/* Executive Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-slate-100">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-blue-100 shadow-md shrink-0 bg-slate-100 mx-auto sm:mx-0">
                      <Image
                        src="/mohan-damerla.png"
                        alt="Mohan Damerla — Founder & CEO, MOMO IT TECHNOLOGIES"
                        width={160}
                        height={160}
                        className="w-full h-full object-cover object-top"
                        priority
                      />
                    </div>
                    <div className="text-center sm:text-left space-y-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-[11px] font-mono font-bold uppercase tracking-wider border border-blue-200/70">
                        <Award className="w-3 h-3" />
                        Founder &amp; Chief Executive Officer
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-950 font-heading">
                        Mohan Damerla
                      </h3>
                      <div className="pt-0.5">
                        <a
                          href="https://www.linkedin.com/in/mohan-damerla/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-bold transition-colors shadow-xs"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          <span>LinkedIn Profile</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="space-y-4 py-6 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    <p>
                      Bringing <strong className="text-slate-950">10+ years of IT industry experience</strong> across software development, custom ERP implementation, test automation architecture, and mobile app engineering, Mohan founded{" "}
                      <strong className="text-slate-950">MOMO IT TECHNOLOGIES</strong> with a clear mission: prove world-class engineering can thrive from Kadapa for global clients.
                    </p>
                    <p>
                      He leads product strategy, global partner relationships, flagship SaaS innovation (<strong className="text-slate-950">LEAD PRO MAX</strong>), and the <strong className="text-slate-950">MOMO Academy</strong> engineering mentorship program.
                    </p>
                  </div>

                  {/* Core Technical Expertise */}
                  <div className="pb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Cpu className="w-4 h-4 text-blue-600" />
                      <span className="text-xs font-mono font-bold text-slate-950 uppercase tracking-wider">
                        Core Technical Expertise
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Software Development",
                        "Custom ERP Systems",
                        "Automation Testing",
                        "Mobile App Development",
                        "Selenium & Java",
                        "SaaS Architecture",
                        "Cloud Strategy",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] font-semibold px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Verified Credentials Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-100">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <GraduationCap className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-950">B.Tech — IT</div>
                      <div className="text-[11px] text-slate-500">Graduate, 2012</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <BadgeCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-950">AWS Certified</div>
                      <div className="text-[11px] text-slate-500">Cloud Architecture</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <BadgeCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-950">Microsoft MCSE</div>
                      <div className="text-[11px] text-slate-500">Solutions Expert</div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Chief Technology Officer (CTO) Card */}
              <article
                id="cto"
                className="bg-white rounded-3xl border border-slate-200 shadow-card p-7 sm:p-9 flex flex-col justify-between scroll-mt-32"
              >
                <div>
                  {/* Executive Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-slate-100">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-cyan-100 shadow-md shrink-0 bg-white mx-auto sm:mx-0">
                      <Image
                        src="/shaik-karimunni.jpg"
                        alt="Shaik Karimunni — Chief Technology Officer (CTO), MOMO IT TECHNOLOGIES"
                        width={160}
                        height={160}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="text-center sm:text-left space-y-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-50 text-cyan-800 text-[11px] font-mono font-bold uppercase tracking-wider border border-cyan-200/80">
                        <Database className="w-3 h-3" />
                        Chief Technology Officer (CTO)
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-950 font-heading">
                        Shaik Karimunni
                      </h3>
                      <div className="pt-0.5">
                        <a
                          href="https://www.linkedin.com/in/shaik-karimunni-a7748624b"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-bold transition-colors shadow-xs"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          <span>LinkedIn Profile</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="space-y-4 py-6 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    <p>
                      <strong className="text-slate-950">Shaik Karimunni</strong> leads the technology vision and engineering initiatives at{" "}
                      <strong className="text-slate-950">MOMO IT TECHNOLOGIES</strong>. With a background in{" "}
                      <strong className="text-slate-950">database development, MySQL, and software engineering</strong>, she focuses on building reliable, secure, and scalable digital solutions.
                    </p>
                    <p>
                      Her commitment to innovation, technical excellence, and continuous improvement drives the company&apos;s mission to empower businesses through technology—ensuring rock-solid data integrity, query performance, and secure production architectures.
                    </p>
                  </div>

                  {/* Core Technical Leadership */}
                  <div className="pb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Cpu className="w-4 h-4 text-cyan-600" />
                      <span className="text-xs font-mono font-bold text-slate-950 uppercase tracking-wider">
                        Core Technical Leadership
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Technology Vision",
                        "Database Development",
                        "MySQL Architecture",
                        "Software Engineering",
                        "Query Optimization",
                        "Data Security & RBAC",
                        "Python Integration",
                        "Scalable Systems",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] font-semibold px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Verified Credentials Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-100">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <GraduationCap className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-950">B.Tech — ECE</div>
                      <div className="text-[11px] text-slate-500">Engineering Graduate, 2023</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <Database className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-950">MySQL Systems</div>
                      <div className="text-[11px] text-slate-500">Schema &amp; Query Tuning</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-950">Scalable Ops</div>
                      <div className="text-[11px] text-slate-500">Security &amp; Reliability</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. Company Story, Engineering Philosophy & Mission           */}
        {/* ============================================================ */}
        <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600">
                  02 / Our Philosophy &amp; Heritage
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-heading leading-tight">
                  From Elite Engineering Lab to Global Digital Product Partner.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Originally established in Krishnapuram, Kadapa as a practical software engineering and quality assurance lab,{" "}
                  <strong className="text-slate-950">MOMO IT TECHNOLOGIES</strong> grew by uniting commercial systems delivery with rigorous hands-on talent development.
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Today, our engineering pods design, architect, and ship multi-tenant SaaS platforms, Flutter mobile applications, FinTech payment integrations, agentic AI workflows, and flagship in-house products like{" "}
                  <Link href="/products/lead-pro-max" className="text-blue-600 font-semibold hover:underline">
                    LEAD PRO MAX
                  </Link>
                  —giving clients direct access to dedicated engineers without metro agency overhead.
                </p>

                <ul className="space-y-3 pt-2">
                  {[
                    "Direct founder & CTO-led architecture oversight on every sprint",
                    "Automated Playwright & Selenium CI/CD regression protection",
                    "Multi-city field operations, mobility portals & multi-currency SaaS billing",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-2xl p-7 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 shadow-sm">
                      <Target className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-950 font-heading mb-2.5">
                      Our Mission
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Empower ambitious startups and businesses globally with reliable, high-speed custom software while nurturing top-tier engineering talent with production discipline.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-7 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-950 text-cyan-300 flex items-center justify-center mb-5 shadow-sm">
                      <Users className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-950 font-heading mb-2.5">
                      The Talent Flywheel
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Through <strong className="text-slate-950">MOMO Academy</strong>, graduates master clean code, MySQL, and automated QA under senior engineering mentorship before joining delivery pods.
                    </p>
                  </div>
                </div>

                {/* Registered Entity Banner inside Right Column */}
                <div className="sm:col-span-2 rounded-2xl bg-[#040a18] text-white p-7 border border-white/10">
                  <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider mb-3">
                    <FileCheck className="w-4 h-4" />
                    <span>Verified Corporate Registry</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <div className="text-slate-400">Official Legal Entity</div>
                      <div className="text-sm font-bold text-white mt-0.5">MOMO IT TECHNOLOGIES</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Date of Incorporation</div>
                      <div className="text-sm font-bold text-cyan-300 mt-0.5">12 April 2025</div>
                    </div>
                    <div className="sm:col-span-2">
                      <div className="text-slate-400">Headquarters Facility</div>
                      <div className="text-sm font-semibold text-slate-200 mt-0.5">
                        4/106, Chowdeswari Temple Lane, Krishnapuram, Kadapa, AP — 516003, India
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. Modern Careers & Active Hiring Openings                   */}
        {/* ============================================================ */}
        <section id="careers" className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200 scroll-mt-24">
          <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider border border-emerald-200 mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Active Careers · Kadapa &amp; Tirupati</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-heading">
                  Join the MOMO IT TECHNOLOGIES Team
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2">
                  We hire driven engineers and growth executives who care about clean execution and measurable outcomes.
                </p>
              </div>
              <div className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Andhra Pradesh Hubs: Kadapa HQ &amp; Tirupati</span>
              </div>
            </div>

            <div className="space-y-5">
              {/* Role 1: Marketing Executive — Tirupati (Naukri Verified) */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-blue-300 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Megaphone className="w-5 h-5 text-blue-600 shrink-0" />
                    <h3 className="text-xl font-extrabold text-slate-950 font-heading">
                      Marketing Executive (Direct, Field &amp; B2B Growth)
                    </h3>
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      New · Naukri
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Collaborate directly with our sales desk on B2B &amp; B2C lead generation strategies, manage social media campaigns, build go-to-market plans for new software services, and measure campaign outcomes in Tirupati.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700">
                      Tirupati · Full Time, Permanent
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700">
                      0–2 Years Experience
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700">
                      ₹3 – 5 Lakhs P.A.
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700">
                      Field Marketing · B2B · B2C
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                  <a
                    href="https://www.naukri.com/job-listings-Marketing-Executive-Momo-It-Technologies-0-to-2-years-191226012897"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
                  >
                    <span>Apply on Naukri</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={`https://wa.me/918639831132?text=${encodeURIComponent(
                      "Hello MOMO IT Technologies, I would like to apply for the Marketing Executive role in Tirupati."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 font-bold text-xs transition-all"
                  >
                    <span>Apply via WhatsApp</span>
                  </a>
                  <a
                    href="mailto:info@momoittechnologies.com?subject=Application%20for%20Marketing%20Executive%20-%20Tirupati"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-600" />
                    <span>Email Resume</span>
                  </a>
                </div>
              </div>

              {/* Role 2: Software Developer */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-blue-300 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <Code2 className="w-5 h-5 text-blue-600 shrink-0" />
                    <h3 className="text-xl font-extrabold text-slate-950 font-heading">
                      Junior / Full-Stack Software Developer (AI-Augmented Engineering)
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Build commercial Next.js / React platforms, MySQL &amp; Python database backends, and AI agentic workflows for client deliverables and our flagship{" "}
                    <strong className="text-slate-950">LEAD PRO MAX</strong> SaaS platform.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700">
                      Kadapa HQ / Hybrid
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700">
                      MySQL · Python · Next.js · AI Tools
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700">
                      Trainee-to-Full-Time Track
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                  <a
                    href="https://wa.me/918639831132?text=Hello%20MOMO%20IT%20Technologies%2C%20I%20would%20like%20to%20apply%20for%20the%20Software%20Developer%20role."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-all"
                  >
                    <span>Apply via WhatsApp</span>
                  </a>
                  <a
                    href="mailto:info@momoittechnologies.com?subject=Application%20for%20Software%20Developer%20-%20MOMO%20IT"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-600" />
                    <span>Email Resume</span>
                  </a>
                </div>
              </div>

              {/* Role 3: Business Development & Marketing Executive — Kadapa */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:border-blue-300 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="w-5 h-5 text-brand-600 shrink-0" />
                    <h3 className="text-xl font-extrabold text-slate-950 font-heading">
                      Business Development &amp; Marketing Executive (Kadapa Office)
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Drive B2B Website/Software client acquisition across Kadapa &amp; Rayalaseema businesses and lead MOMO Academy campus outreach. Fixed monthly salary + uncapped performance incentives.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700">
                      Full-Time · On-site (Kadapa HQ)
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700">
                      Telugu &amp; English Fluency
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-brand-50 border border-brand-200 text-brand-700">
                      0–3 Years Experience
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                  <a
                    href="https://www.linkedin.com/jobs/view/4470198185/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white font-bold text-xs shadow-sm transition-all"
                  >
                    <span>Apply on LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://wa.me/918639831132?text=Hello%20MOMO%20IT%20Technologies%2C%20I%20am%20interested%20in%20applying%20for%20the%20Marketing%20%26%20Business%20Development%20role%20in%20Kadapa."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 font-bold text-xs transition-all"
                  >
                    <span>Apply via WhatsApp</span>
                  </a>
                  <a
                    href="mailto:info@momoittechnologies.com?subject=Application%20for%20Marketing%20Executive%20-%20Kadapa"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-brand-600" />
                    <span>Email Resume</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. Executive Bottom CTAs                                     */}
        {/* ============================================================ */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-heading mb-4">
              Ready to build with our engineering team?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-8">
              Schedule a discovery call with our leadership or explore our flagship LEAD PRO MAX SaaS platform.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all"
              >
                <span>Partner with MOMO IT Technologies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products/lead-pro-max"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-sm shadow-sm transition-all"
              >
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>Explore LEAD PRO MAX</span>
              </Link>
              <Link
                href="/kadapa"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-900 font-bold text-sm transition-all"
              >
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>Kadapa HQ</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
