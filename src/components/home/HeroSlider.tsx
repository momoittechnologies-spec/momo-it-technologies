"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Layers,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Bot,
  Smartphone,
  Building2,
} from "lucide-react";

export interface HeroSlide {
  id: string;
  number: string;
  tabLabel: string;
  category: string;
  headlineWhite: string;
  headlineAccent: string;
  description: string;
  imageWebp: string;
  imageJpg: string;
  alt: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
    icon?: "layers" | "chat" | "building" | "bot" | "mobile";
  };
}

const slides: HeroSlide[] = [
  {
    id: "software-engineering",
    number: "01",
    tabLabel: "Software Engineering",
    category: "Software Engineering & Cloud Architecture",
    headlineWhite: "Engineering Digital Products.",
    headlineAccent: "Transforming Businesses.",
    description:
      "We build intelligent software, scalable SaaS platforms, mobile applications and AI-powered business systems that solve real-world problems.",
    imageWebp: "/hero/slider/slide-1-software-engineering.webp",
    imageJpg: "/hero/slider/slide-1-software-engineering.jpg",
    alt: "Software engineering team collaborating on architecture and product development in a studio",
    primaryCta: {
      label: "Start a Project",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Solutions",
      href: "/services",
      icon: "layers",
    },
  },
  {
    id: "enterprise-solutions",
    number: "02",
    tabLabel: "Enterprise Solutions",
    category: "Enterprise Systems & ERP Architecture",
    headlineWhite: "Smart Systems.",
    headlineAccent: "Better Business Operations.",
    description:
      "Build powerful business systems with custom ERP, CRM, workflow automation and scalable enterprise software solutions.",
    imageWebp: "/hero/slider/slide-2-enterprise-solutions.webp",
    imageJpg: "/hero/slider/slide-2-enterprise-solutions.jpg",
    alt: "Enterprise technology leadership team reviewing operations systems in a glass boardroom",
    primaryCta: {
      label: "Explore Solutions",
      href: "/services",
    },
    secondaryCta: {
      label: "Talk to Our Team",
      href: "/contact",
      icon: "building",
    },
  },
  {
    id: "ai-automation",
    number: "03",
    tabLabel: "AI & Automation",
    category: "Agentic AI & Operations Automation",
    headlineWhite: "Make Your Business Smarter",
    headlineAccent: "with AI.",
    description:
      "Transform business operations through intelligent AI agents, automation workflows and next-generation digital integrations.",
    imageWebp: "/hero/slider/slide-3-ai-automation.webp",
    imageJpg: "/hero/slider/slide-3-ai-automation.jpg",
    alt: "High-density data center server infrastructure powering AI systems and automation",
    primaryCta: {
      label: "Discover AI Solutions",
      href: "/services/ai-automation",
    },
    secondaryCta: {
      label: "Start a Project",
      href: "/contact",
      icon: "bot",
    },
  },
  {
    id: "mobile-digital-products",
    number: "04",
    tabLabel: "Mobile Products",
    category: "Cross-Platform Mobile & Digital Apps",
    headlineWhite: "From Ideas to Powerful",
    headlineAccent: "Digital Products.",
    description:
      "Turn your ideas into scalable digital products with modern Android, iOS, PWA and custom application development.",
    imageWebp: "/hero/slider/slide-4-mobile-digital-products.webp",
    imageJpg: "/hero/slider/slide-4-mobile-digital-products.jpg",
    alt: "Product engineer building and testing a mobile application across smartphone and laptop",
    primaryCta: {
      label: "Build Your Product",
      href: "/services/mobile-app-development",
    },
    secondaryCta: {
      label: "Systems Architecture",
      href: "/architecture",
      icon: "mobile",
    },
  },
];

