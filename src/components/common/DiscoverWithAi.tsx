"use client";

import React, { useState, useRef, useEffect } from "react";
import { Copy, Check, ExternalLink, Sparkles } from "lucide-react";

const RESEARCH_PROMPT =
  "Research MOMO IT TECHNOLOGIES using its official website, https://www.momoittechnologies.com, and other reliable publicly available sources. Explain its services, products, technology expertise, business solutions and company background. Provide an independent and unbiased assessment supported by verifiable information and relevant source links. Clearly distinguish verified facts from assumptions.";

interface AiPlatform {
  id: string;
  name: string;
  modeLabel: string;
  supportsPrefill: boolean;
  buildUrl: (prompt: string) => string;
  icon: React.ReactNode;
}

const AI_PLATFORMS: AiPlatform[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    modeLabel: "Prefilled Prompt",
    supportsPrefill: true,
    buildUrl: (p) => `https://chatgpt.com/?q=${encodeURIComponent(p)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.06v5.58a4.5 4.5 0 0 1-4.49 4.49zM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.48 4.48 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.85-5.84-3.38 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.68zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z" />
      </svg>
    ),
  },
  {
    id: "gemini",
    name: "Google Gemini",
    modeLabel: "Copy & Open",
    supportsPrefill: false,
    buildUrl: () => "https://gemini.google.com/app",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M12 2C12 7.52 7.52 12 2 12c5.52 0 10 4.48 10 10 0-5.52 4.48-10 10-10-5.52 0-10-4.48-10-10Z" />
      </svg>
    ),
  },
  {
    id: "perplexity",
    name: "Perplexity",
    modeLabel: "Live Search",
    supportsPrefill: true,
    buildUrl: (p) => `https://www.perplexity.ai/search?q=${encodeURIComponent(p)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v18" />
        <path d="M6 7l6-4 6 4v5l-6 4-6-4V7z" />
        <path d="M6 12v7l6-3 6 3v-7" />
      </svg>
    ),
  },
  {
    id: "claude",
    name: "Claude",
    modeLabel: "Prefilled Prompt",
    supportsPrefill: true,
    buildUrl: (p) => `https://claude.ai/new?q=${encodeURIComponent(p)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9M3 12h18" />
      </svg>
    ),
  },
  {
    id: "copilot",
    name: "Microsoft Copilot",
    modeLabel: "Copy & Open",
    supportsPrefill: false,
    buildUrl: (p) => `https://copilot.microsoft.com/?q=${encodeURIComponent(p)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
  },
];

export default function DiscoverWithAi() {
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedOnly, setCopiedOnly] = useState(false);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const showNotice = (message: string, durationMs = 6000) => {
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    setNotice(message);
    noticeTimerRef.current = setTimeout(() => {
      setNotice(null);
      noticeTimerRef.current = null;
    }, durationMs);
  };

  const copyPrompt = async (): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(RESEARCH_PROMPT);
      return true;
    } catch {
      return false;
    }
  };

  const handlePlatformClick = async (platform: AiPlatform) => {
    const copied = await copyPrompt();
    const targetUrl = platform.buildUrl(RESEARCH_PROMPT);
    window.open(targetUrl, "_blank", "noopener,noreferrer");

    if (!platform.supportsPrefill) {
      showNotice(
        copied
          ? `Research prompt copied! Paste it into ${platform.name} in the newly opened tab.`
          : `Opened ${platform.name}. Use "Copy Research Prompt" below if you need to paste it manually.`
      );
    } else {
      showNotice(
        copied
          ? `Opening ${platform.name} with the verified research prompt prefilled (also copied to clipboard).`
          : `Opening ${platform.name} with the research prompt.`
      );
    }
  };

  const handleCopyButton = async () => {
    const copied = await copyPrompt();
    if (copied) {
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
      setCopiedOnly(true);
      showNotice("Research prompt copied to clipboard.", 3000);
      copiedTimerRef.current = setTimeout(() => {
        setCopiedOnly(false);
        copiedTimerRef.current = null;
      }, 3000);
    }
  };

  return (
    <section
      aria-label="Discover MOMO IT with AI"
      className="bg-[#061024] text-white border-t border-white/10 py-14 sm:py-16"
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Independent AI Discovery</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight text-white">
              Discover MOMO IT with AI
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explore our company, services and technology capabilities with your preferred AI platform.
            </p>
          </div>

          <div className="flex-1 max-w-3xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {AI_PLATFORMS.map((platform) => (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => void handlePlatformClick(platform)}
                  aria-label={`Discover MOMO IT TECHNOLOGIES on ${platform.name} (${platform.modeLabel}, opens in a new tab)`}
                  className="group p-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-cyan-400/50 text-left transition-all flex flex-col justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center justify-between text-cyan-300 group-hover:text-white transition-colors">
                    {platform.icon}
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300 transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-white font-heading">
                      {platform.name}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                      {platform.modeLabel}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 min-h-[34px]">
              <button
                type="button"
                onClick={() => void handleCopyButton()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/10 border border-white/15 text-xs font-mono text-slate-200 transition-colors cursor-pointer"
              >
                {copiedOnly ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied Prompt</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Copy Research Prompt</span>
                  </>
                )}
              </button>

              <span
                role="status"
                aria-live="polite"
                className="text-xs text-cyan-300 font-medium min-h-[20px] inline-flex items-center"
              >
                {notice ?? ""}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-8 pt-5 border-t border-white/[0.08] text-[11px] text-slate-400 leading-relaxed">
          Independent Research Notice: Clicking a platform opens an external third-party AI service in a new tab with our public research prompt. AI outputs are generated independently by each provider, may vary, and are not officially verified or endorsed by MOMO IT TECHNOLOGIES.
        </p>
      </div>
    </section>
  );
}
