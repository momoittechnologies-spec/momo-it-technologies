import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Discovery & Architecture",
    deliverable: "System Spec & Fixed Roadmap",
    desc: "We audit workflows, concurrency needs, and database schemas—delivering a concrete architecture specification and fixed-milestone delivery plan.",
  },
  {
    num: "02",
    title: "UI/UX Systems & Prototype",
    deliverable: "Design Tokens & Clickable Flows",
    desc: "We craft responsive interfaces and interactive user journeys so stakeholders validate usability and data flows before sprint build begins.",
  },
  {
    num: "03",
    title: "Sprint Build & Automated QA",
    deliverable: "2-Week Sprints + Playwright/Selenium",
    desc: "Clean TypeScript, Java, and Python sprints backed by automated regression and API contract suites on every pull request.",
  },
  {
    num: "04",
    title: "Cloud Launch & IP Transfer",
    deliverable: "Zero-Downtime Cutover + Full Repo",
    desc: "Automated cloud deployment, database backups, team handover, and 100% transfer of Git repositories and infrastructure keys.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
              03 / Delivery Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-heading">
              From specification to zero-downtime release.
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Book Technical Discovery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Horizontal Architectural Timeline Track */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((s) => (
            <div key={s.num} className="relative pt-6 border-t-2 border-slate-300 group hover:border-blue-600 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-2xl font-extrabold text-slate-300 group-hover:text-blue-600 transition-colors">
                  {s.num}
                </span>
                <span className="text-[11px] font-mono text-slate-500 bg-white border border-slate-200 px-2.5 py-0.5 rounded-md">
                  Gate {s.num}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-950 font-heading mb-2.5">
                {s.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {s.desc}
              </p>

              <div className="text-xs font-mono text-slate-700 pt-3 border-t border-slate-200/80">
                <span className="text-slate-400 block text-[10px] uppercase tracking-wider mb-0.5">
                  Deliverable
                </span>
                {s.deliverable}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
