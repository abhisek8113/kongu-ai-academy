import type { MetadataRoute } from "next";

const SITE = "https://www.kongua2technologies.com";
// Search engines and AI assistants are explicitly welcome on public pages.
const BOTS = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "Meta-ExternalAgent", "DuckAssistBot", "Amazonbot", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/admin", "/admin-login", "/admin-2fa", "/verify-login", "/dashboard", "/account", "/notifications"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }, ...BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow }))],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
