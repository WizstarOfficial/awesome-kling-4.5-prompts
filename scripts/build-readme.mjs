import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from './site.config.mjs';
import { I18N } from './i18n.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const dataDir = path.join(repoRoot, 'data');
const categoriesDir = path.join(repoRoot, 'categories');
const perPromptJsonDir = path.join(dataDir, 'prompts');
const perPromptTxtDir = path.join(repoRoot, 'prompts');

const dataset = JSON.parse(fs.readFileSync(path.join(dataDir, 'prompts.json'), 'utf8'));
const categories = JSON.parse(fs.readFileSync(path.join(dataDir, 'categories.json'), 'utf8'));
const featuredVideosFile = fs.existsSync(path.join(dataDir, 'featured-videos.json'))
  ? JSON.parse(fs.readFileSync(path.join(dataDir, 'featured-videos.json'), 'utf8'))
  : { entries: {} };
const featuredVideos = featuredVideosFile.entries || {};

function escBadge(str) {
  return encodeURIComponent(String(str).replace(/-/g, '--').replace(/_/g, '__'));
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtTpl(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

// Decimal MB (consistent with SI standard: 1 MB = 1,000,000 bytes)
function fmtSizeMB(bytes) {
  if (!bytes) return '';
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

function fmtNumber(n) {
  if (!n && n !== 0) return '0';
  if (n >= 10000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString('en-US');
}

// Always normalize to strict UTC YYYY-MM-DD (eliminates build-machine timezone drift)
function fmtUtcDate(iso) {
  if (!iso) return '2026-12';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10);
  return d.toISOString().slice(0, 10);
}

function getFence(promptText) {
  return promptText.includes('```') ? '````' : '```';
}

function resolveMediaUrl(url, assetPrefix = '') {
  if (!url) return url;
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/')) return url;
  return `${assetPrefix}${url}`;
}

function buildSearchableMetaLine(prompt, t) {
  const gen = prompt.generation;
  const parts = [];
  parts.push(`\`${prompt.lang.toUpperCase()}\``);
  parts.push(`\`${prompt.style}\``);
  if (gen.durationSec) {
    parts.push(
      prompt.features.isExtendedOver45s
        ? `\`${gen.durationSec}s (${t.card.extendedTag})\``
        : `\`${gen.durationSec}s\``,
    );
  }
  if (gen.aspectRatio) parts.push(`\`${gen.aspectRatio}\``);
  if (prompt.features.cutCount >= 2) {
    parts.push(`\`${prompt.features.cutCount} ${t.card.cuts}\``);
  }
  parts.push(`\`${gen.mode === 'image-to-video' ? t.card.modeI2V : t.card.modeT2V}\``);
  if (prompt.features.isJsonPrompt) parts.push(`\`${t.card.jsonTag}\``);
  parts.push(`\`${prompt.features.promptChars.toLocaleString('en-US')} ${t.card.chars}\``);
  return parts.join(' · ');
}

function renderLanguagePills(currentCode) {
  return SITE_CONFIG.languages
    .map((lang) => {
      const isCurrent = lang.code === currentCode;
      const color = isCurrent ? '22c55e' : '64748b';
      const right = isCurrent ? 'Current' : 'View';
      return `[![${lang.name}](https://img.shields.io/badge/${encodeURIComponent(lang.name)}-${right}-${color}?style=for-the-badge)](${lang.fileName})`;
    })
    .join(' ');
}

/**
 * Generates all 13 category gallery pages (auto-paginated under 380 KB)
 * and returns exact `anchorById` map (`categories/<file>#p-<id>`) for README & data/index.json.
 */
function generateCategoryPages() {
  fs.mkdirSync(categoriesDir, { recursive: true });
  for (const file of fs.readdirSync(categoriesDir)) {
    if (file.endsWith('.md')) fs.unlinkSync(path.join(categoriesDir, file));
  }

  const writtenFiles = [];
  const anchorById = new Map();
  const tEn = I18N.en;

  for (const cat of categories) {
    const items = dataset.prompts.filter((p) => p.style === cat.style);
    const chunks = [];
    let currentChunk = [];
    let currentBytes = 10_000; // generous budget for header + top quick-jump index table + footer

    items.forEach((item, globalIdx) => {
      const card = renderCategoryCard(item, globalIdx, tEn);
      const cardBytes = Buffer.byteLength(card, 'utf8');
      if (currentChunk.length > 0 && currentBytes + cardBytes > SITE_CONFIG.maxCategoryFileBytes) {
        chunks.push(currentChunk);
        currentChunk = [];
        currentBytes = 10_000;
      }
      currentChunk.push({ item, globalIdx, card });
      currentBytes += cardBytes;
    });
    if (currentChunk.length > 0) chunks.push(currentChunk);

    const totalParts = chunks.length;
    const fileNameForPart = (partIdx) => (partIdx === 0 ? `${cat.slug}.md` : `${cat.slug}-part-${partIdx + 1}.md`);

    chunks.forEach((chunk, partIdx) => {
      const fileName = fileNameForPart(partIdx);
      const startNum = chunk[0].globalIdx + 1;
      const endNum = chunk[chunk.length - 1].globalIdx + 1;

      for (const entry of chunk) {
        anchorById.set(entry.item.id, `categories/${fileName}#p-${entry.item.id}`);
      }

      const partNav =
        totalParts > 1
          ? `\n> 📑 **Pages (${items.length} total):** ` +
            chunks
              .map((_, i) =>
                i === partIdx ? `**Part ${i + 1}**` : `[Part ${i + 1}](${fileNameForPart(i)})`,
              )
              .join(' · ') +
            '\n'
          : '';

      let md = `<a id="top"></a>\n`;
      md += `<p>\n`;
      md += `  <a href="../README.md"><b>← English README</b></a> ·\n`;
      md += `  <a href="../README_zh.md">简体中文</a> ·\n`;
      md += `  <a href="../README_ja.md">日本語</a> ·\n`;
      md += `  <a href="../README_ko.md">한국어</a> ·\n`;
      md += `  <a href="../llms.txt">🤖 llms.txt</a> ·\n`;
      md += `  <a href="${SITE_CONFIG.workbenchUrl}"><b>⚡ Open Kling 4.5 Studio →</b></a>\n`;
      md += `</p>\n\n`;

      md += `# ${cat.emoji} ${cat.names.en} (${cat.names.zh})\n\n`;
      md += `> ${cat.descriptions.en}\n>\n> ${cat.descriptions.zh}\n\n`;
      md += `**Total:** \`${items.length}\` prompts · **Showing:** \`#${startNum}–#${endNum}\` · **Style Slug:** \`${cat.slug}\`\n`;
      md += `${partNav}\n`;

      // Top Quick-Jump Index Table (eliminates blind scrolling!)
      md += `### 🧭 Quick Index\n\n`;
      md += `| # | Title | Lang | Duration | Mode | Raw |\n`;
      md += `| :---: | :--- | :---: | :---: | :--- | :---: |\n`;
      for (const entry of chunk) {
        const p = entry.item;
        const dur = p.generation.durationSec ? `${p.generation.durationSec}s` : '—';
        const mode = p.generation.mode === 'image-to-video' ? 'I2V' : 'T2V';
        md += `| ${entry.globalIdx + 1} | [${p.title}](#p-${p.id}) | \`${p.lang.toUpperCase()}\` | ${dur} | ${mode} | [.txt](../prompts/${p.id}.txt) |\n`;
      }
      md += `\n---\n\n`;

      for (const entry of chunk) {
        md += entry.card;
      }

      if (totalParts > 1) {
        md += `<div align="center">\n\n${partNav.replace(/^> /, '')}\n</div>\n\n`;
      }

      md += `<div align="center">\n\n`;
      md += `**[↑ Back to Top](#top)** • **[← English README](../README.md)** • **[简体中文](../README_zh.md)** • **[日本語](../README_ja.md)** • **[한국어](../README_ko.md)** • **[⚡ Open Wizstar Studio](${SITE_CONFIG.workbenchUrl})**\n\n`;
      md += `</div>\n`;

      const outPath = path.join(categoriesDir, fileName);
      fs.writeFileSync(outPath, md, 'utf8');
      writtenFiles.push({
        file: `categories/${fileName}`,
        items: chunk.length,
        bytes: Buffer.byteLength(md, 'utf8'),
      });
    });
  }

  return { writtenFiles, anchorById };
}

function renderCategoryCard(prompt, globalIdx, t) {
  const fv = featuredVideos[prompt.id] || {};
  const mp4Size = fmtSizeMB(prompt.media.videoBytes);
  const mp4Label = mp4Size ? `${t.card.watchMp4} (${mp4Size})` : t.card.watchMp4;
  const altDesc = `${prompt.title} — ${prompt.summaries.en || prompt.style}`;
  const width = prompt.featured ? SITE_CONFIG.featuredCoverWidth : SITE_CONFIG.regularCoverWidth;

  let md = `<a id="p-${prompt.id}"></a>\n`;
  md += `### ${globalIdx + 1}. ${prompt.title}\n\n`;
  md += `${buildSearchableMetaLine(prompt, t)}\n\n`;

  if (prompt.summaries.en) md += `> ${prompt.summaries.en}\n`;
  if (prompt.summaries.zh && prompt.summaries.zh !== prompt.summaries.en) {
    md += `>\n> ${prompt.summaries.zh}\n`;
  }
  md += `\n`;

  if (prompt.featured && fv.githubVideoUrl) {
    md += `${fv.githubVideoUrl}\n\n`;
  } else if (prompt.featured && fv.animatedPreviewUrl) {
    const previewSrc = resolveMediaUrl(fv.animatedPreviewUrl, '../');
    md += `<div align="center">\n`;
    md += `  <a href="${prompt.media.videoCdnUrl}">\n`;
    md += `    <img src="${previewSrc}" width="${width}" alt="${escHtml(altDesc)}" />\n`;
    md += `  </a>\n`;
    md += `</div>\n\n`;
  } else {
    md += `<div align="center">\n`;
    md += `  <a href="${prompt.media.videoCdnUrl}">\n`;
    md += `    <img src="${prompt.media.coverCdnUrl}" width="${width}" alt="${escHtml(altDesc)}" />\n`;
    md += `  </a>\n`;
    md += `</div>\n\n`;
  }

  md += `<p align="center">\n`;
  md += `  <a href="${prompt.media.videoCdnUrl}"><b>${mp4Label}</b></a> ·\n`;
  md += `  <a href="../prompts/${prompt.id}.txt"><b>${t.card.rawPrompt}</b></a> ·\n`;
  md += `  <a href="../data/prompts/${prompt.id}.json"><b>🧩 JSON</b></a> ·\n`;
  md += `  <a href="${prompt.sourceUrl}"><b>${t.card.originalPost}</b></a>\n`;
  md += `</p>\n\n`;

  if (prompt.media.extraVideos && prompt.media.extraVideos.length > 0) {
    const extraLinks = prompt.media.extraVideos
      .map((v, i) => `[Clip ${i + 2} (${v.durationSec || '?'}s)](${v.videoCdnUrl})`)
      .join(' · ');
    md += `<p align="center"><sub>🎞️ Additional clips in original post: ${extraLinks}</sub></p>\n\n`;
  }

  const fence = getFence(prompt.prompt);
  const langHint = prompt.features.isJsonPrompt ? 'json' : 'text';
  if (prompt.prompt.length > SITE_CONFIG.collapsePromptOverChars) {
    const metaBits = [];
    if (prompt.features.cutCount >= 2) metaBits.push(`${prompt.features.cutCount} cuts`);
    metaBits.push(`${prompt.features.promptChars.toLocaleString('en-US')} chars`);
    md += `<details>\n`;
    md += `<summary>📝 <b>Expand Full Prompt</b> (${metaBits.join(' · ')} — or open <a href="../prompts/${prompt.id}.txt">plain .txt</a> for wrapped reading)</summary>\n\n`;
    md += `${fence}${langHint}\n${prompt.prompt}\n${fence}\n\n`;
    md += `</details>\n\n`;
  } else {
    md += `${fence}${langHint}\n${prompt.prompt}\n${fence}\n\n`;
  }

  const specBits = [
    prompt.generation.durationSec ? `${prompt.generation.durationSec}s` : null,
    prompt.generation.resolution ? `\`${prompt.generation.resolution}\`` : null,
    prompt.generation.fps ? `${prompt.generation.fps}fps` : null,
  ].filter(Boolean);

  const engagementStr =
    prompt.metrics.likes > 0 || prompt.metrics.views > 0
      ? ` · ❤️ ${fmtNumber(prompt.metrics.likes)} · 👁️ ${fmtNumber(prompt.metrics.views)}`
      : '';

  md += `- **Author:** [${prompt.author.name}](${prompt.author.url}) · **Specs:** ${specBits.join(' / ')} · **Published (UTC):** ${fmtUtcDate(prompt.publishedAt)}${engagementStr} · [↑ Top](#top)\n\n`;
  md += `---\n\n`;
  return md;
}

/**
 * Writes lightweight AI-first `data/index.json` (~75 KB) + ensures `data/prompts.jsonl`,
 * `data/prompts/{id}.json`, and `prompts/{id}.txt` stay 100% synced even on CI rebuilds.
 */
function generateAgentArtifacts(anchorById) {
  fs.mkdirSync(perPromptJsonDir, { recursive: true });
  fs.mkdirSync(perPromptTxtDir, { recursive: true });

  const rawBase = `https://raw.githubusercontent.com/${SITE_CONFIG.repoFullName}/main`;
  const cdnBase = `https://${dataset.meta.cdnDomain}/officialwebsite/prompts/Kling-4-5`;
  const indexItems = dataset.prompts.map((p) => ({
    id: p.id,
    title: p.title,
    styleSlug: p.styleSlug,
    lang: p.lang,
    featured: p.featured ? 1 : 0,
    mode: p.generation.mode === 'image-to-video' ? 'i2v' : 't2v',
    durationSec: p.generation.durationSec,
    aspectRatio: p.generation.aspectRatio,
    cuts: p.features.cutCount,
    chars: p.features.promptChars,
    tags: p.tags,
    summary:
      p.summaries.en.length > 140
        ? `${p.summaries.en.slice(0, 137).replace(/\s+\S*$/, '').replace(/[,;:\s]+$/, '')}…`
        : p.summaries.en,
    author: p.author.name,
    categoryAnchor: anchorById.get(p.id) || `categories/${p.styleSlug}.md#p-${p.id}`,
  }));

  const indexPayload = {
    schemaVersion: dataset.meta.schemaVersion || '1.0.0',
    repository: SITE_CONFIG.repoUrl,
    urlTemplates: {
      promptText: `${rawBase}/prompts/{id}.txt`,
      promptJson: `${rawBase}/data/prompts/{id}.json`,
      videoMp4: `${cdnBase}/{id}.mp4`,
      coverWebp: `${cdnBase}/{id}.webp`,
      llmsTxt: `${rawBase}/llms.txt`,
    },
    styles: categories.map((c) => ({ slug: c.slug, name: c.style, zh: c.names.zh, count: c.count })),
    meta: dataset.meta,
    items: indexItems,
  };

  // Compact JSON (minified per item) keeps data/index.json ultra-small for LLM contexts!
  const indexJsonStr = JSON.stringify(indexPayload);
  fs.writeFileSync(path.join(dataDir, 'index.json'), `${indexJsonStr}\n`, 'utf8');

  // Keep NDJSON & per-ID files in sync
  fs.writeFileSync(
    path.join(dataDir, 'prompts.jsonl'),
    dataset.prompts.map((p) => JSON.stringify(p)).join('\n') + '\n',
    'utf8',
  );
  for (const p of dataset.prompts) {
    fs.writeFileSync(path.join(perPromptJsonDir, `${p.id}.json`), `${JSON.stringify(p, null, 2)}\n`, 'utf8');
    fs.writeFileSync(path.join(perPromptTxtDir, `${p.id}.txt`), `${p.prompt}\n`, 'utf8');
  }

  return Buffer.byteLength(indexJsonStr, 'utf8');
}

function renderFeaturedCardInReadme(prompt, index, locale, anchorById) {
  const t = I18N[locale];
  const fv = featuredVideos[prompt.id] || {};
  const summary = prompt.summaries?.[locale] || prompt.summaries?.en || '';
  const mp4Size = fmtSizeMB(prompt.media.videoBytes);
  const mp4Label = mp4Size ? `${t.card.watchMp4} (${mp4Size})` : t.card.watchMp4;
  const galleryLink = anchorById.get(prompt.id) || `categories/${prompt.styleSlug}.md#p-${prompt.id}`;
  const altDesc = `${prompt.title} — ${summary || prompt.style}`;

  let md = `<a id="p-${prompt.id}"></a>\n`;
  md += `### ${index + 1}. ${prompt.title}\n\n`;
  md += `${buildSearchableMetaLine(prompt, t)}\n\n`;
  if (summary) md += `> ${summary}\n\n`;

  if (fv.githubVideoUrl) {
    md += `${fv.githubVideoUrl}\n\n`;
  } else if (fv.animatedPreviewUrl) {
    md += `<div align="center">\n`;
    md += `  <a href="${prompt.media.videoCdnUrl}">\n`;
    md += `    <img src="${fv.animatedPreviewUrl}" width="${SITE_CONFIG.featuredCoverWidth}" alt="${escHtml(altDesc)}" />\n`;
    md += `  </a>\n`;
    md += `</div>\n\n`;
  } else {
    md += `<div align="center">\n`;
    md += `  <a href="${prompt.media.videoCdnUrl}">\n`;
    md += `    <img src="${prompt.media.coverCdnUrl}" width="${SITE_CONFIG.featuredCoverWidth}" alt="${escHtml(altDesc)}" />\n`;
    md += `  </a>\n`;
    md += `</div>\n\n`;
  }

  md += `<p align="center">\n`;
  md += `  <a href="prompts/${prompt.id}.txt"><b>${t.card.rawPrompt}</b></a> ·\n`;
  md += `  <a href="${galleryLink}"><b>${t.card.inGallery}</b></a> ·\n`;
  md += `  <a href="${prompt.media.videoCdnUrl}"><b>${mp4Label}</b></a> ·\n`;
  md += `  <a href="${prompt.sourceUrl}"><b>${t.card.originalPost}</b></a>\n`;
  md += `</p>\n\n`;

  const engagementStr =
    prompt.metrics.likes > 0 || prompt.metrics.views > 0
      ? ` · ❤️ ${fmtNumber(prompt.metrics.likes)} · 👁️ ${fmtNumber(prompt.metrics.views)}`
      : '';
  md += `- **${t.card.author}:** [${prompt.author.name}](${prompt.author.url}) · **${t.card.published}:** ${fmtUtcDate(prompt.publishedAt)}${engagementStr}\n\n`;
  md += `---\n\n`;
  return md;
}

function renderStyleGrid(locale) {
  const t = I18N[locale];
  // 12 primary styles in a clean, perfectly symmetric 3x4 grid (4 columns x 3 rows!)
  const gridCategories = categories.slice(0, 12);
  const trailingCategories = categories.slice(12);

  let html = `<table>\n`;
  for (let i = 0; i < gridCategories.length; i += 4) {
    const row = gridCategories.slice(i, i + 4);
    html += `  <tr>\n`;
    for (const cat of row) {
      const url = `categories/${cat.slug}.md`;
      const label = cat.names[locale] || cat.names.en;
      html += `    <td align="center" width="25%" valign="top">
      <a href="${url}">
        <img src="${cat.coverCdnUrl}" width="210" alt="${escHtml(label)}" />
      </a><br />
      <a href="${url}"><b>${cat.emoji} ${escHtml(label)}</b></a><br />
      <sub><b>${cat.count}</b> ${t.styles.promptsUnit}</sub>
    </td>\n`;
    }
    html += `  </tr>\n`;
  }
  html += `</table>\n\n`;

  // Compact single-line showcase for the 13th emerging style (no awkward giant colspan=3!)
  if (trailingCategories.length > 0) {
    const trailingLinks = trailingCategories
      .map((cat) => {
        const label = cat.names[locale] || cat.names.en;
        return `[${cat.emoji} **${label}** (${cat.count} ${t.styles.promptsUnit})](categories/${cat.slug}.md)`;
      })
      .join(' · ');
    html += `> ${t.styles.moreStyleLabel} ${trailingLinks} — ${t.styles.moreStyleHint}\n\n`;
  }

  // Standalone Action CTA module
  const submitUrl = `${SITE_CONFIG.repoUrl}/issues/new?template=submit-prompt.yml`;
  html += `<div align="center">\n\n`;
  html += `<a href="${SITE_CONFIG.workbenchUrl}">\n`;
  html += `  <img src="https://img.shields.io/badge/${escBadge(t.styles.ctaStudio)}-7c3aed?style=for-the-badge" alt="${escHtml(t.styles.ctaStudio)}" />\n`;
  html += `</a>\n`;
  html += `&nbsp;&nbsp;\n`;
  html += `<a href="${submitUrl}">\n`;
  html += `  <img src="https://img.shields.io/badge/${escBadge(t.styles.ctaSubmit)}-0f172a?style=for-the-badge" alt="${escHtml(t.styles.ctaSubmit)}" />\n`;
  html += `</a>\n\n`;
  html += `<sub>${t.styles.ctaSubtext}</sub>\n\n`;
  html += `</div>\n\n`;

  return html;
}

function generateMainReadme(langConfig, anchorById, indexBytes) {
  const locale = langConfig.code;
  const t = I18N[locale];
  const meta = dataset.meta;
  const submitUrl = `${SITE_CONFIG.repoUrl}/issues/new?template=submit-prompt.yml`;
  const takedownUrl = `${SITE_CONFIG.repoUrl}/issues/new?template=takedown.yml`;
  const indexKB = Math.round(indexBytes / 1024);
  const langSummary = Object.entries(meta.languageCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `\`${k}\` (${v})`)
    .join(' · ');

  const featuredPrompts = dataset.prompts.filter((p) => p.featured).slice(0, SITE_CONFIG.maxFeaturedInReadme);

  let md = '';

  // 1. Bold YouMind-style Hero Banner -> Wizstar Workbench
  md += `<a href="${SITE_CONFIG.workbenchUrl}">\n`;
  md += `  <img src="assets/hero-banner.jpg" alt="${escHtml(t.title)}" width="100%" />\n`;
  md += `</a>\n\n`;

  // 2. Concise top highlight bar
  md += `> ${fmtTpl(t.promoBar, { workbenchUrl: SITE_CONFIG.workbenchUrl })}\n\n`;

  // 3. H1 + only 4 crisp high-signal badges
  md += `# 🎬 ${t.title}\n\n`;
  md += `[![Wizstar Official](https://img.shields.io/badge/${escBadge(t.badges.officialLabel)}-${escBadge(t.badges.officialValue)}-7c3aed)](${SITE_CONFIG.workbenchUrl}) `;
  md += `[![GitHub stars](https://img.shields.io/github/stars/${SITE_CONFIG.repoFullName}?style=social)](${SITE_CONFIG.repoUrl}) `;
  md += `[![Prompts](https://img.shields.io/badge/${escBadge(t.badges.prompts)}-${meta.totalPrompts}-6366f1)](#styles) `;
  md += `[![License](https://img.shields.io/badge/${escBadge(t.badges.licenseLabel)}-${escBadge(t.badges.licenseValue)}-475569)](DATA_LICENSE.md)\n\n`;

  md += `${t.subtitle}\n\n`;
  md += `> 🛡️ ${fmtTpl(t.copyright, { takedownUrl })}\n\n`;

  // 4. Language Switcher + Compact Above-the-Fold TOC!
  md += `<div align="center">\n\n${renderLanguagePills(locale)}\n\n`;
  md += `${t.tocItems.map(([label, href]) => `[**${label}**](${href})`).join(' · ')}\n\n`;
  md += `</div>\n\n---\n\n`;

  // 5. 13 Animation Styles Visual Showcase (immediately after fold!)
  md += `<a id="styles"></a>\n`;
  md += `## 🎨 ${t.sections.styles}\n\n`;
  md += `${t.styles.intro}\n\n`;
  md += renderStyleGrid(locale);
  md += `---\n\n`;

  // 6. Featured 8 Masterpieces (lean, searchable plain-text meta, top 4 auto-play WebP)
  md += `<a id="featured"></a>\n`;
  md += `## 🔥 ${t.sections.featured}\n\n`;
  md += `> ${t.featured.subtitle}\n\n`;
  featuredPrompts.forEach((p, idx) => {
    md += renderFeaturedCardInReadme(p, idx, locale, anchorById);
  });

  // 7. For AI Agents & Developers (First-Class Agent Interface!)
  md += `<a id="agents"></a>\n`;
  md += `## 🤖 ${t.sections.agents}\n\n`;
  md += `${t.agents.intro}\n\n`;
  md += `| ${t.agents.colFile} | ${t.agents.colSize} | ${t.agents.colPurpose} |\n`;
  md += `| :--- | :---: | :--- |\n`;
  for (const [fileCol, sizeCol, purposeCol] of t.agents.rows) {
    md += `| ${fileCol} | ${fmtTpl(sizeCol, { indexKB })} | ${purposeCol} |\n`;
  }
  md += `\n### ${t.agents.cliHeading}\n\n`;
  md += `\`\`\`bash\n`;
  md += `# List all 13 art styles\n`;
  md += `node scripts/search.mjs styles\n\n`;
  md += `# Search lightweight index (filters: --style, --lang, --tag, --i2v, --t2v, --min-duration, --json)\n`;
  md += `node scripts/search.mjs search "ink wash" --lang en --limit 5 --json\n\n`;
  md += `# Fetch exact verbatim prompt text by ID (ready to pipe or copy)\n`;
  md += `node scripts/search.mjs get 2131720079981310390 --raw\n`;
  md += `\`\`\`\n\n---\n\n`;

  // 8. Wizstar Studio Workbench Section (clean, factual, zero strawman table)
  md += `<a id="studio"></a>\n`;
  md += `## 🌐 ${t.sections.studio}\n\n`;
  md += `<div align="center">\n\n`;
  md += `<a href="${SITE_CONFIG.workbenchUrl}">\n`;
  md += `  <img src="${langConfig.workbenchImage}" alt="Wizstar Kling 4.5 AI Video Studio interface" width="88%" />\n`;
  md += `</a>\n\n`;
  md += `### [**${t.studio.ctaLink}**](${SITE_CONFIG.workbenchUrl})\n\n`;
  md += `</div>\n\n`;
  for (const bullet of t.studio.bullets) {
    md += `- ${bullet}\n`;
  }
  md += `\n---\n\n`;

  // 9. Dataset Overview & Prompting Guide (100% consistent UTC & exact metrics)
  md += `<a id="stats"></a>\n`;
  md += `## 📊 ${t.sections.stats}\n\n`;
  md += `<div align="center">\n\n`;
  md += `| ${t.stats.colMetric} | ${t.stats.colValue} |\n`;
  md += `| :--- | :--- |\n`;
  md += `| 📝 ${t.stats.totalPrompts} | **${meta.totalPrompts}** |\n`;
  md += `| 🎨 ${t.stats.styles} | **${meta.categoryCount}** |\n`;
  md += `| 🎬 ${t.stats.videos} | **${meta.totalVideos}** (CloudFront CDN · HEAD/GET 200) |\n`;
  md += `| ⏱️ ${t.stats.longForm} | **${meta.longForm40sPlusCount} / ${meta.totalPrompts} (${meta.longForm40sPlusPct}%)** |\n`;
  md += `| 📐 ${t.stats.medianLen} | **${meta.medianPromptChars.toLocaleString('en-US')} ${t.stats.charsUnit}** |\n`;
  md += `| 🌍 ${t.stats.languages} | ${langSummary} |\n`;
  md += `| 📅 ${t.stats.capturedAt} | **${meta.collectedAt} UTC** |\n\n`;
  md += `</div>\n\n`;
  for (const note of t.stats.notes) {
    md += `- ${fmtTpl(note, { extendedCount: meta.extendedOver45sCount })}\n`;
  }
  md += `\n---\n\n`;

  // 10. Contribute
  md += `<a id="contribute"></a>\n`;
  md += `## 🤝 ${t.sections.contribute}\n\n`;
  md += `${t.contribute.intro}\n\n`;
  t.contribute.steps.forEach((step, idx) => {
    md += `${idx + 1}. ${fmtTpl(step, { submitUrl, takedownUrl })}\n`;
  });
  md += `\n${t.contribute.more}\n\n---\n\n`;

  // 11. Licensing & Attribution
  md += `<a id="license"></a>\n`;
  md += `## 📄 ${t.sections.license}\n\n`;
  md += `${t.license}\n\n---\n\n`;

  // 12. Clean Footer
  md += `<div align="center">\n\n`;
  md += `**[${t.footer.studio}](${SITE_CONFIG.workbenchUrl})** •\n`;
  md += `**[${t.footer.llms}](llms.txt)** •\n`;
  md += `**[${t.footer.guide}](docs/KLING_4_5_PROMPTING_GUIDE.md)** •\n`;
  md += `**[${t.footer.submit}](${submitUrl})** •\n`;
  md += `**[${t.footer.takedown}](${takedownUrl})**\n\n`;
  md += `</div>\n`;

  return md;
}

function main() {
  const { writtenFiles: categoryOutputs, anchorById } = generateCategoryPages();
  const indexBytes = generateAgentArtifacts(anchorById);

  const readmeOutputs = [];
  for (const langConfig of SITE_CONFIG.languages) {
    const md = generateMainReadme(langConfig, anchorById, indexBytes);
    const outPath = path.join(repoRoot, langConfig.fileName);
    fs.writeFileSync(outPath, md, 'utf8');
    readmeOutputs.push({
      file: langConfig.fileName,
      bytes: Buffer.byteLength(md, 'utf8'),
    });
  }

  console.log(
    JSON.stringify(
      {
        status: 'built',
        indexBytes,
        readmes: readmeOutputs,
        categoryFiles: categoryOutputs,
      },
      null,
      2,
    ),
  );
}

main();
