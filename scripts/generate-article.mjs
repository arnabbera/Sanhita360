// scripts/generate-article.mjs
// Generates a legal article JSX component using GitHub Models (no external API key needed).
// Env (set automatically by GitHub Actions):
//   GITHUB_TOKEN      — built-in Actions token (requires `models: read` permission)
//   ARTICLE_TOPIC     — optional; defaults to the offence-classification article
//   ARTICLE_SLUG      — optional; kebab-case slug used for the file name and route
//   ARTICLE_TITLE     — optional; defaults to ARTICLE_TOPIC
//   ARTICLE_MODEL     — optional; defaults to "deepseek/DeepSeek-R1"

import fs from "node:fs/promises";
import path from "node:path";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
if (!GITHUB_TOKEN) {
  console.error("Missing GITHUB_TOKEN. Ensure the workflow grants `models: read`.");
  process.exit(1);
}

const TOPIC =
  process.env.ARTICLE_TOPIC ||
  "Difference Between Bailable, Non-Bailable, Cognizable and Non-Cognizable Offences Under BNSS and BNS, 2023";

const SLUG = process.env.ARTICLE_SLUG || "offence-classification-bnss-bns";
const TITLE = process.env.ARTICLE_TITLE || TOPIC;
const MODEL = process.env.ARTICLE_MODEL || "deepseek/DeepSeek-R1";

const SYSTEM_PROMPT = `You are a legal content writer for Sanhita360, an Indian law resource site.
Write a comprehensive article in JSX format for a React component.

Follow these rules exactly:
- Output ONLY the JSX component code. No markdown fences, no explanations, no preamble.
- The component must be default-exported and named ${pascalCase(SLUG)}Page.
- Import SEO, Header, Footer, and LegalUpdateShare using the same relative paths as existing pages:
    import { SEO } from "../../../components/SEO";
    import Header from "../../../components/Header";
    import Footer from "../../../components/Footer";
    import LegalUpdateShare from "../../../components/LegalUpdateShare";
- Wrap the layout as: <><SEO ... /><Header /><main className="legal-article">...</main><Footer /></>
- Use <h2> for major sections, <h3> for subsections, <p> for paragraphs,
  <ul>/<li> for lists, <blockquote> for statutory quotations, and <table>
  (with <thead>/<tbody>/<tr>/<th>/<td>) for comparisons.
- Include a conclusion and a disclaimer paragraph at the end.
- Cite bare-act provisions accurately (BNSS 2023, BNS 2023). Prefer statutory
  section numbers over case law; if you cite a case, keep it well-known and correct.
- The SEO component must receive: title, description, and canonical props.
  The canonical URL is https://www.sanhita360.com/legal-remedies/${SLUG}
- End the article with a <LegalUpdateShare title="..." url="https://www.sanhita360.com/legal-remedies/${SLUG}" /> component.`;

const USER_PROMPT = `Write an article on: ${TOPIC}.

Requirements:
- Use bare-act provisions from the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)
  and the Bharatiya Nyaya Sanhita, 2023 (BNS).
- Include the statutory definitions, a comparison table, the procedural consequences,
  and any grounds/defences relevant to the topic.
- Target length: at least 1,200 words.
- Return only the JSX component code.`;

// --- 1. Call GitHub Models ---
console.log(`Calling GitHub Models with model: ${MODEL}`);

const response = await fetch(
  "https://models.github.ai/inference/chat/completions",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: USER_PROMPT },
      ],
      temperature: 0.3,
      stream: false,
    }),
  }
);

if (!response.ok) {
  const body = await response.text();
  console.error("GitHub Models API error:", body);
  process.exit(1);
}

const data = await response.json();

if (
  !data.choices ||
  !data.choices.length ||
  !data.choices[0].message ||
  !data.choices[0].message.content
) {
  console.error("Unexpected response shape:", JSON.stringify(data, null, 2));
  process.exit(1);
}

let jsx = data.choices[0].message.content.trim();

// Strip accidental markdown fences if the model adds them
jsx = jsx.replace(/^```(?:jsx|javascript|js)?\s*\n?/i, "");
jsx = jsx.replace(/\n?```\s*$/i, "");
jsx = jsx.trim();

// Basic sanity check: it should look like a component and not a refusal
if (!jsx.includes("export default") || jsx.length < 800) {
  console.error(
    "Model returned content that does not look like a full JSX component. " +
      "First 500 characters:\n" +
      jsx.slice(0, 500)
  );
  process.exit(1);
}

// --- 2. Write the page file ---
const PAGE_DIR = path.join(
  "src",
  "features",
  "public",
  "legal",
  "pages"
);
const PAGE_PATH = path.join(PAGE_DIR, `${pascalCase(SLUG)}Page.jsx`);

await fs.mkdir(PAGE_DIR, { recursive: true });
await fs.writeFile(PAGE_PATH, jsx + "\n", "utf8");
console.log(`✓ Wrote ${PAGE_PATH}`);

// --- 3. Export metadata for the next step (patch-site.mjs) ---
await fs.writeFile(
  ".article-meta.json",
  JSON.stringify({ title: TITLE, slug: SLUG }, null, 2)
);
console.log("✓ Wrote .article-meta.json");

// --- helpers ---
function pascalCase(s) {
  return s.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
}
