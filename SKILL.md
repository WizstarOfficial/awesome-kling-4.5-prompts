---
name: awesome-kling-4-5-prompts
description: Search, inspect, and adapt 200 source-verified Kling 4.5 animation video prompts across 13 art styles (45s multi-shot scripts, I2V start-frame choreography, camera moves, and audio cues) from WizstarOfficial/awesome-kling-4.5-prompts without overflowing context.
---

# Awesome Kling 4.5 Prompts Skill

Use this skill when the user wants to find, compare, study, or adapt **Kling 4.5** animation video prompts (2D anime sakuga, Chinese ink wash, painterly storybook, retro cel, 2.5D hybrid, stop-motion, pencil sketch, stylized 3D, etc.).

## Rules for Zero-Overflow Retrieval

1. **Never read `data/prompts.json` directly** (it is ~1.9 MB / 500K+ tokens and will truncate).
2. **Always search `data/index.json` first** (~75 KB for all 200 records) or run the bundled zero-dependency CLI `scripts/search.mjs`.
3. **Fetch only the top 1–3 matching IDs** via `prompts/{id}.txt` (verbatim prompt) or `data/prompts/{id}.json` (structured metadata + generation specs).
4. **Always attribute the original creator** (`author.name` + `sourceUrl`) when quoting or adapting an existing entry.

## Local Workflow (When Repository Is Cloned)

```bash
# List available art styles and counts
node scripts/search.mjs styles

# Filter by keyword, style slug, language (en|zh|ja), mode (i2v|t2v), or minimum duration
node scripts/search.mjs search "rooftop sword" --style 2-5d-hybrid --i2v --limit 5 --json

# Retrieve the exact verbatim prompt text for a chosen ID
node scripts/search.mjs get 2131720079981310390 --raw
```

## Remote Workflow (No Clone Required)

1. Fetch index:
   `https://raw.githubusercontent.com/WizstarOfficial/awesome-kling-4.5-prompts/main/data/index.json`
2. Filter entries in memory by `styleSlug`, `lang`, `mode`, `tags`, `durationSec`, or keywords in `title` / `summary`.
3. Fetch the exact verbatim prompt text:
   `https://raw.githubusercontent.com/WizstarOfficial/awesome-kling-4.5-prompts/main/prompts/{id}.txt`

## Adapting a Retrieved Prompt for Kling 4.5

When helping a user rewrite or adapt a retrieved prompt:
- Follow the 5-block structure documented in `docs/KLING_4_5_PROMPTING_GUIDE.md` (`Look & Pacing` → `Character/Setting Locks` → `Timecoded Cuts` → `Audio & Dialogue` → `Invariants`).
- Remind the user to configure **Duration, Aspect Ratio, and Resolution** in the platform UI (e.g., [Wizstar Kling 4.5 Studio](https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub)) rather than relying solely on prompt text.
- Note whether the reference used `image-to-video` (start-frame anchoring) — original start frames are not redistributed in this repo; suggest generating a matching opening keyframe first when adapting I2V entries.
