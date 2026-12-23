"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  PhoneCall,
  Smartphone,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Bot,
  Megaphone,
  Wrench,
  Car,
  ShoppingBag,
  UtensilsCrossed,
  Stethoscope,
  GraduationCap,
  Code2,
} from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const [industriesDropdownOpen, setIndustriesDropdownOpen] = useState(false);
  const pathname = usePathname();

  const solutionsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const industriesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
    setIndustriesDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen && !solutionsDropdownOpen && !industriesDropdownOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setSolutionsDropdownOpen(false);
        setIndustriesDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, solutionsDropdownOpen, industriesDropdownOpen]);

  useEffect(() => {
    if (!solutionsDropdownOpen && !industriesDropdownOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setSolutionsDropdownOpen(false);
        setIndustriesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [solutionsDropdownOpen, industriesDropdownOpen]);

  useEffect(() => {
    return () => {
      if (solutionsTimeoutRef.current) clearTimeout(solutionsTimeoutRef.current);
      if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    };
  }, []);

  const handleSolutionsEnter = () => {
    if (solutionsTimeoutRef.current) clearTimeout(solutionsTimeoutRef.current);
    setIndustriesDropdownOpen(false);
    setSolutionsDropdownOpen(true);
  };
  const handleSolutionsLeave = () => {
    solutionsTimeoutRef.current = setTimeout(() => {
      setSolutionsDropdownOpen(false);
    }, 150);
  };

  const handleIndustriesEnter = () => {
    if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    setSolutionsDropdownOpen(false);
    setIndustriesDropdownOpen(true);
  };
  const handleIndustriesLeave = () => {
    industriesTimeoutRef.current = setTimeout(() => {
      setIndustriesDropdownOpen(false);
    }, 150);
  };

  const isDarkTheme = pathname === "/" || pathname === "/architecture";

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <header
        className={`w-full transition-all duration-300 ${
          isDarkTheme
            ? isScrolled
              ? "bg-[#040a18]/95 backdrop-blur-xl shadow-lg border-b border-white/[0.08] py-2 sm:py-2.5"
              : "bg-[#040a18]/45 backdrop-blur-md border-b border-white/[0.08] py-2.5 sm:py-3.5"
            : isScrolled
              ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-200/80 py-2 sm:py-2.5"
              : "bg-white/90 backdrop-blur-lg border-b border-gray-200/50 py-2.5 sm:py-3.5"
        }`}
      >
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl overflow-hidden shadow-md shadow-momo-royal/20 group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/logo-symbol.svg?v=2"
                  alt="MOMO IT Technologies Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span
                  className={`block font-extrabold text-[13.5px] min-[375px]:text-[16.5px] sm:text-xl lg:text-[18px] xl:text-2xl tracking-[-0.02em] leading-none font-heading whitespace-nowrap ${
                    isDarkTheme ? "text-white" : "text-navy-950"
                  }`}
                >
                  MOMO{" "}
                  <span className={isDarkTheme ? "text-electric-400" : "text-electric-600"}>
                    IT TECHNOLOGIES
                  </span>
                </span>
                <span
                  className={`block text-[7.5px] min-[375px]:text-[8.5px] sm:text-[10px] xl:text-[11px] font-semibold uppercase tracking-[0.02em] min-[390px]:tracking-[0.05em] sm:tracking-wide xl:tracking-[0.14em] mt-1 truncate max-w-[180px] min-[375px]:max-w-none ${
                    isDarkTheme ? "text-gray-300 sm:text-gray-400" : "text-gray-600 sm:text-gray-500"
                  }`}
                >
                  Software Engineering &amp; Digital Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              ref={navRef}
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2 font-medium"
            >
              <Link
                href="/"
                className={`px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm whitespace-nowrap transition-colors ${
                  pathname === "/"
                    ? isDarkTheme
                      ? "text-cyan-400 bg-white/10 font-semibold"
                      : "text-electric-600 bg-electric-50 font-semibold"
                    : isDarkTheme
                      ? "text-gray-300 hover:text-white hover:bg-white/5"
                      : "text-gray-700 hover:text-electric-600 hover:bg-gray-50"
                }`}
              >
                Home
              </Link>

              {/* 1. Solutions Mega-Menu (4 Primary Pillars) */}
              <div
                className="relative"
                onMouseEnter={handleSolutionsEnter}
                onMouseLeave={handleSolutionsLeave}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIndustriesDropdownOpen(false);
                    setSolutionsDropdownOpen((prev) => !prev);
                  }}
                  className={`flex items-center gap-1 px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm whitespace-nowrap transition-colors cursor-pointer ${
                    pathname.startsWith("/services")
                      ? isDarkTheme
                        ? "text-cyan-400 bg-white/10 font-semibold"
                        : "text-electric-600 bg-electric-50 font-semibold"
                      : isDarkTheme
                        ? "text-gray-300 hover:text-white hover:bg-white/5"
                        : "text-gray-700 hover:text-electric-600 hover:bg-gray-50"
                  }`}
                  aria-expanded={solutionsDropdownOpen}
                  aria-controls="solutions-mega-menu"
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      solutionsDropdownOpen
                        ? isDarkTheme
                          ? "rotate-180 text-cyan-400"
                          : "rotate-180 text-electric-600"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                {solutionsDropdownOpen && (
                  <div
                    id="solutions-mega-menu"
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[560px] max-w-[calc(100vw-2rem)]"
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 xl:p-6 transition-all duration-200">
                      <div className="pb-3 mb-4 border-b border-gray-100 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">
                            What We Build · 4 Core Engineering Pillars
                          </span>
                        </div>
                        <Link
                          href="/services"
                          onClick={() => setSolutionsDropdownOpen(false)}
                          className="text-xs font-bold text-electric-600 hover:text-electric-700 flex items-center gap-1 shrink-0"
                        >
                          <span>All Solutions</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        {/* Pillar 01: Software Engineering */}
                        <Link
                          href="/services/web-development"
                          onClick={() => setSolutionsDropdownOpen(false)}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-electric-50/50 border border-transparent hover:border-electric-100 transition-all group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-electric-50 text-electric-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-electric-100">
                            <Code2 className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[13px] font-bold text-navy-950 group-hover:text-electric-600 flex items-center gap-1.5">
                              01. Software Engineering
                            </div>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                              Custom Web Apps, SaaS Platforms, Enterprise ERPs &amp; E-Commerce.
                            </p>
                          </div>
                        </Link>

                        {/* Pillar 02: AI & Automation */}
                        <Link
                          href="/services/ai-automation"
                          onClick={() => setSolutionsDropdownOpen(false)}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-emerald-50/50 border border-transparent hover:border-emerald-100 transition-all group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-emerald-100">
                            <Bot className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[13px] font-bold text-navy-950 group-hover:text-emerald-700 flex items-center gap-1.5">
                              02. AI &amp; Automation
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold leading-none">
                                AI
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                              Autonomous Agents, Workflow Automation, WhatsApp Bots &amp; RAG Systems.
                            </p>
                          </div>
                        </Link>

                        {/* Pillar 03: Mobile & Quality Engineering */}
                        <Link
                          href="/services/mobile-app-development"
                          onClick={() => setSolutionsDropdownOpen(false)}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-purple-50/50 border border-transparent hover:border-purple-100 transition-all group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-purple-100">
                            <Smartphone className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[13px] font-bold text-navy-950 group-hover:text-purple-700 flex items-center gap-1.5">
                              03. Mobile &amp; QA Engineering
                            </div>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                              Flutter iOS/Android Apps, Selenium 4 QA &amp; Playwright Regression.
                            </p>
                          </div>
                        </Link>

                        {/* Pillar 04: Digital Growth */}
                        <Link
                          href="/services/digital-marketing"
                          onClick={() => setSolutionsDropdownOpen(false)}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-amber-50/50 border border-transparent hover:border-amber-100 transition-all group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-amber-100">
                            <Megaphone className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[13px] font-bold text-navy-950 group-hover:text-amber-700 flex items-center gap-1.5">
                              04. Digital Growth
                            </div>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                              Performance SEO, Google Business 3-Pack, Ads &amp; Social Growth.
                            </p>
                          </div>
                        </Link>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-3 text-xs text-gray-500 bg-gray-50/80 p-3 rounded-xl">
                        <Link
                          href="/products/lead-pro-max"
                          onClick={() => setSolutionsDropdownOpen(false)}
                          className="flex items-center gap-2 min-w-0 group"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/brand/lead-pro-max-monogram.png"
                            alt="LEAD PRO MAX Monogram"
                            width={18}
                            height={18}
                            className="w-[18px] h-[18px] object-contain shrink-0"
                          />
                          <span className="truncate font-bold text-navy-950 group-hover:text-electric-600">
                            Flagship SaaS: LEAD PRO MAX
                          </span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-600 text-white font-bold leading-none shrink-0">
                            Beta
                          </span>
                        </Link>
                        <div className="flex items-center gap-3 shrink-0">
                          <Link
                            href="/architecture"
                            onClick={() => setSolutionsDropdownOpen(false)}
                            className="font-bold text-gray-700 hover:text-electric-600 flex items-center gap-1"
                          >
                            <span>Architecture</span>
                          </Link>
                          <Link
                            href="/contact"
                            onClick={() => setSolutionsDropdownOpen(false)}
                            className="font-bold text-electric-600 hover:text-electric-700 flex items-center gap-1"
                          >
                            <span>Start Discovery</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Industries Mega-Menu */}
              <div
                className="relative"
                onMouseEnter={handleIndustriesEnter}
                onMouseLeave={handleIndustriesLeave}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSolutionsDropdownOpen(false);
                    setIndustriesDropdownOpen((prev) => !prev);
                  }}
                  className={`flex items-center gap-1 px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm whitespace-nowrap transition-colors cursor-pointer ${
                    isDarkTheme
                      ? "text-gray-300 hover:text-white hover:bg-white/5"
                      : "text-gray-700 hover:text-electric-600 hover:bg-gray-50"
                  }`}
                  aria-expanded={industriesDropdownOpen}
                  aria-controls="industries-mega-menu"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      industriesDropdownOpen
                        ? isDarkTheme
                          ? "rotate-180 text-cyan-400"
                          : "rotate-180 text-electric-600"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                {industriesDropdownOpen && (
                  <div
                    id="industries-mega-menu"
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[540px] max-w-[calc(100vw-2rem)]"
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 xl:p-6 transition-all duration-200">
                      <div className="pb-3 mb-3 border-b border-gray-100 flex items-center justify-between gap-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 font-mono">
                          Domain Solutions &amp; Industry Use Cases
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setIndustriesDropdownOpen(false)}
                          className="text-xs font-bold text-electric-600 hover:text-electric-700 flex items-center gap-1 shrink-0"
                        >
                          <span>All Solutions</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <Link
                          href="/services/business-software"
                          onClick={() => setIndustriesDropdownOpen(false)}
                          className="p-3 rounded-xl hover:bg-blue-50/60 border border-gray-100 flex items-start gap-2.5 transition-colors"
                        >
                          <Wrench className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-navy-950 block text-xs">Field Services &amp; HVAC</strong>
                            <span className="text-gray-500 text-[11px]">Doorstep booking, payment rails &amp; technician GPS routing.</span>
                          </div>
                        </Link>

                        <Link
                          href="/services/web-development"
                          onClick={() => setIndustriesDropdownOpen(false)}
                          className="p-3 rounded-xl hover:bg-blue-50/60 border border-gray-100 flex items-start gap-2.5 transition-colors"
                        >
                          <Car className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-navy-950 block text-xs">Travel &amp; Transportation</strong>
                            <span className="text-gray-500 text-[11px]">Automated cab reservations &amp; instant dispatch portals.</span>
                          </div>
                        </Link>

                        <Link
                          href="/services/ecommerce-development"
                          onClick={() => setIndustriesDropdownOpen(false)}
                          className="p-3 rounded-xl hover:bg-blue-50/60 border border-gray-100 flex items-start gap-2.5 transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-navy-950 block text-xs">Retail &amp; E-Commerce</strong>
                            <span className="text-gray-500 text-[11px]">Inventory synchronization, GST billing &amp; thermal POS.</span>
                          </div>
                        </Link>

                        <Link
                          href="/services/business-software"
                          onClick={() => setIndustriesDropdownOpen(false)}
                          className="p-3 rounded-xl hover:bg-blue-50/60 border border-gray-100 flex items-start gap-2.5 transition-colors"
                        >
                          <UtensilsCrossed className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-navy-950 block text-xs">Restaurants &amp; Food</strong>
                            <span className="text-gray-500 text-[11px]">QR table ordering, KDS engines &amp; automated billing.</span>
                          </div>
                        </Link>

                        <Link
                          href="/services/software-development"
                          onClick={() => setIndustriesDropdownOpen(false)}
                          className="p-3 rounded-xl hover:bg-blue-50/60 border border-gray-100 flex items-start gap-2.5 transition-colors"
                        >
                          <Stethoscope className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-navy-950 block text-xs">Healthcare &amp; Diagnostics</strong>
                            <span className="text-gray-500 text-[11px]">Appointment booking, lab report delivery &amp; patient CRM.</span>
                          </div>
                        </Link>

                        <Link
                          href="/academy"
                          onClick={() => setIndustriesDropdownOpen(false)}
                          className="p-3 rounded-xl hover:bg-blue-50/60 border border-gray-100 flex items-start gap-2.5 transition-colors"
                        >
                          <GraduationCap className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-navy-950 block text-xs">Education &amp; Training</strong>
                            <span className="text-gray-500 text-[11px]">LMS portals, live project internships &amp; certificate verification.</span>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Academy (Talent Lab) */}
              <Link
                href="/academy"
                className={`flex items-center gap-1.5 px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm whitespace-nowrap transition-colors ${
                  pathname.startsWith("/academy")
                    ? isDarkTheme
                      ? "text-cyan-400 bg-white/10 font-semibold"
                      : "text-electric-600 bg-electric-50 font-semibold"
                    : isDarkTheme
                      ? "text-gray-300 hover:text-white hover:bg-white/5"
                      : "text-gray-700 hover:text-electric-600 hover:bg-gray-50"
                }`}
              >
                <GraduationCap
                  className={`w-4 h-4 shrink-0 ${isDarkTheme ? "text-electric-400" : "text-electric-600"}`}
                />
                <span>Academy</span>
              </Link>

              {/* 4. Insights (Blog) */}
              <Link
                href="/blog"
                className={`px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm whitespace-nowrap transition-colors ${
                  pathname.startsWith("/blog")
                    ? isDarkTheme
                      ? "text-cyan-400 bg-white/10 font-semibold"
                      : "text-electric-600 bg-electric-50 font-semibold"
                    : isDarkTheme
                      ? "text-gray-300 hover:text-white hover:bg-white/5"
                      : "text-gray-700 hover:text-electric-600 hover:bg-gray-50"
                }`}
              >
                Insights
              </Link>

              {/* 5. About */}
              <Link
                href="/about"
                className={`px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm whitespace-nowrap transition-colors ${
                  pathname === "/about"
                    ? isDarkTheme
                      ? "text-cyan-400 bg-white/10 font-semibold"
                      : "text-electric-600 bg-electric-50 font-semibold"
                    : isDarkTheme
                      ? "text-gray-300 hover:text-white hover:bg-white/5"
                      : "text-gray-700 hover:text-electric-600 hover:bg-gray-50"
                }`}
              >
                About
              </Link>
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
              <a
                href="tel:+918639831132"
                className={`hidden 2xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                  isDarkTheme
                    ? "text-gray-200 hover:text-white bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/10"
                    : "text-navy-950 hover:text-electric-700 bg-gray-50/90 border border-gray-200/80 hover:border-electric-300 hover:bg-white"
                }`}
                title="Direct Phone Line Kadapa"
              >
                <PhoneCall className="w-3.5 h-3.5 text-electric-500" />
                <span>+91 86398 31132</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 xl:gap-2 px-3 xl:px-5 py-2 xl:py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/25 hover:shadow-lg transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="xl:hidden">Get Quote</span>
                <span className="hidden xl:inline">Get a Project Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 sm:gap-2.5 lg:hidden shrink-0">
              <Link
                href="/contact"
                className="hidden sm:inline-flex px-3.5 py-2 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-500 text-white shadow-xs whitespace-nowrap shrink-0 transition-colors"
              >
                Get Quote
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className={`p-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 cursor-pointer transition-colors shrink-0 ${
                  isDarkTheme
                    ? "text-gray-300 hover:text-white hover:bg-white/10"
                    : "text-gray-600 hover:text-navy-950 hover:bg-gray-100"
                }`}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-white border-b border-gray-200 px-4 sm:px-6 pt-5 pb-24 md:pb-8 space-y-5 max-h-[calc(100dvh-3.75rem)] overflow-y-auto shadow-2xl"
          >
            <div className="pb-4 border-b border-gray-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2.5 px-3 font-mono">
                Primary Navigation
              </span>
              <div className="flex flex-col space-y-1">
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50 active:bg-gray-100 flex items-center justify-between transition-colors"
                >
                  <span>Solutions</span>
                  <span className="text-[10px] bg-electric-50 text-electric-700 px-2 py-0.5 rounded font-mono">
                    4 Pillars
                  </span>
                </Link>
                <Link
                  href="/#industries"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50 active:bg-gray-100 flex items-center justify-between transition-colors"
                >
                  <span>Industries</span>
                  <span className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-mono">
                    6 Domains
                  </span>
                </Link>
                <Link
                  href="/products/lead-pro-max"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-cyan-800 bg-cyan-50/70 hover:bg-cyan-100/70 active:bg-cyan-100 flex items-center justify-between border border-cyan-200/50 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/brand/lead-pro-max-monogram.png"
                      alt="LEAD PRO MAX Monogram"
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain shrink-0"
                    />
                    <span>LEAD PRO MAX</span>
                  </span>
                  <span className="text-[10px] bg-cyan-600 text-white font-bold px-2 py-0.5 rounded font-mono">
                    Flagship SaaS
                  </span>
                </Link>
                <Link
                  href="/architecture"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50 active:bg-gray-100 flex items-center justify-between transition-colors"
                >
                  <span>Architecture</span>
                  <span className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-mono">
                    6 Layers
                  </span>
                </Link>
                <Link
                  href="/academy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50 active:bg-gray-100 flex items-center justify-between transition-colors"
                >
                  <span>Academy</span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono">
                    Talent Lab
                  </span>
                </Link>
                <Link
                  href="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50 active:bg-gray-100 flex items-center transition-colors"
                >
                  Insights
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50 active:bg-gray-100 flex items-center transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/kadapa"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-50 active:bg-gray-100 flex items-center transition-colors"
                >
                  Kadapa HQ
                </Link>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2.5 px-3 font-mono">
                Direct Contact
              </span>
              <div className="flex flex-col gap-2.5">
                <a
                  href="tel:+918639831132"
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 text-xs font-bold text-navy-950 hover:bg-gray-50 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-electric-600" />
                  <span>Call +91 86398 31132</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3.5 rounded-xl bg-electric-600 hover:bg-electric-700 text-white text-xs font-bold shadow-md shadow-electric-500/25 transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
