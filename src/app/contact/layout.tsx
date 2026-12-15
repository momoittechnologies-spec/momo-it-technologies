import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Discovery Call | MOMO IT Technologies — Global Software Engineering",
  description:
    "Schedule a technical discovery call or request a software project proposal from MOMO IT Technologies. Serving startups and enterprises globally (US, UK, UAE, APAC & India) via info@momoittechnologies.com and +91 86398 31132.",
  alternates: {
    canonical: "https://www.momoittechnologies.com/contact",
  },
  openGraph: {
    title: "Contact MOMO IT Technologies | Book a Discovery Call",
    description:
      "Connect with our senior engineering team for custom SaaS development, AI automation, Flutter mobile apps, or dedicated QA pods worldwide.",
    url: "https://www.momoittechnologies.com/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://www.momoittechnologies.com/contact#webpage",
        "url": "https://www.momoittechnologies.com/contact",
        "name": "Contact MOMO IT Technologies",
        "description": "Global software engineering consultation desk and India headquarters for MOMO IT Technologies.",
        "mainEntity": {
          "@type": ["Organization", "LocalBusiness"],
          "name": "MOMO IT TECHNOLOGIES",
          "telephone": "+918639831132",
          "email": "info@momoittechnologies.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "4/106, Chowdeswari Temple Lane, Krishnapuram",
            "addressLocality": "Kadapa",
            "addressRegion": "Andhra Pradesh",
            "postalCode": "516003",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 14.4676915,
            "longitude": 78.7875340
          },
          "hasMap": "https://share.google/ar7YZvarRrJtzXq70",
          "sameAs": [
            "https://share.google/ar7YZvarRrJtzXq70",
            "https://www.reviewsmart.online/r/momo-it-technologies",
            "https://www.linkedin.com/company/momo-it-technologies",
            "https://www.instagram.com/momoit.technologies/",
            "https://github.com/momoittechnologies-spec"
          ],
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "08:00",
              "closes": "20:00"
            }
          ]
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
