import { copyFile, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build } from "vite";
import { App } from "../src/App.tsx";

// SITE_URL is the approved public origin. On Vercel, derive the initial domain from
// this project, never a branch alias supplied by the visitor.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || "zion-media-canada.vercel.app";
const url = new URL(process.env.SITE_URL || `https://${productionHost}`);
if (
  url.protocol !== "https:" ||
  url.username ||
  url.password ||
  url.pathname !== "/" ||
  url.search ||
  url.hash
) {
  throw new Error("SITE_URL must be an HTTPS origin");
}
const origin = url.origin;
const preview = process.env.VERCEL_ENV === "preview";
const metadata = `
    <link rel="canonical" href="${origin}/" />
    <meta property="og:url" content="${origin}/" />
    <meta property="og:image" content="${origin}/social.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:image" content="${origin}/social.jpg" />
    ${preview ? '<meta name="robots" content="noindex,nofollow" />' : ""}
    <script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Zion Media Canada",
      url: `${origin}/`,
      areaServed: {
        "@type": "City",
        name: "Calgary",
        containedInPlace: { "@type": "AdministrativeArea", name: "Alberta, Canada" },
      },
    })}</script>`;
const app = renderToString(createElement(App));
await build();
const template = await readFile("dist/index.html", "utf8");
if (!template.includes("<!--page-->") || !template.includes("<!--site-metadata-->"))
  throw new Error("Missing template slots");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`;
const robots = `User-agent: *\n${preview ? "Disallow: /" : "Allow: /"}\nSitemap: ${origin}/sitemap.xml\n`;
const missing = `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Zion Media Canada</title><meta name="robots" content="noindex"><link rel="icon" href="/favicon.svg"><style>body{background:#07201c;color:#fcfcf5;font:1.2rem system-ui;display:grid;place-items:center;min-height:92svh;margin:1em}h1{font-size:clamp(2.4rem,6vw,6rem);letter-spacing:-.06em}a{color:#a0f3c8}img{vertical-align:middle}</style></head><body><main><img src="/favicon.svg" alt="" width="38"> Zion Media Canada<h1>Page not found.</h1><a href="/">Return to the homepage</a></main></body></html>`;
await Promise.all([
  writeFile(
    "dist/index.html",
    template.replace("<!--site-metadata-->", metadata).replace("<!--page-->", () => app),
  ),
  writeFile("dist/robots.txt", robots),
  writeFile("dist/sitemap.xml", sitemap),
  writeFile("dist/404.html", missing),
]);

// QA resources are isolated from the public site and never shipped to production.
if (preview) {
  const review = (await readFile("dist/index.html", "utf8")).replace(
    "</body>",
    '<script src="/review-axe.min.js"></script></body>',
  );
  await Promise.all([
    copyFile("node_modules/axe-core/axe.min.js", "dist/review-axe.min.js"),
    copyFile("tests/viewports.html", "dist/viewports.html"),
    writeFile("dist/review.html", review),
  ]);
}
