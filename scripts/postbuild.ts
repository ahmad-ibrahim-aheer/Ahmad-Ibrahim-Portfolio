import { mkdir, readFile, writeFile } from "node:fs/promises";
import { FULL_POSTS } from "../src/data/portfolio";
import { SARGODHA, SARGODHA_PATH } from "../src/data/sargodha";
import { SITE } from "../src/data/site";

// Supply route-specific metadata to crawlers that don't execute JavaScript.
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );

const base = await readFile("dist/index.html", "utf8");

async function buildPage(options: {
  path: string;
  title: string;
  description: string;
  noscript: string;
  jsonLd?: object;
}) {
  const { path, title, description, noscript, jsonLd } = options;
  let html = base.replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(title)}</title>`);
  for (const [key, value] of Object.entries({
    description,
    "og:title": title,
    "og:description": description,
    "og:url": `${SITE.url}${path}`,
    "twitter:title": title,
    "twitter:description": description,
  })) {
    html = html.replace(
      new RegExp(
        `(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*("\\s*/?>)`,
      ),
      `$1${escape(value)}$2`,
    );
  }
  html = html.replace(
    /(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/,
    `$1${SITE.url}${path}$2`,
  );
  html = html.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript\s*>/, noscript);
  if (jsonLd) {
    html = html.replace(
      "</head>",
      `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script></head>`,
    );
  }
  const dir = `dist${path}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, html);
  return html;
}

// --- /blog ---------------------------------------------------------------
const blogHtml = await buildPage({
  path: "/blog",
  title: "Articles & Writings | Ahmad Ibrahim",
  description:
    "Technical articles and insights by Ahmad Ibrahim on React, Node.js, SaaS architecture, and modern web development.",
  noscript: `<noscript><main style="padding:40px;font-family:system-ui;max-width:850px;margin:auto"><a href="/">Back to portfolio</a><h1>Articles & Writings — Ahmad Ibrahim</h1>${FULL_POSTS.map((post) => `<article id="${post.id}"><h2>${escape(post.title)}</h2><p>${post.date} · ${post.readTime}</p><p>${escape(post.content)}</p></article>`).join("")}</main></noscript>`,
});
if (!FULL_POSTS.every((post) => blogHtml.includes(`<article id="${post.id}">`))) {
  throw new Error("Article fallback generation failed.");
}

// --- /sargodha -----------------------------------------------------------
const pageUrl = `${SITE.url}${SARGODHA_PATH}`;
const sargodhaHtml = await buildPage({
  path: SARGODHA_PATH,
  title: SARGODHA.title,
  description: SARGODHA.description,
  noscript: `<noscript><main style="padding:40px;font-family:system-ui;max-width:850px;margin:auto"><a href="/">Back to portfolio</a><h1>${escape(SARGODHA.heading)}</h1><p>${escape(SARGODHA.intro)}</p>${SARGODHA.sections.map((s) => `<article id="${s.id}"><h2>${escape(s.title)}</h2><p>${escape(s.body)}</p></article>`).join("")}<h2>Quick facts</h2><ul>${SARGODHA.facts.map(([k, v]) => `<li><strong>${escape(k)}:</strong> ${escape(v)}</li>`).join("")}</ul><p><a href="mailto:${SITE.email}">Email Ahmad</a> · <a href="${SITE.github}">GitHub</a></p></main></noscript>`,
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: SARGODHA.title,
        description: SARGODHA.description,
        isPartOf: { "@id": `${SITE.url}/#website` },
        about: { "@id": `${SITE.url}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ahmad Ibrahim", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "Sargodha", item: pageUrl },
        ],
      },
    ],
  },
});
if (!SARGODHA.sections.every((s) => sargodhaHtml.includes(`<article id="${s.id}">`))) {
  throw new Error("Sargodha page fallback generation failed.");
}

console.log("Generated static metadata and no-JavaScript content for /blog and /sargodha.");
