# 🎬 Kling 4.5 Video Prompting Guide

Distilled from **200 source-verified animation prompts** in this repository (median prompt length: **4,102 characters**; **58.5%** run 40–45s+).

---

## 1. Key Shifts When Prompting Kling 4.5

Compared with earlier 5–10 second video models that relied on short tag lists, **Kling 4.5** responds best to **structured director's scripts**:

- **Long-Form Narrative Structure**: 117 of 200 archived works (58.5%) run 40–45 seconds or longer, sustaining character identity across 6–20 cuts. *(A small subset of creator clips exceeding 45s reflect extended/multi-clip author edits.)*
- **Timecoded Shot Lists**: Creators routinely write explicit beat blocks (`CUT01 [00:00-00:03]`, `CUT02 [00:03-00:06]`) specifying framing, camera path, VFX, and transitions.
- **Native Audio & Dialogue Cues**: Spoken lines in quotes (`"..."`), ambient foley, and musical shifts can be directed inline.
- **480p Draft → 1080p Render Workflow**: Validate pacing and motion at 480p first, then render the final take at 1080p.
- **Configure Format in UI**: Set **Duration, Aspect Ratio, and Resolution** in the studio UI (such as [Wizstar AI Video Studio](https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub)) rather than relying solely on text declarations.

---

## 2. The 5-Block Script Blueprint

```text
[1. GLOBAL LOOK & PACING]
45-second 2D anime sakuga sequence, 24fps, 16:9. Hand-drawn cel linework,
warm-vs-cool rim lighting, smear frames on rapid impacts, no subtitles.

[2. CHARACTER & SETTING LOCKS]
Start frame: preserve the opening character design, outfit, and lighting.
Heroine: tied black hair, red scarf, weathered navy coat — identical across every cut.
Setting: rain-slicked shrine rooftop at dusk, swaying paper lanterns.

[3. TIMECODED CUTS]
CUT01 [00:00-00:04] Wide establishing -> fast push-in to her eyes as rain freezes mid-air.
CUT02 [00:04-00:10] Low-angle tracking shot across wet tiles; whip pan on blade impact.
...
CUT12 [00:40-00:45] Slow crane pull-back into calm silhouette as embers fade.

[4. AUDIO & DIALOGUE]
Audio: heavy rain, footsteps on wet stone, crisp steel ring, subtle shamisen swell.
Dialogue (soft whisper): "It ends tonight."

[5. INVARIANTS & CONSTRAINTS]
Keep exact face and costume across all cuts. No on-screen text, no subtitles, no watermarks.
```

---

## 3. High-Leverage Techniques Across 13 Animation Styles

| Technique | Why It Works | Reference Entry in Gallery |
| :--- | :--- | :--- |
| **Start-Frame I2V Anchoring** | Locks face, line thickness, and palette before motion begins | [`Twilight Exorcist Kunoichi`](../categories/2-5d-hybrid.md#p-2131720079981310390) |
| **Explicit Cut Boundaries** | Prevents drift during 45s takes and keeps pacing crisp | [`An Eye for a Hawk`](../categories/2d-anime-cel.md#p-2133264283098362262) |
| **Tactile Medium Cues** | Naming *cel grain, dry-brush gouache, raw Xuan paper, ABS plastic* avoids glossy default CGI | [`Living Song Dynasty Landscape`](../categories/chinese-ink-wash.md#p-2133357152974844198) & [`Flooded Server Cathedral`](../categories/stop-motion-puppets.md#p-2134064397677219878) |
| **Camera Choreography Verbs** | Pair shot scale + motion (*whip pan, 360° orbit, rack focus, crash zoom, handheld shake*) | [`Fast Break`](../categories/pencil-sketch.md#p-2132508645753803132) |
| **Physical Cause-and-Effect** | Specify recoil, dust rings, cloth lag, and splash trajectories after every impact | [`Duchess Fang Races the Sunrise`](../categories/stylized-3d-cgi.md#p-2133161774132101134) |

---

## 4. Open in Wizstar Studio

👉 **[Open Kling 4.5 in Wizstar AI Video Studio](https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub)**
