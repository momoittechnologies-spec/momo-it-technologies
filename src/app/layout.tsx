import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import MobileStickyBar from "@/components/common/MobileStickyBar";
import DiscoverWithAi from "@/components/common/DiscoverWithAi";
import MomoAiAssistant from "@/components/common/MomoAiAssistant";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL("https://www.momoittechnologies.com"),
  title: {
    default: "MOMO IT Technologies | Global Custom Software, SaaS & AI Engineering Partner",
    template: "%s",
  },
  description:
    "MOMO IT Technologies is a global software engineering company delivering custom Next.js web platforms, multi-tenant SaaS products, Flutter mobile apps, agentic AI workflows, and automated QA pods for startups and enterprises worldwide.",
  keywords: [
    "custom software development company",
    "global saas engineering partner",
    "next.js web application development",
    "ai workflow automation agency",
    "agentic ai engineering services",
    "flutter mobile app development company",
    "dedicated qa automation pods",
    "playwright selenium testing services",
    "enterprise erp software development",
    "offshore software engineering india",
    "software company in kadapa",
    "momo it technologies",
  ],
  authors: [{ name: "MOMO IT TECHNOLOGIES" }],
  alternates: {
    canonical: "https://www.momoittechnologies.com",
    types: {
      "application/rss+xml": "https://www.momoittechnologies.com/feed.xml",
    },
  },
  openGraph: {
    title: "MOMO IT Technologies | Global Custom Software, SaaS & AI Engineering Partner",
    description:
      "Senior engineering pods building scalable Next.js SaaS platforms, Flutter mobile apps, enterprise ERPs, and agentic AI automation for global startups and businesses.",
    url: "https://www.momoittechnologies.com",
    siteName: "MOMO IT TECHNOLOGIES",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "MOMO IT Technologies - Global Custom Software, SaaS & AI Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MOMO IT TECHNOLOGIES — Global Custom Software, SaaS & AI Engineering",
    description:
      "Architect-led SaaS platforms, Flutter mobile apps, agentic AI systems, and CI/CD QA automation delivered globally with 100% IP ownership.",
    images: ["/brand/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  verification: {
    google: "zSKsUmLnGimWASbVAcLLVB6lX2ZBClJuMqlCe_2JxMY",
  },
};

