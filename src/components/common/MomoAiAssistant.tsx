"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  AlertCircle,
  Globe2,
} from "lucide-react";

interface ChatSource {
  title: string;
  url: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
}

const STARTERS = [
  "What services does MOMO IT TECHNOLOGIES offer?",
  "How can AI improve my business?",
  "Can MOMO IT TECHNOLOGIES develop a mobile application for my business?",
  "Tell me about LEAD PRO MAX and custom software solutions.",
  "MOMO IT TECHNOLOGIES ఏ సేవలు అందిస్తుంది? (తెలుగు)",
];

function MomoOfficialSymbol({ size = 32 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-xl overflow-hidden shadow-md shadow-momo-royal/25 flex items-center justify-center shrink-0"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-symbol.svg?v=2"
        alt="MOMO IT Technologies Logo"
        width={size}
        height={size}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

const KNOWN_PATH_PATTERN =
  "\\/(?:about|architecture|academy|blog|certificates|contact|kadapa|products|review|services)(?:\\/[a-z0-9-]+)*(?:#[a-z0-9-]+)?";

function normalizeInternalPath(rawUrl: string): string | null {
  if (rawUrl.startsWith("/")) return rawUrl;
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.hostname === "www.momoittechnologies.com" ||
      parsed.hostname === "momoittechnologies.com"
    ) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}` || "/";
    }
  } catch {
    return null;
  }
  return null;
}

function renderInlineLinks(
  segment: string,
  keyPrefix: string,
  onNavigate: () => void
): React.ReactNode {
  const linkTokenRegex = new RegExp(
    `(\\[[^\\]]+\\]\\((?:https?:\\/\\/[^\\s)]+|\\/[^)\\s]*)\\)|(?:^|[\\s(])${KNOWN_PATH_PATTERN})`,
    "gi"
  );
  const tokens = segment.split(linkTokenRegex).filter((t) => t !== "");

  return tokens.map((token, idx) => {
    const mdMatch = /^\[([^\]]+)\]\(((?:https?:\/\/[^\s)]+|\/[^)\s]*))\)$/.exec(
      token
    );
    if (mdMatch) {
      const label = mdMatch[1];
      const href = mdMatch[2];
      const internalPath = normalizeInternalPath(href);
      if (internalPath) {
        return (
          <Link
            key={`${keyPrefix}-${idx}`}
            href={internalPath}
            onClick={onNavigate}
            className="text-blue-700 font-medium underline underline-offset-2 hover:text-blue-800"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={`${keyPrefix}-${idx}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 font-medium underline underline-offset-2 hover:text-blue-800"
        >
          {label}
        </a>
      );
    }

    const bareMatch = new RegExp(
      `^([\\s(]?)(${KNOWN_PATH_PATTERN})$`,
      "i"
    ).exec(token);
    if (bareMatch) {
      const leading = bareMatch[1];
      const path = bareMatch[2];
      return (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          {leading}
          <Link
            href={path}
            onClick={onNavigate}
            className="text-blue-700 font-medium underline underline-offset-2 hover:text-blue-800"
          >
            {path}
          </Link>
        </React.Fragment>
      );
    }

    return <React.Fragment key={`${keyPrefix}-${idx}`}>{token}</React.Fragment>;
  });
}

/**
 * Safely renders lightweight inline markdown (**bold**, [label](url), and bare site paths)
 * returned by grounded responses or LLM outputs without injecting raw HTML.
 */
function formatAssistantContent(
  text: string,
  onNavigate: () => void
): React.ReactNode {
  const boldRegex = /(\*\*[^*]+\*\*)/g;
  const parts = text.split(boldRegex);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {renderInlineLinks(part.slice(2, -2), `b-${idx}`, onNavigate)}
        </strong>
      );
    }

    return (
      <React.Fragment key={idx}>
        {renderInlineLinks(part, `t-${idx}`, onNavigate)}
      </React.Fragment>
    );
  });
}

