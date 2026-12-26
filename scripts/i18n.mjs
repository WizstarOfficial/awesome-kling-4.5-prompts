export const I18N = {
  en: {
    title: 'Awesome Kling 4.5 Prompts',
    subtitle:
      'Official Wizstar open-source collection of 200 source-verified Kling 4.5 animation video prompts across 13 art styles — built for human creators and AI agents.',
    starCallout:
      '⭐ **Find this gallery useful?** Please give this repo a [**Star**]({repoUrl}) (top right) to bookmark all 200+ Kling 4.5 scripts and stay updated on new style drops!',
    starFooter: '### ⭐ If this repo saved you hours of prompting, consider giving it a Star!',
    promoBar:
      '**Official Wizstar Open-Source Gallery** · [Open Kling 4.5 Studio]({workbenchUrl}) · [AI Agent Entry (`llms.txt`)](llms.txt) · [Prompting Guide](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**Attribution & Rights**: All verbatim prompts and video previews are collected from public X (Twitter) posts strictly for educational reference; original creators retain copyright. See [`DATA_LICENSE.md`](DATA_LICENSE.md) or submit a priority [takedown / attribution request]({takedownUrl}).',
    badges: {
      officialLabel: 'Official Repo',
      officialValue: 'Wizstar',
      prompts: 'Prompts',
      licenseLabel: 'Code / Docs',
      licenseValue: 'MIT / CC BY 4.0',
    },
    tocItems: [
      ['🎨 13 Styles', '#styles'],
      ['🔥 Featured 8', '#featured'],
      ['🤖 For AI Agents', '#agents'],
      ['🌐 Wizstar Studio', '#studio'],
      ['📊 Stats & Guide', '#stats'],
      ['🤝 Contribute', '#contribute'],
      ['📄 Licensing', '#license'],
    ],
    sections: {
      styles: 'Browse by Animation Style (200 Prompts)',
      featured: 'Featured Showcase (8 Styles)',
      agents: 'For AI Agents & Developers',
      studio: 'Try Kling 4.5 in Wizstar Studio',
      stats: 'Dataset Overview & Prompting Guide',
      contribute: 'Contributing',
      license: 'Licensing & Attribution',
    },
    styles: {
      intro:
        'All **200 source-verified animation prompts** are organized into **13 visual styles**. Click any style to view every full prompt, quick-jump index, and preview video.',
      promptsUnit: 'prompts',
      moreStyleLabel: 'Also included:',
      moreStyleHint: 'Open style gallery → (submissions welcome)',
      ctaStudio: '⚡ Open Kling 4.5 in Wizstar Studio',
      ctaSubmit: '🎬 Submit a Verified Prompt',
      ctaSubtext: 'Upload a start frame in Wizstar Studio to test any script · Or submit a verified Kling 4.5 prompt via GitHub Issue',
    },
    featured: {
      subtitle:
        'Eight cross-style highlights illustrating Kling 4.5 multi-shot scripts, medium fidelity, and camera choreography. Top 4 feature lightweight (<500 KB) auto-playing highlight loops; click any preview to open the full MP4.',
    },
    agents: {
      intro:
        'Do **not** load the full `1.9 MB` `data/prompts.json` into an LLM context window. Use our **2-step zero-overflow retrieval protocol** designed for Claude Code, Cursor, Codex, OpenClaw, and RAG pipelines:',
      colFile: 'Entrypoint',
      colSize: 'Size',
      colPurpose: 'Recommended Usage',
      rows: [
        ['[`llms.txt`](llms.txt)', '~3 KB', 'Start here — full repository map, raw URL templates & 2-step protocol'],
        ['[`SKILL.md`](SKILL.md)', '~2 KB', 'Drop-in Agent Skill for Claude Code / OpenClaw / Antigravity'],
        ['[`data/index.json`](data/index.json)', '~{indexKB} KB', 'Step 1: Search/filter all 200 records by style, lang, mode, tags & summary'],
        ['[`prompts/{id}.txt`](prompts/)', '1–32 KB', 'Step 2: Fetch exact verbatim prompt text by ID (`raw.githubusercontent.com`)'],
        ['[`data/prompts/{id}.json`](data/prompts/)', '2–35 KB', 'Step 2 (structured): Full single-entry JSON with `generation` specs & attribution'],
        ['[`data/prompts.jsonl`](data/prompts.jsonl)', '~1.8 MB', 'Line-delimited JSON for `jq`, `grep`, and streaming ETL pipelines'],
        ['[`schema/prompt.schema.json`](schema/prompt.schema.json)', '~3 KB', 'JSON Schema (Draft 2020-12) for automated validation'],
      ],
      cliHeading: 'Zero-Dependency Local CLI (`Node >= 20`)',
    },
    studio: {
      ctaLink: '👉 Open Kling 4.5 Image-to-Video Workbench on Wizstar →',
      bullets: [
        '🖼️ **Image-to-Video Start-Frame Anchoring** — Upload a keyframe to lock character design, linework, and palette before generating.',
        '⚡ **480p Draft → 1080p Master Workflow** — Validate camera motion and pacing cheaply at 480p before rendering 1080p.',
        '⏱️ **Up to 45s Single-Pass + Native Audio** — Run structured multi-shot scripts with synchronized audio and dialogue.',
        '🎬 **Multi-Model Creative Workspace** — Switch cleanly between Kling 4.5, Wizstar R1, and other video & avatar tools in one place.',
      ],
    },
    stats: {
      colMetric: 'Metric',
      colValue: 'Value',
      totalPrompts: 'Source-Verified Verbatim Prompts',
      styles: 'Animation Styles',
      videos: 'CloudFront-Verified Preview Clips',
      longForm: '40–45s+ Long-Form Clips',
      medianLen: 'Median Prompt Length',
      languages: 'Original Prompt Languages',
      capturedAt: 'Dataset Captured (UTC)',
      charsUnit: 'chars',
      notes: [
        '**Preview clips**: All 237 archived MP4 previews are compressed under `5 MB` (muted) with `< 200 KB` WebP frame-0 covers for fast loading. Click **Original Post** on any card for original audio.',
        '**Duration note**: Kling 4.5 supports up to 45s single-pass generation; the {extendedCount} archived clips exceeding 45s (e.g., 48s–50s) reflect extended or multi-clip creator edits (`isExtendedOver45s: true` in JSON).',
        '**Deep Dive**: Read the [**Kling 4.5 Prompting Guide**](docs/KLING_4_5_PROMPTING_GUIDE.md) (5-block script blueprint & technique matrix) and [**FAQ**](docs/FAQ.md).',
      ],
    },
    card: {
      promptHeading: '📝 Prompt',
      rawPrompt: '📄 Full Prompt (.txt)',
      inGallery: '📂 In Style Gallery',
      watchMp4: '▶️ MP4 Preview',
      originalPost: '🐦 Original Post',
      openStudio: '⚡ Open in Wizstar Studio',
      author: 'Author',
      published: 'Published (UTC)',
      engagement: 'Original Post',
      cuts: 'cuts',
      chars: 'chars',
      modeI2V: 'I2V Start Frame',
      modeT2V: 'Text-to-Video',
      jsonTag: 'JSON Script',
      extendedTag: 'extended',
    },
    contribute: {
      intro: 'Share verifiable Kling 4.5 prompts with full creator attribution via GitHub Issues:',
      steps: [
        'Open [**🎬 Submit a Kling 4.5 Prompt**]({submitUrl}) and paste the complete verbatim prompt + media link',
        'Once reviewed and merged into `data/prompts.json` by maintainers, GitHub Actions automatically rebuilds all READMEs, `data/index.json`, per-ID `.txt/.json` files, and category galleries',
        'Need an attribution correction or removal? Open a priority [**🛡️ Copyright / Takedown Issue**]({takedownUrl}) (exempt from automatic stale closure)',
      ],
      more: 'See [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) and [**Preview Modes Guide**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md).',
    },
    license:
      '- **Repository Scripts & CLI**: [**MIT License**](LICENSE)\n' +
      '- **Original Curated Metadata, Summaries & Guides**: **CC BY 4.0** (see [**DATA_LICENSE.md**](DATA_LICENSE.md))\n' +
      '- **Third-Party Prompts & Preview Videos**: Copyright remains with the respective original creators; no relicensing is claimed.',
    footer: {
      studio: '⚡ Wizstar Kling 4.5 Studio',
      llms: '🤖 llms.txt',
      guide: '📖 Prompting Guide',
      submit: '🎬 Submit Prompt',
      takedown: '🛡️ Takedown',
    },
  },

  zh: {
    title: 'Awesome Kling 4.5 提示词画廊',
    subtitle:
      'Wizstar 官方开源的 200 条原帖核验 Kling 4.5（可灵 4.5）动画视频提示词库，覆盖 13 种画风——同时面向人类创作者与 AI Agent 检索调用。',
    starCallout:
      '⭐ **如果这个提示词库对你有帮助**，欢迎顺手点亮右上角 [**Star**]({repoUrl}) 收藏全部 200+ 条 Kling 4.5 动画脚本，持续接收新画风更新！',
    starFooter: '### ⭐ 觉得好用？欢迎点个 Star 支持开源维护！',
    promoBar:
      '**Wizstar 官方开源画廊** · [打开 Kling 4.5 工作台]({workbenchUrl}) · [AI Agent 入口 (`llms.txt`)](llms.txt) · [提示词写作指南](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**署名与版权说明**：本库所有 Prompt 原文及预览视频均摘录自 X（Twitter）公开帖文，仅作学习与研究参考，原作者保留全部版权。详见 [`DATA_LICENSE.md`](DATA_LICENSE.md)；如需修正署名或申请下架，请提交高优 [**版权/下架 Issue**]({takedownUrl})。',
    badges: {
      officialLabel: '官方开源仓库',
      officialValue: 'Wizstar',
      prompts: '核验提示词',
      licenseLabel: '代码 / 文档',
      licenseValue: 'MIT / CC BY 4.0',
    },
    tocItems: [
      ['🎨 13 大画风', '#styles'],
      ['🔥 精选 8 例', '#featured'],
      ['🤖 AI Agent 调用', '#agents'],
      ['🌐 Wizstar 工作台', '#studio'],
      ['📊 数据与指南', '#stats'],
      ['🤝 投稿', '#contribute'],
      ['📄 许可说明', '#license'],
    ],
    sections: {
      styles: '按 13 种动画画风浏览（共 200 条）',
      featured: '跨画风精选案例（8 例）',
      agents: 'AI Agent 与开发者调用入口',
      studio: '在 Wizstar 工作台体验 Kling 4.5',
      stats: '数据集概览与写作指南',
      contribute: '投稿与下架流程',
      license: '许可协议与版权边界',
    },
    styles: {
      intro:
        '全部 **200 条经原帖核验的动画提示词** 已整理为 **13 种画风分卷**。点击任意画风即可进入带顶部快速索引的全量列表页。',
      promptsUnit: '条',
      moreStyleLabel: '其余收录画风：',
      moreStyleHint: '进入画风页 →（欢迎投稿扩充）',
      ctaStudio: '⚡ 打开 Wizstar Kling 4.5 工作台',
      ctaSubmit: '🎬 投稿核验提示词',
      ctaSubtext: '在 Wizstar 工作台上传首帧实测任意脚本 · 或通过 GitHub Issue 分享完整原帖 Prompt',
    },
    featured: {
      subtitle:
        '跨越 8 种画风的代表案例，呈现 Kling 4.5 在多镜头编排、媒介材质与运镜控制上的典型写法。前 4 条配备 `< 500 KB` 自动循环高光动图，点击任意画面即可打开完整 MP4 预览。',
    },
    agents: {
      intro:
        '**切勿**直接把 `1.9 MB` 的完整 `data/prompts.json` 塞进大模型上下文。本仓库为 Claude Code / Cursor / Codex / OpenClaw 与 RAG 管线提供 **两步零截断检索协议**：',
      colFile: '入口文件',
      colSize: '体积',
      colPurpose: '推荐用途',
      rows: [
        ['[`llms.txt`](llms.txt)', '~3 KB', 'Agent 首读入口：完整文件地图、Raw URL 模板与两步调用协议'],
        ['[`SKILL.md`](SKILL.md)', '~2 KB', '可直接挂载到 Claude Code / OpenClaw / Antigravity 的标准 Skill'],
        ['[`data/index.json`](data/index.json)', '~{indexKB} KB', '第一步：按画风、语种、I2V/T2V、标签与摘要快速检索全部 200 条'],
        ['[`prompts/{id}.txt`](prompts/)', '1–32 KB', '第二步：按 ID 直接拉取单条纯文本 Prompt 原文（浏览器自动换行、零截断）'],
        ['[`data/prompts/{id}.json`](data/prompts/)', '2–35 KB', '第二步（结构化）：单条完整 JSON（含 `generation` 参数与署名信息）'],
        ['[`data/prompts.jsonl`](data/prompts.jsonl)', '~1.8 MB', '按行分隔 NDJSON，适合 `jq`、`grep` 与流式批处理'],
        ['[`schema/prompt.schema.json`](schema/prompt.schema.json)', '~3 KB', 'JSON Schema（Draft 2020-12）数据契约'],
      ],
      cliHeading: '零依赖本地 CLI（`Node >= 20`）',
    },
    studio: {
      ctaLink: '👉 打开 Wizstar Kling 4.5 图生视频工作台 →',
      bullets: [
        '🖼️ **首帧图生视频定调（I2V）** — 上传首帧参考图锁定角色外观、线稿风格与色彩基调后再生成动态。',
        '⚡ **480p 草稿 → 1080p 成片流程** — 先用 480p 快速验证分镜与运镜，满意后再渲染 1080p 终版。',
        '⏱️ **最长 45 秒单次直出 + 原生音频** — 直接执行结构化多镜头脚本，同步生成音效与对白。',
        '🎬 **多模型一体化工作台** — 在同一工作空间内灵活调用 Kling 4.5、Wizstar R1 等视频与数字人能力。',
      ],
    },
    stats: {
      colMetric: '统计维度',
      colValue: '数值',
      totalPrompts: '原帖核验完整 Prompt',
      styles: '动画画风分类',
      videos: 'CloudFront 核验预览视频',
      longForm: '40–45 秒及以上长片',
      medianLen: 'Prompt 长度中位数',
      languages: '原文语种分布',
      capturedAt: '数据采集日期（UTC）',
      charsUnit: '字符',
      notes: [
        '**预览视频说明**：237 条 CloudFront 预览 MP4 均压缩至 `5 MB` 以内（无音轨）并配 `< 200 KB` WebP 首帧封面以保障加载速度；如需收听原声，请点击卡片上的 **查看原帖**。',
        '**时长口径说明**：Kling 4.5 单次生成上限为 45 秒；库内有 {extendedCount} 条原帖成片超过 45 秒（如 48s–50s），属于作者续写或多段拼接成片（JSON 中已以 `isExtendedOver45s: true` 明确标注）。',
        '**进阶阅读**：查看基于 200 条实测作品整理的 [**Kling 4.5 提示词写作指南**](docs/KLING_4_5_PROMPTING_GUIDE.md) 与 [**常见问题 FAQ**](docs/FAQ.md)。',
      ],
    },
    card: {
      promptHeading: '📝 完整 Prompt（点击右上角一键复制）',
      rawPrompt: '📄 完整 Prompt (.txt)',
      inGallery: '📂 分卷定位',
      watchMp4: '▶️ MP4 预览',
      originalPost: '🐦 查看原帖',
      openStudio: '⚡ 打开 Wizstar 工作台',
      author: '原作者',
      published: '发布日期（UTC）',
      engagement: '原帖互动',
      cuts: '段分镜',
      chars: '字符',
      modeI2V: '首帧 I2V',
      modeT2V: '文生视频',
      jsonTag: 'JSON 脚本',
      extendedTag: '续写/拼接',
    },
    contribute: {
      intro: '欢迎通过 GitHub Issue 分享完整可核验的 Kling 4.5 提示词（保留完整原作者署名）：',
      steps: [
        '打开 [**🎬 提交 Kling 4.5 提示词**]({submitUrl})，按表单填写完整原版 Prompt 与视频链接',
        '维护者审核并合入 `data/prompts.json` 后，GitHub Actions 将自动重建全部多语言 README、`data/index.json`、单条 `.txt/.json` 文件与画风分卷',
        '如需修正署名或申请下架，请直接提交高优 [**🛡️ 版权/下架 Issue**]({takedownUrl})（已从自动关闭规则豁免）',
      ],
      more: '详见 [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) 与 [**预览模式说明**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md)。',
    },
    license:
      '- **仓库代码与 CLI 脚本**：[**MIT 协议**](LICENSE)\n' +
      '- **原创整理元数据、摘要与指南**：**CC BY 4.0**（详见 [**DATA_LICENSE.md**](DATA_LICENSE.md)）\n' +
      '- **第三方 Prompt 原文与视频预览**：版权完全归属各自原作者，本仓库不对其进行再授权。',
    footer: {
      studio: '⚡ Wizstar Kling 4.5 工作台',
      llms: '🤖 llms.txt',
      guide: '📖 写作指南',
      submit: '🎬 投稿提示词',
      takedown: '🛡️ 版权/下架',
    },
  },

  es: {
    title: 'Awesome Kling 4.5 Prompts',
    subtitle:
      'Colección oficial de código abierto de Wizstar con 200 prompts de video animado para Kling 4.5 verificados desde sus publicaciones originales en 13 estilos visuales — diseñada tanto para creadores como para agentes de IA.',
    starCallout:
      '⭐ **¿Te resulta útil esta galería?** Dale una [**Star**]({repoUrl}) al repositorio (arriba a la derecha) para guardar los 200+ guiones de Kling 4.5 y enterarte de las próximas actualizaciones.',
    starFooter: '### ⭐ Si este repositorio te ahorró horas de pruebas, ¡apóyalo con una Star!',
    promoBar:
      '**Galería Oficial Open-Source de Wizstar** · [Abrir Kling 4.5 Studio]({workbenchUrl}) · [Entrada AI Agent (`llms.txt`)](llms.txt) · [Guía de Prompting](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**Atribución y Derechos**: Todos los prompts textuales y vistas previas de video provienen de publicaciones públicas en X (Twitter) con fines estrictamente educativos y de referencia; los creadores originales conservan todos sus derechos. Consulta [`DATA_LICENSE.md`](DATA_LICENSE.md) o envía una [**solicitud prioritaria de retiro / atribución**]({takedownUrl}).',
    badges: {
      officialLabel: 'Repo Oficial',
      officialValue: 'Wizstar',
      prompts: 'Prompts',
      licenseLabel: 'Código / Docs',
      licenseValue: 'MIT / CC BY 4.0',
    },
    tocItems: [
      ['🎨 13 Estilos', '#styles'],
      ['🔥 8 Destacados', '#featured'],
      ['🤖 Para Agentes IA', '#agents'],
      ['🌐 Wizstar Studio', '#studio'],
      ['📊 Datos y Guía', '#stats'],
      ['🤝 Contribuir', '#contribute'],
      ['📄 Licencia', '#license'],
    ],
    sections: {
      styles: 'Explorar por Estilo de Animación (200 Prompts)',
      featured: 'Selección Destacada (8 Estilos)',
      agents: 'Para Agentes de IA y Desarrolladores',
      studio: 'Prueba Kling 4.5 en Wizstar Studio',
      stats: 'Resumen del Dataset y Guía de Prompting',
      contribute: 'Cómo Contribuir',
      license: 'Licencias y Atribución',
    },
    styles: {
      intro:
        'Los **200 prompts de animación verificados** están organizados en **13 estilos visuales**. Haz clic en cualquier estilo para explorar todos los guiones completos, índice rápido y vistas previas en video.',
      promptsUnit: 'prompts',
      moreStyleLabel: 'También incluido:',
      moreStyleHint: 'Abrir galería de estilo → (aportes bienvenidos)',
      ctaStudio: '⚡ Abrir Kling 4.5 en Wizstar Studio',
      ctaSubmit: '🎬 Enviar un Prompt Verificado',
      ctaSubtext: 'Sube un fotograma inicial en Wizstar Studio para probar cualquier guion · O comparte un prompt verificado vía GitHub Issue',
    },
    featured: {
      subtitle:
        'Ocho ejemplos destacados en distintos estilos que muestran guiones multicorte de 45s, fidelidad de medio artístico y dirección de cámara en Kling 4.5. Los 4 primeros incluyen bucles WebP ligeros (<500 KB) con reproducción automática; haz clic en cualquier vista previa para abrir el MP4 completo.',
    },
    agents: {
      intro:
        'No cargues el archivo completo `data/prompts.json` (`1.9 MB`) directamente en la ventana de contexto de un LLM. Usa nuestro **protocolo de consulta en 2 pasos sin desbordamiento** pensado para Claude Code, Cursor, Codex, OpenClaw y pipelines RAG:',
      colFile: 'Archivo de Entrada',
      colSize: 'Tamaño',
      colPurpose: 'Uso Recomendado',
      rows: [
        ['[`llms.txt`](llms.txt)', '~3 KB', 'Empieza aquí — mapa completo del repo, plantillas de URL Raw y protocolo de 2 pasos'],
        ['[`SKILL.md`](SKILL.md)', '~2 KB', 'Agent Skill listo para montar en Claude Code / OpenClaw / Antigravity'],
        ['[`data/index.json`](data/index.json)', '~{indexKB} KB', 'Paso 1: Filtra los 200 registros por estilo, idioma, modo I2V/T2V, etiquetas y resumen'],
        ['[`prompts/{id}.txt`](prompts/)', '1–32 KB', 'Paso 2: Obtén el texto exacto del prompt por ID (`raw.githubusercontent.com`)'],
        ['[`data/prompts/{id}.json`](data/prompts/)', '2–35 KB', 'Paso 2 (estructurado): JSON completo por entrada con parámetros `generation` y atribución'],
        ['[`data/prompts.jsonl`](data/prompts.jsonl)', '~1.8 MB', 'NDJSON línea por línea ideal para `jq`, `grep` y flujos ETL'],
        ['[`schema/prompt.schema.json`](schema/prompt.schema.json)', '~3 KB', 'JSON Schema (Draft 2020-12) para validación automática'],
      ],
      cliHeading: 'CLI Local Sin Dependencias (`Node >= 20`)',
    },
    studio: {
      ctaLink: '👉 Abrir Kling 4.5 Imagen-a-Video en Wizstar Studio →',
      bullets: [
        '🖼️ **Anclaje por Fotograma Inicial (I2V)** — Sube una imagen clave para fijar el diseño del personaje, trazo y paleta antes de animar.',
        '⚡ **Flujo Borrador 480p → Máster 1080p** — Valida ritmo y movimientos de cámara de forma rápida en 480p antes de renderizar en 1080p.',
        '⏱️ **Hasta 45s en una sola pasada + Audio Nativo** — Ejecuta guiones multicorte con efectos de sonido y diálogos sincronizados.',
        '🎬 **Espacio Creativo Multimodelo** — Alterna entre Kling 4.5, Wizstar R1 y otras herramientas de video y avatares en un solo lugar.',
      ],
    },
    stats: {
      colMetric: 'Métrica',
      colValue: 'Valor',
      totalPrompts: 'Prompts Verificados de Origen',
      styles: 'Estilos de Animación',
      videos: 'Clips de Vista Previa en CloudFront',
      longForm: 'Clips Largos de 40–45s+',
      medianLen: 'Longitud Mediana del Prompt',
      languages: 'Idiomas Originales del Prompt',
      capturedAt: 'Fecha de Recopilación (UTC)',
      charsUnit: 'caracteres',
      notes: [
        '**Clips de vista previa**: Los 237 MP4 archivados están comprimidos por debajo de `5 MB` (sin audio) con portadas WebP `< 200 KB` para carga instantánea. Haz clic en **Post Original** en cualquier tarjeta para escuchar el audio original.',
        '**Nota de duración**: Kling 4.5 admite hasta 45s en generación de una sola pasada; los {extendedCount} clips archivados que superan los 45s (p. ej., 48s–50s) corresponden a ediciones extendidas o combinadas por sus autores (`isExtendedOver45s: true` en JSON).',
        '**Lectura avanzada**: Consulta la [**Guía de Prompting Kling 4.5**](docs/KLING_4_5_PROMPTING_GUIDE.md) (estructura de guion en 5 bloques y matriz de técnicas) y las [**Preguntas Frecuentes (FAQ)**](docs/FAQ.md).',
      ],
    },
    card: {
      promptHeading: '📝 Prompt (1 clic para copiar arriba a la derecha)',
      rawPrompt: '📄 Prompt Completo (.txt)',
      inGallery: '📂 Ver en Galería',
      watchMp4: '▶️ Vista Previa MP4',
      originalPost: '🐦 Post Original',
      openStudio: '⚡ Abrir en Wizstar Studio',
      author: 'Autor',
      published: 'Publicado (UTC)',
      engagement: 'Post Original',
      cuts: 'cortes',
      chars: 'caracteres',
      modeI2V: 'I2V Fotograma Inicial',
      modeT2V: 'Texto-a-Video',
      jsonTag: 'Guion JSON',
      extendedTag: 'extendido',
    },
    contribute: {
      intro: 'Comparte prompts verificables de Kling 4.5 con atribución completa al creador mediante GitHub Issues:',
      steps: [
        'Abre [**🎬 Enviar un Prompt de Kling 4.5**]({submitUrl}) y pega el prompt textual completo junto con el enlace del video',
        'Una vez revisado e integrado en `data/prompts.json`, GitHub Actions regenera automáticamente todos los README, `data/index.json`, archivos individuales `.txt/.json` y galerías de estilos',
        '¿Necesitas corregir una atribución o solicitar retiro? Abre un [**🛡️ Issue prioritario de Derechos / Retiro**]({takedownUrl}) (exento de cierre automático por inactividad)',
      ],
      more: 'Consulta [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) y la [**Guía de Modos de Vista Previa**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md).',
    },
    license:
      '- **Scripts y CLI del Repositorio**: [**Licencia MIT**](LICENSE)\n' +
      '- **Metadatos, Resúmenes y Guías Originales**: **CC BY 4.0** (ver [**DATA_LICENSE.md**](DATA_LICENSE.md))\n' +
      '- **Prompts y Videos de Terceros**: Los derechos de autor pertenecen exclusivamente a sus creadores originales; no se realiza ninguna relicencia.',
    footer: {
      studio: '⚡ Wizstar Kling 4.5 Studio',
      llms: '🤖 llms.txt',
      guide: '📖 Guía de Prompting',
      submit: '🎬 Enviar Prompt',
      takedown: '🛡️ Retiro / Derechos',
    },
  },

  ja: {
    title: 'Awesome Kling 4.5 プロンプト集',
    subtitle:
      'Wizstar 公式オープンソースの Kling 4.5 アニメーション動画プロンプト200選（13スタイル）—— クリエイターにも AI エージェントにも扱いやすい構造化ライブラリ。',
    starCallout:
      '⭐ **このギャラリーが役に立ったら**、右上の [**Star**]({repoUrl}) を押して200件以上の Kling 4.5 脚本をブックマーク＆最新更新をチェックしてください！',
    starFooter: '### ⭐ プロンプト作成の時短に役立ったら、ぜひ Star で応援してください！',
    promoBar:
      '**Wizstar 公式オープンソース集** · [Kling 4.5 スタジオを開く]({workbenchUrl}) · [AI Agent 入口 (`llms.txt`)](llms.txt) · [プロンプト設計ガイド](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**著作権・クレジット表記**: 収録プロンプト原文およびプレビュー動画は教育・研究目的で X (Twitter) の公開投稿から収集しており、著作権は各原作者に帰属します。詳細は [`DATA_LICENSE.md`](DATA_LICENSE.md) をご確認いただくか、専用の [**削除・表記修正 Issue**]({takedownUrl}) よりご連絡ください。',
    badges: {
      officialLabel: '公式リポジトリ',
      officialValue: 'Wizstar',
      prompts: '検証済み数',
      licenseLabel: 'Code / Docs',
      licenseValue: 'MIT / CC BY 4.0',
    },
    tocItems: [
      ['🎨 13スタイル', '#styles'],
      ['🔥 厳選8作品', '#featured'],
      ['🤖 AI Agent 向け', '#agents'],
      ['🌐 Wizstar スタジオ', '#studio'],
      ['📊 統計・ガイド', '#stats'],
      ['🤝 投稿', '#contribute'],
      ['📄 ライセンス', '#license'],
    ],
    sections: {
      styles: '13のアニメーションスタイルから探す（全200件）',
      featured: '厳選ピックアップ（8スタイル）',
      agents: 'AI エージェント・開発者向けインターフェース',
      studio: 'Wizstar スタジオで Kling 4.5 を試す',
      stats: 'データセット統計・作成ガイド',
      contribute: '投稿・削除リクエスト',
      license: 'ライセンスと権利関係',
    },
    styles: {
      intro:
        '原投稿照合済みの **200件のアニメーションプロンプト** を **13スタイル** に分類。各スタイルページには先頭インデックスと安定した個別アンカーを備えています。',
      promptsUnit: '件',
      moreStyleLabel: 'その他のスタイル：',
      moreStyleHint: '一覧を見る →（投稿歓迎）',
      ctaStudio: '⚡ Wizstar で Kling 4.5 を開く',
      ctaSubmit: '🎬 プロンプトを投稿する',
      ctaSubtext: 'Wizstar スタジオで開始フレームから生成テスト · または GitHub Issue で検証済み脚本を共有',
    },
    featured: {
      subtitle:
        '8つの異なるスタイルから選んだ代表例。上位4作品は軽量（500 KB未満）の自動再生ハイライト WebP を表示し、クリックで完全版 MP4 を開けます。',
    },
    agents: {
      intro:
        '1.9 MB の `data/prompts.json` をそのまま LLM コンテキストに渡さないでください。Claude Code / Cursor / Codex / OpenClaw 向けに **2段階・ゼロ切り捨て取得プロトコル** を用意しています：',
      colFile: 'ファイル',
      colSize: 'サイズ',
      colPurpose: '用途',
      rows: [
        ['[`llms.txt`](llms.txt)', '~3 KB', '最初に読むガイド：全体マップと Raw URL テンプレート'],
        ['[`SKILL.md`](SKILL.md)', '~2 KB', 'Claude Code / OpenClaw / Antigravity 用 Agent Skill'],
        ['[`data/index.json`](data/index.json)', '~{indexKB} KB', 'Step 1：全200件をスタイル・言語・I2V・タグで軽量検索'],
        ['[`prompts/{id}.txt`](prompts/)', '1–32 KB', 'Step 2：ID 指定で原文プロンプトのみ直接取得'],
        ['[`data/prompts/{id}.json`](data/prompts/)', '2–35 KB', 'Step 2（構造化）：生成仕様・クレジット付き個別 JSON'],
        ['[`data/prompts.jsonl`](data/prompts.jsonl)', '~1.8 MB', '`jq` / `grep` 向け NDJSON'],
        ['[`schema/prompt.schema.json`](schema/prompt.schema.json)', '~3 KB', 'JSON Schema（Draft 2020-12）'],
      ],
      cliHeading: '依存関係ゼロのローカル CLI（`Node >= 20`）',
    },
    studio: {
      ctaLink: '👉 Wizstar Kling 4.5 Image-to-Video スタジオを開く →',
      bullets: [
        '🖼️ **開始フレーム固定（I2V）** — 開始画像をアップロードしてキャラクターと画風を維持。',
        '⚡ **480p 下書き → 1080p 本番** — 480p でテンポを確認してから 1080p 書き出し。',
        '⏱️ **最大45秒一括生成＋音声** — タイムコード付きマルチショット脚本と効果音・セリフを同時生成。',
        '🎬 **マルチモデル統合環境** — Kling 4.5 や Wizstar R1 などを単一ワークスペースで使い分け。',
      ],
    },
    stats: {
      colMetric: '項目',
      colValue: '数値',
      totalPrompts: '原投稿照合済みプロンプト',
      styles: 'アニメーションスタイル',
      videos: 'CloudFront 検証済みプレビュー',
      longForm: '40〜45秒以上の長尺作品',
      medianLen: 'プロンプト文字数中央値',
      languages: '原文プロンプト言語',
      capturedAt: 'データ収集日（UTC）',
      charsUnit: '文字',
      notes: [
        '**プレビュー動画**：全237本を `5 MB` 未満（無音）＋ `200 KB` 未満カバーに最適化。音声付きは各カードの **元投稿** をご確認ください。',
        '**尺について**：Kling 4.5 の単発上限は45秒です。45秒を超える {extendedCount} 件（48〜50秒等）は作者による延長・編集版であり、JSON 上で `isExtendedOver45s: true` としています。',
        '**ガイド**：[**Kling 4.5 プロンプト設計ガイド**](docs/KLING_4_5_PROMPTING_GUIDE.md) ・ [**FAQ**](docs/FAQ.md)。',
      ],
    },
    card: {
      promptHeading: '📝 プロンプト（右上でコピー）',
      rawPrompt: '📄 原文 (.txt)',
      inGallery: '📂 スタイル頁へ',
      watchMp4: '▶️ MP4 プレビュー',
      originalPost: '🐦 元投稿',
      openStudio: '⚡ Wizstar で開く',
      author: '作者',
      published: '公開日 (UTC)',
      engagement: '反応',
      cuts: 'カット',
      chars: '文字',
      modeI2V: '開始画像 I2V',
      modeT2V: 'Text-to-Video',
      jsonTag: 'JSON 脚本',
      extendedTag: '延長版',
    },
    contribute: {
      intro: '検証済み Kling 4.5 プロンプトは GitHub Issue からご投稿ください：',
      steps: [
        '[**🎬 プロンプトを投稿する**]({submitUrl}) から原文プロンプトと動画リンクを送信',
        'メンテナが `data/prompts.json` へ反映すると、GitHub Actions が全 README・`data/index.json`・個別 `.txt/.json`・カテゴリ頁を自動再生成',
        '表記修正・削除依頼は [**🛡️ 著作権・削除 Issue**]({takedownUrl}) よりご連絡ください（自動クローズ対象外）',
      ],
      more: '詳細は [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) および [**プレビュー設定ガイド**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md)。',
    },
    license:
      '- **コード・CLI**：[**MIT License**](LICENSE)\n' +
      '- **独自メタデータ・要約・ガイド**：**CC BY 4.0**（[**DATA_LICENSE.md**](DATA_LICENSE.md)）\n' +
      '- **第三者プロンプト原文・動画**：著作権は各原作者に帰属し、再ライセンスは行いません。',
    footer: {
      studio: '⚡ Wizstar Kling 4.5 スタジオ',
      llms: '🤖 llms.txt',
      guide: '📖 設計ガイド',
      submit: '🎬 投稿',
      takedown: '🛡️ 削除申請',
    },
  },

  ko: {
    title: 'Awesome Kling 4.5 프롬프트 갤러리',
    subtitle:
      'Wizstar 공식 오픈소스 Kling 4.5 애니메이션 프롬프트 200선(13가지 스타일) — 크리에이터와 AI 에이전트 모두를 위한 구조화 라이브러리.',
    starCallout:
      '⭐ **이 갤러리가 유용하셨다면** 우측 상단의 [**Star**]({repoUrl})를 눌러 200+ Kling 4.5 스크립트를 북마크하고 신규 업데이트를 받아보세요!',
    starFooter: '### ⭐ 프롬프트 작성 시간을 아껴주었다면 Star로 응원해 주세요!',
    promoBar:
      '**Wizstar 공식 오픈소스 갤러리** · [Kling 4.5 스튜디오 열기]({workbenchUrl}) · [AI Agent 진입점 (`llms.txt`)](llms.txt) · [프롬프팅 가이드](docs/KLING_4_5_PROMPTING_GUIDE.md)',
    copyright:
      '**저작권 및 출처 안내**: 수록된 원문 프롬프트와 미리보기 영상은 교육·연구 목적으로 X(Twitter) 공개 게시물에서 수집했으며 저작권은 각 원작자에게 있습니다. 자세한 내용은 [`DATA_LICENSE.md`](DATA_LICENSE.md)를 확인하거나 우선 처리되는 [**저작권/삭제 요청 Issue**]({takedownUrl})를 이용해 주세요.',
    badges: {
      officialLabel: '공식 저장소',
      officialValue: 'Wizstar',
      prompts: '검증_프롬프트',
      licenseLabel: 'Code / Docs',
      licenseValue: 'MIT / CC BY 4.0',
    },
    tocItems: [
      ['🎨 13 스타일', '#styles'],
      ['🔥 대표 8선', '#featured'],
      ['🤖 AI Agent 호출', '#agents'],
      ['🌐 Wizstar 스튜디오', '#studio'],
      ['📊 통계 · 가이드', '#stats'],
      ['🤝 기여', '#contribute'],
      ['📄 라이선스', '#license'],
    ],
    sections: {
      styles: '13가지 애니메이션 스타일별 탐색 (전체 200편)',
      featured: '대표 엄선작 (8가지 스타일)',
      agents: 'AI 에이전트 및 개발자 연동',
      studio: 'Wizstar 스튜디오에서 Kling 4.5 체험하기',
      stats: '데이터셋 통계 및 프롬프팅 가이드',
      contribute: '제보 및 삭제 요청',
      license: '라이선스 및 저작권',
    },
    styles: {
      intro:
        '원문 대조 검증된 **200개의 애니메이션 프롬프트**를 **13가지 스타일**로 정리했습니다. 각 스타일 페이지 상단에 빠른 목차와 영구 앵커가 제공됩니다.',
      promptsUnit: '개',
      moreStyleLabel: '추가 수록 스타일:',
      moreStyleHint: '스타일 페이지 열기 → (제보 환영)',
      ctaStudio: '⚡ Wizstar Kling 4.5 스튜디오 열기',
      ctaSubmit: '🎬 검증된 프롬프트 제보',
      ctaSubtext: 'Wizstar 스튜디오에서 첫 프레임으로 바로 테스트 · 또는 GitHub Issue로 원문 스크립트 공유',
    },
    featured: {
      subtitle:
        '8가지 스타일 대표작. 상위 4편은 경량(`<500 KB`) 자동 재생 WebP 하이라이트를 제공하며 클릭 시 전체 MP4를 열 수 있습니다.',
    },
    agents: {
      intro:
        '`1.9 MB` 크기의 `data/prompts.json`을 LLM 컨텍스트에 통째로 넣지 마세요. Claude Code / Cursor / Codex / OpenClaw를 위한 **2단계 무손실 조회 프로토콜**을 제공합니다:',
      colFile: '파일',
      colSize: '크기',
      colPurpose: '권장 용도',
      rows: [
        ['[`llms.txt`](llms.txt)', '~3 KB', 'Agent 진입점: 전체 파일 맵과 Raw URL 템플릿'],
        ['[`SKILL.md`](SKILL.md)', '~2 KB', 'Claude Code / OpenClaw / Antigravity용 표준 Skill'],
        ['[`data/index.json`](data/index.json)', '~{indexKB} KB', '1단계: 전체 200편을 스타일·언어·모드·태그로 경량 필터링'],
        ['[`prompts/{id}.txt`](prompts/)', '1–32 KB', '2단계: 필요한 ID의 순수 원문 프롬프트만 즉시 fetch'],
        ['[`data/prompts/{id}.json`](data/prompts/)', '2–35 KB', '2단계(구조화): 생성 사양과 출처가 포함된 개별 JSON'],
        ['[`data/prompts.jsonl`](data/prompts.jsonl)', '~1.8 MB', '`jq` / `grep`용 스트리밍 NDJSON'],
        ['[`schema/prompt.schema.json`](schema/prompt.schema.json)', '~3 KB', 'JSON Schema (Draft 2020-12)'],
      ],
      cliHeading: '무의존성 로컬 CLI (`Node >= 20`)',
    },
    studio: {
      ctaLink: '👉 Wizstar Kling 4.5 Image-to-Video 스튜디오 열기 →',
      bullets: [
        '🖼️ **첫 프레임 고정 (I2V)** — 시작 이미지를 올려 캐릭터·선화·색감을 고정한 채 생성.',
        '⚡ **480p 초안 → 1080p 렌더링** — 480p로 구도와 모션을 검증한 뒤 1080p로 마무리.',
        '⏱️ **최대 45초 원패스 + 네이티브 오디오** — 타임코드 멀티샷 스크립트와 사운드·대사 동시 생성.',
        '🎬 **멀티 모델 크리에이티브 스튜디오** — Kling 4.5, Wizstar R1 등 주요 모델을 한곳에서 실행.',
      ],
    },
    stats: {
      colMetric: '항목',
      colValue: '수치',
      totalPrompts: '원문 검증 프롬프트',
      styles: '애니메이션 스타일',
      videos: 'CloudFront 검증 미리보기',
      longForm: '40~45초 이상 장편',
      medianLen: '프롬프트 길이 중앙값',
      languages: '원문 언어 분포',
      capturedAt: '데이터 수집일 (UTC)',
      charsUnit: '자',
      notes: [
        '**미리보기 안내**: 237개 CloudFront MP4는 빠른 로딩을 위해 `5 MB` 미만 무음으로 압축되었습니다. 원본 사운드는 각 카드의 **원본 게시물**에서 확인하세요.',
        '**길이 안내**: Kling 4.5 단일 생성 상한은 45초이며, 45초를 넘는 {extendedCount}편(48~50초 등)은 원작자의 연장·편집본입니다(`isExtendedOver45s: true`).',
        '**가이드**: [**Kling 4.5 프롬프팅 가이드**](docs/KLING_4_5_PROMPTING_GUIDE.md) · [**FAQ**](docs/FAQ.md).',
      ],
    },
    card: {
      promptHeading: '📝 프롬프트 (우측 상단 복사)',
      rawPrompt: '📄 원문 (.txt)',
      inGallery: '📂 스타일 페이지',
      watchMp4: '▶️ MP4 미리보기',
      originalPost: '🐦 원본 게시물',
      openStudio: '⚡ Wizstar 스튜디오',
      author: '원작자',
      published: '게시일 (UTC)',
      engagement: '반응',
      cuts: '컷',
      chars: '자',
      modeI2V: '첫 프레임 I2V',
      modeT2V: 'Text-to-Video',
      jsonTag: 'JSON 스크립트',
      extendedTag: '연장편집',
    },
    contribute: {
      intro: '원문 확인이 가능한 Kling 4.5 프롬프트는 GitHub Issue로 제보해 주세요:',
      steps: [
        '[**🎬 Kling 4.5 프롬프트 제보하기**]({submitUrl})에서 원문 프롬프트와 미디어 링크 제출',
        '검토 후 `data/prompts.json`에 병합되면 GitHub Actions가 모든 README, `data/index.json`, 개별 `.txt/.json` 및 카테고리 페이지를 자동 재생성',
        '출처 수정이나 삭제 요청은 [**🛡️ 저작권/삭제 Issue**]({takedownUrl})를 이용해 주세요(자동 닫기 제외)',
      ],
      more: '자세한 내용은 [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) 및 [**미리보기 모드 가이드**](docs/ENABLE_NATIVE_VIDEO_PLAYER.md).',
    },
    license:
      '- **코드 및 CLI 스크립트**: [**MIT License**](LICENSE)\n' +
      '- **오리지널 메타데이터·요약·가이드**: **CC BY 4.0** ([**DATA_LICENSE.md**](DATA_LICENSE.md))\n' +
      '- **제3자 원문 프롬프트 및 영상**: 저작권은 각 원작자에게 있으며 재라이선스하지 않습니다.',
    footer: {
      studio: '⚡ Wizstar Kling 4.5 스튜디오',
      llms: '🤖 llms.txt',
      guide: '📖 가이드',
      submit: '🎬 제보',
      takedown: '🛡️ 삭제 요청',
    },
  },
};
