import type { APIRoute } from "astro";
import { altLangPath } from "../i18n/utils.ts";

/** English routes, read from the page files; each one has a French twin. */
const paths = Object.keys(import.meta.glob("./*.astro"))
  .map((file) => file.slice(2, -".astro".length))
  .filter((name) => name !== "404")
  .map((name) => (name === "index" ? "/" : `/${name}/`))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const urls = paths.flatMap((en) => {
    const fr = altLangPath(en);
    const links = [["en", en], ["fr", fr], ["x-default", en]]
      .map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${abs(path)}"/>`)
      .join("");
    return [en, fr].map((path) => `<url><loc>${abs(path)}</loc>${links}</url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
