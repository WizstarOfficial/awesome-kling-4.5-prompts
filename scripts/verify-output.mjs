import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from './site.config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const MAX_GITHUB_SAFE_BYTES = 480_000; // GitHub truncates markdown > ~512 KB
const errors = [];

const dataset = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data/prompts.json'), 'utf8'));
const categories = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data/categories.json'), 'utf8'));

function checkMarkdownFile(relPath) {
  const fullPath = path.join(repoRoot, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing file: ${relPath}`);
    return;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  const bytes = Buffer.byteLength(content, 'utf8');
  if (bytes > MAX_GITHUB_SAFE_BYTES) {
    errors.push(`File exceeds GitHub safe limit (${bytes} > ${MAX_GITHUB_SAFE_BYTES}): ${relPath}`);
  }

  // Check for malformed double-? query strings
  if (/\?[^)\s"']+\?/.test(content)) {
    errors.push(`Malformed URL with double '?' detected in ${relPath}`);
  }

  // Check for accidental markdown bold/backticks inside raw HTML <a> tags
  if (/<a\s[^>]*>[^<]*(?:\*\*|`)[^<]*<\/a>/.test(content)) {
    errors.push(`Unparsed markdown inside HTML <a> tag in ${relPath}`);
  }

  // Check all explicit #anchor links resolve to <a id="...">
  const definedIds = new Set([...content.matchAll(/<a\s+id="([^"]+)"/g)].map((m) => m[1]));
  for (const match of content.matchAll(/\]\(#([a-z0-9-]+)\)/g)) {
    const anchor = match[1];
    if (!definedIds.has(anchor)) {
      errors.push(`Broken anchor #${anchor} in ${relPath}`);
    }
  }

  // Check relative file links (assets/..., categories/..., docs/..., README*.md, LICENSE)
  const dir = path.dirname(fullPath);
  for (const match of content.matchAll(/(?:src|srcset|href)="([^"]+)"|\]\(([^)#\s]+)\)/g)) {
    const target = match[1] || match[2];
    if (!target || target.startsWith('http://') || target.startsWith('https://') || target.startsWith('mailto:') || target.startsWith('#')) {
      continue;
    }
    const resolved = path.resolve(dir, target);
    if (!fs.existsSync(resolved)) {
      errors.push(`Missing local target "${target}" referenced from ${relPath}`);
    }
  }
}

// 1. Verify all 4 READMEs
for (const lang of SITE_CONFIG.languages) {
  checkMarkdownFile(lang.fileName);
}

// 2. Verify all category files and count total prompt coverage
const catFiles = fs
  .readdirSync(path.join(repoRoot, 'categories'))
  .filter((f) => f.endsWith('.md'))
  .sort();

let totalCardsInCategories = 0;
for (const f of catFiles) {
  checkMarkdownFile(`categories/${f}`);
  const content = fs.readFileSync(path.join(repoRoot, 'categories', f), 'utf8');
  const cardMatches = content.match(/^### No\. \d+:/gm) || [];
  totalCardsInCategories += cardMatches.length;
}

if (totalCardsInCategories !== dataset.prompts.length) {
  errors.push(`Category coverage mismatch: found ${totalCardsInCategories} cards vs ${dataset.prompts.length} prompts in data/prompts.json`);
}

// 3. Verify channel_id=S_neo_GitHub is present in README.md
const enReadme = fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8');
if (!enReadme.includes('channel_id=S_neo_GitHub')) {
  errors.push('README.md is missing channel_id=S_neo_GitHub tracking parameter');
}

if (errors.length > 0) {
  console.error('❌ Verification FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      status: 'ALL_CHECKS_PASSED',
      readmesVerified: SITE_CONFIG.languages.length,
      categoryFilesVerified: catFiles.length,
      totalPromptsCovered: totalCardsInCategories,
      categoriesCount: categories.length,
      workbenchUrl: SITE_CONFIG.workbenchUrl,
    },
    null,
    2,
  ),
);
