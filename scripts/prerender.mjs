// Writes static HTML for each language so crawlers and AI bots get the full page
// without running JS: dist/index.html (he, /) and dist/en/index.html (en, /en/).
// Uses Vite's SSR build (dist-ssr) + react-dom/server. No extra dependencies.
import fs from "node:fs";

const { render, headTags } = await import("../dist-ssr/entry-server.js");
const template = fs.readFileSync("dist/index.html", "utf8");

const pages = [
  { lang: "he", dir: "rtl", file: "dist/index.html" },
  { lang: "en", dir: "ltr", file: "dist/en/index.html" }
];

for (const { lang, dir, file } of pages) {
  const html = template
    .replace(/<html[^>]*>/, `<html lang="${lang}" dir="${dir}">`)
    .replace(/<!--app-head-->[\s\S]*?<!--\/app-head-->/, () => headTags(lang))
    .replace('<div id="root"></div>', () => `<div id="root">${render(lang)}</div>`);

  if (html === template || !html.includes('application/ld+json')) {
    throw new Error(`prerender: placeholders not found in dist/index.html`);
  }

  fs.mkdirSync(file.replace(/\/[^/]+$/, ""), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`prerendered ${file} (${lang})`);
}

fs.rmSync("dist-ssr", { recursive: true, force: true });
