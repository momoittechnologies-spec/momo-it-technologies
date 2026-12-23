export interface KnowledgeChunk {
  id: string;
  title: string;
  url: string;
  keywords: string[];
  summary: string;
  details: string;
}

export const VERIFIED_KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: "company-identity",
    title: "About MOMO IT TECHNOLOGIES & Leadership",
    url: "/about",
    keywords: [
      "momo",
      "company",
      "who",
      "about",
      "founder",
      "ceo",
      "cto",
      "mohan",
      "damerla",
      "shaik",
      "karimunni",
      "kadapa",
      "tirupati",
      "msme",
      "why choose",
      "trust",
      "credible",
      "location",
      "office",
      "philosophy",
      "కంపెనీ",
      "ఎవరు",
      "గురించి",
      "మోమో",
    ],
    summary:
      "MOMO IT TECHNOLOGIES is a Govt. of India MSME-registered software engineering company headquartered in Kadapa, Andhra Pradesh, serving startups and enterprises globally.",
    details: [
      "Legal Entity: MOMO IT TECHNOLOGIES (Incorporation: 12 April 2025; MSME Udyam registered; HQ: Krishnapuram, Kadapa, AP — 516003, India).",
      "Brand Philosophy: Technology. People. Growth. Impact.",
      "Executive Leadership: Mohan Damerla (Founder & CEO, B.Tech IT 2012, 10+ years IT experience, AWS Certified, Microsoft MCSE) and Shaik Karimunni (Chief Technology Officer, B.Tech ECE 2023, specializing in MySQL, database development, and scalable software engineering).",
      "Differentiators: Direct architect-led execution, 100% client source code & IP ownership, Mutual NDA from day one, automated CI/CD QA testing, and global timezone overlap (US EST, UK/EU GMT/CET, UAE GST, APAC, and India IST).",
    ].join(" "),
  },
  {
    id: "software-web-saas",
    title: "Web Development, SaaS Platforms & Custom Software",
    url: "/services/web-development",
    keywords: [
      "service",
      "services",
      "software",
      "web",
      "website",
      "saas",
      "nextjs",
      "next.js",
      "react",
      "erp",
      "crm",
      "custom",
      "spring boot",
      "java",
      "postgresql",
      "ecommerce",
      "billing",
      "business software",
      "what services",
      "offer",
      "సేవలు",
      "వెబ్‌సైట్",
      "సాఫ్ట్‌వేర్",
    ],
    summary:
      "We engineer custom Next.js web platforms, multi-tenant SaaS products, enterprise ERPs, and REST/GraphQL backends with full source code ownership.",
    details: [
      "Core Engineering Stack: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, Java 21, Spring Boot 3, Python FastAPI, Node.js, PostgreSQL, Supabase, Redis, and Docker.",
      "Deliverables: Multi-tenant SaaS platforms with subscription billing (Stripe, Razorpay, multi-currency), custom ERP & inventory systems, automated invoicing & POS billing, and edge-optimized marketing websites scoring 95+ Core Web Vitals.",
      "Pages: /services, /services/web-development, /services/software-development, /services/business-software, /services/ecommerce-development, /architecture.",
    ].join(" "),
  },
  {
    id: "ai-automation",
    title: "AI Solutions, Agentic Workflows & Enterprise RAG",
    url: "/services/ai-automation",
    keywords: [
      "ai",
      "artificial intelligence",
      "automation",
      "agent",
      "agents",
      "rag",
      "llm",
      "gemini",
      "ollama",
      "chatbot",
      "whatsapp",
      "ocr",
      "workflow",
      "improve",
      "business",
      "pgvector",
      "langgraph",
      "ఏఐ",
      "ఆటోమేషన్",
      "వ్యాపారం",
    ],
    summary:
      "We help businesses reduce manual bottlenecks through grounded RAG search, structured AI workflows, WhatsApp Business automation, and intelligent document pipelines.",
    details: [
      "Practical Business AI Capabilities: Private enterprise RAG over company knowledge (pgvector / hybrid search), structured tool-calling AI workflows (LangGraph / Google Gemini / OpenAI / Groq / local Ollama), WhatsApp Cloud API customer support automation, and automated document/invoice OCR processing.",
      "Governance Principle: Human-in-the-loop approvals and deterministic software workflows are combined with AI only where measurable efficiency or reliability is achieved.",
    ].join(" "),
  },
  {
    id: "mobile-qa",
    title: "Mobile App Development & Automated QA Pods",
    url: "/services/mobile-app-development",
    keywords: [
      "mobile",
      "app",
      "android",
      "ios",
      "flutter",
      "dart",
      "pwa",
      "qa",
      "testing",
      "automation",
      "selenium",
      "playwright",
      "appium",
      "restassured",
      "ci/cd",
      "sdet",
      "మొబైల్",
      "యాప్",
    ],
    summary:
      "Cross-platform iOS & Android applications built with Google Flutter & Dart, backed by dedicated Playwright and Selenium 4 CI/CD quality engineering pods.",
    details: [
      "Mobile Engineering (/services/mobile-app-development): Single clean Dart/Flutter codebase targeting native Android & iOS performance, offline SQLite synchronization, biometrics, push alerts (FCM), and payment rails.",
      "QA Automation Pods (/services/qa-automation): Dedicated SDET pods automating functional UI regression, cross-browser checks, and REST API contract verification using Selenium WebDriver 4, Playwright, Java, TestNG, Cucumber BDD, RestAssured, and GitHub Actions CI/CD.",
    ].join(" "),
  },
  {
    id: "lead-pro-max",
    title: "Flagship In-House SaaS Product: LEAD PRO MAX",
    url: "/products/lead-pro-max",
    keywords: [
      "lead pro max",
      "product",
      "flagship",
      "saas product",
      "overpass",
      "wikidata",
      "office connect",
      "d1",
      "qualification",
      "rubric",
      "early access",
      "లీడ్ ప్రో మాక్స్",
      "ప్రొడక్ట్",
      "సాస్",
    ],
    summary:
      "LEAD PRO MAX is MOMO IT TECHNOLOGIES' flagship in-house B2B lead intelligence and revenue command SaaS platform currently in active development (Early Access Open).",
    details: [
      "4 Integrated SaaS Modules: (1) Compliant Zero-Scraping Discovery via OpenStreetMap Overpass, Wikidata, and fuzzy-deduplicated CSV pipelines with sticky DO_NOT_CONTACT enforcement; (2) Hybrid AI Research (Local Ollama + Cloud APIs) gated by configurable 100-point qualification rubrics; (3) Role-Based Workforce & Sales Desk with immutable audit ledgers; (4) CEO Command Centre & Cloudflare Worker/D1 Office Connect telemetry.",
      "Built strictly for governance-first organizations rather than uncontrolled scraping or automated cold spam.",
    ].join(" "),
  },
  {
    id: "architecture-security-ip",
    title: "System Architecture, IP Ownership & Delivery Model",
    url: "/architecture",
    keywords: [
      "architecture",
      "security",
      "ip",
      "ownership",
      "nda",
      "code",
      "repository",
      "cloud",
      "docker",
      "vercel",
      "aws",
      "timezone",
      "us",
      "uk",
      "uae",
      "europe",
      "global",
      "timeline",
      "estimate",
      "cost",
      "pricing",
      "price",
      "ఆర్కిటెక్చర్",
      "సెక్యూరిటీ",
      "ధర",
      "సమయం",
    ],
    summary:
      "MOMO IT TECHNOLOGIES delivers production systems with Mutual NDA protection, 100% client source code ownership, and global timezone overlap.",
    details: [
      "6-Layer Blueprint (/architecture): Edge Ingress SSR, Reactive UI (Next.js/React), Microservices (Spring Boot/FastAPI), ACID Data Tier (PostgreSQL/Supabase/Redis), Grounded AI Pipelines, and Automated CI/CD QA.",
      "Delivery & Scoping: Fixed-scope milestone builds or dedicated monthly engineering pods with US EST, UK/EU GMT/CET, UAE GST, APAC, and India IST overlap. We do not publish arbitrary fixed price tags inside chat; visitors can inspect typical delivery windows via our interactive Scope Estimator (/services#estimator) or request a tailored architecture proposal on /contact.",
    ].join(" "),
  },
  {
    id: "momo-academy",
    title: "MOMO Academy & Verified Technical Credentials",
    url: "/academy",
    keywords: [
      "academy",
      "training",
      "course",
      "courses",
      "internship",
      "learn",
      "student",
      "java",
      "full stack",
      "certificate",
      "verify",
      "career",
      "శిక్షణ",
      "కోర్సు",
    ],
    summary:
      "MOMO Academy is our practical engineering training division in Kadapa and online, mentoring learners in Selenium Automation, Java, Full-Stack Web, Flutter, and AI.",
    details: [
      "Programs (/academy): Automation Testing with Java & Selenium 4, Core & Advanced Java, Full-Stack Web (React/Next.js/Spring Boot), Flutter Mobile Development, and Agentic AI & Python Engineering.",
      "Credentials (/certificates): Graduates earn course completion and hands-on engineering internship credentials verifiable online.",
    ].join(" "),
  },
  {
    id: "contact-channels",
    title: "Official Contact Channels & Consultation",
    url: "/contact",
    keywords: [
      "contact",
      "call",
      "email",
      "whatsapp",
      "phone",
      "address",
      "meet",
      "demo",
      "talk",
      "consult",
      "hire",
      "సంప్రదించండి",
      "ఫోన్",
    ],
    summary:
      "Reach MOMO IT TECHNOLOGIES directly via email, international contact form, phone, or WhatsApp for a free 30-minute technical discovery session.",
    details: [
      "Official Email: info@momoittechnologies.com | Phone / WhatsApp: +91 86398 31132 | Website: https://www.momoittechnologies.com.",
      "Discovery & Project Inquiries (/contact): Supports international dialing codes across US, UK, UAE, Singapore, Europe, Australia, and India, with timezone selection and Mutual NDA option.",
    ].join(" "),
  },
];

