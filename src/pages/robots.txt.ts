import type { APIRoute } from "astro";

/** Every crawler may read the whole site; being found by search engines and AI agents is the point. */
export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      "# Every crawler, AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) included, may read the whole site.",
      "User-agent: *",
      "Allow: /",
      "",
      `Sitemap: ${new URL("/sitemap.xml", site).href}`,
      ""
    ].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
