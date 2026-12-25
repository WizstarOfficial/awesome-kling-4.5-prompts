# 🤝 Contributing to Awesome Kling 4.5 Prompts

Thank you for helping grow a verifiable, creator-attributed **Kling 4.5** video prompt gallery for both human creators and AI agents!

## 🚀 How to Submit a Prompt

We accept new prompt submissions via **GitHub Issues** so metadata normalization, schema validation, and multi-language builds remain consistent:

1. Open [**🎬 Submit a Kling 4.5 Prompt**](https://github.com/WizstarOfficial/awesome-kling-4.5-prompts/issues/new?template=submit-prompt.yml).
2. Provide the title, primary art style, generation mode (`Image-to-Video` / `Text-to-Video`), duration, one-line summary, **complete verbatim prompt**, and original creator links.
3. Attach your preview MP4 (`< 10 MB`) or paste a verified media URL.
4. Once reviewed and merged into `data/prompts.json` by a maintainer, our GitHub Action (`build-readme.yml`) automatically regenerates all 4 language READMEs, `data/index.json`, per-prompt `.txt`/`.json` files, and the 13 category galleries.

## ✅ Quality Standards

- **Authentic & Verbatim**: Full original prompts from the creator (no reverse-engineered or AI-rewritten prompts).
- **Properly Attributed**: Clear link to the original creator profile and source post.
- **Playable & Verifiable**: Output matches the disclosed Kling 4.5 prompt.
- **Safe for Work**: No NSFW, hate speech, or infringing content.

## 🛡️ Copyright & Takedown Requests

Original creators retain full copyright over their prompts and video outputs (see [`DATA_LICENSE.md`](../DATA_LICENSE.md)). To request an attribution fix or immediate removal, open a priority [**Copyright / Attribution Takedown**](https://github.com/WizstarOfficial/awesome-kling-4.5-prompts/issues/new?template=takedown.yml) issue (tagged `copyright-takedown` and exempt from stale-issue closure).

## 🛠️ Local Development (Zero Dependencies, Node >= 20)

```bash
# Search prompts from the lightweight index
node scripts/search.mjs search "ink wash" --limit 5

# Rebuild READMEs, data/index.json, split prompt files, and category galleries
npm run build

# Run full integrity, schema, anchor, and file-size verification
npm run verify
```