const STOPWORDS = new Set([
  "in",
  "it",
  "to",
  "do",
  "or",
  "is",
  "of",
  "on",
  "at",
  "by",
  "for",
  "the",
  "and",
  "can",
  "how",
  "what",
  "are",
  "you",
  "your",
  "with",
  "from",
  "this",
  "that",
  "my",
  "me",
  "we",
  "us",
  "an",
  "as",
  "be",
  "so",
  "if",
  "no",
  "yes",
]);

export function retrieveRelevantKnowledge(query: string, maxChunks = 4): KnowledgeChunk[] {
  const normalized = query.toLowerCase().trim();
  const tokens = normalized
    .split(/[\s,?.!;:()'"-]+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  const scored = VERIFIED_KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = 0;
    for (const kw of chunk.keywords) {
      if (normalized.includes(kw)) {
        score += kw.includes(" ") ? 5 : 3;
      } else {
        for (const token of tokens) {
          if (kw === token || (token.length >= 4 && kw.includes(token))) {
            score += 1.5;
          }
        }
      }
    }
    const haystack = `${chunk.title} ${chunk.summary} ${chunk.details}`.toLowerCase();
    for (const token of tokens) {
      if (token.length >= 3 && haystack.includes(token)) {
        score += 1;
      }
    }
    return { chunk, score };
  });

  const sorted = scored.sort((a, b) => b.score - a.score);
  const top = sorted.filter((s) => s.score > 0).slice(0, maxChunks).map((s) => s.chunk);
  if (top.length > 0) return top;
  return [VERIFIED_KNOWLEDGE_CHUNKS[0], VERIFIED_KNOWLEDGE_CHUNKS[1], VERIFIED_KNOWLEDGE_CHUNKS[2]];
}

