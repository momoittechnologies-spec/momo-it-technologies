"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Instagram,
  Linkedin,
} from "lucide-react";

const COUNTRY_CODES = [
  { code: "+1", label: "+1 US" },
  { code: "+44", label: "+44 UK" },
  { code: "+971", label: "+971 AE" },
  { code: "+65", label: "+65 SG" },
  { code: "+61", label: "+61 AU" },
  { code: "+49", label: "+49 EU" },
  { code: "+91", label: "+91 IN" },
  { code: "+", label: "+ Intl" },
];

export default function ContactPage() {
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const [countryCode, setCountryCode] = useState("+1");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    region: "North America (EST / PST)",
    engagement: "Fixed-Scope MVP / Product Build",
    interest: "Web & SaaS Product Engineering",
    ndaRequested: true,
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedPhone = formData.phone
      ? `${countryCode === "+" ? "+" : `${countryCode} `}${formData.phone}`
      : "Not provided";
    const text = [
      "Hello MOMO IT Technologies!",
      "",
      `Name: ${formData.name}`,
      `Company / Organization: ${formData.company || "Not specified"}`,
      `Work Email: ${formData.email || "Not provided"}`,
      `Phone / WhatsApp: ${formattedPhone}`,
      `Client Region / Timezone: ${formData.region}`,
      `Engagement Model: ${formData.engagement}`,
      `Primary Service: ${formData.interest}`,
      `Mutual NDA Before Discovery: ${formData.ndaRequested ? "Yes, please share NDA" : "Not required yet"}`,
      `Preferred Channel: ${channel.toUpperCase()}`,
      "",
      `Project Brief / Requirements:\n${formData.message}`,
    ].join("\n");

    if (channel === "whatsapp") {
      const whatsappUrl = `https://wa.me/918639831132?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } else {
      const subject = `Project Discovery Inquiry: ${formData.interest} — ${formData.company || formData.name}`;
      const mailtoUrl = `mailto:info@momoittechnologies.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(text)}`;
      window.location.href = mailtoUrl;
    }

    setSubmitted(true);
  };

  return (
    <div className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 bg-surface-light min-h-screen">
      <div className="max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200/60">
            <Globe2 className="w-3.5 h-3.5" />
            Global Engineering &amp; Discovery Desk
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-navy-950 tracking-tight leading-tight mt-3 mb-4">
            Start a Technical Discovery Call or Project Proposal
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Serving startups and enterprises across the US, UK, Europe, UAE, APAC, and India. Share your product goals and receive an architecture response within 4 business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Card */}
          <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold block mb-1">
                  Global Delivery · India HQ
                </span>
                <h2 className="text-2xl font-extrabold text-white">
                  Direct Engineering Desk
                </h2>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Book an online Google Meet / Zoom discovery session aligned with your local time zone, or visit our engineering headquarters in Kadapa, India.
              </p>

              <div className="space-y-4 pt-4 border-t border-navy-800">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-400 shrink-0 mt-1" />
                  <div className="text-xs text-gray-300">
                    <span className="font-bold text-white block mb-0.5">
                      Engineering Headquarters:
                    </span>
                    4/106, Chowdeswari Temple Lane, Krishnapuram, Kadapa, Andhra Pradesh — 516003, India
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-400 shrink-0" />
                  <div className="text-xs text-gray-300">
                    <span className="font-bold text-white block mb-0.5">
                      Direct Phone / International:
                    </span>
                    <a href="tel:+918639831132" className="hover:text-brand-300">
                      +91 86398 31132
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-400 shrink-0" />
                  <div className="text-xs text-gray-300">
                    <span className="font-bold text-white block mb-0.5">
                      Official Business Email:
                    </span>
                    <a
                      href="mailto:info@momoittechnologies.com"
                      className="hover:text-brand-300"
                    >
                      info@momoittechnologies.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-gray-300">
                    <span className="font-bold text-white block mb-0.5">
                      Global Time-Zone Overlap:
                    </span>
                    Mon – Sat · IST 8:00 AM – 8:00 PM
                    <span className="block text-[11px] text-cyan-300 mt-0.5">
                      US EST Morning · UK/EU Day · UAE Full Day
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-navy-800 mt-8">
              <a
                href="https://wa.me/918639831132"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs shadow-md transition-all mb-3"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Instant WhatsApp Desk</span>
              </a>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href="https://www.instagram.com/momoit.technologies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-navy-900 border border-pink-500/30 text-pink-400 hover:text-white hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-600 hover:to-amber-500 hover:border-transparent text-xs font-bold transition-all shadow-sm group"
                  title="Follow @momoit.technologies on Instagram"
                >
                  <Instagram className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.linkedin.com/company/momo-it-technologies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-navy-900 border border-blue-500/30 text-blue-400 hover:text-white hover:bg-[#0A66C2] hover:border-transparent text-xs font-bold transition-all shadow-sm group"
                  title="Connect on LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Form Card */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-navy-950">
                  Request Proposal or Discovery Call
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Choose your preferred channel below — we respond globally within 4 hours:
                </p>
              </div>

              {/* Channel Selector Toggle */}
              <div className="flex items-center p-1 bg-gray-100 rounded-xl border border-gray-200 text-xs font-bold shrink-0">
                <button
                  type="button"
                  onClick={() => setChannel("email")}
                  className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    channel === "email"
                      ? "bg-white text-navy-950 shadow-xs"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Mail className="w-3.5 h-3.5 text-brand-600" />
                  <span>Email &amp; Meet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setChannel("whatsapp")}
                  className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    channel === "whatsapp"
                      ? "bg-white text-emerald-800 shadow-xs"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp Fast-Track</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Acme Cloud Ltd."
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Work Email {channel === "email" && "*"}
                  </label>
                  <input
                    type="email"
                    required={channel === "email"}
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Phone / WhatsApp {channel === "whatsapp" && "*"}
                  </label>
                  <div className="relative flex rounded-xl border border-gray-200 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 bg-white overflow-hidden transition-all">
                    <select
                      aria-label="Country dialing code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="shrink-0 whitespace-nowrap px-3 bg-gray-50 border-r border-gray-200 text-gray-700 font-semibold text-xs outline-none cursor-pointer"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      required={channel === "whatsapp"}
                      maxLength={15}
                      pattern="[0-9]{6,15}"
                      placeholder="415 555 0199"
                      value={formData.phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 15);
                        setFormData({ ...formData, phone: digits });
                      }}
                      className="w-full px-3.5 py-3 outline-none text-sm bg-transparent font-medium text-navy-950 placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Region &amp; Time Zone
                  </label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none text-sm transition-all bg-white"
                  >
                    <option value="North America (EST / PST)">North America (EST / PST)</option>
                    <option value="UK & Europe (GMT / CET)">UK &amp; Europe (GMT / CET)</option>
                    <option value="Middle East (UAE / GST)">Middle East (UAE / GST)</option>
                    <option value="APAC (Singapore / Australia)">APAC (Singapore / Australia)</option>
                    <option value="India (IST)">India (IST)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Engagement Model
                  </label>
                  <select
                    value={formData.engagement}
                    onChange={(e) => setFormData({ ...formData, engagement: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none text-sm transition-all bg-white"
                  >
                    <option value="Fixed-Scope MVP / Product Build">Fixed-Scope MVP / Product Build</option>
                    <option value="Dedicated Monthly Engineering Pod">Dedicated Monthly Engineering Pod</option>
                    <option value="AI & Automation Sprint">AI &amp; Automation Sprint</option>
                    <option value="QA Automation Pod Extension">QA Automation Pod Extension</option>
                    <option value="MOMO Academy / Training Inquiry">MOMO Academy / Training Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Primary Service Interest *
                </label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none text-sm transition-all bg-white"
                >
                  <optgroup label="Global Software & AI Services">
                    <option value="LEAD PRO MAX — Early Access / SaaS Demo">
                      LEAD PRO MAX — Flagship SaaS Early Access &amp; Demo
                    </option>
                    <option value="Web & SaaS Product Engineering">
                      Web &amp; SaaS Product Engineering (Next.js / React / Cloud)
                    </option>
                    <option value="Custom AI & Workflow Automation">
                      Agentic AI, RAG &amp; Workflow Automation
                    </option>
                    <option value="QA & Automation Testing Pods">
                      Dedicated QA &amp; Automation Testing Pods (Playwright / Selenium)
                    </option>
                    <option value="Mobile App Development">
                      Cross-Platform Mobile App (Flutter Android &amp; iOS)
                    </option>
                    <option value="Business Management ERP / FinTech">
                      Enterprise ERP, Billing &amp; Custom Software Systems
                    </option>
                    <option value="ReviewSmart AI — SaaS Deployment">
                      ReviewSmart AI — Reputation &amp; Review Automation SaaS
                    </option>
                  </optgroup>
                  <optgroup label="MOMO Academy & Talent">
                    <option value="MOMO Academy: Automation Testing with Java">
                      Automation Testing with Java (Selenium WebDriver 4)
                    </option>
                    <option value="MOMO Academy: Full-Stack Software Development">
                      Full-Stack Software Development (React 19 + Spring Boot)
                    </option>
                    <option value="MOMO Academy: Mobile App Development">
                      Mobile App Development (Flutter Android &amp; iOS)
                    </option>
                    <option value="MOMO Academy: Digital Marketing & AI">
                      Advanced Digital Marketing &amp; AI Growth
                    </option>
                  </optgroup>
                  <optgroup label="Other">
                    <option value="General Consultation / Discovery Call">
                      General Consultation / Schedule Video Discovery Call
                    </option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Project Scope or Requirements *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share your product vision, target users, desired timeline, or technical goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none text-sm transition-all"
                ></textarea>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-gray-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.ndaRequested}
                  onChange={(e) => setFormData({ ...formData, ndaRequested: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                />
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Send a Mutual NDA prior to technical architecture review (100% client IP ownership)</span>
              </label>

              <button
                type="submit"
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-bold text-sm shadow-md transition-all cursor-pointer ${
                  channel === "whatsapp"
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-emerald-500/20"
                    : "bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 shadow-brand-500/20"
                }`}
              >
                {channel === "whatsapp" ? (
                  <>
                    <MessageSquare className="w-4 h-4" />
                    <span>Submit &amp; Open WhatsApp Consultation</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Discovery Brief via Email</span>
                  </>
                )}
              </button>

              {submitted && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {channel === "whatsapp"
                      ? "Your project brief is ready in WhatsApp — our engineering team will connect shortly!"
                      : "Opening your email client to send directly to info@momoittechnologies.com. We respond globally within 4 business hours!"}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