export const viewport: Viewport = {
  themeColor: "#080F1C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "Corporation", "ProfessionalService", "LocalBusiness"],
        "@id": "https://www.momoittechnologies.com/#organization",
        name: "MOMO IT TECHNOLOGIES",
        legalName: "MOMO IT TECHNOLOGIES",
        description:
          "Global software engineering partner headquartered in India, building scalable Next.js SaaS platforms, Flutter mobile apps, enterprise ERPs, CI/CD QA automation pods, and agentic AI systems for startups and businesses worldwide.",
        telephone: "+91-86398-31132",
        url: "https://www.momoittechnologies.com",
        email: "info@momoittechnologies.com",
        logo: "https://www.momoittechnologies.com/brand/logo-symbol.svg",
        image: "https://www.momoittechnologies.com/brand/og-image.png",
        address: {
          "@type": "PostalAddress",
          streetAddress: "4/106, Chowdeswari Temple Lane, Krishnapuram",
          addressLocality: "Kadapa",
          addressRegion: "Andhra Pradesh",
          postalCode: "516003",
          addressCountry: "IN",
        },
        foundingDate: "2025-04-12",
        founder: {
          "@type": "Person",
          "@id": "https://www.momoittechnologies.com/about#founder",
          name: "Mohan Damerla",
          jobTitle: "Founder & CEO",
          url: "https://www.momoittechnologies.com/about#founder",
        },
        employee: [
          {
            "@type": "Person",
            "@id": "https://www.momoittechnologies.com/about#founder",
            name: "Mohan Damerla",
            jobTitle: "Founder & Chief Executive Officer",
          },
          {
            "@type": "Person",
            "@id": "https://www.momoittechnologies.com/about#cto",
            name: "Shaik Karimunni",
            jobTitle: "Chief Technology Officer (CTO)",
            url: "https://www.momoittechnologies.com/about#cto",
          },
        ],
        geo: {
          "@type": "GeoCoordinates",
          latitude: "14.4676915",
          longitude: "78.7875340",
        },
        hasMap: "https://share.google/ar7YZvarRrJtzXq70",
        currenciesAccepted: "USD, EUR, GBP, AED, INR",
        paymentAccepted: "SWIFT Wire Transfer, Credit Card, Stripe, Razorpay, UPI",
        priceRange: "$$",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-86398-31132",
          email: "info@momoittechnologies.com",
          contactType: "sales",
          areaServed: ["US", "GB", "AE", "SG", "AU", "EU", "IN"],
          availableLanguage: ["en", "te"],
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "2",
          bestRating: "5",
          worstRating: "1",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "08:00",
            closes: "20:00",
          },
        ],
        areaServed: [
          { "@type": "Place", name: "Worldwide" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Singapore" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Custom Software Development",
          "Web Application Development",
          "Multi-Tenant SaaS Engineering",
          "QA Automation & Testing",
          "Flutter Mobile App Development",
          "Enterprise ERP & FinTech Billing Software",
          "Agentic AI & Workflow Automation",
          "Technical SEO & Digital Growth",
        ],
        sameAs: [
          "https://share.google/ar7YZvarRrJtzXq70",
          "https://www.reviewsmart.online/r/momo-it-technologies",
          "https://www.linkedin.com/company/momo-it-technologies",
          "https://www.instagram.com/momoit.technologies/",
          "https://github.com/momoittechnologies-spec",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Global Software Engineering & AI Services",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@id": "https://www.momoittechnologies.com/#service-web-development" } },
            { "@type": "Offer", itemOffered: { "@id": "https://www.momoittechnologies.com/#service-software-development" } },
            { "@type": "Offer", itemOffered: { "@id": "https://www.momoittechnologies.com/#service-ai-solutions" } },
            { "@type": "Offer", itemOffered: { "@id": "https://www.momoittechnologies.com/#service-qa-automation" } },
            { "@type": "Offer", itemOffered: { "@id": "https://www.momoittechnologies.com/#service-mobile-apps" } },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.momoittechnologies.com/#website",
        url: "https://www.momoittechnologies.com",
        name: "MOMO IT TECHNOLOGIES",
        description:
          "Global custom software, SaaS, Flutter mobile app, QA automation, and agentic AI engineering partner.",
        publisher: {
          "@id": "https://www.momoittechnologies.com/#organization",
        },
        inLanguage: "en",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.momoittechnologies.com/#webpage",
        url: "https://www.momoittechnologies.com",
        name: "MOMO IT Technologies | Global Custom Software, SaaS & AI Engineering Partner",
        isPartOf: {
          "@id": "https://www.momoittechnologies.com/#website",
        },
        about: {
          "@id": "https://www.momoittechnologies.com/#organization",
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "#faq"],
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.momoittechnologies.com/#service-web-development",
        name: "Custom Web & SaaS Product Development",
        serviceType: "Web Development",
        provider: {
          "@id": "https://www.momoittechnologies.com/#organization",
        },
        areaServed: {
          "@type": "Place",
          name: "Worldwide",
        },
        description:
          "Production-grade Web Applications, scalable multi-tenant SaaS platforms, and modern frontends built with Next.js 15, React 19, and Spring Boot 3.",
      },
      {
        "@type": "Service",
        "@id": "https://www.momoittechnologies.com/#service-software-development",
        name: "Custom Software & Business ERP Systems",
        serviceType: "Software Development",
        provider: {
          "@id": "https://www.momoittechnologies.com/#organization",
        },
        areaServed: {
          "@type": "Place",
          name: "Worldwide",
        },
        description:
          "Bespoke enterprise software, multi-currency billing engines, inventory management, and business process automation.",
      },
      {
        "@type": "Service",
        "@id": "https://www.momoittechnologies.com/#service-qa-automation",
        name: "QA Automation & Software Testing",
        serviceType: "Software Testing",
        provider: {
          "@id": "https://www.momoittechnologies.com/#organization",
        },
        areaServed: {
          "@type": "Place",
          name: "Worldwide",
        },
        description:
          "Enterprise test automation frameworks using Selenium WebDriver 4, Playwright, TestNG, Cucumber BDD, and CI/CD quality engineering.",
      },
      {
        "@type": "Service",
        "@id": "https://www.momoittechnologies.com/#service-ai-solutions",
        name: "AI Solutions & Business Automation",
        serviceType: "Artificial Intelligence Development",
        provider: {
          "@id": "https://www.momoittechnologies.com/#organization",
        },
        areaServed: {
          "@type": "Place",
          name: "Worldwide",
        },
        description:
          "Autonomous agentic workflows, WhatsApp business AI bots, enterprise RAG search systems, and predictive operations automation.",
      },
      {
        "@type": "Service",
        "@id": "https://www.momoittechnologies.com/#service-mobile-apps",
        name: "Cross-Platform Mobile App Development",
        serviceType: "Mobile Application Development",
        provider: {
          "@id": "https://www.momoittechnologies.com/#organization",
        },
        areaServed: {
          "@type": "Place",
          name: "Worldwide",
        },
        description:
          "High-performance native iOS and Android mobile apps engineered from a single clean Dart codebase using Google Flutter and Firebase.",
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta
          name="business-profile-verification"
          content="djOCyf1GYMUp1lfxYbdSQ3ft91rMwxRKYhqBPCUixLA"
        />
        <link rel="alternate" type="text/plain" title="LLMs Context" href="/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <DiscoverWithAi />
        <WhatsAppFloat />
        <MomoAiAssistant />
        <MobileStickyBar />
        <Footer />
      </body>
    </html>
  );
}
