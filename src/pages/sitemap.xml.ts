import type { APIRoute } from "astro";
import { defaultLocale, locales, pageUrl, sitePages } from "../i18n/locales";

/** Every page in every language, each with its translations as hreflang alternates, as the pages' heads list them. */
export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const urls = sitePages.flatMap((page) => {
    const alternates = [
      ...locales.map((locale) => `<xhtml:link rel="alternate" hreflang="${locale.tag}" href="${absolute(pageUrl(locale.path, page))}"/>`),
      `<xhtml:link rel="alternate" hreflang="x-default" href="${absolute(pageUrl(defaultLocale, page))}"/>`
    ].join("");
    return locales.map((locale) => `<url><loc>${absolute(pageUrl(locale.path, page))}</loc>${alternates}</url>`);
  });
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
