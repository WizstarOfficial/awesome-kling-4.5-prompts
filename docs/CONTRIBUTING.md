# 🤝 Contributing to Awesome Kling 4.5 Prompts

Thank you for helping grow the most verifiable, creator-attributed **Kling 4.5** video prompt gallery on GitHub!

## 🚀 How to Submit a Prompt

We accept new prompt submissions via **GitHub Issues** (not direct Pull Requests to `README*.md`) so formatting, metadata extraction, and multi-language builds remain 100% consistent.

1. Open the [**Submit a Kling 4.5 Prompt**](../.github/ISSUE_TEMPLATE/submit-prompt.yml) issue form.
2. Fill in the title, primary art style, generation mode (`Image-to-Video` / `Text-to-Video` / `Start + End Keyframes`), duration, one-line summary, **complete verbatim prompt**, and original creator links.
3. Attach your preview MP4 clip (recommended `< 10 MB`) or provide a verified direct video/cover URL.
4. Once reviewed and labeled `approved`, the prompt is added to `data/prompts.json` and our GitHub Action automatically rebuilds all 4 language READMEs and the 13 category galleries.

## ✅ Quality Standards

We accept submissions that are:
- **Authentic & Complete**: Full original prompts from the creator (no reverse-engineered or heavily truncated prompts).
- **Properly Attributed**: Clear link to the original creator profile and source post.
- **Playable & High-Visual-Quality**: Clean, verified Kling 4.5 output without misleading third-party edits.
- **Safe for Work**: No NSFW, hate speech, or infringing content.

## ⚠️ Copyright & Takedown Policy

Every entry in this gallery is collected for educational and research reference under [CC BY 4.0](../LICENSE), with direct credit to the original author. If you are the rights holder and want attribution updated or an entry removed, please open a [**Bug Report / Copyright Takedown**](../.github/ISSUE_TEMPLATE/bug-report.yml) issue and we will act promptly.

## 🛠️ Local Development

Requires **Node.js >= 20** (zero third-party `npm` dependencies required):

```bash
# Re-import from a local Kling 4.5 dataset export
npm run import -- /path/to/Kling-4.5-Animation-Prompts-Original-Posts.json /path/to/media-manifest.json

# Rebuild README*.md (EN/ZH/JA/KO) + all categories/*.md pages
npm run build

# Verify file sizes (<512 KB GitHub limit), broken anchors, and media URLs
npm run verify
```