export function detectTeluguQuery(text: string): boolean {
  if (/[\u0C00-\u0C7F]/.test(text)) return true;
  return /\b(telugu|తెలుగు|ela|enti|emiti|cheshtaru|cheppandi|meeru|manaku|gurinchi)\b/i.test(text);
}

export function buildDeterministicFallbackAnswer(
  query: string,
  chunks: KnowledgeChunk[]
): string {
  const isTelugu = detectTeluguQuery(query);
  const primary = chunks[0];
  const secondary = chunks[1];

  if (isTelugu) {
    return [
      `MOMO IT TECHNOLOGIES గురించి మీ ప్రశ్నకు ధన్యవాదాలు:`,
      ``,
      `• **${primary.title}**: ${primary.summary}`,
      secondary ? `• **${secondary.title}**: ${secondary.summary}` : "",
      ``,
      `మేము కస్టమ్ వెబ్‌సైట్లు (Next.js/React), మొబైల్ యాప్స్ (Flutter), ఎంటర్‌ప్రైజ్ సాఫ్ట్‌వేర్, QA ఆటోమేషన్, మరియు AI వర్క్‌ఫ్లోలను పూర్తి సోర్స్ కోడ్ & IP యాజమాన్యంతో అందిస్తాము. మరిన్ని వివరాలకు [Contact Page](/contact) లేదా info@momoittechnologies.com ద్వారా మమ్మల్ని సంప్రదించవచ్చు.`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `Based on verified MOMO IT TECHNOLOGIES documentation:`,
    ``,
    `• **${primary.title}**: ${primary.summary} ${primary.details}`,
    secondary ? `\n• **${secondary.title}**: ${secondary.summary}` : "",
    ``,
    `For tailored technical guidance on your use case, explore the linked pages below or visit our [Contact Page](/contact) for a 30-minute discovery discussion.`,
  ]
    .filter(Boolean)
    .join("\n");
}
