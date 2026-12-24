// scripts/generate-article.mjs
// Usage: node scripts/generate-article.mjs
// Env: DEEPSEEK_API_KEY (set via GitHub Secrets)

import fs from "node:fs/promises";
import path from "node:path";

const API_KEY = process.env.DEEPSEEK_API_KEY;
if (!API_KEY) {
  console.error("Missing DEEPSEEK_API_KEY");
  process.exit(1);
}

const TOPIC = process.env.ARTICLE_TOPIC || 
  "Difference Between Bailable, Non-Bailable, Cognizable and Non-Cognizable Offences Under BNSS and BNS, 2023";

const SLUG = process.env.ARTICLE_SLUG || "offence-classification-bnss-bns";
const TITLE = process.env.ARTICLE_TITLE || TOPIC;

// --- 1. Call DeepSeek ---
const systemPrompt = `You are a legal content writer for Sanhita360, an Indian law resource site.
Write a comprehensive article in JSX format for a React component.
Follow this exact structure:
- A default-exported React component named ${camelCase(SLUG)}Page
- Import SEO, Header, Footer, LegalUpdateShare from the paths used in existing pages
- Use <h2> for sections, <h3> for subsections, <p> for paragraphs, <ul>/<li> for lists, <table> for comparisons
- Include a conclusion and a disclaimer
- Output ONLY the JSX component code, no markdown fences, no explanations`;

const userPrompt = `Write an article on: ${TOPIC}.
Use bare-act provisions from the BNSS 2023 and BNS 2023.
Include definitions, a comparison table, procedural consequences, and grounds.
The article should be at least 1200 words.`;

const response = await fetch("https://api.deepseek.com/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${API_KEY}`,
  },
  body: JSON.stringify({
    model: "deepseek-chat",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.3,
    stream: false,
  }),
});

if (!response.ok) {
  console.error("DeepSeek API error:", await response.text());
  process.exit(1);
}

const data = await response.json();
let jsx = data.choices[0].message.content.trim();

// Strip accidental markdown fences if the model adds them
jsx = jsx.replace(/^```jsx?\n?/, "").replace(/\n?```$/, "");

// --- 2. Write the page file ---
const pagePath = path.join(
  "src", "features", "public", "legal", "pages",
  `${pascalCase(SLUG)}Page.jsx`
);
await fs.mkdir(path.dirname(pagePath), { recursive: true });
await fs.writeFile(pagePath, jsx, "utf8");
console.log(`✓ Wrote ${pagePath}`);

// --- 3. Export metadata for the next step ---
await fs.writeFile(
  ".article-meta.json",
  JSON.stringify({ title: TITLE, slug: SLUG }, null, 2)
);
console.log("✓ Wrote .article-meta.json");

// --- helpers ---
function camelCase(s) {
  return s.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase()).replace(/^\w/, c => c.toLowerCase());
}
function pascalCase(s) {
  return s.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
}
