// Writes static HTML for each language (dist/en/index.html, dist/he/index.html ...), so crawlers and AI bots
// get the full page without running JS, plus the translated privacy pages, the sitemap and llms.txt.
// Uses Vite's SSR build (dist-ssr) + react-dom/server. No extra dependencies.
import fs from "node:fs";

const { render, headTags, alternates, languages, LANGUAGES, direction, privacyPage, pageUrl, SITE, CONTENT_UPDATED } =
  await import("../dist-ssr/entry-server.js");
const template = fs.readFileSync("dist/index.html", "utf8");
const manifest = JSON.parse(fs.readFileSync("dist/.vite/manifest.json", "utf8"));
const privacy = fs.readFileSync("public/privacy.html", "utf8");

// Replaces exactly one match, so a changed template fails the build instead of the page.
const swap = (text, find, value) => {
  if (!text.match(find)) throw new Error(`prerender: ${find} not found`);
  return text.replace(find, () => value);
};
const write = (file, text) => {
  fs.mkdirSync(file.replace(/\/[^/]+$/, ""), { recursive: true });
  fs.writeFileSync(file, text);
};
// Frank Ruhl Libre has no Cyrillic; Source Serif sits closest to it (see styles.css).
const fonts = (html, language) =>
  language === "ru" || language === "uk"
    ? swap(html, "&display=swap", "&family=Source+Serif+4:wght@400;700&display=swap")
    : html;

for (const language of languages) {
  const htmlTag = `<html lang="${language}" dir="${direction(language)}">`;
  let html = swap(template, /<html[^>]*>/, htmlTag);
  html = swap(html, /<!--app-head-->[\s\S]*?<!--\/app-head-->/, headTags(language));
  html = swap(html, '<div id="root"></div>', `<div id="root">${render(language)}</div>`);
  html = swap(html, "</head>", `  <link rel="modulepreload" crossorigin href="/${manifest[`src/strings/${language}.ts`].file}" />\n  </head>`);
  html = fonts(html, language);
  write(`dist/${language}/index.html`, html);
  // Served at / only if the function that picks the language is down.
  if (language === "en") write("dist/index.html", html);

  if (language !== "en" && language !== "he") {
    const text = fs.readFileSync(`src/privacy/${language}.html`, "utf8").trim();
    const title = text.match(/<h1>(.*?)<\/h1>/)[1];
    let page = swap(privacy, /<html[^>]*>/, htmlTag);
    page = swap(page, /<title>.*?<\/title>/, `<title>${title} | Ofer Grunfeld Law Firm</title>`);
    page = swap(page, /\s*<meta name="description"[^>]*>/, "");
    page = swap(page, `href="${SITE}/privacy"`, `href="${SITE}${privacyPage(language)}"`);
    page = swap(page, '<header><a href="/"', `<header><a href="/${language}/"`);
    page = swap(page, /<main>[\s\S]*<\/main>/, `<main>\n${text}\n    </main>`);
    write(`dist${privacyPage(language)}.html`, fonts(page, language));
  }
}

const links = alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />\n`).join("");
const url = (loc, extra = "") => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${CONTENT_UPDATED}</lastmod>\n${extra}  </url>\n`;
write(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${languages.map((code) => url(pageUrl(code), links)).join("")}${languages
    .filter((code) => code !== "he")
    .map((code) => url(SITE + privacyPage(code)))
    .join("")}</urlset>
`
);

let llms = fs.readFileSync("dist/llms.txt", "utf8");
llms = swap(llms, /^- Last updated: .*$/m, `- Last updated: ${CONTENT_UPDATED}`);
llms = swap(
  llms,
  "<!--languages-->",
  languages.filter((code) => code !== "en" && code !== "he").map((code) => `[${LANGUAGES[code].name}](${pageUrl(code)})`).join(", ")
);
write("dist/llms.txt", llms);

fs.rmSync("dist-ssr", { recursive: true, force: true });
fs.rmSync("dist/.vite", { recursive: true, force: true });
console.log(`prerendered ${languages.length} languages: ${languages.join(", ")}`);
