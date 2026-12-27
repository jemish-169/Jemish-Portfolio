import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pagePaths, renderPage, siteOrigin } from "../dist-ssr/entry-server.js";

const output = "dist";
const origin = new URL(process.env.SITE_URL || siteOrigin).origin;
const context = process.env.CONTEXT;
const preview = context === "deploy-preview" || context === "branch-deploy";
const template = await readFile(join(output, "index.html"), "utf8");
const headMarker = '<meta name="portfolio-page" content="static-render" />';
const bodyMarker = '<div id="root"></div>';

if (!template.includes(headMarker) || !template.includes(bodyMarker)) {
  throw new Error("The Vite template is missing its static rendering markers.");
}

const entities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const escape = (value) =>
  value.replace(/[&<>"']/g, (character) => entities[character]);
const nameMeta = (name, content) =>
  `<meta name="${name}" content="${escape(content)}">`;
const propertyMeta = (property, content) =>
  `<meta property="${property}" content="${escape(content)}">`;

function pageHead(page) {
  const head = [`<title>${escape(page.title)}</title>`];
  if (preview || !page.canonical) head.push(nameMeta("robots", "noindex"));
  if (!page.canonical) return head.join("\n    ");
  head.push(
    nameMeta("description", page.description),
    `<link rel="canonical" href="${escape(page.canonical)}">`,
    propertyMeta("og:type", "website"),
    propertyMeta("og:locale", "en_IN"),
    propertyMeta("og:site_name", "Jemish Khunt"),
    propertyMeta("og:title", page.title),
    propertyMeta("og:description", page.description),
    propertyMeta("og:url", page.canonical),
    propertyMeta("og:image", page.image),
    propertyMeta("og:image:type", page.imageType),
    propertyMeta("og:image:width", String(page.imageWidth)),
    propertyMeta("og:image:height", String(page.imageHeight)),
    propertyMeta("og:image:alt", page.imageAlt),
    nameMeta("twitter:card", "summary_large_image"),
    nameMeta("twitter:title", page.title),
    nameMeta("twitter:description", page.description),
    nameMeta("twitter:image", page.image),
    nameMeta("twitter:image:alt", page.imageAlt),
    `<script type="application/ld+json">${JSON.stringify(page.structuredData).replace(/</g, "\\u003c")}</script>`,
  );
  return head.join("\n    ");
}

async function writePage(path, file) {
  const page = renderPage(path, origin);
  const html = template
    .replace(headMarker, () => pageHead(page))
    .replace(bodyMarker, () => `<div id="root">${page.markup}</div>`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

for (const path of pagePaths) {
  await writePage(path, join(output, path.slice(1), "index.html"));
}
await writePage("/404/", join(output, "404.html"));

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pagePaths.map(
    (path) => `  <url><loc>${escape(new URL(path, origin).href)}</loc></url>`,
  ),
  "</urlset>",
  "",
].join("\n");
await writeFile(join(output, "sitemap.xml"), sitemap);
await writeFile(
  join(output, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
if (preview) {
  await writeFile(join(output, "_headers"), "/*\n  X-Robots-Tag: noindex\n");
}
console.log(
  `Pre-rendered ${pagePaths.length} indexable pages and a custom 404 page.`,
);