export default function MomoAiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      launcherRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [isOpen]);

  const sendMessage = async (textOverride?: string) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    setErrorMsg(null);

    const userTurn: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: query,
    };

    setMessages((prev) => [...prev, userTurn]);
    setLoading(true);

    try {
      const res = await fetch("/api/momo-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        sources?: ChatSource[];
      };

      if (!res.ok || !data.reply) {
        setErrorMsg(data.error || "Unable to respond right now. Please try again.");
      } else {
        if (!textOverride) setInput("");
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: data.reply!,
            sources: data.sources,
          },
        ]);
      }
    } catch {
      setErrorMsg("Network interruption while reaching MOMO AI. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage();
  };

  return (
    <>
      {/* Floating Launcher Trigger (positioned cleanly above WhatsAppFloat / MobileStickyBar) */}
      {!isOpen && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open MOMO AI — Your Intelligent Technology Consultant"
          className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 md:bottom-24 md:right-6 z-40 inline-flex items-center gap-2.5 pl-2 pr-3.5 py-2 rounded-full bg-[#080F1C] hover:bg-[#0f1b33] text-white border border-cyan-400/35 shadow-2xl shadow-blue-950/50 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer group"
        >
          <MomoOfficialSymbol size={32} />
          <div className="text-left leading-tight">
            <span className="block text-xs font-extrabold tracking-tight font-heading text-white">
              MOMO <span className="text-cyan-300">AI</span>
            </span>
            <span className="hidden sm:block text-[10px] text-slate-300 font-medium">
              Tech Consultant
            </span>
          </div>
        </button>
      )}

      {/* Conversational Drawer */}
      {isOpen && (
        <section
          ref={drawerRef}
          role="dialog"
          aria-modal="false"
          aria-label="MOMO AI — Your Intelligent Technology Consultant"
          className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 md:bottom-6 md:right-6 z-[60] w-[calc(100vw-2rem)] sm:w-[400px] h-[min(560px,calc(100dvh-8.5rem-env(safe-area-inset-bottom)))] md:h-[min(560px,calc(100dvh-6.5rem))] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#040a18] text-white px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <MomoOfficialSymbol size={36} />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-extrabold font-heading tracking-tight text-white">
                    MOMO <span className="text-cyan-300">AI</span>
                  </span>
                  <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                    Beta
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 truncate">
                  Your Intelligent Technology Consultant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setErrorMsg(null);
                  }}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close MOMO AI"
                aria-label="Close MOMO AI"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Language & Grounding Strip */}
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-1.5 flex items-center justify-between gap-2 text-[10px] font-mono text-slate-600 shrink-0">
            <span className="inline-flex items-center gap-1 shrink-0">
              <Globe2 className="w-3 h-3 text-blue-600 shrink-0" />
              <span>English &amp; తెలుగు</span>
            </span>
            <span className="shrink-0">Verified Knowledge</span>
          </div>

          {/* Messages Viewport */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-white"
          >
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                  Hello! I&apos;m <strong className="text-slate-950">MOMO AI</strong>. Ask me anything about{" "}
                  <strong className="text-slate-950">MOMO IT TECHNOLOGIES</strong>—our custom software engineering, AI workflows, mobile apps, or flagship{" "}
                  <strong className="text-slate-950">LEAD PRO MAX</strong> platform in English or Telugu (తెలుగు).
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-2">
                    Suggested Questions
                  </div>
                  <div className="space-y-1.5">
                    {STARTERS.map((starter) => (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => void sendMessage(starter)}
                        className="w-full text-left px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-300 text-xs font-medium text-slate-800 hover:text-blue-700 transition-colors cursor-pointer"
                      >
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-blue-600 text-white rounded-br-sm"
                        : "bg-slate-100 text-slate-800 border border-slate-200/70 rounded-bl-sm"
                    }`}
                  >
                    {m.role === "assistant"
                      ? formatAssistantContent(m.content, () => setIsOpen(false))
                      : m.content}
                  </div>

                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[90%]">
                      {m.sources.map((src) => (
                        <Link
                          key={src.url}
                          href={src.url}
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 hover:border-blue-400 text-[10px] font-medium text-blue-700 transition-colors"
                        >
                          <span>{src.title}</span>
                          <ArrowUpRight className="w-2.5 h-2.5" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}

            {loading && (
              <div className="flex items-start">
                <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-slate-100 border border-slate-200/70 inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-slate-200 bg-white shrink-0 space-y-1.5"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                maxLength={500}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask in English or తెలుగు..."
                aria-label="Ask MOMO AI a question"
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-xs text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-500 text-white transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-slate-500 text-center">
              Informational assistant only · No personal data collected
            </p>
          </form>
        </section>
      )}
    </>
  );
}
