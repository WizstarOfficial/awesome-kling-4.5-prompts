export const I18N = {
  en: {
    title: 'Awesome Kling 4.5 Prompts',
    subtitle:
      'Official Kling 4.5 Prompt Gallery by **Wizstar** — 200+ creator-verified animation video prompts across 13 art styles, featuring 45s multi-shot scripts, camera choreography, and native audio cues.',
    promoBar:
      '🎬 **Official Wizstar Open-Source Gallery** — Copy any prompt below and launch [**Wizstar AI Video Studio**]({workbenchUrl}) with your start frame to generate 45s multi-shot animations · 📖 Read the [**Kling 4.5 Prompting Guide**](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**Attribution & Copyright Notice**: Every prompt in this gallery is collected verbatim from public creator posts and author replies on X (Twitter) strictly for educational reference, with direct creator credit. If you are a rights holder and request attribution updates or removal, please [open a priority takedown issue]({takedownUrl}) and we will resolve it promptly.',
    badges: {
      officialLabel: 'Official Repo',
      officialValue: 'Wizstar',
      prompts: 'Prompts',
      styles: 'Art Styles',
      prsLabel: 'Submissions',
      prsValue: 'Welcome',
    },
    sections: {
      studio: 'Try Kling 4.5 in Wizstar Studio',
      styles: 'Browse by Animation Style',
      toc: 'Table of Contents',
      whatIs: 'What is Kling 4.5?',
      stats: 'Gallery Statistics',
      featured: 'Featured Masterpieces',
      curated: 'Curated Picks by Style',
      directory: 'Explore All 200 Prompts',
      contribute: 'How to Contribute',
      license: 'License',
      acknowledgements: 'Acknowledgements',
      starHistory: 'Star History',
    },
    studio: {
      ctaLink: '👉 Launch Kling 4.5 Image-to-Video Workbench on Wizstar →',
      whyHeading: 'Why pair this gallery with **Wizstar AI Video Studio**?',
      colFeature: 'Capability',
      colReadme: 'GitHub README',
      colStudio: 'Wizstar Kling 4.5 Studio',
      rows: [
        ['🎬 One-Click Generation', 'Copy-paste prompt text only', '**Direct Image-to-Video & Text-to-Video creation**'],
        ['🖼️ Start-Frame Style Lock', 'Static cover reference', '**Upload start frame to lock character & palette**'],
        ['🔊 Audio & Full HD Output', 'Muted `<5 MB` lightweight previews', '**Full 1080p render with native audio & dialogue**'],
        ['⚡ 480p Draft → 1080p Flow', '—', '**Iterate fast at 480p, upscale winners to 1080p**'],
        ['⏱️ 45s Multi-Shot Scripts', 'Read & study shot beats', '**Run up to 45s / 16K-token scripts in one pass**'],
      ],
    },
    styles: {
      intro:
        'All **200 verified animation prompts** are organized across **13 visual styles**. Click any style card below to browse every full prompt and video preview in that collection.',
      promptsUnit: 'prompts',
      viewCollection: 'Browse collection →',
      ctaTitle: '⚡ Ready to Create or Contribute?',
      ctaStudioBadge: '⚡ Try Kling 4.5 on Wizstar Studio',
      ctaSubmitBadge: '🎬 Submit Your Prompt',
      ctaSubtext:
        'Upload a start frame to render 45s multi-shot animations on Wizstar · Or share your verified Kling 4.5 script with full creator credit via GitHub Issue',
    },
    whatIs: {
      intro:
        '**Kling 4.5** is Kuaishou’s next-generation AI video model built for long-form visual storytelling. Analysis of all 200 creator works in this repository highlights five defining breakthroughs:',
      bullets: [
        '⏱️ **Up to 45-Second Single-Pass Narrative** — Over **58%** of clips here run 40–45s+ continuously with coherent character identity across 6–20 cuts.',
        '🧠 **16,000-Token Script Understanding** — Follows structured timecoded shot lists (`CUT01 [00:00-00:03]`), lens changes, VFX, and pacing.',
        '🎥 **Cinema-Grade Camera Choreography** — Executes whip pans, 360° orbits, crash zooms, handheld micro-shakes, and match-on-action cuts cleanly.',
        '🔊 **Native Audio, Foley & Multilingual Dialogue** — Generates synchronized dialogue, ambient atmosphere, and impact foley in a single pass.',
        '🎨 **True Animation Medium Fidelity** — Preserves cel linework, dry-brush watercolor, Xuan rice-paper ink wash, graphite sketch grain, and stop-motion ABS plastic.',
      ],
      guideCta: '📚 **Deep Dive:** Read our empirical [**Kling 4.5 Prompting Guide**](docs/KLING_4_5_PROMPTING_GUIDE.md) & [**FAQ**](docs/FAQ.md).',
      formulaTitle: '🎬 The 5-Block Kling 4.5 Long-Shot Script Formula',
      formulaIntro:
        'Top-performing creator prompts in this gallery (median **4,102 chars**) structure long takes into 5 clear blocks:',
      formulaCode: `[LOOK & PACING]  45s 2D anime sakuga, 24fps, 16:9. Hand-drawn cel lines, dramatic rim light, smear frames.
[LOCK & SETTING] Start frame locks exact character design & outfit. Rain-slicked shrine rooftop at dusk.
[SHOT BEATS]     CUT01 [00:00-00:05] Wide establishing -> fast push-in to her eyes...
                 CUT02 [00:05-00:12] Low-angle lateral tracking shot, whip pan on blade clash...
[AUDIO & SFX]    Heavy rain, wet footsteps, sharp steel ring, subtle shamisen swell.
[CONSTRAINTS]    Keep face & costume identical across every cut. No subtitles, no watermark.`,
    },
    stats: {
      colMetric: 'Metric',
      colValue: 'Count / Detail',
      totalPrompts: 'Verified Verbatim Prompts',
      featured: 'Featured Masterpieces',
      styles: 'Animation Art Styles',
      videos: 'CDN-Verified Video Clips',
      longForm: '40–45s+ Long-Form Works',
      medianLen: 'Median Prompt Length',
      languages: 'Original Prompt Languages',
      lastUpdated: 'Last Updated (UTC)',
      charsUnit: 'chars',
      mutedNote:
        '> 💡 **Preview Video Note**: All 237 CloudFront preview MP4 clips are compressed under `5 MB` (muted) with `< 200 KB` WebP first-frame covers for instant loading. Click **Original Post** on any card to watch with original audio.',
    },
    featured: {
      subtitle:
        '⭐ Hand-picked across **8 distinct animation styles** — showcasing Kling 4.5’s peak performance in 45s multi-shot choreography, medium fidelity, and narrative control.',
    },
    curated: {
      subtitle:
        '🎯 Top community picks from every art style (sorted by engagement). Click any category link to view all 200 prompts without GitHub file-size truncation.',
      viewAllInStyle: '📂 View all {count} {style} prompts →',
    },
    card: {
      watchMp4: '▶️ Watch MP4',
      openStudio: '⚡ Run in Wizstar Kling 4.5',
      originalPost: '🐦 Original Post',
      clickCoverHint: 'Click cover to open MP4 preview',
      extraClips: 'Additional clips in original post',
      expandPrompt: '📝 <b>Expand Full Prompt</b> ({meta} — click copy button inside)',
      promptLabel: '📝 Prompt',
      author: 'Author',
      specs: 'Specs',
      published: 'Published',
      engagement: 'Original Post',
      cuts: 'timed beats',
      chars: 'chars',
      badgeMultiShot: 'Multi-Shot',
      badgeStartFrame: 'I2V Start Frame',
      badgeJson: 'JSON Script',
      badgeAudio: 'Audio Cues',
      badgeFeatured: 'Featured',
    },
    directory: {
      intro:
        'Because Kling 4.5 scripts average **4,000+ characters** (exceeding GitHub’s 512 KB single-README rendering limit if all 200 were flattened onto one page), every single prompt is cleanly indexed across our **13 style gallery pages**:',
      colStyle: 'Animation Style',
      colCount: 'Prompts',
      colLink: 'Full Gallery Page',
      colAction: 'Create Now',
      openPage: 'Browse All →',
      tryStyle: 'Try on Wizstar',
    },
    contribute: {
      intro: 'Have an extraordinary Kling 4.5 prompt with verifiable output? Contributions are welcome via **GitHub Issues**:',
      steps: [
        'Click [**🎬 Submit a Kling 4.5 Prompt**]({submitUrl})',
        'Fill in the style, generation mode, duration, complete verbatim prompt, and creator credit',
        'Drag & drop your preview MP4 (`< 10 MB`) or paste a verified media URL',
        'Once reviewed and tagged `approved`, our GitHub Action automatically updates all READMEs and style galleries',
      ],
      more: 'See [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) and [**Enable Native Video Player Guide**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md).',
    },
    license: 'Curated prompt collections and documentation are licensed under [**CC BY 4.0**](LICENSE). Original video works belong to their respective creators.',
    acknowledgements: [
      '[**Wizstar AI Video Studio**]({workbenchUrl}) — One-click Kling 4.5 Image-to-Video & Text-to-Video workspace',
      'All independent AI animators and creators on X (Twitter) who openly shared their Kling 4.5 scripts',
      'Inspired by the open-source Awesome Prompt Gallery ecosystem',
    ],
    footer: {
      studio: '⚡ Launch Kling 4.5 Studio',
      submit: '🎬 Submit a Prompt',
      guide: '📖 Prompting Guide',
      star: '⭐ Star this Repo',
      autoGenerated: 'Auto-generated from `data/prompts.json` · Last built:',
    },
  },

  zh: {
    title: 'Awesome Kling 4.5 提示词画廊',
    subtitle:
      '**Wizstar 官方开源** Kling 4.5（可灵 4.5）动画提示词画廊——精选 200+ 条经原帖核验的视频脚本，覆盖 13 大核心画风、45 秒多镜头分镜与原生音画提示。',
    promoBar:
      '🎬 **Wizstar 官方开源仓库** — 复制下方任意提示词，直达 [**Wizstar AI 视频工作台**]({workbenchUrl}) 上传首帧即可生成 45 秒多镜头动画 · 📖 阅读 [**Kling 4.5 提示词写作指南**](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**版权与署名声明**：本仓库所有提示词均完整收录自 X（Twitter）公开原帖及作者回复，无反推改写，仅作学习与研究参考，并保留完整原作者署名与出处链接。如您是原作者并希望更新署名或申请下架，请[**提交版权处理 Issue**]({takedownUrl})，我们将第一时间响应。',
    badges: {
      officialLabel: '官方开源仓库',
      officialValue: 'Wizstar',
      prompts: '收录提示词',
      styles: '动画画风',
      prsLabel: '欢迎投稿',
      prsValue: 'Issues',
    },
    sections: {
      studio: '在 Wizstar 工作台一键体验 Kling 4.5',
      styles: '按 13 大动画画风浏览',
      toc: '目录导航',
      whatIs: '什么是 Kling 4.5？',
      stats: '画廊数据统计',
      featured: '镇店精选作品',
      curated: '各画风代表作精选',
      directory: '浏览全部 200 条提示词',
      contribute: '如何投稿与贡献',
      license: '开源协议',
      acknowledgements: '致谢',
      starHistory: 'Star 增长趋势',
    },
    studio: {
      ctaLink: '👉 打开 Wizstar Kling 4.5 图生视频工作台，立即复现同款效果 →',
      whyHeading: '为什么搭配 **Wizstar AI 视频工作台** 使用本画廊？',
      colFeature: '核心能力',
      colReadme: 'GitHub README',
      colStudio: 'Wizstar Kling 4.5 工作台',
      rows: [
        ['🎬 一键生成视频', '仅浏览与复制 Prompt 文本', '**直连 Kling 4.5 图生视频 / 文生视频一键出片**'],
        ['🖼️ 首帧定调锁定画风', '静态首帧封面参考', '**上传首帧参考图，稳锁角色一致性与画风色调**'],
        ['🔊 高清成片与原生音画', '`<5 MB` 轻量静音预览片', '**1080p 高清成片 + 原生音效与多语言对白**'],
        ['⚡ 480p 草稿 → 1080p 精修', '—', '**低成本 480p 测分镜，满意后一键升格 1080p**'],
        ['⏱️ 45 秒超长脚本执行', '学习分镜结构与运镜', '**单次直出 45 秒 / 最高 16K Token 长脚本**'],
      ],
    },
    styles: {
      intro:
        '全部 **200 条完整核验动画提示词** 已按 **13 大画风分类** 整理完毕。点击下方任意画风卡片，即可进入对应分卷浏览该画风的全部 Prompt 与视频预览。',
      promptsUnit: '条作品',
      viewCollection: '查看全部 →',
      ctaTitle: '⚡ 立即上手创作或投稿作品',
      ctaStudioBadge: '⚡ 去 Wizstar 工作台一键生成',
      ctaSubmitBadge: '🎬 提交你的 Kling 4.5 提示词',
      ctaSubtext:
        '前往 Wizstar 上传首帧直出 45 秒多镜头动画 · 或通过 GitHub Issue 分享你的实测脚本（保留完整原作者署名）',
    },
    whatIs: {
      intro:
        '**Kling 4.5（可灵 4.5）** 是快手推出的新一代长叙事 AI 视频大模型。通过对本库 200 条创作者实测作品的系统统计，其 5 大标志性突破在于：',
      bullets: [
        '⏱️ **单次直出最长 45 秒完整叙事** — 本库超过 **58%** 的作品为 40–45 秒以上长片，跨越 6–20 个镜头仍保持角色与场景一致。',
        '🧠 **最高 16,000 Token 长脚本理解** — 精准响应带时间轴的分镜脚本（如 `CUT01 [00:00-00:03]`）、景别切换、特效与节奏控制。',
        '🎥 **电影级运镜编排** — 丝滑执行甩镜（Whip Pan）、360° 环绕、推拉变焦、手持震动与动作接剪（Match-on-Action）。',
        '🔊 **原生音画同步与多语言对白** — 同步生成口型贴合的对白、环境氛围音、动作拟音与情绪配乐。',
        '🎨 **极致的动画媒介材质还原** — 精准驾驭手绘赛璐璐、干笔水彩、宋画宣纸水墨留白、铅笔原画稿与乐高定格塑料质感。',
      ],
      guideCta: '📚 **进阶必读：** 查看基于 200 条真机作品总结的 [**Kling 4.5 提示词写作指南**](docs/KLING_4_5_PROMPTING_GUIDE.md) 与 [**常见问题 FAQ**](docs/FAQ.md)。',
      formulaTitle: '🎬 Kling 4.5 长镜头 5 段式黄金脚本模板',
      formulaIntro:
        '本库爆款作品（Prompt 中位长度 **4,102 字符**）普遍采用以下 5 段式结构：',
      formulaCode: `【画风与节奏】  45秒高燃2D日系作画，24fps，16:9。手绘赛璐璐线条，冷暖逆光边缘光，高速残影帧。
【角色与场景锁】首帧严格锁定角色造型与服装。雨夜微暗的东京神社天台，摇曳的纸灯笼。
【时间轴分镜】  CUT01 [00:00-00:05] 远景定场 → 急速推进至角色眼部特写…
                CUT02 [00:05-00:12] 低角度横向跟拍，刀刃交锋瞬间甩镜切换…
【音效与对白】  暴雨声、湿滑石板脚步声、金属清脆交击、低沉三味线渐起。
【铁律约束】    全程保持面容与服饰一致，无字幕、无画面文字、无水印。`,
    },
    stats: {
      colMetric: '统计维度',
      colValue: '数值 / 说明',
      totalPrompts: '核验完整原帖 Prompt',
      featured: '镇店精选作品',
      styles: '覆盖动画画风分类',
      videos: 'CDN 核验视频资产',
      longForm: '40–45 秒以上长片占比',
      medianLen: 'Prompt 中位长度',
      languages: '原始 Prompt 语种分布',
      lastUpdated: '最近更新（UTC）',
      charsUnit: '字符',
      mutedNote:
        '> 💡 **视频预览说明**：本库 237 条 CloudFront 预览视频均已压缩至 `5 MB` 以内（无音轨轻量版）并配 `< 200 KB` 首帧 WebP 封面，确保全球秒开；如需试听原帖音画效果，请点击卡片上的 **查看原帖**。',
    },
    featured: {
      subtitle:
        '⭐ 跨越 **8 种迥异画风** 精挑细选的镇店标杆——集中展现 Kling 4.5 在 45 秒多镜作画、媒介材质还原与镜头调度上的天花板表现。',
    },
    curated: {
      subtitle:
        '🎯 从全部 13 个动画画风中按社区热度精选代表作；点击每个画风底部的链接即可查看该分类全部 Prompt，彻底规避 GitHub 单页截断。',
      viewAllInStyle: '📂 查看「{style}」全部 {count} 条提示词 →',
    },
    card: {
      watchMp4: '▶️ 播放 MP4 预览',
      openStudio: '⚡ 去 Wizstar 一键复现',
      originalPost: '🐦 查看 X 原帖',
      clickCoverHint: '点击封面图直接播放 MP4 预览',
      extraClips: '原帖附加视频片段',
      expandPrompt: '📝 <b>展开完整 Prompt</b>（{meta} · 展开后右上角一键复制）',
      promptLabel: '📝 完整 Prompt',
      author: '原作者',
      specs: '视频规格',
      published: '发布时间',
      engagement: '原帖互动',
      cuts: '段分镜',
      chars: '字符',
      badgeMultiShot: '多镜头分镜',
      badgeStartFrame: '首帧图生视频',
      badgeJson: 'JSON脚本',
      badgeAudio: '含音效提示',
      badgeFeatured: '镇店精选',
    },
    directory: {
      intro:
        '由于 Kling 4.5 分镜脚本中位长度超过 **4,000 字符**，200 条全量堆在首页会突破 GitHub 单文件 512 KB 渲染上限导致截断。因此我们将全量 200 条清晰拆分为 **13 个画风分卷页**（大类自动分页，零截断）：',
      colStyle: '动画画风分类',
      colCount: '收录条数',
      colLink: '全量分卷页',
      colAction: '立即创作',
      openPage: '浏览全部 →',
      tryStyle: '去 Wizstar 生成',
    },
    contribute: {
      intro: '如果你有高质量的 Kling 4.5 实测视频与完整原版 Prompt，欢迎通过 **GitHub Issue** 投稿：',
      steps: [
        '点击 [**🎬 提交 Kling 4.5 提示词**]({submitUrl})',
        '按表单填写画风分类、生成模式、时长、完整原版 Prompt 与原作者信息',
        '直接拖入预览 MP4（建议 `< 10 MB`）或填写可访问的视频/封面链接',
        '审核通过并打上 `approved` 标签后，GitHub Action 将自动重新生成多语言 README 与画风分卷',
      ],
      more: '详细规范请查看 [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) 与 [**开启 GitHub 原生视频播放器指南**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md)。',
    },
    license: '本仓库整理的提示词结构与文档采用 [**CC BY 4.0**](LICENSE) 协议共享；原视频及角色版权归各自原作者所有。',
    acknowledgements: [
      '[**Wizstar AI 视频工作台**]({workbenchUrl}) — 一键体验 Kling 4.5 图生视频与长分镜创作',
      '所有在 X（Twitter）公开分享 Kling 4.5 完整脚本的全球动画创作者',
      '致敬开源 Awesome Prompt Gallery 社区生态',
    ],
    footer: {
      studio: '⚡ 打开 Wizstar Kling 4.5 工作台',
      submit: '🎬 投稿提示词',
      guide: '📖 写作指南',
      star: '⭐ 给仓库点 Star',
      autoGenerated: '由 `data/prompts.json` 自动构建 · 最近生成时间：',
    },
  },

  ja: {
    title: 'Awesome Kling 4.5 プロンプト集',
    subtitle:
      '**Wizstar 公式オープンソース** Kling 4.5 アニメーション動画プロンプト集——13のアートスタイル・200+件の検証済み45秒マルチショット脚本とカメラ演出を収録。',
    promoBar:
      '🎬 **Wizstar 公式リポジトリ** — 気になるプロンプトをコピーして [**Wizstar AI動画スタジオ**]({workbenchUrl}) で45秒アニメを生成 · 📖 [**プロンプト作成ガイド**](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**著作権・クレジット表記について**：本リポジトリの全プロンプトは教育・研究目的で X (Twitter) の公開投稿および作者リプライから原文のまま収集し、原作者リンクを明記しています。修正・削除のご要望は[専用Issue]({takedownUrl})よりご連絡ください。',
    badges: {
      officialLabel: '公式リポジトリ',
      officialValue: 'Wizstar',
      prompts: '収録数',
      styles: 'スタイル',
      prsLabel: '投稿歓迎',
      prsValue: 'Issues',
    },
    sections: {
      studio: 'Wizstar スタジオで Kling 4.5 を試す',
      styles: '13のアニメーションスタイル別ギャラリー',
      toc: '目次',
      whatIs: 'Kling 4.5 とは？',
      stats: 'ギャラリー統計',
      featured: '厳選ピックアップ作品',
      curated: 'スタイル別おすすめ作品',
      directory: '全200件のプロンプト一覧',
      contribute: 'プロンプトの投稿方法',
      license: 'ライセンス',
      acknowledgements: '謝辞',
      starHistory: 'Star 推移',
    },
    studio: {
      ctaLink: '👉 Wizstar Kling 4.5 Image-to-Video ワークベンチを開く →',
      whyHeading: '**Wizstar AI 動画スタジオ**と組み合わせるメリット',
      colFeature: '機能',
      colReadme: 'GitHub README',
      colStudio: 'Wizstar Kling 4.5 スタジオ',
      rows: [
        ['🎬 ワンクリック生成', 'プロンプトの閲覧・コピーのみ', '**Image-to-Video / Text-to-Video を即生成**'],
        ['🖼️ 開始フレーム固定', '静止カバー画像のみ', '**開始画像をアップしてキャラと画風を固定**'],
        ['🔊 フルHD＆音声付き出力', '無音・5MB未満の軽量プレビュー', '**1080p高画質＋ネイティブ音声・効果音生成**'],
        ['⚡ 480p下書き→1080p本番', '—', '**480pで素早く検証し、決定稿を1080p化**'],
        ['⏱️ 45秒長尺マルチショット', 'カット割りの研究', '**最大45秒・16Kトークン脚本を一括生成**'],
      ],
    },
    styles: {
      intro:
        '検証済み **200件のアニメーション動画プロンプト** を **13スタイル** に分類。カードをクリックすると各スタイルの全作品ページへ移動します。',
      promptsUnit: '件',
      viewCollection: 'すべて見る →',
      ctaTitle: '⚡ 今すぐ生成する・作品を投稿する',
      ctaStudioBadge: '⚡ Wizstar で Kling 4.5 を試す',
      ctaSubmitBadge: '🎬 プロンプトを投稿する',
      ctaSubtext:
        'Wizstar で開始フレームから45秒アニメをワンクリック生成 · または GitHub Issue から検証済み脚本をクレジット付きで共有',
    },
    whatIs: {
      intro:
        '**Kling 4.5** は長尺ストーリーテリングに特化した次世代AI動画生成モデルです。本リポジトリ200作品の分析から見える主な強み：',
      bullets: [
        '⏱️ **最大45秒の一括生成** — 収録作品の **58%以上** が40〜45秒超。複数カットでもキャラクターの一貫性を維持します。',
        '🧠 **最大16,000トークンの脚本理解** — `CUT01 [00:00-00:03]` 形式のタイムコード指定や演出意図を正確に再現。',
        '🎥 **映画的なカメラワーク制御** — ウィップパン、360度軌道、クラッシュズーム、アクション繋ぎを滑らかに描写。',
        '🔊 **ネイティブ音声・SE・多言語セリフ** — 環境音・打撃音・自然なリップシンク対話を同時生成。',
        '🎨 **多彩な作画メディア再現** — セル作画、水彩絵本、水墨画、鉛筆原画、ブロック・ストップモーションまで自在に表現。',
      ],
      guideCta: '📚 **詳しく学ぶ：** [**Kling 4.5 プロンプト設計ガイド**](docs/KLING_4_5_PROMPTING_GUIDE.md) ・ [**FAQ**](docs/FAQ.md)',
      formulaTitle: '🎬 Kling 4.5 長尺5ブロック脚本テンプレート',
      formulaIntro: '人気作品（中央値 **4,102文字**）で共通する5ブロック構成：',
      formulaCode: `[画風・テンポ]  45秒の2Dアニメ作画、24fps、16:9。繊細なセル線画、強いリムライト、高速アクション。
[固定設定]      開始フレームのキャラ造形・衣装を厳密に維持。雨上がりの夜の神社屋上。
[カット割り]    CUT01 [00:00-00:05] 引きの全景 → 瞳へ高速プッシュイン…
                CUT02 [00:05-00:12] ローアングル追従、剣戟の衝撃でウィップパン…
[音響・SE]      雨音、濡れた石畳の足音、鋭い金属音、静かな三味線。
[制約]          全カットで顔と衣装を統一。字幕・テキスト・透かしなし。`,
    },
    stats: {
      colMetric: '指標',
      colValue: '数値 / 内訳',
      totalPrompts: '検証済み原文プロンプト',
      featured: '厳選ピックアップ',
      styles: 'アニメーションスタイル数',
      videos: 'CDN検証済み動画ファイル',
      longForm: '40〜45秒以上の長尺作品',
      medianLen: 'プロンプト文字数中央値',
      languages: '原文プロンプト言語',
      lastUpdated: '最終更新 (UTC)',
      charsUnit: '文字',
      mutedNote:
        '> 💡 **プレビュー動画について**：高速表示のため、237本のCloudFrontプレビューMP4は `5 MB` 未満（無音）に圧縮しています。音声付きのオリジナルは各カードの **元投稿を見る** からご確認ください。',
    },
    featured: {
      subtitle: '⭐ **8つの異なるスタイル** から厳選した代表作。Kling 4.5 の作画力・構成力・メディア再現力の到達点を体感できます。',
    },
    curated: {
      subtitle: '🎯 全13スタイルから注目作品をピックアップ。各スタイル末尾のリンクから全200件を途切れなく閲覧できます。',
      viewAllInStyle: '📂 「{style}」の全 {count} 件を見る →',
    },
    card: {
      watchMp4: '▶️ MP4プレビュー再生',
      openStudio: '⚡ Wizstar で生成する',
      originalPost: '🐦 元投稿 (X)',
      clickCoverHint: 'サムネイルクリックでMP4プレビューを開く',
      extraClips: '元投稿の追加クリップ',
      expandPrompt: '📝 <b>完全版プロンプトを開く</b>（{meta}・右上でワンクリックコピー）',
      promptLabel: '📝 プロンプト',
      author: '作者',
      specs: '仕様',
      published: '公開日',
      engagement: '反応',
      cuts: 'カット指定',
      chars: '文字',
      badgeMultiShot: 'マルチショット',
      badgeStartFrame: '開始画像I2V',
      badgeJson: 'JSON脚本',
      badgeAudio: '音響指示あり',
      badgeFeatured: '厳選',
    },
    directory: {
      intro: 'Kling 4.5 の脚本は平均4,000文字超と長文なため、GitHubの512KB制限で途切れないよう全200件を **13のスタイル別ページ** に分割収録しています：',
      colStyle: 'アニメーションスタイル',
      colCount: '件数',
      colLink: '全件ページ',
      colAction: '生成する',
      openPage: '一覧を開く →',
      tryStyle: 'Wizstar で試す',
    },
    contribute: {
      intro: '優れた Kling 4.5 作品と完全版プロンプトをお持ちの方は、**GitHub Issue** からご投稿ください：',
      steps: [
        '[**🎬 プロンプトを投稿する**]({submitUrl}) を開く',
        'スタイル・生成モード・尺・原文プロンプト・原作者情報を入力',
        'プレビューMP4（`10 MB` 未満推奨）をドロップまたはURLを記載',
        '承認（`approved` ラベル付与）後、GitHub Actions が自動で全言語READMEを更新します',
      ],
      more: '詳細は [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) および [**ネイティブ動画プレイヤー設定ガイド**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md) をご覧ください。',
    },
    license: '収録プロンプト構成およびドキュメントは [**CC BY 4.0**](LICENSE) ライセンスで公開しています。動画作品の権利は各原作者に帰属します。',
    acknowledgements: [
      '[**Wizstar AI 動画スタジオ**]({workbenchUrl}) — Kling 4.5 ワンクリック生成ワークベンチ',
      'X (Twitter) 上で素晴らしい Kling 4.5 プロンプトを共有してくださった全クリエイターの皆様',
      'オープンソース Awesome Prompt Gallery コミュニティ',
    ],
    footer: {
      studio: '⚡ Wizstar Kling 4.5 を開く',
      submit: '🎬 プロンプト投稿',
      guide: '📖 作成ガイド',
      star: '⭐ Star を付ける',
      autoGenerated: '`data/prompts.json` から自動生成 · 最終ビルド：',
    },
  },

  ko: {
    title: 'Awesome Kling 4.5 프롬프트 갤러리',
    subtitle:
      '**Wizstar 공식 오픈소스** Kling 4.5 애니메이션 프롬프트 갤러리 — 13가지 아트 스타일, 200+개의 검증된 45초 멀티샷 스크립트와 카메라 연출 수록.',
    promoBar:
      '🎬 **Wizstar 공식 저장소** — 아래 프롬프트를 복사해 [**Wizstar AI 비디오 스튜디오**]({workbenchUrl})에서 첫 프레임과 함께 45초 애니메이션을 생성해 보세요 · 📖 [**프롬프팅 가이드**](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**저작권 및 출처 안내**: 본 저장소의 모든 프롬프트는 교육 및 연구 목적으로 X(Twitter) 공개 게시물 및 원작자 답글에서 원문 그대로 수집되었으며 원작자 출처를 명시합니다. 수정 또는 삭제 요청은 [전용 Issue]({takedownUrl})로 남겨주시면 신속히 처리합니다.',
    badges: {
      officialLabel: '공식 저장소',
      officialValue: 'Wizstar',
      prompts: '프롬프트',
      styles: '아트 스타일',
      prsLabel: '제보 환영',
      prsValue: 'Issues',
    },
    sections: {
      studio: 'Wizstar 스튜디오에서 Kling 4.5 체험하기',
      styles: '13가지 애니메이션 스타일별 탐색',
      toc: '목차',
      whatIs: 'Kling 4.5란 무엇인가요?',
      stats: '갤러리 통계',
      featured: '대표 엄선작 (Featured)',
      curated: '스타일별 추천 프롬프트',
      directory: '전체 200개 프롬프트 탐색',
      contribute: '기여 및 제보 방법',
      license: '라이선스',
      acknowledgements: '감사의 말',
      starHistory: 'Star 히스토리',
    },
    studio: {
      ctaLink: '👉 Wizstar Kling 4.5 이미지-투-비디오 워크벤치 열기 →',
      whyHeading: '왜 **Wizstar AI 비디오 스튜디오**와 함께 써야 할까요?',
      colFeature: '기능',
      colReadme: 'GitHub README',
      colStudio: 'Wizstar Kling 4.5 스튜디오',
      rows: [
        ['🎬 원클릭 영상 생성', '프롬프트 텍스트 열람·복사', '**Image-to-Video / Text-to-Video 즉시 생성**'],
        ['🖼️ 첫 프레임 화풍 고정', '정적 썸네일 참고', '**시작 이미지를 올려 캐릭터와 색감 고정**'],
        ['🔊 1080p 풀HD & 오디오', '`<5 MB` 무음 경량 미리보기', '**1080p 고화질 + 네이티브 사운드·대사**'],
        ['⚡ 480p 초안 → 1080p 완성', '—', '**480p로 빠르게 테스트 후 1080p 업스케일**'],
        ['⏱️ 45초 장편 멀티샷', '컷 구성 학습', '**최대 45초 · 16K 토큰 스크립트 원패스 실행**'],
      ],
    },
    styles: {
      intro:
        '검증된 **200개의 애니메이션 프롬프트**를 **13가지 스타일**로 정리했습니다. 스타일 카드를 클릭하면 해당 스타일의 전체 프롬프트와 영상을 볼 수 있습니다.',
      promptsUnit: '개',
      viewCollection: '전체 보기 →',
      ctaTitle: '⚡ 바로 생성하거나 작품을 제보해 보세요',
      ctaStudioBadge: '⚡ Wizstar 스튜디오에서 실행',
      ctaSubmitBadge: '🎬 Kling 4.5 프롬프트 제보',
      ctaSubtext:
        'Wizstar에서 첫 프레임으로 45초 멀티샷 애니메이션 원클릭 생성 · 또는 GitHub Issue로 검증된 스크립트 공유',
    },
    whatIs: {
      intro:
        '**Kling 4.5**는 장편 스토리텔링에 특화된 차세대 AI 비디오 모델입니다. 본 갤러리 200편 분석으로 확인된 5가지 핵심 강점:',
      bullets: [
        '⏱️ **최대 45초 원패스 장편 생성** — 수록작의 **58% 이상**이 40~45초 이상으로, 다수의 컷 전환에도 캐릭터 일관성을 유지합니다.',
        '🧠 **최대 16,000토큰 스크립트 이해** — `CUT01 [00:00-00:03]` 타임코드 콘티, 렌즈 변화, VFX 지시를 정확히 따릅니다.',
        '🎥 **시네마급 카메라 워크** — 윕 팬, 360도 오빗, 크래시 줌, 액션 매치컷을 자연스럽게 구현합니다.',
        '🔊 **네이티브 오디오 & 다국어 대사** — 환경음, 타격 폴리 효과음, 립싱크 대사를 한 번에 합성합니다.',
        '🎨 **압도적인 작화 매체 재현력** — 셀 애니, 수채화 동화, 송대 수묵화, 연필 스케치, 브릭 스톱모션까지 충실히 구현합니다.',
      ],
      guideCta: '📚 **심화 가이드:** [**Kling 4.5 프롬프팅 가이드**](docs/KLING_4_5_PROMPTING_GUIDE.md) · [**FAQ**](docs/FAQ.md)',
      formulaTitle: '🎬 Kling 4.5 5블록 장편 스크립트 공식',
      formulaIntro: '상위 인기작(중앙값 **4,102자**)이 공통으로 쓰는 5단계 구조:',
      formulaCode: `[화풍 & 템포]   45초 2D 애니 사쿠가, 24fps, 16:9. 핸드드로운 셀 선화, 강한 림 라이트.
[고정 & 배경]   첫 프레임의 캐릭터·의상 완벽 유지. 비 내리는 밤 도쿄 신사 옥상.
[타임코드 컷]   CUT01 [00:00-00:05] 와이드 오프닝 -> 눈동자로 빠른 푸시인…
                CUT02 [00:05-00:12] 로우 앵글 트래킹, 칼날 충돌 시 윕 팬 전환…
[오디오 & SFX]  빗소리, 젖은 돌바닥 발소리, 날카로운 금속음, 잔잔한 샤미센.
[제약 조건]     전 컷 얼굴·의상 동일 유지. 자막·텍스트·워터마크 금지.`,
    },
    stats: {
      colMetric: '항목',
      colValue: '수치 / 세부 정보',
      totalPrompts: '검증된 원문 프롬프트',
      featured: '대표 엄선작',
      styles: '애니메이션 스타일 수',
      videos: 'CDN 검증 비디오 클립',
      longForm: '40~45초+ 장편 비중',
      medianLen: '프롬프트 길이 중앙값',
      languages: '원문 프롬프트 언어',
      lastUpdated: '최근 업데이트 (UTC)',
      charsUnit: '자',
      mutedNote:
        '> 💡 **미리보기 안내**: 빠른 로딩을 위해 237개 CloudFront 미리보기 MP4는 `5 MB` 이하 무음 경량 버전으로 최적화되었습니다. 원본 사운드는 각 카드의 **원본 게시물**에서 확인하세요.',
    },
    featured: {
      subtitle: '⭐ **8가지 서로 다른 스타일**에서 엄선한 대표작 — Kling 4.5의 45초 멀티샷 연출력과 매체 표현의 정점을 보여줍니다.',
    },
    curated: {
      subtitle: '🎯 13개 전체 스타일별 인기 대표작을 모았습니다. 각 섹션 하단 링크로 GitHub 용량 잘림 없이 200편 전체를 탐색할 수 있습니다.',
      viewAllInStyle: '📂 {style} 전체 {count}개 프롬프트 보기 →',
    },
    card: {
      watchMp4: '▶️ MP4 미리보기',
      openStudio: '⚡ Wizstar에서 생성하기',
      originalPost: '🐦 원본 게시물 (X)',
      clickCoverHint: '썸네일을 클릭하면 MP4 미리보기가 열립니다',
      extraClips: '원본 게시물 추가 클립',
      expandPrompt: '📝 <b>전체 프롬프트 펼치기</b> ({meta} · 우측 상단 버튼으로 바로 복사)',
      promptLabel: '📝 프롬프트',
      author: '원작자',
      specs: '사양',
      published: '게시일',
      engagement: '반응',
      cuts: '타임코드 컷',
      chars: '자',
      badgeMultiShot: '멀티샷',
      badgeStartFrame: '첫 프레임 I2V',
      badgeJson: 'JSON 스크립트',
      badgeAudio: '오디오 큐',
      badgeFeatured: '대표작',
    },
    directory: {
      intro: 'Kling 4.5 스크립트는 평균 4,000자 이상으로, GitHub의 512KB 렌더링 제한을 피하기 위해 200개 전체를 **13개 스타일 갤러리 페이지**로 깔끔하게 분리했습니다:',
      colStyle: '애니메이션 스타일',
      colCount: '수록 수',
      colLink: '전체 페이지',
      colAction: '바로 만들기',
      openPage: '전체 보기 →',
      tryStyle: 'Wizstar에서 실행',
    },
    contribute: {
      intro: '검증된 Kling 4.5 영상과 원문 프롬프트를 공유하고 싶으시다면 **GitHub Issue**로 제보해 주세요:',
      steps: [
        '[**🎬 Kling 4.5 프롬프트 제보하기**]({submitUrl}) 클릭',
        '스타일, 생성 모드, 길이, 원문 프롬프트, 원작자 출처 입력',
        '미리보기 MP4(`< 10 MB`)를 첨부하거나 검증된 미디어 URL 입력',
        '검토 후 `approved` 라벨이 붙으면 GitHub Actions가 자동으로 모든 README를 갱신합니다',
      ],
      more: '자세한 내용은 [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) 및 [**네이티브 비디오 플레이어 가이드**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md)를 참고하세요.',
    },
    license: '큐레이션된 프롬프트 구조와 문서는 [**CC BY 4.0**](LICENSE)으로 배포됩니다. 원본 영상의 권리는 각 원작자에게 있습니다.',
    acknowledgements: [
      '[**Wizstar AI 비디오 스튜디오**]({workbenchUrl}) — Kling 4.5 원클릭 영상 생성 워크벤치',
      'X(Twitter)에 완성도 높은 Kling 4.5 스크립트를 공개해 주신 모든 크리에이터분들',
      '오픈소스 Awesome Prompt Gallery 커뮤니티',
    ],
    footer: {
      studio: '⚡ Wizstar Kling 4.5 실행',
      submit: '🎬 프롬프트 제보',
      guide: '📖 프롬프팅 가이드',
      star: '⭐ 저장소 Star 누르기',
      autoGenerated: '`data/prompts.json`에서 자동 생성 · 최근 빌드:',
    },
  },
};
