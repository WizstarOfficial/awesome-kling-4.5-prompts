import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from './site.config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const MAX_README_BYTES = 180_000; // Main README with 8 inline copyable prompts (~110 KB, well under GitHub's 512 KB cap)
const MAX_CATEGORY_BYTES = 480_000; // Strictly under GitHub's 512 KB truncation limit
const MAX_INDEX_BYTES = 120_000; // Lightweight Agent index strictly under 120 KB!

const errors = [];

const dataset = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data/prompts.json'), 'utf8'));
const categories = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data/categories.json'), 'utf8'));

// 1. Required Agent, Legal & Governance files
const requiredFiles = [
  'LICENSE',
  'DATA_LICENSE.md',
  'llms.txt',
  'SKILL.md',
  'schema/prompt.schema.json',
  'data/index.json',
  'data/prompts.jsonl',
  'scripts/search.mjs',
  '.github/ISSUE_TEMPLATE/takedown.yml',
  '.github/ISSUE_TEMPLATE/submit-prompt.yml',
  '.github/ISSUE_TEMPLATE/bug-report.yml',
];
for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(repoRoot, rel))) {
    errors.push(`Missing required file: ${rel}`);
  }
}

// 2. Verify data/index.json size, schemaVersion, and 100% prompt coverage
const indexRaw = fs.readFileSync(path.join(repoRoot, 'data/index.json'), 'utf8');
const indexBytes = Buffer.byteLength(indexRaw, 'utf8');
if (indexBytes > MAX_INDEX_BYTES) {
  errors.push(`data/index.json too large for lightweight Agent retrieval (${indexBytes} > ${MAX_INDEX_BYTES})`);
}
const indexObj = JSON.parse(indexRaw);
if (indexObj.items.length !== dataset.prompts.length) {
  errors.push(`data/index.json item count mismatch: ${indexObj.items.length} vs ${dataset.prompts.length}`);
}

// 3. Verify all 200 split files (prompts/{id}.txt & data/prompts/{id}.json) and schema hygiene
for (const p of dataset.prompts) {
  if (!fs.existsSync(path.join(repoRoot, 'prompts', `${p.id}.txt`))) {
    errors.push(`Missing prompts/${p.id}.txt`);
  }
  if (!fs.existsSync(path.join(repoRoot, 'data/prompts', `${p.id}.json`))) {
    errors.push(`Missing data/prompts/${p.id}.json`);
  }
  if (p.media?.localVideoFile || p.media?.localCoverFile) {
    errors.push(`Leaked local path in data/prompts.json for ID ${p.id}`);
  }
  if (p.lang !== p.lang.toLowerCase()) {
    errors.push(`Non-lowercase BCP-47 lang "${p.lang}" for ID ${p.id}`);
  }
  if (!['original_post', 'author_reply', 'post_and_reply'].includes(p.promptSourceType)) {
    errors.push(`Non-English enum promptSourceType "${p.promptSourceType}" for ID ${p.id}`);
  }
}

