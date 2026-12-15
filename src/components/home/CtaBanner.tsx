import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, MessageSquare, CheckCircle2, ShieldCheck, Lock } from "lucide-react";

export default function CtaBanner() {
  const whatsappUrl = `https://wa.me/918639831132?text=${encodeURIComponent(
    "Hello MOMO IT Technologies! I would like to discuss an engineering project for my business."
  )}`;

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="rounded-2xl bg-[#040a18] text-white border border-slate-800 p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Global Software Engineering Partner · India HQ</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-white leading-tight mb-4">
                Have a product or system to build? Let&apos;s engineer it properly.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Partner directly with senior engineers for scalable SaaS platforms, Flutter mobile apps, agentic AI workflows, and enterprise software—delivered globally with transparent milestones and full IP ownership.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
              >
                <span>Start a Project Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 hover:bg-slate-100 font-semibold text-xs sm:text-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href="tel:+918639831132"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white font-semibold text-xs sm:text-sm border border-white/15 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-cyan-400" />
                  <span>+91 86398 31132</span>
                </a>
              </div>
            </div>
          </div>

          {/* Credibility Footer Row */}
          <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Free 30-Min Technical Discovery</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>100% Source Code &amp; IP Ownership</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Mutual NDA &amp; Multi-Currency Billing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
