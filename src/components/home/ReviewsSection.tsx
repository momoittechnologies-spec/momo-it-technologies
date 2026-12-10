"use client";

import React, { useState } from "react";
import { Star, ExternalLink, CheckCircle2 } from "lucide-react";
import { reviewsData } from "@/data/reviews";

export default function ReviewsSection() {
  const [filter, setFilter] = useState<"all" | "commercial" | "academy">("all");

  const filteredReviews =
    filter === "all"
      ? reviewsData
      : reviewsData.filter((r) => r.type === filter);

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
              07 / Client Proof &amp; Reputation
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-heading">
              Verified feedback from businesses and engineers.
            </h2>
          </div>

          <a
            href="https://www.reviewsmart.online/r/momo-it-technologies"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-blue-600/40 transition-colors self-start lg:self-auto"
          >
            <div className="flex items-center gap-1.5 font-extrabold text-slate-950 font-heading text-base">
              <span>5.0</span>
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
            <span className="h-4 w-px bg-slate-200" />
            <span className="text-xs font-semibold text-slate-700">
              Verified on ReviewSmart
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === "all"
                ? "bg-slate-950 text-white"
                : "bg-white text-slate-600 hover:text-slate-950 border border-slate-200"
            }`}
          >
            All Feedback ({reviewsData.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("commercial")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === "commercial"
                ? "bg-slate-950 text-white"
                : "bg-white text-slate-600 hover:text-slate-950 border border-slate-200"
            }`}
          >
            Commercial Clients ({reviewsData.filter((r) => r.type === "commercial").length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("academy")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === "academy"
                ? "bg-slate-950 text-white"
                : "bg-white text-slate-600 hover:text-slate-950 border border-slate-200"
            }`}
          >
            MOMO Academy ({reviewsData.filter((r) => r.type === "academy").length})
          </button>
        </div>

        {/* Hairline Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <article
              key={rev.id}
              className={`bg-white rounded-2xl p-6 sm:p-7 border flex flex-col justify-between transition-colors ${
                rev.type === "commercial" ? "border-blue-200" : "border-slate-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded ${
                      rev.type === "commercial"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{rev.source}</span>
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed mb-6">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="text-sm font-bold text-slate-950">{rev.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {rev.role} · {rev.companyOrLocation}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