function checkMarkdownFile(relPath, maxBytes) {
  const fullPath = path.join(repoRoot, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing file: ${relPath}`);
    return;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  const bytes = Buffer.byteLength(content, 'utf8');
  if (bytes > maxBytes) {
    errors.push(`File exceeds size budget (${bytes} > ${maxBytes}): ${relPath}`);
  }
  if (/\?[^)\s"']+\?/.test(content)) {
    errors.push(`Malformed URL with double '?' detected in ${relPath}`);
  }
  if (/<a\s[^>]*>[^<]*(?:\*\*|`)[^<]*<\/a>/.test(content)) {
    errors.push(`Unparsed markdown inside HTML <a> tag in ${relPath}`);
  }

  // Check internal #anchors resolve to <a id="...">
  const definedIds = new Set([...content.matchAll(/<a\s+id="([^"]+)"/g)].map((m) => m[1]));
  for (const match of content.matchAll(/\]\(#([a-zA-Z0-9_-]+)\)/g)) {
    const anchor = match[1];
    if (!definedIds.has(anchor)) {
      errors.push(`Broken anchor #${anchor} in ${relPath}`);
    }
  }

  // Check relative file & cross-file #anchor links
  const dir = path.dirname(fullPath);
  for (const match of content.matchAll(/(?:src|srcset|href)="([^"]+)"|\]\(([^)\s]+)\)/g)) {
    const rawTarget = match[1] || match[2];
    if (
      !rawTarget ||
      rawTarget.startsWith('http://') ||
      rawTarget.startsWith('https://') ||
      rawTarget.startsWith('mailto:') ||
      rawTarget.startsWith('#')
    ) {
      continue;
    }
    const [filePart, hashPart] = rawTarget.split('#');
    const resolved = path.resolve(dir, filePart);
    if (!fs.existsSync(resolved)) {
      errors.push(`Missing local target "${rawTarget}" referenced from ${relPath}`);
      continue;
    }
    if (hashPart && fs.statSync(resolved).isFile()) {
      const targetContent = fs.readFileSync(resolved, 'utf8');
      if (!targetContent.includes(`<a id="${hashPart}"`)) {
        errors.push(`Broken cross-file anchor "${rawTarget}" referenced from ${relPath}`);
      }
    }
  }
}

// 4. Verify all 4 READMEs (inline 8 copyable prompts, well under 512 KB cap, <= 12 shields.io images total!)
for (const lang of SITE_CONFIG.languages) {
  checkMarkdownFile(lang.fileName, MAX_README_BYTES);
  const content = fs.readFileSync(path.join(repoRoot, lang.fileName), 'utf8');
  const shieldCount = (content.match(/img\.shields\.io/g) || []).length;
  if (shieldCount > 12) {
    errors.push(`Too many shields.io images (${shieldCount} > 12) in ${lang.fileName}`);
  }
  const inlinePromptBlocks = (content.match(/^```(?:text|json)\n/gm) || []).length;
  if (inlinePromptBlocks < SITE_CONFIG.maxFeaturedInReadme) {
    errors.push(`Expected at least ${SITE_CONFIG.maxFeaturedInReadme} inline prompt blocks in ${lang.fileName}, got ${inlinePromptBlocks}`);
  }
  if (!content.includes('channel_id=S_neo_GitHub')) {
    errors.push(`Missing channel_id=S_neo_GitHub in ${lang.fileName}`);
  }
}

// 5. Verify all category files and count exact coverage of all 200 prompts + stable #p-{id} anchors
const catFiles = fs
  .readdirSync(path.join(repoRoot, 'categories'))
  .filter((f) => f.endsWith('.md'))
  .sort();

const coveredIds = new Set();
for (const f of catFiles) {
  checkMarkdownFile(`categories/${f}`, MAX_CATEGORY_BYTES);
  const content = fs.readFileSync(path.join(repoRoot, 'categories', f), 'utf8');
  for (const m of content.matchAll(/<a id="p-([0-9]+)"><\/a>/g)) {
    coveredIds.add(m[1]);
  }
}

if (coveredIds.size !== dataset.prompts.length) {
  errors.push(`Category stable-anchor coverage mismatch: ${coveredIds.size} vs ${dataset.prompts.length}`);
}

// 6. Verify exact statistical consistency
const expectedLongForm = dataset.prompts.filter((p) => p.features.isLongForm).length;
const expectedPct = Number(((expectedLongForm / dataset.prompts.length) * 100).toFixed(1));
if (dataset.meta.longForm40sPlusPct !== expectedPct) {
  errors.push(`Percentage drift: meta=${dataset.meta.longForm40sPlusPct} vs expected=${expectedPct}`);
}

if (errors.length > 0) {
  console.error('❌ Verification FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      status: 'ALL_CHECKS_PASSED',
      schemaVersion: dataset.meta.schemaVersion,
      readmesVerified: SITE_CONFIG.languages.length,
      categoryFilesVerified: catFiles.length,
      totalPromptsCovered: coveredIds.size,
      indexBytes,
      categoriesCount: categories.length,
      workbenchUrl: SITE_CONFIG.workbenchUrl,
    },
    null,
    2,
  ),
);