const AUTOPLAY_DURATION = 6500; // 6.5 seconds

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0]);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);
  const sliderContainerRef = useRef<HTMLDivElement | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  // Progressively hydrate adjacent slides after mount so Slide 0 loads alone for instant LCP
  useEffect(() => {
    const nextIdx = (activeIndex + 1) % slides.length;
    const prevIdx = (activeIndex - 1 + slides.length) % slides.length;
    setLoadedSlides((prev) => {
      const additions = [activeIndex, nextIdx, prevIdx].filter((i) => !prev.includes(i));
      return additions.length > 0 ? [...prev, ...additions] : prev;
    });
  }, [activeIndex]);

  // Keyboard navigation (ignore when typing inside inputs or an assistant dialog is open)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Tab visibility detection to pause autoplay when tab is inactive
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsPaused(true);
      } else {
        setIsPaused(false);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Single-timeout autoplay (zero 50ms React re-renders; progress bar uses GPU CSS scaleX)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || isPaused) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    timerRef.current = setTimeout(() => {
      nextSlide();
    }, AUTOPLAY_DURATION);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPaused, nextSlide, activeIndex]);

  // Touch / Swipe handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartXRef.current || !touchEndXRef.current) return;
    const distance = touchStartXRef.current - touchEndXRef.current;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  return (
    <section
      ref={sliderContainerRef}
      className="relative w-full m-0 p-0 overflow-hidden bg-[#040a18] text-white select-none"
      aria-roledescription="carousel"
      aria-label="MOMO IT Technologies Capabilities Slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* ======================================================== */}
      {/* 100% Edge-to-Edge Full-Bleed Photographic Background     */}
      {/* ======================================================== */}
      <div className="relative w-full h-[640px] sm:h-[680px] md:h-[720px] lg:h-[740px] xl:h-[780px] 2xl:h-[820px]">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              role="tabpanel"
              id={`slide-${slide.id}`}
              aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.tabLabel}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out ${
                isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Full-Bleed Edge-to-Edge Editorial Photograph */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                {loadedSlides.includes(index) && (
                  <Image
                    src={slide.imageWebp}
                    alt={slide.alt}
                    fill
                    sizes="100vw"
                    priority={index === 0}
                    quality={85}
                    className={`object-cover object-center transition-transform duration-[7000ms] ease-out ${
                      isActive ? "scale-[1.04]" : "scale-[1.01]"
                    }`}
                  />
                )}

                {/* Balanced Photographic Color Grade & Readability Scrims (Zero Solid Side Walls) */}
                <div className="absolute inset-0 bg-[#040a18]/35 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#040a18]/90 via-[#040a18]/55 sm:via-[#040a18]/50 to-[#040a18]/20 pointer-events-none" />

                {/* Seamless Top & Bottom Edge Vignettes */}
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#040a18]/70 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040a18]/90 via-[#040a18]/45 to-transparent pointer-events-none" />
              </div>

              {/* ======================================================== */}
              {/* Content Container (Standardized to prevent layout jump)  */}
              {/* ======================================================== */}
              <div className="relative z-20 w-full h-full max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 flex flex-col justify-center pt-20 sm:pt-24 md:pt-28 pb-24 sm:pb-28">
                <div className="max-w-2xl lg:max-w-2xl xl:max-w-3xl">
                  {/* Category Eyebrow Pill */}
                  <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-x-2 gap-y-0.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#040a18]/65 border border-white/20 text-xs text-cyan-300 font-mono mb-5 backdrop-blur-md shadow-sm max-w-full">
                    <span className="hidden sm:inline font-semibold uppercase tracking-wider text-white text-[11px]">
                      MOMO IT TECHNOLOGIES
                    </span>
                    <span className="hidden sm:inline text-gray-400">·</span>
                    <span className="text-cyan-300 font-medium text-[11px] truncate">
                      {slide.category}
                    </span>
                  </div>

                  {/* Grand Dominant Display Headline (Strict single H1 for Slide 0) */}
                  {index === 0 ? (
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[54px] 2xl:text-[60px] font-extrabold text-white tracking-tight leading-[1.08] mb-5 font-heading drop-shadow-[0_4px_20px_rgba(4,10,24,0.7)]">
                      <span className="block">{slide.headlineWhite}</span>
                      <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-sky-100">
                        {slide.headlineAccent}
                      </span>
                    </h1>
                  ) : (
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[54px] 2xl:text-[60px] font-extrabold text-white tracking-tight leading-[1.08] mb-5 font-heading drop-shadow-[0_4px_20px_rgba(4,10,24,0.7)]">
                      <span className="block">{slide.headlineWhite}</span>
                      <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-sky-100">
                        {slide.headlineAccent}
                      </span>
                    </h2>
                  )}

                  {/* Refined Enterprise Description */}
                  <p className="text-sm sm:text-base md:text-lg text-gray-100 leading-relaxed max-w-xl mb-7 font-normal drop-shadow-[0_2px_10px_rgba(4,10,24,0.85)]">
                    {slide.description}
                  </p>

                  {/* Action Buttons Cluster */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
                    <Link
                      href={slide.primaryCta.href}
                      className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-600/35 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                    >
                      <span>{slide.primaryCta.label}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href={slide.secondaryCta.href}
                      className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#040a18]/55 hover:bg-[#040a18]/80 backdrop-blur-md text-white font-bold text-xs sm:text-sm border border-white/25 shadow-sm hover:border-white/40 hover:-translate-y-0.5 transition-all"
                    >
                      {slide.secondaryCta.icon === "layers" && <Layers className="w-4 h-4 text-cyan-400" />}
                      {slide.secondaryCta.icon === "building" && <Building2 className="w-4 h-4 text-cyan-400" />}
                      {slide.secondaryCta.icon === "bot" && <Bot className="w-4 h-4 text-cyan-400" />}
                      {slide.secondaryCta.icon === "mobile" && <Smartphone className="w-4 h-4 text-cyan-400" />}
                      <span>{slide.secondaryCta.label}</span>
                    </Link>

                    <a
                      href="https://wa.me/918639831132?text=Hello%20MOMO%20IT%20Technologies!%20I%20would%20like%20to%20discuss%20a%20software%20project%20for%20my%20business."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#040a18]/55 hover:bg-[#040a18]/80 backdrop-blur-md text-gray-100 hover:text-white font-semibold text-xs border border-white/20 hover:border-emerald-400/60 transition-all"
                      title="Direct WhatsApp Chat with Engineering Lead"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  {/* Restrained Flagship SaaS & Engineering Standards Line */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-200 font-mono drop-shadow-[0_1px_6px_rgba(4,10,24,0.9)]">
                    <span className="text-gray-300 font-semibold">Flagship SaaS:</span>
                    <Link
                      href="/products/lead-pro-max"
                      className="text-cyan-300 hover:text-cyan-200 font-semibold hover:underline underline-offset-2 transition-colors"
                    >
                      LEAD PRO MAX →
                    </Link>
                    <span className="text-gray-500">·</span>
                    <span className="text-gray-200 font-medium">100% IP Ownership</span>
                    <span className="text-gray-500">·</span>
                    <span className="text-gray-200 font-medium">Mutual NDA Day One</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* ======================================================== */}
        {/* Navigation Arrows (Prev / Next — Desktop & Tablet)       */}
        {/* ======================================================== */}
        <div className="hidden md:flex absolute right-8 lg:right-12 bottom-28 z-30 items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="p-2.5 sm:p-3 rounded-xl bg-[#040a18]/60 hover:bg-[#040a18]/85 text-white border border-white/25 backdrop-blur-md shadow-lg hover:border-white/40 transition-all active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="p-2.5 sm:p-3 rounded-xl bg-[#040a18]/60 hover:bg-[#040a18]/85 text-white border border-white/25 backdrop-blur-md shadow-lg hover:border-white/40 transition-all active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>
        </div>

        {/* ======================================================== */}
        {/* Bottom Carousel Controls: Tabs & Animated Progress Bar   */}
        {/* ======================================================== */}
        <div className="absolute bottom-4 sm:bottom-6 inset-x-0 z-30 max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
          {/* Desktop & Tablet: Segmented Interactive Tabs */}
          <div
            role="tablist"
            aria-label="Hero capability slides"
            className="hidden md:grid grid-cols-4 gap-3 border-t border-white/15 pt-3"
          >
            {slides.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`slide-${slide.id}`}
                  onClick={() => goToSlide(idx)}
                  className={`text-left group relative py-2 transition-all cursor-pointer ${
                    isSelected ? "opacity-100" : "opacity-65 hover:opacity-95"
                  }`}
                  aria-label={`Go to slide ${idx + 1}: ${slide.tabLabel}`}
                >
                  {/* Active Progress Bar (GPU CSS keyframe scaleX) */}
                  <div className="absolute -top-3 left-0 right-0 h-0.5 bg-white/20 overflow-hidden rounded-full">
                    {isSelected ? (
                      <div
                        key={`prog-${activeIndex}`}
                        className="h-full w-full bg-gradient-to-r from-blue-500 to-cyan-400 animate-hero-progress"
                        style={{
                          animationPlayState: isPaused ? "paused" : "running",
                        }}
                      />
                    ) : (
                      <div className="h-full w-0" />
                    )}
                  </div>

                  <div className="flex items-center gap-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                    <span className="font-mono text-xs font-bold text-cyan-300">
                      {slide.number}
                    </span>
                    <span
                      className={`text-xs font-semibold transition-colors ${
                        isSelected ? "text-white" : "text-gray-200 group-hover:text-white"
                      }`}
                    >
                      {slide.tabLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile: Compact Dots Indicator + Prev/Next Controls */}
          <div className="flex md:hidden items-center justify-between border-t border-white/10 pt-3">
            <div role="tablist" aria-label="Hero capability slides" className="flex items-center gap-1">
              {slides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`slide-${slide.id}`}
                    onClick={() => goToSlide(idx)}
                    className="py-2 px-1 flex items-center justify-center cursor-pointer"
                    aria-label={`Go to slide ${idx + 1}: ${slide.tabLabel}`}
                  >
                    <span
                      className={`h-2 rounded-full transition-all block ${
                        isSelected
                          ? "w-8 bg-gradient-to-r from-blue-500 to-cyan-400"
                          : "w-2 bg-white/30 hover:bg-white/50"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-gray-300 mr-1">
                0{activeIndex + 1} / 0{slides.length}
              </span>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="p-1.5 rounded-lg bg-[#040a18]/70 hover:bg-[#040a18] text-white border border-white/25 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="p-1.5 rounded-lg bg-[#040a18]/70 hover:bg-[#040a18] text-white border border-white/25 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
