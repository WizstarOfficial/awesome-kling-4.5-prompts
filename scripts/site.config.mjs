/**
 * Central site & branding configuration for awesome-kling-4.5-prompts.
 * Edit values here and run `npm run build` to regenerate all READMEs & category pages.
 */
export const SITE_CONFIG = {
  // GitHub organization / owner
  repoOwner: 'WizstarOfficial',
  repoName: 'awesome-kling-4.5-prompts',
  get repoFullName() {
    return `${this.repoOwner}/${this.repoName}`;
  },
  get repoUrl() {
    return `https://github.com/${this.repoFullName}`;
  },

  // Primary Wizstar Workbench CTA (image-to-video / Kling 4.5 with GitHub attribution channel)
  brandName: 'Wizstar',
  workbenchUrl:
    'https://wizstar.com/tools/ai-video-generator?tab=image2video&model=kling4.5&channel_id=S_neo_GitHub',

  // Optional: once your dedicated web prompt gallery launches (e.g. https://wizstar.com/prompts/kling-4-5),
  // set webGalleryBaseUrl to enable per-category & per-prompt deep links automatically.
  // Leave empty ('') to link categories directly to local `categories/*.md` files with zero dead links.
  webGalleryBaseUrl: '',

  // Main README display budgets (keeps every README well under GitHub's ~512 KB truncation cap)
  maxFeaturedInReadme: 8,
  maxPerCategoryInReadme: 2, // 13 categories * 2 = up to 26 curated cards in main README
  collapsePromptOverChars: 480, // Prompts longer than this auto-collapse inside <details>
  maxCategoryFileBytes: 380_000, // Auto-paginate huge category files (e.g., 2D Anime 103 items) safely under 512 KB

  // Featured media playback priority:
  // 1. If `githubVideoUrl` (https://github.com/user-attachments/assets/...) is set in data/featured-videos.json -> renders GitHub native inline HTML5 video player
  // 2. Else if `animatedPreviewUrl` (.webp/.gif) is set -> renders auto-playing looping preview image
  // 3. Else -> renders crisp 700px CloudFront WebP cover linked directly to CloudFront MP4
  featuredCoverWidth: 700,
  regularCoverWidth: 600,

  // Supported README locales
  languages: [
    { code: 'en', name: 'English', fileName: 'README.md', workbenchImage: 'assets/wizstar-studio-en.jpg' },
    { code: 'zh', name: '简体中文', fileName: 'README_zh.md', workbenchImage: 'assets/wizstar-studio-zh.jpg' },
    { code: 'es', name: 'Español', fileName: 'README_es.md', workbenchImage: 'assets/wizstar-studio-en.jpg' },
    { code: 'ja', name: '日本語', fileName: 'README_ja.md', workbenchImage: 'assets/wizstar-studio-en.jpg' },
    { code: 'ko', name: '한국어', fileName: 'README_ko.md', workbenchImage: 'assets/wizstar-studio-en.jpg' },
  ],
};
