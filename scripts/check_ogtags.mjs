/* Check what search and social crawlers see in the published HTML. */
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { wymiaryPng } from "./png-size.mjs";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const { homepage } = JSON.parse(read("package.json"));
const base = new URL(homepage);
assert.equal(base.protocol, "https:");
assert.ok(base.pathname.endsWith("/"), "The Pages URL must end with a slash");

const pages = [
  { path: "", language: "it-IT", locale: "en_US" },
  { path: "belajar/", language: "id", locale: "id_ID" }
];
const metaTags = (html) => {
  const tags = new Map();
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const key = tag.match(/\b(?:name|property)="([^"]+)"/)?.[1];
    if (!key) continue;
    const value = tag.match(/\bcontent="([^"]*)"/)?.[1];
    assert.ok(!tags.has(key), `Duplicate meta tag ${key}`);
    tags.set(key, value);
  }
  return tags;
};

for (const { path, language, locale } of pages) {
  const file = path + "index.html";
  const html = read(file).replace(/<!--[\s\S]*?-->/g, "");
  const url = new URL(path, base).href;
  const tags = metaTags(html);
  const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map((match) => match[1]);
  assert.deepEqual(canonical, [url], `${file}: expected one self-canonical URL`);
  assert.match(html, new RegExp(`<html lang="${language}"`));
  assert.match(html, /<title\b[^>]*>[^<]+<\/title>/);
  assert.doesNotMatch(tags.get("robots") ?? "", /\bnoindex\b/i, `${file}: sitemap page is noindex`);
  for (const key of ["description", "og:title", "og:description", "og:site_name", "og:image", "og:image:alt"]) {
    assert.ok(tags.get(key)?.trim(), `${file}: missing ${key}`);
  }
  assert.equal(tags.get("og:type"), "website");
  assert.equal(tags.get("og:url"), url);
  assert.equal(tags.get("og:locale"), locale);
  assert.equal(tags.get("twitter:card"), "summary_large_image");
  for (const field of ["title", "description", "image", "image:alt"]) {
    assert.equal(tags.get(`twitter:${field}`), tags.get(`og:${field}`), `${file}: social cards disagree on ${field}`);
  }

  const image = new URL(tags.get("og:image"));
  assert.equal(image.origin, base.origin);
  assert.ok(image.pathname.startsWith(base.pathname) && !image.search && !image.hash, `${file}: invalid social image URL`);
  const png = fileURLToPath(new URL(image.pathname.slice(base.pathname.length), root));
  const dimensions = wymiaryPng(png);
  assert.deepEqual(dimensions, { szerokosc: 1200, wysokosc: 630 });
  assert.equal(tags.get("og:image:width"), String(dimensions.szerokosc));
  assert.equal(tags.get("og:image:height"), String(dimensions.wysokosc));
  assert.ok(statSync(png).size <= 300 * 1024, `${file}: social PNG exceeds 300 KiB`);

  if (path === "belajar/") {
    const data = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(data, `${file}: missing structured data`);
    const app = JSON.parse(data);
    assert.equal(app["@context"], "https://schema.org");
    assert.equal(app["@type"], "WebApplication");
    assert.equal(app.url, url);
    assert.equal(app.inLanguage, language);
    assert.equal(app.name, tags.get("og:site_name"));
    assert.equal(app.description, tags.get("description"));
    assert.equal(app.isAccessibleForFree, true);
    assert.doesNotMatch(data, /aggregateRating|"review"/);
  }
}

const sitemap = read("sitemap.xml");
assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
  pages.map(({ path }) => new URL(path, base).href), "Sitemap must list exactly the canonical public pages");
for (const file of ["404.html", "siap-perbarui-v29.html"]) {
  assert.equal(metaTags(read(file)).get("robots"), "noindex", `${file} must stay out of search results`);
}
console.log("OK — canonical URLs, social cards, structured data and sitemap agree with the Pages site.");
