# 🎬 Featured Video Preview Modes (Auto-Play WebP & Native GitHub Player)

This repository supports **both** video preview modes for the 8 Featured Masterpieces via [`data/featured-videos.json`](../data/featured-videos.json):

| Mode | Auto-Plays on Scroll? | Controls & Fullscreen | Status |
| :--- | :---: | :---: | :--- |
| **Animated WebP Highlight (`animatedPreviewUrl`)** | ✅ **Yes (loops automatically)** | Click image to open full 45s HD MP4 | ✅ **Active right now (`assets/previews/*.webp`, ~400 KB each)** |
| **GitHub Native Video (`githubVideoUrl`)** | ❌ No (click Play required) | ✅ Built-in scrub bar & fullscreen | Optional upgrade (takes 30s after pushing) |

---

## Regenerating Auto-Play Animated WebPs (macOS)

Our zero-dependency pipeline uses macOS native `AVFoundation` (`scripts/extract_frames.m`) + `img2webp` to extract a **3-beat 4.5-second highlight montage** (early / mid / climax) from each Featured 45s MP4 and encode it into a lightweight looping Animated WebP (`< 1 MB`):

```bash
npm run previews -- /path/to/your/Kling-4.5/videos
npm run all
```

---

## Optional: Switching to Inline GitHub Native Video Players

If you prefer clickable HD inline HTML5 players (with timeline scrubbing) instead of auto-playing highlight loops on any Featured entry:

1. Open any new (or draft) **Issue** in `https://github.com/WizstarOfficial/awesome-kling-4.5-prompts`.
2. Drag and drop any of the 8 `< 5 MB` Featured MP4 clips into the Issue comment box to generate `https://github.com/user-attachments/assets/...` URLs.
3. Paste those URLs into `githubVideoUrl` in [`data/featured-videos.json`](../data/featured-videos.json) (when set, `githubVideoUrl` takes priority over `animatedPreviewUrl`).
4. Run `npm run all` and commit.
