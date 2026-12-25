<a href="https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub">
  <img src="assets/hero-banner.jpg" alt="Awesome Kling 4.5 提示词画廊" width="100%" />
</a>

> **Wizstar 官方开源画廊** · [打开 Kling 4.5 工作台](https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub) · [AI Agent 入口 (`llms.txt`)](llms.txt) · [提示词写作指南](docs/KLING_4_5_PROMPTING_GUIDE.md)

# 🎬 Awesome Kling 4.5 提示词画廊

[![Wizstar Official](https://img.shields.io/badge/%E5%AE%98%E6%96%B9%E5%BC%80%E6%BA%90%E4%BB%93%E5%BA%93-Wizstar-7c3aed)](https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub) [![GitHub stars](https://img.shields.io/github/stars/WizstarOfficial/awesome-kling-4.5-prompts?style=social)](https://github.com/WizstarOfficial/awesome-kling-4.5-prompts) [![Prompts](https://img.shields.io/badge/%E6%A0%B8%E9%AA%8C%E6%8F%90%E7%A4%BA%E8%AF%8D-200-6366f1)](#styles) [![License](https://img.shields.io/badge/%E4%BB%A3%E7%A0%81%20%2F%20%E6%96%87%E6%A1%A3-MIT%20%2F%20CC%20BY%204.0-475569)](DATA_LICENSE.md)

Wizstar 官方开源的 200 条原帖核验 Kling 4.5（可灵 4.5）动画视频提示词库，覆盖 13 种画风——同时面向人类创作者与 AI Agent 检索调用。

> 🛡️ **署名与版权说明**：本库所有 Prompt 原文及预览视频均摘录自 X（Twitter）公开帖文，仅作学习与研究参考，原作者保留全部版权。详见 [`DATA_LICENSE.md`](DATA_LICENSE.md)；如需修正署名或申请下架，请提交高优 [**版权/下架 Issue**](https://github.com/WizstarOfficial/awesome-kling-4.5-prompts/issues/new?template=takedown.yml)。

<div align="center">

[![English](https://img.shields.io/badge/English-View-64748b?style=for-the-badge)](README.md) [![简体中文](https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-Current-22c55e?style=for-the-badge)](README_zh.md) [![日本語](https://img.shields.io/badge/%E6%97%A5%E6%9C%AC%E8%AA%9E-View-64748b?style=for-the-badge)](README_ja.md) [![한국어](https://img.shields.io/badge/%ED%95%9C%EA%B5%AD%EC%96%B4-View-64748b?style=for-the-badge)](README_ko.md)

[**🎨 13 大画风**](#styles) · [**🔥 精选 8 例**](#featured) · [**🤖 AI Agent 调用**](#agents) · [**🌐 Wizstar 工作台**](#studio) · [**📊 数据与指南**](#stats) · [**🤝 投稿**](#contribute) · [**📄 许可说明**](#license)

</div>

---

<a id="styles"></a>
## 🎨 按 13 种动画画风浏览（共 200 条）

全部 **200 条经原帖核验的动画提示词** 已整理为 **13 种画风分卷**。点击任意画风即可进入带顶部快速索引的全量列表页。

<table>
  <tr>
    <td align="center" width="25%" valign="top">
      <a href="categories/2d-anime-cel.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133264283098362262.webp" width="210" alt="二维动画 / 赛璐璐" />
      </a><br />
      <a href="categories/2d-anime-cel.md"><b>⚔️ 二维动画 / 赛璐璐</b></a><br />
      <sub><b>103</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/stylized-3d-cgi.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133161774132101134.webp" width="210" alt="风格化三维动画" />
      </a><br />
      <a href="categories/stylized-3d-cgi.md"><b>🧊 风格化三维动画</b></a><br />
      <sub><b>22</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/painterly-illustrated.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132751070543925684.webp" width="210" alt="水彩与绘本动画" />
      </a><br />
      <a href="categories/painterly-illustrated.md"><b>🎨 水彩与绘本动画</b></a><br />
      <sub><b>15</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/retro-cel-vintage.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2135766597512151057.webp" width="210" alt="复古赛璐璐动画" />
      </a><br />
      <a href="categories/retro-cel-vintage.md"><b>📼 复古赛璐璐动画</b></a><br />
      <sub><b>10</b> 条</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="25%" valign="top">
      <a href="categories/2-5d-hybrid.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2131720079981310390.webp" width="210" alt="2.5D 与混合画风" />
      </a><br />
      <a href="categories/2-5d-hybrid.md"><b>✨ 2.5D 与混合画风</b></a><br />
      <sub><b>8</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/pencil-sketch.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133382421525532695.webp" width="210" alt="铅笔与手绘草稿" />
      </a><br />
      <a href="categories/pencil-sketch.md"><b>✏️ 铅笔与手绘草稿</b></a><br />
      <sub><b>8</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/chinese-ink-wash.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132846705657971043.webp" width="210" alt="国风水墨动画" />
      </a><br />
      <a href="categories/chinese-ink-wash.md"><b>🖌️ 国风水墨动画</b></a><br />
      <sub><b>7</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/manga-graphic-novel.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133342568356433974.webp" width="210" alt="漫画与木刻版画" />
      </a><br />
      <a href="categories/manga-graphic-novel.md"><b>📖 漫画与木刻版画</b></a><br />
      <sub><b>7</b> 条</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="25%" valign="top">
      <a href="categories/cartoon-flat.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132268398503772345.webp" width="210" alt="平面卡通动画" />
      </a><br />
      <a href="categories/cartoon-flat.md"><b>💥 平面卡通动画</b></a><br />
      <sub><b>6</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/stop-motion-puppets.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2134273613725667623.webp" width="210" alt="定格与玩偶动画" />
      </a><br />
      <a href="categories/stop-motion-puppets.md"><b>🧱 定格与玩偶动画</b></a><br />
      <sub><b>6</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/motion-graphics.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133677263569007074.webp" width="210" alt="动态图形设计" />
      </a><br />
      <a href="categories/motion-graphics.md"><b>🔷 动态图形设计</b></a><br />
      <sub><b>3</b> 条</sub>
    </td>
    <td align="center" width="25%" valign="top">
      <a href="categories/pixel-voxel.md">
        <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133027400565039483.webp" width="210" alt="像素与体素方块" />
      </a><br />
      <a href="categories/pixel-voxel.md"><b>👾 像素与体素方块</b></a><br />
      <sub><b>3</b> 条</sub>
    </td>
  </tr>
</table>

> 其余收录画风： [🎞️ **半写实电影动画** (2 条)](categories/semi-realistic.md) — 进入画风页 →（欢迎投稿扩充）

<div align="center">

<a href="https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub">
  <img src="https://img.shields.io/badge/%E2%9A%A1%20%E6%89%93%E5%BC%80%20Wizstar%20Kling%204.5%20%E5%B7%A5%E4%BD%9C%E5%8F%B0-7c3aed?style=for-the-badge" alt="⚡ 打开 Wizstar Kling 4.5 工作台" />
</a>
&nbsp;&nbsp;
<a href="https://github.com/WizstarOfficial/awesome-kling-4.5-prompts/issues/new?template=submit-prompt.yml">
  <img src="https://img.shields.io/badge/%F0%9F%8E%AC%20%E6%8A%95%E7%A8%BF%E6%A0%B8%E9%AA%8C%E6%8F%90%E7%A4%BA%E8%AF%8D-0f172a?style=for-the-badge" alt="🎬 投稿核验提示词" />
</a>

<sub>在 Wizstar 工作台上传首帧实测任意脚本 · 或通过 GitHub Issue 分享完整原帖 Prompt</sub>

</div>

---

<a id="featured"></a>
## 🔥 跨画风精选案例（8 例）

> 跨越 8 种画风的代表案例，呈现 Kling 4.5 在多镜头编排、媒介材质与运镜控制上的典型写法。前 4 条配备 `< 500 KB` 自动循环高光动图，点击任意画面即可打开完整 MP4 预览。

<a id="p-2133264283098362262"></a>
### 1. An Eye for a Hawk

`EN` · `2D Anime / Cel Animation` · `48s (续写/拼接)` · `16:9` · `8 段分镜` · `首帧 I2V` · `13,674 字符`

> 剧场版手绘打斗作画：直接用角色设定表作为首帧定调，零配乐纯音效冲击，极致挤压拉伸与高速追逐格斗（原帖成片 48s）。

<div align="center">
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133264283098362262.mp4">
    <img src="assets/previews/2133264283098362262.webp" width="700" alt="An Eye for a Hawk — 剧场版手绘打斗作画：直接用角色设定表作为首帧定调，零配乐纯音效冲击，极致挤压拉伸与高速追逐格斗（原帖成片 48s）。" />
  </a>
</div>

<p align="center">
  <a href="prompts/2133264283098362262.txt"><b>📄 完整 Prompt (.txt)</b></a> ·
  <a href="categories/2d-anime-cel.md#p-2133264283098362262"><b>📂 分卷定位</b></a> ·
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133264283098362262.mp4"><b>▶️ MP4 预览 (4.8 MB)</b></a> ·
  <a href="https://x.com/Skyebrows/status/2133264283098362262"><b>🐦 查看原帖</b></a>
</p>

- **原作者:** [@Skyebrows](https://x.com/Skyebrows) · **发布日期（UTC）:** 2026-12-16 · ❤️ 3,347 · 👁️ 343.4K

---

<a id="p-2132943787391615367"></a>
### 2. Momo Lights the Town

`JA` · `Painterly / Illustrated` · `45s` · `1:1` · `15 段分镜` · `首帧 I2V` · `9,986 字符`

> 45 秒无对白冬日绘本短片：严控“一拍三”手绘节奏（每秒 8 张独立笔触画），干笔厚涂肌理与黄昏到雪夜的细腻光影过渡。

<div align="center">
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132943787391615367.mp4">
    <img src="assets/previews/2132943787391615367.webp" width="700" alt="Momo Lights the Town — 45 秒无对白冬日绘本短片：严控“一拍三”手绘节奏（每秒 8 张独立笔触画），干笔厚涂肌理与黄昏到雪夜的细腻光影过渡。" />
  </a>
</div>

<p align="center">
  <a href="prompts/2132943787391615367.txt"><b>📄 完整 Prompt (.txt)</b></a> ·
  <a href="categories/painterly-illustrated.md#p-2132943787391615367"><b>📂 分卷定位</b></a> ·
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132943787391615367.mp4"><b>▶️ MP4 预览 (4.7 MB)</b></a> ·
  <a href="https://x.com/craftcapitallab/status/2132943787391615367"><b>🐦 查看原帖</b></a>
</p>

- **原作者:** [@craftcapitallab](https://x.com/craftcapitallab) · **发布日期（UTC）:** 2026-12-15 · ❤️ 2,292 · 👁️ 120.8K

---

<a id="p-2132268398503772345"></a>
### 3. The Yellow Jacket and the Bat

`EN` · `Cartoon / Flat Animation` · `45s` · `16:9` · `17 段分镜` · `文生视频` · `JSON 脚本` · `8,420 字符`

> JSON 结构化 45 秒独立卡通脚本：粗犷黑墨勾线 + 100% 纯色平涂，融合极端鱼眼透视畸变与黑白水墨冲击帧。

<div align="center">
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132268398503772345.mp4">
    <img src="assets/previews/2132268398503772345.webp" width="700" alt="The Yellow Jacket and the Bat — JSON 结构化 45 秒独立卡通脚本：粗犷黑墨勾线 + 100% 纯色平涂，融合极端鱼眼透视畸变与黑白水墨冲击帧。" />
  </a>
</div>

<p align="center">
  <a href="prompts/2132268398503772345.txt"><b>📄 完整 Prompt (.txt)</b></a> ·
  <a href="categories/cartoon-flat.md#p-2132268398503772345"><b>📂 分卷定位</b></a> ·
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132268398503772345.mp4"><b>▶️ MP4 预览 (4.7 MB)</b></a> ·
  <a href="https://x.com/IamEmily2050/status/2132268398503772345"><b>🐦 查看原帖</b></a>
</p>

- **原作者:** [@IamEmily2050](https://x.com/IamEmily2050) · **发布日期（UTC）:** 2026-12-14 · ❤️ 457 · 👁️ 28.7K

---

<a id="p-2133357152974844198"></a>
### 4. Living Song Dynasty Landscape

`EN` · `Chinese Ink Wash` · `45s` · `1:1` · `4 段分镜` · `文生视频` · `3,485 字符`

> 宋画水墨一镜到底：严控生宣纸留白与黑白墨色层次，全片仅保留一抹朱砂红油纸伞作为视觉焦点，明确排除 3D 塑料感。

<div align="center">
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133357152974844198.mp4">
    <img src="assets/previews/2133357152974844198.webp" width="700" alt="Living Song Dynasty Landscape — 宋画水墨一镜到底：严控生宣纸留白与黑白墨色层次，全片仅保留一抹朱砂红油纸伞作为视觉焦点，明确排除 3D 塑料感。" />
  </a>
</div>

<p align="center">
  <a href="prompts/2133357152974844198.txt"><b>📄 完整 Prompt (.txt)</b></a> ·
  <a href="categories/chinese-ink-wash.md#p-2133357152974844198"><b>📂 分卷定位</b></a> ·
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133357152974844198.mp4"><b>▶️ MP4 预览 (4.7 MB)</b></a> ·
  <a href="https://x.com/vastxie/status/2133357152974844198"><b>🐦 查看原帖</b></a>
</p>

- **原作者:** [@vastxie](https://x.com/vastxie) · **发布日期（UTC）:** 2026-12-17 · ❤️ 428 · 👁️ 58.5K

---

<a id="p-2131720079981310390"></a>
### 5. Twilight Exorcist Kunoichi

`EN` · `2.5D / Hybrid` · `45s` · `16:9` · `37 段分镜` · `首帧 I2V` · `6,378 字符`

> 18 镜精确时间轴脚本（CUT01–CUT18 覆盖 45 秒）：2.5D 夜幕天台女忍除魔战，动作接剪、甩镜运镜与巨型妖怪高潮一气呵成。

<div align="center">
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2131720079981310390.mp4">
    <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2131720079981310390.webp" width="700" alt="Twilight Exorcist Kunoichi — 18 镜精确时间轴脚本（CUT01–CUT18 覆盖 45 秒）：2.5D 夜幕天台女忍除魔战，动作接剪、甩镜运镜与巨型妖怪高潮一气呵成。" />
  </a>
</div>

<p align="center">
  <a href="prompts/2131720079981310390.txt"><b>📄 完整 Prompt (.txt)</b></a> ·
  <a href="categories/2-5d-hybrid.md#p-2131720079981310390"><b>📂 分卷定位</b></a> ·
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2131720079981310390.mp4"><b>▶️ MP4 预览 (4.9 MB)</b></a> ·
  <a href="https://x.com/towya_aillust/status/2131720079981310390"><b>🐦 查看原帖</b></a>
</p>

- **原作者:** [@towya_aillust](https://x.com/towya_aillust) · **发布日期（UTC）:** 2026-12-12 · ❤️ 249 · 👁️ 10.9K

---

<a id="p-2134064397677219878"></a>
### 6. Flooded Server Cathedral

`EN` · `Stop-Motion / Puppets` · `48s (续写/拼接)` · `16:9` · `18 段分镜` · `首帧 I2V` · `10,961 字符`

> 绿黑色调积木定格恐怖动作短片（BRICK PROTOCOL）：死锁亮面 ABS 塑料人仔比例、半透红砖特效与逐帧定格机械感（原帖成片 48s）。

<div align="center">
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2134064397677219878.mp4">
    <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2134064397677219878.webp" width="700" alt="Flooded Server Cathedral — 绿黑色调积木定格恐怖动作短片（BRICK PROTOCOL）：死锁亮面 ABS 塑料人仔比例、半透红砖特效与逐帧定格机械感（原帖成片 48s）。" />
  </a>
</div>

<p align="center">
  <a href="prompts/2134064397677219878.txt"><b>📄 完整 Prompt (.txt)</b></a> ·
  <a href="categories/stop-motion-puppets.md#p-2134064397677219878"><b>📂 分卷定位</b></a> ·
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2134064397677219878.mp4"><b>▶️ MP4 预览 (4.6 MB)</b></a> ·
  <a href="https://x.com/abulu8/status/2134064397677219878"><b>🐦 查看原帖</b></a>
</p>

- **原作者:** [@abulu8](https://x.com/abulu8) · **发布日期（UTC）:** 2026-12-18 · ❤️ 178 · 👁️ 20.2K

---

<a id="p-2132508645753803132"></a>
### 7. Fast Break

`EN` · `Pencil / Sketch` · `50s (续写/拼接)` · `16:9` · `文生视频` · `3,702 字符`

> 纸面铅笔 + 彩铅高中篮球对决：保留手绘草稿结构线、漫画速度线与炭笔排线，仅用亮橙篮球与红球鞋点睛（原帖成片 50s）。

<div align="center">
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132508645753803132.mp4">
    <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132508645753803132.webp" width="700" alt="Fast Break — 纸面铅笔 + 彩铅高中篮球对决：保留手绘草稿结构线、漫画速度线与炭笔排线，仅用亮橙篮球与红球鞋点睛（原帖成片 50s）。" />
  </a>
</div>

<p align="center">
  <a href="prompts/2132508645753803132.txt"><b>📄 完整 Prompt (.txt)</b></a> ·
  <a href="categories/pencil-sketch.md#p-2132508645753803132"><b>📂 分卷定位</b></a> ·
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2132508645753803132.mp4"><b>▶️ MP4 预览 (4.6 MB)</b></a> ·
  <a href="https://x.com/TechTalkNAVI/status/2132508645753803132"><b>🐦 查看原帖</b></a>
</p>

- **原作者:** [@TechTalkNAVI](https://x.com/TechTalkNAVI) · **发布日期（UTC）:** 2026-12-14 · ❤️ 148 · 👁️ 84.2K

---

<a id="p-2133161774132101134"></a>
### 8. Duchess Fang Races the Sunrise

`EN` · `Stylized 3D / CGI` · `45s` · `16:9` · `51 段分镜` · `首帧 I2V` · `11,746 字符`

> 45 秒切出 50 个硬切镜头：风格化 3D 哥特喜剧，毛绒绒的蝙蝠公爵夫人必须在日出前赶回山谷城堡，却还要全程保持从容优雅。

<div align="center">
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133161774132101134.mp4">
    <img src="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133161774132101134.webp" width="700" alt="Duchess Fang Races the Sunrise — 45 秒切出 50 个硬切镜头：风格化 3D 哥特喜剧，毛绒绒的蝙蝠公爵夫人必须在日出前赶回山谷城堡，却还要全程保持从容优雅。" />
  </a>
</div>

<p align="center">
  <a href="prompts/2133161774132101134.txt"><b>📄 完整 Prompt (.txt)</b></a> ·
  <a href="categories/stylized-3d-cgi.md#p-2133161774132101134"><b>📂 分卷定位</b></a> ·
  <a href="https://d13xwf8k0c9y00.cloudfront.net/officialwebsite/prompts/Kling-4-5/2133161774132101134.mp4"><b>▶️ MP4 预览 (4.7 MB)</b></a> ·
  <a href="https://x.com/maxescu/status/2133161774132101134"><b>🐦 查看原帖</b></a>
</p>

- **原作者:** [@maxescu](https://x.com/maxescu) · **发布日期（UTC）:** 2026-12-16 · ❤️ 133 · 👁️ 6,236

---

<a id="agents"></a>
## 🤖 AI Agent 与开发者调用入口

**切勿**直接把 `1.9 MB` 的完整 `data/prompts.json` 塞进大模型上下文。本仓库为 Claude Code / Cursor / Codex / OpenClaw 与 RAG 管线提供 **两步零截断检索协议**：

| 入口文件 | 体积 | 推荐用途 |
| :--- | :---: | :--- |
| [`llms.txt`](llms.txt) | ~3 KB | Agent 首读入口：完整文件地图、Raw URL 模板与两步调用协议 |
| [`SKILL.md`](SKILL.md) | ~2 KB | 可直接挂载到 Claude Code / OpenClaw / Antigravity 的标准 Skill |
| [`data/index.json`](data/index.json) | ~100 KB | 第一步：按画风、语种、I2V/T2V、标签与摘要快速检索全部 200 条 |
| [`prompts/{id}.txt`](prompts/) | 1–32 KB | 第二步：按 ID 直接拉取单条纯文本 Prompt 原文（浏览器自动换行、零截断） |
| [`data/prompts/{id}.json`](data/prompts/) | 2–35 KB | 第二步（结构化）：单条完整 JSON（含 `generation` 参数与署名信息） |
| [`data/prompts.jsonl`](data/prompts.jsonl) | ~1.8 MB | 按行分隔 NDJSON，适合 `jq`、`grep` 与流式批处理 |
| [`schema/prompt.schema.json`](schema/prompt.schema.json) | ~3 KB | JSON Schema（Draft 2020-12）数据契约 |

### 零依赖本地 CLI（`Node >= 20`）

```bash
# List all 13 art styles
node scripts/search.mjs styles

# Search lightweight index (filters: --style, --lang, --tag, --i2v, --t2v, --min-duration, --json)
node scripts/search.mjs search "ink wash" --lang en --limit 5 --json

# Fetch exact verbatim prompt text by ID (ready to pipe or copy)
node scripts/search.mjs get 2131720079981310390 --raw
```

---

<a id="studio"></a>
## 🌐 在 Wizstar 工作台体验 Kling 4.5

<div align="center">

<a href="https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub">
  <img src="assets/wizstar-studio-zh.jpg" alt="Wizstar Kling 4.5 AI Video Studio interface" width="88%" />
</a>

### [**👉 打开 Wizstar Kling 4.5 图生视频工作台 →**](https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub)

</div>

- 🖼️ **首帧图生视频定调（I2V）** — 上传首帧参考图锁定角色外观、线稿风格与色彩基调后再生成动态。
- ⚡ **480p 草稿 → 1080p 成片流程** — 先用 480p 快速验证分镜与运镜，满意后再渲染 1080p 终版。
- ⏱️ **最长 45 秒单次直出 + 原生音频** — 直接执行结构化多镜头脚本，同步生成音效与对白。
- 🎬 **多模型一体化工作台** — 在同一工作空间内灵活调用 Kling 4.5、Wizstar R1 等视频与数字人能力。

---

<a id="stats"></a>
## 📊 数据集概览与写作指南

<div align="center">

| 统计维度 | 数值 |
| :--- | :--- |
| 📝 原帖核验完整 Prompt | **200** |
| 🎨 动画画风分类 | **13** |
| 🎬 CloudFront 核验预览视频 | **237** (CloudFront CDN · HEAD/GET 200) |
| ⏱️ 40–45 秒及以上长片 | **117 / 200 (58.5%)** |
| 📐 Prompt 长度中位数 | **4,102 字符** |
| 🌍 原文语种分布 | `en` (137) · `zh` (51) · `ja` (12) |
| 📅 数据采集日期（UTC） | **2026-12-24 UTC** |

</div>

- **预览视频说明**：237 条 CloudFront 预览 MP4 均压缩至 `5 MB` 以内（无音轨）并配 `< 200 KB` WebP 首帧封面以保障加载速度；如需收听原声，请点击卡片上的 **查看原帖**。
- **时长口径说明**：Kling 4.5 单次生成上限为 45 秒；库内有 9 条原帖成片超过 45 秒（如 48s–50s），属于作者续写或多段拼接成片（JSON 中已以 `isExtendedOver45s: true` 明确标注）。
- **进阶阅读**：查看基于 200 条实测作品整理的 [**Kling 4.5 提示词写作指南**](docs/KLING_4_5_PROMPTING_GUIDE.md) 与 [**常见问题 FAQ**](docs/FAQ.md)。

---

<a id="contribute"></a>
## 🤝 投稿与下架流程

欢迎通过 GitHub Issue 分享完整可核验的 Kling 4.5 提示词（保留完整原作者署名）：

1. 打开 [**🎬 提交 Kling 4.5 提示词**](https://github.com/WizstarOfficial/awesome-kling-4.5-prompts/issues/new?template=submit-prompt.yml)，按表单填写完整原版 Prompt 与视频链接
2. 维护者审核并合入 `data/prompts.json` 后，GitHub Actions 将自动重建全部多语言 README、`data/index.json`、单条 `.txt/.json` 文件与画风分卷
3. 如需修正署名或申请下架，请直接提交高优 [**🛡️ 版权/下架 Issue**](https://github.com/WizstarOfficial/awesome-kling-4.5-prompts/issues/new?template=takedown.yml)（已从自动关闭规则豁免）

详见 [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) 与 [**预览模式说明**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md)。

---

<a id="license"></a>
## 📄 许可协议与版权边界

- **仓库代码与 CLI 脚本**：[**MIT 协议**](LICENSE)
- **原创整理元数据、摘要与指南**：**CC BY 4.0**（详见 [**DATA_LICENSE.md**](DATA_LICENSE.md)）
- **第三方 Prompt 原文与视频预览**：版权完全归属各自原作者，本仓库不对其进行再授权。

---

<div align="center">

**[⚡ Wizstar Kling 4.5 工作台](https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub)** •
**[🤖 llms.txt](llms.txt)** •
**[📖 写作指南](docs/KLING_4_5_PROMPTING_GUIDE.md)** •
**[🎬 投稿提示词](https://github.com/WizstarOfficial/awesome-kling-4.5-prompts/issues/new?template=submit-prompt.yml)** •
**[🛡️ 版权/下架](https://github.com/WizstarOfficial/awesome-kling-4.5-prompts/issues/new?template=takedown.yml)**

</div>
