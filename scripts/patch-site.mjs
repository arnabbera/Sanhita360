// scripts/patch-site.mjs
// Reads .article-meta.json and registers the new article in AppRouter.jsx and LatestUpdates.jsx.

import fs from "node:fs/promises";

const meta = JSON.parse(await fs.readFile(".article-meta.json", "utf8"));
const { title, slug } = meta;
const componentName = pascalCase(slug) + "Page";
const routePath = `/legal-remedies/${slug}`;

// --- 1. Patch AppRouter.jsx ---
const routerPath = "src/routes/AppRouter.jsx";
let router = await fs.readFile(routerPath, "utf8");

if (!router.includes(componentName)) {
  const importLine = `import ${componentName} from "../features/public/legal/pages/${componentName}";\n`;
  router = router.replace(/(import[^\n]*\n)(?![\s\S]*\nimport)/, `$1${importLine}\n`);
  console.log(`✓ Added import for ${componentName}`);
} else {
  console.log(`• Import for ${componentName} already present`);
}

if (!router.includes(routePath)) {
  const routeLine = `        <Route path="${routePath}" element={<${componentName} />} />\n`;
  router = router.replace(/(\s*<\/Routes>)/, `${routeLine}$1`);
  console.log(`✓ Added route ${routePath}`);
} else {
  console.log(`• Route ${routePath} already present`);
}

await fs.writeFile(routerPath, router);
console.log(`✓ Patched ${routerPath}`);

// --- 2. Patch LatestUpdates.jsx ---
const updatesPath = "src/features/home/components/LatestUpdates.jsx";
let updates = await fs.readFile(updatesPath, "utf8");

if (!updates.includes(routePath)) {
  const ids = [...updates.matchAll(/id:\s*(\d+)/g)].map((m) => Number(m[1]));
  const nextId = ids.length ? Math.max(...ids) + 1 : 1;

  const entry = `  {
    id: ${nextId},
    title: "${title.replace(/"/g, '\\"')}",
    link: "${routePath}",
    category: "Legal Remedies",
    date: "${new Date().toISOString().slice(0, 10)}",
  },
`;

  updates = updates.replace(
    /(const legalRemediesUpdates\s*=\s*\[\s*)/,
    `$1\n${entry}`
  );
  console.log(`✓ Added entry id=${nextId} to legalRemediesUpdates`);
} else {
  console.log(`• Entry for ${routePath} already present`);
}

await fs.writeFile(updatesPath, updates);
console.log(`✓ Patched ${updatesPath}`);

// --- helpers ---
function pascalCase(s) {
  return s.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
}
