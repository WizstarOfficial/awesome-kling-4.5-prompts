#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const indexPath = path.join(repoRoot, 'data', 'index.json');

function loadIndex() {
  if (!fs.existsSync(indexPath)) {
    console.error('Error: data/index.json not found. Run `npm run build` first.');
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(indexPath, 'utf8'));
}

function parseFlags(args) {
  const opts = { query: [], json: false, raw: false, i2v: false, t2v: false, featured: false, limit: 10 };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--json') opts.json = true;
    else if (a === '--raw') opts.raw = true;
    else if (a === '--i2v') opts.i2v = true;
    else if (a === '--t2v') opts.t2v = true;
    else if (a === '--featured') opts.featured = true;
    else if (a === '--style' && args[i + 1]) opts.style = args[++i].toLowerCase();
    else if (a === '--lang' && args[i + 1]) opts.lang = args[++i].toLowerCase();
    else if (a === '--tag' && args[i + 1]) opts.tag = args[++i].toLowerCase();
    else if (a === '--min-duration' && args[i + 1]) opts.minDuration = Number(args[++i]);
    else if (a === '--limit' && args[i + 1]) opts.limit = Math.max(1, Number(args[++i]) || 10);
    else if (!a.startsWith('-')) opts.query.push(a);
  }
  return opts;
}

function printHelp() {
  console.log(`awesome-kling-4.5-prompts CLI (zero dependencies)

Usage:
  node scripts/search.mjs search [query] [options]
  node scripts/search.mjs get <id> [--raw | --json]
  node scripts/search.mjs styles [--json]
  node scripts/search.mjs random [--style <slug>] [--raw | --json]

Search Options:
  --style <slug>          Filter by style slug (e.g., 2d-anime-cel, chinese-ink-wash)
  --lang <en|zh|ja>       Filter by original prompt language
  --tag <tag>             Filter by tag (e.g., combat-action, sakuga, dialogue, json-prompt)
  --i2v / --t2v           Filter by image-to-video or text-to-video mode
  --featured              Only return featured prompts
  --min-duration <sec>    Minimum video duration in seconds (e.g., 40)
  --limit <n>             Max results (default: 10)
  --json                  Output machine-readable JSON

Examples:
  node scripts/search.mjs search "ink wash" --lang en --limit 5
  node scripts/search.mjs search --style 2-5d-hybrid --i2v --json
  node scripts/search.mjs get 2131720079981310390 --raw`);
}

function cmdSearch(args) {
  const opts = parseFlags(args);
  const idx = loadIndex();
  const styleBySlug = new Map((idx.styles || []).map((s) => [s.slug, s]));
  const terms = opts.query.join(' ').toLowerCase().trim().split(/\s+/).filter(Boolean);

  let results = idx.items.filter((item) => {
    const st = styleBySlug.get(item.styleSlug);
    const styleName = st?.name || item.styleSlug;
    const styleZh = st?.zh || '';
    if (opts.style && item.styleSlug !== opts.style && !styleName.toLowerCase().includes(opts.style)) return false;
    if (opts.lang && item.lang !== opts.lang) return false;
    if (opts.i2v && item.mode !== 'i2v') return false;
    if (opts.t2v && item.mode !== 't2v') return false;
    if (opts.featured && !item.featured) return false;
    if (opts.minDuration && (item.durationSec || 0) < opts.minDuration) return false;
    if (opts.tag && !(item.tags || []).some((t) => t.toLowerCase().includes(opts.tag))) return false;
    if (terms.length > 0) {
      const hay = `${item.id} ${item.title} ${styleName} ${styleZh} ${item.styleSlug} ${(item.tags || []).join(' ')} ${item.summary || ''} ${item.author}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return false;
    }
    return true;
  });

  const totalMatched = results.length;
  results = results.slice(0, opts.limit);

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          totalMatched,
          returned: results.length,
          items: results.map((i) => ({
            ...i,
            style: styleBySlug.get(i.styleSlug)?.name || i.styleSlug,
            promptTxtPath: `prompts/${i.id}.txt`,
            promptJsonPath: `data/prompts/${i.id}.json`,
          })),
        },
        null,
        2,
      ),
    );
    return;
  }

  console.log(`Found ${totalMatched} prompt(s) (showing ${results.length}):\n`);
  for (const item of results) {
    const styleName = styleBySlug.get(item.styleSlug)?.name || item.styleSlug;
    const specs = [item.lang.toUpperCase(), styleName, item.durationSec ? `${item.durationSec}s` : null, item.aspectRatio, item.mode.toUpperCase()].filter(Boolean).join(' · ');
    console.log(`[${item.id}] ${item.title}`);
    console.log(`  ${specs} | ${item.chars} chars | ${item.author}`);
    if (item.summary) console.log(`  ${item.summary}`);
    console.log(`  Prompt file: prompts/${item.id}.txt | Category: ${item.categoryAnchor}\n`);
  }
}

function cmdGet(args) {
  const id = args.find((a) => !a.startsWith('-'));
  const opts = parseFlags(args);
  if (!id) {
    console.error('Error: missing <id>. Example: node scripts/search.mjs get 2131720079981310390 --raw');
    process.exit(1);
  }
  const txtPath = path.join(repoRoot, 'prompts', `${id}.txt`);
  const jsonPath = path.join(repoRoot, 'data', 'prompts', `${id}.json`);
  if (!fs.existsSync(jsonPath)) {
    console.error(`Error: prompt ID "${id}" not found.`);
    process.exit(1);
  }
  if (opts.raw) {
    process.stdout.write(fs.readFileSync(txtPath, 'utf8'));
    return;
  }
  const record = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  if (opts.json) {
    console.log(JSON.stringify(record, null, 2));
    return;
  }
  console.log(`# ${record.title} (${record.id})`);
  console.log(`Style: ${record.style} | Lang: ${record.lang} | Mode: ${record.generation.mode} | Duration: ${record.generation.durationSec}s | Aspect: ${record.generation.aspectRatio}`);
  console.log(`Author: ${record.author.name} (${record.author.url}) | Source: ${record.sourceUrl}`);
  console.log(`Video: ${record.media.videoCdnUrl}\n`);
  console.log(record.prompt);
}

function cmdStyles(args) {
  const opts = parseFlags(args);
  const categories = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data', 'categories.json'), 'utf8'));
  if (opts.json) {
    console.log(JSON.stringify(categories.map((c) => ({ slug: c.slug, style: c.style, zh: c.names.zh, count: c.count })), null, 2));
    return;
  }
  for (const c of categories) {
    console.log(`${c.slug.padEnd(24)} ${String(c.count).padStart(3)}  ${c.style} (${c.names.zh})`);
  }
}

function cmdRandom(args) {
  const opts = parseFlags(args);
  const idx = loadIndex();
  const pool = opts.style ? idx.items.filter((i) => i.styleSlug === opts.style) : idx.items;
  if (pool.length === 0) {
    console.error('No matching prompts found.');
    process.exit(1);
  }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  cmdGet([pick.id, ...(opts.raw ? ['--raw'] : []), ...(opts.json ? ['--json'] : [])]);
}

const [cmd, ...rest] = process.argv.slice(2);
if (!cmd || cmd === '-h' || cmd === '--help' || cmd === 'help') {
  printHelp();
} else if (cmd === 'search') {
  cmdSearch(rest);
} else if (cmd === 'get') {
  cmdGet(rest);
} else if (cmd === 'styles') {
  cmdStyles(rest);
} else if (cmd === 'random') {
  cmdRandom(rest);
} else {
  // Convenience: treat unknown first token as a search query
  cmdSearch([cmd, ...rest]);
}
