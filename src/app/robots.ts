import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.momoittechnologies.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/pay", "/seo-dashboard", "/api/"],
      },
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Bingbot",
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "ClaudeBot",
          "Claude-Web",
          "anthropic-ai",
          "PerplexityBot",
          "Applebot-Extended",
          "Google-Extended",
          "Amazonbot",
        ],
        allow: "/",
        disallow: ["/pay", "/seo-dashboard", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}

