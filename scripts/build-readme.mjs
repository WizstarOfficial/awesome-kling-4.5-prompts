import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from './site.config.mjs';
import { I18N } from './i18n.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const dataDir = path.join(repoRoot, 'data');
const categoriesDir = path.join(repoRoot, 'categories');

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

function fmtSizeMB(bytes) {
  if (!bytes) return '';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fmtNumber(n) {
  if (!n && n !== 0) return '0';
  if (n >= 10000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString('en-US');
}

function fmtDate(iso, locale) {
  if (!iso) return '2026-12';
  const localeMap = { en: 'en-US', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR' };
  try {
    return new Date(iso).toLocaleDateString(localeMap[locale] || 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

function getCategoryUrl(category, prefix = '') {
  if (SITE_CONFIG.webGalleryBaseUrl) {
    return `${SITE_CONFIG.webGalleryBaseUrl.replace(/\/$/, '')}?style=${encodeURIComponent(category.slug)}`;
  }
  return `${prefix}categories/${category.slug}.md`;
}

function getPromptOpenUrl(prompt) {
  if (SITE_CONFIG.webGalleryBaseUrl) {
    return `${SITE_CONFIG.webGalleryBaseUrl.replace(/\/$/, '')}/${encodeURIComponent(prompt.seoSlug)}`;
  }
  return SITE_CONFIG.workbenchUrl;
}

function getFence(promptText) {
  return promptText.includes('```') ? '````' : '```';
}

function renderBadges(prompt, t, isFeatured) {
  const badges = [];
  badges.push(`![Lang-${prompt.language}](https://img.shields.io/badge/Lang-${escBadge(prompt.language)}-3b82f6)`);
  badges.push(`![Style](https://img.shields.io/badge/${escBadge(prompt.style)}-6366f1)`);
  if (prompt.media.durationSeconds) {
    badges.push(`![Duration](https://img.shields.io/badge/${encodeURIComponent('⏱️ ' + prompt.media.durationSeconds + 's')}-10b981)`);
  }
  if (prompt.media.aspectRatio) {
    badges.push(`![Ratio](https://img.shields.io/badge/${encodeURIComponent('📐 ' + prompt.media.aspectRatio)}-475569)`);
  }
  if (prompt.features.isMultiShot) {
    const label =
      prompt.features.cutCount >= 3
        ? `🎬 ${prompt.features.cutCount} Beats`
        : `🎬 ${t.card.badgeMultiShot}`;
    badges.push(`![MultiShot](https://img.shields.io/badge/${escBadge(label)}-f59e0b)`);
  }
  if (prompt.features.isStartFrameI2V) {
    badges.push(`![I2V](https://img.shields.io/badge/${escBadge('🖼️ ' + t.card.badgeStartFrame)}-ec4899)`);
  }
  if (prompt.features.isJsonPrompt) {
    badges.push(`![JSON](https://img.shields.io/badge/${escBadge('🧩 ' + t.card.badgeJson)}-0ea5e9)`);
  }
  if (isFeatured) {
    badges.push(`![Featured](https://img.shields.io/badge/${encodeURIComponent('⭐')}-${escBadge(t.card.badgeFeatured)}-eab308)`);
  }
  return badges.join(' ');
}

function resolveMediaUrl(url, assetPrefix = '') {
  if (!url) return url;
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/')) {
    return url;
  }
  return `${assetPrefix}${url}`;
}

function renderPromptCard(prompt, index, locale, { isFeatured = false, showStylePrefix = false, assetPrefix = '' } = {}) {
  const t = I18N[locale];
  const fv = featuredVideos[prompt.id] || {};
  const width = isFeatured ? SITE_CONFIG.featuredCoverWidth : SITE_CONFIG.regularCoverWidth;
  const headingTitle = showStylePrefix ? `${prompt.style} — ${prompt.title}` : prompt.title;
  const summary = prompt.summaries?.[locale] || prompt.summaries?.en || '';
  const mp4Size = fmtSizeMB(prompt.media.videoBytes);
  const mp4Label = mp4Size ? `${t.card.watchMp4} (${mp4Size})` : t.card.watchMp4;

  let md = `### No. ${index + 1}: ${headingTitle}\n\n`;
  md += `${renderBadges(prompt, t, isFeatured)}\n\n`;

  if (summary) {
    md += `> ${summary}\n\n`;
  }

  // Video / Media block (supports Option 3 GitHub Native Video, Option 2 Animated WebP, and CloudFront Cover->MP4)
  if (isFeatured && fv.githubVideoUrl) {
    // GitHub renders a native inline HTML5 video player when a user-attachments URL sits on its own paragraph
    md += `${fv.githubVideoUrl}\n\n`;
  } else if (isFeatured && fv.animatedPreviewUrl) {
    const previewSrc = resolveMediaUrl(fv.animatedPreviewUrl, assetPrefix);
    md += `<div align="center">\n`;
    md += `  <a href="${prompt.media.videoCdnUrl}" title="${escHtml(t.card.clickCoverHint)}">\n`;
    md += `    <img src="${previewSrc}" width="${width}" alt="${escHtml(prompt.title)} — Auto-playing Highlight Preview" />\n`;
    md += `  </a>\n`;
    md += `</div>\n\n`;
  } else {
    md += `<div align="center">\n`;
    md += `  <a href="${prompt.media.videoCdnUrl}" title="${escHtml(t.card.clickCoverHint)}">\n`;
    md += `    <img src="${prompt.media.coverCdnUrl}" width="${width}" alt="${escHtml(prompt.title)}" />\n`;
    md += `  </a>\n`;
    md += `</div>\n\n`;
  }

  md += `<p align="center">\n`;
  md += `  <a href="${prompt.media.videoCdnUrl}"><b>${mp4Label}</b></a> ·\n`;
  md += `  <a href="${getPromptOpenUrl(prompt)}"><b>${t.card.openStudio}</b></a> ·\n`;
  md += `  <a href="${prompt.sourceUrl}"><b>${t.card.originalPost}</b></a>\n`;
  md += `</p>\n\n`;

  if (prompt.media.extraVideos && prompt.media.extraVideos.length > 0) {
    const extraLinks = prompt.media.extraVideos
      .map((v, i) => `[Clip ${i + 2} (${v.durationSeconds || '?'}s)](${v.videoCdnUrl})`)
      .join(' · ');
    md += `<p align="center"><sub>🎞️ ${t.card.extraClips}: ${extraLinks}</sub></p>\n\n`;
  }

  // Prompt block: auto-collapse long multi-shot Kling 4.5 scripts inside <details>
  const fence = getFence(prompt.prompt);
  const langHint = prompt.features.isJsonPrompt ? 'json' : 'text';
  if (prompt.prompt.length > SITE_CONFIG.collapsePromptOverChars) {
    const metaParts = [];
    if (prompt.features.cutCount >= 2) metaParts.push(`${prompt.features.cutCount} ${t.card.cuts}`);
    metaParts.push(`${prompt.features.promptChars.toLocaleString('en-US')} ${t.card.chars}`);
    if (prompt.features.hasAudioCue) metaParts.push(t.card.badgeAudio);
    const summaryLine = fmtTpl(t.card.expandPrompt, { meta: metaParts.join(' · ') });

    md += `<details>\n`;
    md += `<summary>${summaryLine}</summary>\n\n`;
    md += `${fence}${langHint}\n${prompt.prompt}\n${fence}\n\n`;
    md += `</details>\n\n`;
  } else {
    md += `#### ${t.card.promptLabel}\n\n`;
    md += `${fence}${langHint}\n${prompt.prompt}\n${fence}\n\n`;
  }

  // Details line
  const specBits = [
    prompt.media.durationSeconds ? `${prompt.media.durationSeconds}s` : null,
    prompt.media.resolution ? `\`${prompt.media.resolution}\`` : null,
    prompt.media.fps ? `${prompt.media.fps}fps` : null,
  ].filter(Boolean);

  const engagementStr =
    prompt.metrics.likes > 0 || prompt.metrics.views > 0
      ? ` · **${t.card.engagement}:** ❤️ ${fmtNumber(prompt.metrics.likes)} · 👁️ ${fmtNumber(prompt.metrics.views)}`
      : '';

  md += `- **${t.card.author}:** [${prompt.author.name}](${prompt.author.url}) · **${t.card.specs}:** ${specBits.join(' / ')} · **${t.card.published}:** ${fmtDate(prompt.publishedAt, locale)}${engagementStr}\n\n`;
  md += `---\n\n`;

  return md;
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

function renderStyleGrid(locale) {
  const t = I18N[locale];
  const cells = categories.map((cat) => {
    const url = getCategoryUrl(cat);
    const label = cat.names[locale] || cat.names.en;
    return `<td align="center" width="33%" valign="top">
      <a href="${url}">
        <img src="${cat.coverCdnUrl}" width="260" alt="${escHtml(label)}" />
      </a><br />
      <a href="${url}"><b>${cat.emoji} ${escHtml(label)}</b></a><br />
      <sub><b>${cat.count}</b> ${t.styles.promptsUnit} · <a href="${url}">${t.styles.viewCollection}</a></sub>
    </td>`;
  });

  // Render purely visual style cards (3 columns per row; trailing single card centered cleanly across 3 cols)
  let html = `<table>\n`;
  for (let i = 0; i < cells.length; i += 3) {
    const rowCells = cells.slice(i, i + 3);
    if (rowCells.length === 1) {
      const cat = categories[i];
      const url = getCategoryUrl(cat);
      const label = cat.names[locale] || cat.names.en;
      html += `  <tr>\n    <td colspan="3" align="center" valign="top">
      <a href="${url}">
        <img src="${cat.coverCdnUrl}" width="260" alt="${escHtml(label)}" />
      </a><br />
      <a href="${url}"><b>${cat.emoji} ${escHtml(label)}</b></a><br />
      <sub><b>${cat.count}</b> ${t.styles.promptsUnit} · <a href="${url}">${t.styles.viewCollection}</a></sub>
    </td>\n  </tr>\n`;
    } else {
      html += `  <tr>\n${rowCells.join('\n')}\n  </tr>\n`;
    }
  }
  html += `</table>\n\n`;

  // Standalone Action CTA module (cleanly separated from the visual style grid!)
  const submitUrl = `${SITE_CONFIG.repoUrl}/issues/new?template=submit-prompt.yml`;
  html += `<div align="center">\n\n`;
  html += `### ${t.styles.ctaTitle}\n\n`;
  html += `<a href="${SITE_CONFIG.workbenchUrl}">\n`;
  html += `  <img src="https://img.shields.io/badge/${escBadge(t.styles.ctaStudioBadge)}-7c3aed?style=for-the-badge" alt="${escHtml(t.styles.ctaStudioBadge)}" />\n`;
  html += `</a>\n`;
  html += `&nbsp;&nbsp;\n`;
  html += `<a href="${submitUrl}">\n`;
  html += `  <img src="https://img.shields.io/badge/${escBadge(t.styles.ctaSubmitBadge)}-0f172a?style=for-the-badge" alt="${escHtml(t.styles.ctaSubmitBadge)}" />\n`;
  html += `</a>\n\n`;
  html += `<sub>${t.styles.ctaSubtext}</sub>\n\n`;
  html += `</div>\n\n`;

  return html;
}

function generateMainReadme(langConfig) {
  const locale = langConfig.code;
  const t = I18N[locale];
  const meta = dataset.meta;
  const submitUrl = `${SITE_CONFIG.repoUrl}/issues/new?template=submit-prompt.yml`;
  const takedownUrl = `${SITE_CONFIG.repoUrl}/issues/new?template=bug-report.yml`;
  const longFormPct = Math.round((meta.longForm40sPlusCount / meta.totalPrompts) * 100);
  const langSummary = Object.entries(meta.languageCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k} (${v})`)
    .join(' · ');

  const featuredPrompts = dataset.prompts.filter((p) => p.featured).slice(0, SITE_CONFIG.maxFeaturedInReadme);
  const featuredIds = new Set(featuredPrompts.map((p) => p.id));

  let md = '';

  // 1. Bold High-Contrast Hero Banner (YouMind-style) -> Wizstar Workbench CTA
  md += `<a href="${SITE_CONFIG.workbenchUrl}">\n`;
  md += `  <img src="assets/hero-banner.jpg" alt="${escHtml(t.title)}" width="100%" />\n`;
  md += `</a>\n\n`;

  // 2. Promo bar
  md += `> 💡 ${fmtTpl(t.promoBar, { workbenchUrl: SITE_CONFIG.workbenchUrl })}\n\n`;

  // 3. H1 + Badges
  md += `# 🎬 ${t.title}\n\n`;
  md += `[![Wizstar Official](https://img.shields.io/badge/${escBadge(t.badges.officialLabel)}-${escBadge(t.badges.officialValue)}-7c3aed?logo=sparkles&logoColor=white)](${SITE_CONFIG.workbenchUrl})\n`;
  md += `[![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)\n`;
  md += `[![GitHub stars](https://img.shields.io/github/stars/${SITE_CONFIG.repoFullName}?style=social)](${SITE_CONFIG.repoUrl})\n`;
  md += `[![Prompts](https://img.shields.io/badge/${escBadge(t.badges.prompts)}-${meta.totalPrompts}%2B-6366f1)](${SITE_CONFIG.repoUrl}#directory)\n`;
  md += `[![Styles](https://img.shields.io/badge/${escBadge(t.badges.styles)}-${meta.categoryCount}-f59e0b)](${SITE_CONFIG.repoUrl}#styles)\n`;
  md += `[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE)\n`;
  md += `[![Build READMEs](${SITE_CONFIG.repoUrl}/actions/workflows/build-readme.yml/badge.svg)](${SITE_CONFIG.repoUrl}/actions)\n`;
  md += `[![Submissions Welcome](https://img.shields.io/badge/${escBadge(t.badges.prsLabel)}-${escBadge(t.badges.prsValue)}-22c55e.svg)](docs/CONTRIBUTING.md)\n\n`;

  md += `> ✨ ${t.subtitle}\n\n`;
  md += `> ⚠️ ${fmtTpl(t.copyright, { takedownUrl })}\n\n`;
  md += `---\n\n`;

  // 4. Language Pill Navigation
  md += `<div align="center">\n\n${renderLanguagePills(locale)}\n\n</div>\n\n`;
  md += `---\n\n`;

  // 5. Workbench Conversion Section
  md += `<a id="studio"></a>\n`;
  md += `## 🌐 ${t.sections.studio}\n\n`;
  md += `<div align="center">\n\n`;
  md += `<a href="${SITE_CONFIG.workbenchUrl}">\n`;
  md += `  <img src="${langConfig.workbenchImage}" alt="Wizstar Kling 4.5 AI Video Studio" width="90%" />\n`;
  md += `</a>\n\n`;
  md += `### [**${t.studio.ctaLink}**](${SITE_CONFIG.workbenchUrl})\n\n`;
  md += `</div>\n\n`;
  md += `${t.studio.whyHeading}\n\n`;
  md += `| ${t.studio.colFeature} | ${t.studio.colReadme} | ${t.studio.colStudio} |\n`;
  md += `| :--- | :--- | :--- |\n`;
  for (const [feat, gh, studio] of t.studio.rows) {
    md += `| ${feat} | ${gh} | ${studio} |\n`;
  }
  md += `\n---\n\n`;

  // 6. Visual 13-Style Gallery Showcase Grid
  md += `<a id="styles"></a>\n`;
  md += `## 🎨 ${t.sections.styles}\n\n`;
  md += `${t.styles.intro}\n\n`;
  md += renderStyleGrid(locale);
  md += `---\n\n`;

  // 7. Table of Contents (explicit anchors -> 100% working in ALL languages!)
  md += `<a id="toc"></a>\n`;
  md += `## 📖 ${t.sections.toc}\n\n`;
  md += `- [🌐 ${t.sections.studio}](#studio)\n`;
  md += `- [🎨 ${t.sections.styles}](#styles)\n`;
  md += `- [🤔 ${t.sections.whatIs}](#what-is-kling)\n`;
  md += `- [📊 ${t.sections.stats}](#stats)\n`;
  md += `- [🔥 ${t.sections.featured}](#featured)\n`;
  md += `- [📋 ${t.sections.curated}](#curated)\n`;
  md += `- [📚 ${t.sections.directory}](#directory)\n`;
  md += `- [🤝 ${t.sections.contribute}](#contribute)\n`;
  md += `- [📄 ${t.sections.license}](#license)\n`;
  md += `- [🙏 ${t.sections.acknowledgements}](#acknowledgements)\n`;
  md += `- [⭐ ${t.sections.starHistory}](#star-history)\n\n`;
  md += `---\n\n`;

  // 8. What is Kling 4.5 + 5-Block Formula
  md += `<a id="what-is-kling"></a>\n`;
  md += `## 🤔 ${t.sections.whatIs}\n\n`;
  md += `${t.whatIs.intro}\n\n`;
  for (const b of t.whatIs.bullets) {
    md += `- ${b}\n`;
  }
  md += `\n${t.whatIs.guideCta}\n\n`;
  md += `### ${t.whatIs.formulaTitle}\n\n`;
  md += `${t.whatIs.formulaIntro}\n\n`;
  md += `\`\`\`text\n${t.whatIs.formulaCode}\n\`\`\`\n\n`;
  md += `---\n\n`;

  // 9. Statistics
  md += `<a id="stats"></a>\n`;
  md += `## 📊 ${t.sections.stats}\n\n`;
  md += `<div align="center">\n\n`;
  md += `| ${t.stats.colMetric} | ${t.stats.colValue} |\n`;
  md += `| :--- | :--- |\n`;
  md += `| 📝 ${t.stats.totalPrompts} | **${meta.totalPrompts}** |\n`;
  md += `| ⭐ ${t.stats.featured} | **${featuredPrompts.length}** |\n`;
  md += `| 🎨 ${t.stats.styles} | **${meta.categoryCount}** |\n`;
  md += `| 🎬 ${t.stats.videos} | **${meta.totalVideos}** (CloudFront CDN · HEAD/GET 200) |\n`;
  md += `| ⏱️ ${t.stats.longForm} | **${meta.longForm40sPlusCount} / ${meta.totalPrompts} (${longFormPct}%)** |\n`;
  md += `| 📐 ${t.stats.medianLen} | **${meta.medianPromptChars.toLocaleString('en-US')} ${t.stats.charsUnit}** |\n`;
  md += `| 🌍 ${t.stats.languages} | **${langSummary}** |\n`;
  md += `| 🔄 ${t.stats.lastUpdated} | **${meta.collectedAt}** |\n\n`;
  md += `</div>\n\n`;
  md += `${t.stats.mutedNote}\n\n`;
  md += `---\n\n`;

  // 10. Featured Masterpieces (8 cross-style works)
  md += `<a id="featured"></a>\n`;
  md += `## 🔥 ${t.sections.featured}\n\n`;
  md += `> ${t.featured.subtitle}\n\n`;
  featuredPrompts.forEach((p, idx) => {
    md += renderPromptCard(p, idx, locale, { isFeatured: true });
  });

  // 11. Curated Picks by Style (up to 2 non-featured per style)
  md += `<a id="curated"></a>\n`;
  md += `## 📋 ${t.sections.curated}\n\n`;
  md += `> ${t.curated.subtitle}\n\n`;

  let curatedIndex = 0;
  for (const cat of categories) {
    const catName = cat.names[locale] || cat.names.en;
    const catPrompts = dataset.prompts.filter((p) => p.style === cat.style);
    const nonFeatured = catPrompts.filter((p) => !featuredIds.has(p.id));
    const picks = (nonFeatured.length > 0 ? nonFeatured : catPrompts).slice(0, SITE_CONFIG.maxPerCategoryInReadme);

    md += `### ${cat.emoji} ${catName} (${cat.count})\n\n`;
    md += `> ${cat.descriptions[locale] || cat.descriptions.en}\n\n`;

    for (const p of picks) {
      md += renderPromptCard(p, curatedIndex++, locale, { isFeatured: false });
    }

    md += `<p align="right"><b><a href="${getCategoryUrl(cat)}">${fmtTpl(t.curated.viewAllInStyle, {
      count: cat.count,
      style: catName,
    })}</a></b></p>\n\n`;
  }

  // 12. Full 200-Prompt Directory Table
  md += `<a id="directory"></a>\n`;
  md += `## 📚 ${t.sections.directory}\n\n`;
  md += `${t.directory.intro}\n\n`;
  md += `| # | ${t.directory.colStyle} | ${t.directory.colCount} | ${t.directory.colLink} | ${t.directory.colAction} |\n`;
  md += `| :---: | :--- | :---: | :--- | :--- |\n`;
  categories.forEach((cat, idx) => {
    const catName = cat.names[locale] || cat.names.en;
    md += `| ${idx + 1} | ${cat.emoji} **${catName}** | **${cat.count}** | [${t.directory.openPage}](${getCategoryUrl(cat)}) | [⚡ ${t.directory.tryStyle}](${SITE_CONFIG.workbenchUrl}) |\n`;
  });
  md += `\n---\n\n`;

  // 13. Contribute
  md += `<a id="contribute"></a>\n`;
  md += `## 🤝 ${t.sections.contribute}\n\n`;
  md += `${t.contribute.intro}\n\n`;
  t.contribute.steps.forEach((step, idx) => {
    md += `${idx + 1}. ${fmtTpl(step, { submitUrl })}\n`;
  });
  md += `\n${t.contribute.more}\n\n`;
  md += `---\n\n`;

  // 14. License & Acknowledgements & Star History
  md += `<a id="license"></a>\n`;
  md += `## 📄 ${t.sections.license}\n\n`;
  md += `${t.license}\n\n`;
  md += `---\n\n`;

  md += `<a id="acknowledgements"></a>\n`;
  md += `## 🙏 ${t.sections.acknowledgements}\n\n`;
  for (const ack of t.acknowledgements) {
    md += `- ${fmtTpl(ack, { workbenchUrl: SITE_CONFIG.workbenchUrl })}\n`;
  }
  md += `\n---\n\n`;

  md += `<a id="star-history"></a>\n`;
  md += `## ⭐ ${t.sections.starHistory}\n\n`;
  md += `[![Star History Chart](https://api.star-history.com/svg?repos=${SITE_CONFIG.repoFullName}&type=Date)](https://star-history.com/#${SITE_CONFIG.repoFullName}&Date)\n\n`;
  md += `---\n\n`;

  // 15. Footer
  md += `<div align="center">\n\n`;
  md += `**[${t.footer.studio}](${SITE_CONFIG.workbenchUrl})** •\n`;
  md += `**[${t.footer.submit}](${submitUrl})** •\n`;
  md += `**[${t.footer.guide}](docs/KLING_4_5_PROMPTING_GUIDE.md)** •\n`;
  md += `**[${t.footer.star}](${SITE_CONFIG.repoUrl})**\n\n`;
  md += `<sub>🤖 ${t.footer.autoGenerated} ${new Date().toISOString().slice(0, 10)}</sub>\n\n`;
  md += `</div>\n`;

  return md;
}

function generateCategoryPages() {
  fs.mkdirSync(categoriesDir, { recursive: true });
  // Remove stale generated files in categories/
  for (const file of fs.readdirSync(categoriesDir)) {
    if (file.endsWith('.md')) {
      fs.unlinkSync(path.join(categoriesDir, file));
    }
  }

  const writtenFiles = [];

  for (const cat of categories) {
    const items = dataset.prompts.filter((p) => p.style === cat.style);
    // Partition items into chunks that stay safely below SITE_CONFIG.maxCategoryFileBytes
    const chunks = [];
    let currentChunk = [];
    let currentBytes = 4096; // header + footer overhead budget

    items.forEach((item, globalIdx) => {
      const card = renderPromptCard(item, globalIdx, 'en', { isFeatured: item.featured, assetPrefix: '../' });
      const cardBytes = Buffer.byteLength(card, 'utf8');
      if (currentChunk.length > 0 && currentBytes + cardBytes > SITE_CONFIG.maxCategoryFileBytes) {
        chunks.push(currentChunk);
        currentChunk = [];
        currentBytes = 4096;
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

      let md = `<p>\n`;
      md += `  <a href="../README.md"><b>← Back to Main Gallery</b></a> ·\n`;
      md += `  <a href="../README_zh.md">简体中文</a> ·\n`;
      md += `  <a href="../README_ja.md">日本語</a> ·\n`;
      md += `  <a href="../README_ko.md">한국어</a> ·\n`;
      md += `  <a href="${SITE_CONFIG.workbenchUrl}"><b>⚡ Try Kling 4.5 on Wizstar →</b></a>\n`;
      md += `</p>\n\n`;

      md += `# ${cat.emoji} ${cat.names.en} (${cat.names.zh})\n\n`;
      md += `> ${cat.descriptions.en}\n>\n> ${cat.descriptions.zh}\n\n`;
      md += `![Count](https://img.shields.io/badge/Prompts-${items.length}-6366f1) `;
      md += `![Range](https://img.shields.io/badge/Showing-${startNum}--${endNum}-10b981) `;
      md += `[![Try on Wizstar](https://img.shields.io/badge/${encodeURIComponent('⚡')}-${escBadge('Try Kling 4.5 on Wizstar')}-f59e0b)](${SITE_CONFIG.workbenchUrl})\n`;
      md += `${partNav}\n---\n\n`;

      for (const entry of chunk) {
        md += entry.card;
      }

      if (totalParts > 1) {
        md += `<div align="center">\n\n${partNav.replace(/^> /, '')}\n</div>\n\n`;
      }

      md += `<div align="center">\n\n`;
      md += `**[← Back to Main Gallery](../README.md)** • **[⚡ Generate on Wizstar Kling 4.5](${SITE_CONFIG.workbenchUrl})**\n\n`;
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

  return writtenFiles;
}

function main() {
  const readmeOutputs = [];
  for (const langConfig of SITE_CONFIG.languages) {
    const md = generateMainReadme(langConfig);
    const outPath = path.join(repoRoot, langConfig.fileName);
    fs.writeFileSync(outPath, md, 'utf8');
    readmeOutputs.push({
      file: langConfig.fileName,
      bytes: Buffer.byteLength(md, 'utf8'),
    });
  }

  const categoryOutputs = generateCategoryPages();

  console.log(
    JSON.stringify(
      {
        status: 'built',
        readmes: readmeOutputs,
        categoryFiles: categoryOutputs,
      },
      null,
      2,
    ),
  );
}

main();
