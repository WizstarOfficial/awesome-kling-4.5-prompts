# ❓ Frequently Asked Questions (FAQ)

### What is Kling 4.5?
**Kling 4.5** is Kuaishou's AI video generation model designed for long-form storytelling (up to 45s single-pass generation, detailed multi-shot script comprehension, cinema-style camera choreography, and native audio synthesis; see Kuaishou's official Kling documentation for full model specs).

### Where do the 200 prompts come from?
Every entry is collected verbatim from public creator posts and original author replies on X (Twitter) — zero reverse-engineered or AI-rewritten prompts. Every record credits the original author and links directly to the source post.

### Why do a few entries exceed 45 seconds (e.g., 48s or 50s)?
Kling 4.5's single-pass limit is 45 seconds. A small number of archived creator clips run slightly longer (46–50s+) because the author extended or edited multiple takes in the original X post; those entries are explicitly flagged with `isExtendedOver45s: true` in the structured JSON.

### Why are CloudFront preview MP4 clips muted?
All 237 preview MP4 clips are compressed under `5 MB` (muted) alongside `< 200 KB` WebP covers for fast global loading. Open the **Original Post** link on any card to watch with original audio.

### How can AI agents (Claude Code, Cursor, OpenClaw, Codex) query this repository cleanly?
Start with [`llms.txt`](../llms.txt) or [`SKILL.md`](../SKILL.md):
1. Fetch the lightweight [`data/index.json`](../data/index.json) (`~80 KB`) instead of the 1.9 MB `data/prompts.json`.
2. Fetch only the needed prompt(s) on demand from `prompts/{id}.txt` or `data/prompts/{id}.json`, or run `node scripts/search.mjs`.

### What is the license?
See [`DATA_LICENSE.md`](../DATA_LICENSE.md): repository scripts are **MIT** ([`LICENSE`](../LICENSE)), original curated metadata & guides are **CC BY 4.0**, and **original creators retain copyright** over their verbatim prompts and videos.
