import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass, Layers, MessageSquare, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#040a18] text-white pt-24 sm:pt-28 pb-20 flex items-center justify-center relative overflow-hidden">
      {/* Subtle Ambient Lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-mono text-cyan-300 mb-6">
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          <span>HTTP 404 · Route Not Found</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-heading mb-4">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto leading-relaxed mb-10">
          The page you requested may have been moved or renamed during our recent platform upgrade. Explore our core engineering services, live systems, or contact our team directly.
        </p>

        {/* Primary Action Row */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 transition-all"
          >
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span>Contact Engineering Team</span>
          </Link>
        </div>

        {/* Helpful Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <Link
            href="/services"
            className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 transition-all group"
          >
            <div className="flex items-center justify-between text-xs font-mono text-cyan-300 mb-1.5">
              <span>SOLUTIONS</span>
              <Layers className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
              <span>Engineering Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/case-studies/reviewsmart-ai"
            className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 transition-all group"
          >
            <div className="flex items-center justify-between text-xs font-mono text-emerald-300 mb-1.5">
              <span>IN-HOUSE AI SAAS</span>
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
              <span>ReviewSmart AI</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/case-studies"
            className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 transition-all group"
          >
            <div className="flex items-center justify-between text-xs font-mono text-blue-300 mb-1.5">
              <span>PORTFOLIO</span>
              <span>LIVE</span>
            </div>
            <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
              <span>Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
