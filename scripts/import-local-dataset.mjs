import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const dataDir = path.join(repoRoot, 'data');
const perPromptJsonDir = path.join(dataDir, 'prompts');
const perPromptTxtDir = path.join(repoRoot, 'prompts');

const DEFAULT_SOURCE_JSON =
  '/Users/dongchenguang/.gemini/antigravity/brain/97a4bdd2-76b7-467d-ba8e-da1d575e3a69/scratch/source-data/Kling-4.5-Animation-Prompts-Original-Posts.json';
const DEFAULT_MANIFEST_JSON =
  '/Users/dongchenguang/.gemini/antigravity/brain/97a4bdd2-76b7-467d-ba8e-da1d575e3a69/scratch/source-data/media-manifest.json';

const sourcePath = process.argv[2] || DEFAULT_SOURCE_JSON;
const manifestPath = process.argv[3] || DEFAULT_MANIFEST_JSON;

const SCHEMA_VERSION = '1.0.0';

const SOURCE_TYPE_MAP = {
  作者回复: 'author_reply',
  原帖正文: 'original_post',
  原帖及作者回复: 'post_and_reply',
};

const CATEGORY_META = {
  '2D Anime / Cel Animation': {
    slug: '2d-anime-cel',
    emoji: '⚔️',
    names: {
      en: '2D Anime / Cel Animation',
      zh: '二维动画 / 赛璐璐',
      es: 'Anime 2D / Animación Cel',
      ja: '2Dアニメ・セル作画',
      ko: '2D 애니메이션 · 셀 작화',
    },
    descriptions: {
      en: 'High-energy sakuga action, theatrical 2D scenes, and hand-drawn cel animation.',
      zh: '高燃作画打斗、剧场版二维动画质感与传统手绘赛璐璐分镜。',
      es: 'Acción sakuga de alto impacto, escenas 2D cinematográficas y animación cel dibujada a mano.',
      ja: '激しい作画バトル、劇場版クオリティの2Dセルアニメ表現。',
      ko: '역동적인 사쿠가 액션, 극장판 2D 셀 애니메이션 연출.',
    },
  },
  'Stylized 3D / CGI': {
    slug: 'stylized-3d-cgi',
    emoji: '🧊',
    names: {
      en: 'Stylized 3D / CGI',
      zh: '风格化三维动画',
      es: '3D Estilizado / CGI',
      ja: 'スタイライズド3D・CGI',
      ko: '스타일라이즈드 3D · CGI',
    },
    descriptions: {
      en: 'Feature-style 3D animation, stylized shaders, and expressive character performance.',
      zh: '动画电影级风格化 3D 渲染、角色表演与光影材质控制。',
      es: 'Animación 3D de nivel cinematográfico, shaders estilizados y actuación expresiva de personajes.',
      ja: '劇場版スタイライズド3D、豊かな質感とキャラクター演技。',
      ko: '극장판 스타일라이즈드 3D 렌더링과 입체적인 캐릭터 연기.',
    },
  },
  'Painterly / Illustrated': {
    slug: 'painterly-illustrated',
    emoji: '🎨',
    names: {
      en: 'Painterly / Illustrated',
      zh: '水彩与绘本动画',
      es: 'Pictórico / Ilustración',
      ja: '絵画調・絵本スタイル',
      ko: '수채화 · 일러스트 애니메이션',
    },
    descriptions: {
      en: 'Gouache, watercolor, oil-brush, and storybook frame-by-frame painterly motion.',
      zh: '水彩、厚涂、干笔飞白与治愈系绘本逐帧动画美学。',
      es: 'Gouache, acuarela, pinceladas al óleo y animación pictórica cuadro a cuadro estilo cuento ilustrado.',
      ja: '水彩・厚塗り・絵本のような筆致が息づくアニメーション。',
      ko: '수채화·과슈·동화책 붓터치가 살아있는 회화풍 애니메이션.',
    },
  },
  'Retro Cel / Vintage Anime': {
    slug: 'retro-cel-vintage',
    emoji: '📼',
    names: {
      en: 'Retro Cel / Vintage Anime',
      zh: '复古赛璐璐动画',
      es: 'Cel Retro / Anime Vintage',
      ja: 'レトロセル・90年代アニメ',
      ko: '레트로 셀 · 빈티지 애니',
    },
    descriptions: {
      en: '80s/90s OVA cel halation, warm film grain, vintage space operas, and retro palettes.',
      zh: '80/90 年代 OVA 胶片颗粒、赛璐璐晕光与复古科幻质感。',
      es: 'Halación cel de OVAs de los 80/90, grano de película cálido, óperas espaciales y paletas vintage.',
      ja: '80〜90年代OVAのセル質感、フィルム粒子と懐古的SF表現。',
      ko: '80~90년대 OVA 셀 질감, 필름 그레인과 레트로 감성.',
    },
  },
  '2.5D / Hybrid': {
    slug: '2-5d-hybrid',
    emoji: '✨',
    names: {
      en: '2.5D / Hybrid',
      zh: '2.5D 与混合画风',
      es: '2.5D / Estilo Híbrido',
      ja: '2.5D・ハイブリッド表現',
      ko: '2.5D · 하이브리드 스타일',
    },
    descriptions: {
      en: 'Painterly 3D backgrounds blended with crisp 2D character linework and hybrid animation.',
      zh: '三维厚涂场景与二维手绘线条融合的混合画风与国漫质感。',
      es: 'Fondos 3D pictóricos combinados con trazo nítido de personajes 2D y animación híbrida.',
      ja: '3D背景と繊細な2Dキャラクター作画を融合したハイブリッド映像。',
      ko: '3D 회화 배경과 2D 선화가 결합된 하이브리드 애니메이션.',
    },
  },
  'Pencil / Sketch': {
    slug: 'pencil-sketch',
    emoji: '✏️',
    names: {
      en: 'Pencil / Sketch',
      zh: '铅笔与手绘草稿',
      es: 'Lápiz / Boceto Genga',
      ja: '鉛筆・スケッチ作画',
      ko: '연필 · 스케치 애니메이션',
    },
    descriptions: {
      en: 'Raw graphite linework, genga key-animation roughs, cross-hatching, and colored-pencil motion.',
      zh: '铅笔原画稿、炭笔排线、纸面肌理与限色手绘动态表现。',
      es: 'Trazos crudos de grafito, bocetos clave genga, achurado y movimiento a lápiz de color sobre papel.',
      ja: '生々しい鉛筆の原画タッチ、ハッチングと紙の質感を活かした表現。',
      ko: '연필 원화 스케치, 크로스 해칭과 종이 질감의 핸드드로운 모션.',
    },
  },
  'Chinese Ink Wash': {
    slug: 'chinese-ink-wash',
    emoji: '🖌️',
    names: {
      en: 'Chinese Ink Wash',
      zh: '国风水墨动画',
      es: 'Tinta China (Sumi-e / Shuimohua)',
      ja: '中国水墨画アニメ',
      ko: '동양 수묵화 애니메이션',
    },
    descriptions: {
      en: 'Song Dynasty landscapes, raw Xuan paper negative space (liubai), flying-white brushwork, and ink dragons.',
      zh: '宋画山水留白、生宣晕染、飞白笔触与东方水墨奇幻叙事。',
      es: 'Paisajes de la dinastía Song, espacio negativo en papel Xuan (liubai), pincelada seca y dragones de tinta.',
      ja: '宋代山水画の余白美、宣紙のにじみと躍動する水墨表現。',
      ko: '송대 산수화의 여백미, 선지 번짐과 먹선의 동양적 미학.',
    },
  },
  'Manga / Graphic Novel': {
    slug: 'manga-graphic-novel',
    emoji: '📖',
    names: {
      en: 'Manga / Graphic Novel',
      zh: '漫画与木刻版画',
      es: 'Manga / Novela Gráfica',
      ja: '漫画・グラフィックノベル',
      ko: '만화 · 그래픽 노블',
    },
    descriptions: {
      en: 'Black-and-white halftone screentones, woodblock ink duels, bold comic panels, and graphic shadows.',
      zh: '黑白网点、木刻刀法、高反差硬派漫画分格与强烈视觉冲击。',
      es: 'Tramas en blanco y negro, duelos en xilografía, viñetas de cómic audaces y alto contraste gráfico.',
      ja: 'モノクロトーン、版画調コントラスト、大胆な漫画的演出。',
      ko: '흑백 스크린톤, 목판화 질감과 강렬한 코믹스 콘트라스트.',
    },
  },
  'Cartoon / Flat Animation': {
    slug: 'cartoon-flat',
    emoji: '💥',
    names: {
      en: 'Cartoon / Flat Animation',
      zh: '平面卡通动画',
      es: 'Cartoon / Animación Plana',
      ja: 'カートゥーン・フラット作画',
      ko: '카툰 · 플랫 애니메이션',
    },
    descriptions: {
      en: 'Bold graphic shapes, squash-and-stretch comedy, flat solid fills, and expressive indie cartoon energy.',
      zh: '纯色平涂、夸张挤压拉伸、鱼眼张力与独立短片卡通风格。',
      es: 'Formas gráficas audaces, comedia squash-and-stretch, colores planos y energía de animación indie.',
      ja: 'フラットな色面、誇張された動きとキレのあるカートゥーン表現。',
      ko: '단색 플랫 컬러, 과감한 스쿼시 앤 스트레치 인디 카툰.',
    },
  },
  'Stop-Motion / Puppets': {
    slug: 'stop-motion-puppets',
    emoji: '🧱',
    names: {
      en: 'Stop-Motion / Puppets',
      zh: '定格与玩偶动画',
      es: 'Stop-Motion / Marionetas',
      ja: 'ストップモーション・人形劇',
      ko: '스톱모션 · 퍼펫 애니메이션',
    },
    descriptions: {
      en: 'Tactile brickfilms, claymation textures, miniature diorama lighting, and handcrafted stop-motion cadence.',
      zh: '积木定格、黏土质感、微缩布景布光与手工逐帧抽帧节奏。',
      es: 'Brickfilms táctiles, texturas de plastilina, iluminación en miniatura y cadencia artesanal stop-motion.',
      ja: 'ブロック・クレイ・ミニチュア照明が際立つ立体ストップモーション。',
      ko: '브릭필름·클레이·미니어처 조명이 돋보이는 스톱모션 질감.',
    },
  },
  'Motion Graphics': {
    slug: 'motion-graphics',
    emoji: '🔷',
    names: {
      en: 'Motion Graphics',
      zh: '动态图形设计',
      es: 'Motion Graphics',
      ja: 'モーショングラフィックス',
      ko: '모션 그래픽스',
    },
    descriptions: {
      en: 'Rapid style morphs, kinetic typography, glitch interfaces, and seamless shape-shifting transitions.',
      zh: '多画风瞬切转场、故障美学界面与丝滑几何形变动态设计。',
      es: 'Transformaciones rápidas de estilo, tipografía cinética, interfaces glitch y transiciones geométricas.',
      ja: '高速スタイル遷移、キネティックな図形変化とデザイン映像。',
      ko: '다중 스타일 트랜지션, 글리치 UI와 기하학적 모션 디자인.',
    },
  },
  'Pixel / Voxel': {
    slug: 'pixel-voxel',
    emoji: '👾',
    names: {
      en: 'Pixel / Voxel',
      zh: '像素与体素方块',
      es: 'Pixel Art / Voxel',
      ja: 'ピクセル・ボクセルアート',
      ko: '픽셀 · 복셀 아트',
    },
    descriptions: {
      en: 'Retro 16-bit sprite battles, blocky voxel worlds, and crisp pixel-art animation choreography.',
      zh: '复古像素对决、体素方块世界与怀旧游戏级动作编排。',
      es: 'Batallas retro de sprites de 16 bits, mundos voxel en bloques y coreografías nítidas en pixel art.',
      ja: 'レトロゲーム風ドット絵バトルやボクセル世界のダイナミック演出。',
      ko: '레트로 16비트 픽셀 배틀과 복셀 월드의 역동적인 연출.',
    },
  },
  'Semi-Realistic Animation': {
    slug: 'semi-realistic',
    emoji: '🎞️',
    names: {
      en: 'Semi-Realistic Animation',
      zh: '半写实电影动画',
      es: 'Animación Semirrealista',
      ja: 'セミリアリスティック',
      ko: '세미 리얼리스틱 애니메이션',
    },
    descriptions: {
      en: 'Neo-noir gun-fu, grounded lighting physics, and adult animated cinema sitting between CGI and painting.',
      zh: '黑色电影枪斗术、写实光影物理与兼具油画肌理的半写实动画。',
      es: 'Acción neo-noir, iluminación físicamente realista y cine animado adulto entre el CGI y la pintura.',
      ja: 'ネオノワールな銃撃戦や映画的ライティングの写実寄りアニメーション。',
      ko: '네오 누아르 액션과 영화적 라이팅의 세미 리얼리스틱 연출.',
    },
  },
};

const FEATURED_CONFIG = [
  {
    id: '2133264283098362262',
    rank: 1,
    animatedPreview: true,
    summaries: {
      en: 'Theatrical hand-drawn fight sakuga using a character reference sheet as frame one — zero music, pure SFX impact, elastic squash-and-stretch, and relentless aerial combat (48s extended cut).',
      zh: '剧场版手绘打斗作画：直接用角色设定表作为首帧定调，零配乐纯音效冲击，极致挤压拉伸与高速追逐格斗（原帖成片 48s）。',
      es: 'Combate sakuga cinematográfico dibujado a mano usando una hoja de personaje como primer fotograma: sin música, impacto puro de SFX y lucha aérea frenética (corte extendido de 48s).',
      ja: 'キャラクター設定表を第1フレームに使った劇場版手描きアクション作画。音楽なし・SEのみの打撃感と高速戦闘（48秒）。',
      ko: '캐릭터 설정 시트를 첫 프레임으로 활용한 극장판 핸드드로운 사쿠가 배틀. 음악 없이 순수 SFX와 타격감 중심 연출(48초).',
    },
  },
  {
    id: '2132943787391615367',
    rank: 2,
    animatedPreview: true,
    summaries: {
      en: '45-second wordless winter storybook short animated strictly on threes (8 unique brush-painted frames/sec) with dry-brush gouache texture and dusk-to-midnight lighting shifts.',
      zh: '45 秒无对白冬日绘本短片：严控“一拍三”手绘节奏（每秒 8 张独立笔触画），干笔厚涂肌理与黄昏到雪夜的细腻光影过渡。',
      es: 'Corto invernal mudo de 45s animado estrictamente en treses (8 cuadros pintados/seg), con textura gouache a pincel seco y transición lumínica del atardecer a la medianoche.',
      ja: '三コマ打ち（毎秒8枚の独立作画）を厳密に指定した45秒の無声・冬絵本アニメ。乾いた平筆の質感と夕暮れから雪夜への光の変化が秀逸。',
      ko: '초당 8장의 독립 작화(3프레임 홀드)를 정밀하게 지정한 45초 무성 겨울 동화 애니메이션. 드라이 브러시 질감과 황혼에서 설야로의 빛 변화.',
    },
  },
  {
    id: '2132268398503772345',
    rank: 3,
    animatedPreview: true,
    summaries: {
      en: 'JSON-structured 45-second indie cartoon script pairing loose black ink outlines and 100% flat solid fills with extreme fisheye distortion and stark monochrome impact frames.',
      zh: 'JSON 结构化 45 秒独立卡通脚本：粗犷黑墨勾线 + 100% 纯色平涂，融合极端鱼眼透视畸变与黑白水墨冲击帧。',
      es: 'Guion cartoon indie de 45s en formato JSON: líneas sueltas de tinta negra, rellenos 100% planos, distorsión extrema de ojo de pez y cuadros de impacto monocromos.',
      ja: 'JSON構造で記述された45秒インディーカートゥーン。ラフな黒線＋完全フラット塗り、極端な魚眼パースと白黒のインパクトフレーム。',
      ko: 'JSON 구조로 작성된 45초 인디 카툰 프롬프트. 거친 흑선과 100% 플랫 컬러, 극단적인 어안 렌즈 왜곡과 흑백 임팩트 프레임.',
    },
  },
  {
    id: '2133357152974844198',
    rank: 4,
    animatedPreview: true,
    summaries: {
      en: 'Song Dynasty Chinese ink-wash (shuimohua) continuous shot on raw Xuan paper — monochrome sumi ink and liubai negative space accented by a single cinnabar vermilion umbrella.',
      zh: '宋画水墨一镜到底：严控生宣纸留白与黑白墨色层次，全片仅保留一抹朱砂红油纸伞作为视觉焦点，明确排除 3D 塑料感。',
      es: 'Plano secuencia en tinta china (shuimohua) de la dinastía Song sobre papel Xuan: tinta monocroma y espacio negativo (liubai) realzados por un único paraguas bermellón.',
      ja: '宋代山水画の美学を再現した水墨画ワンカット短編。生宣紙の余白と墨の濃淡のみで構成し、朱色の油紙傘一点だけを際立たせた構成。',
      ko: '송대 산수화 미학을 구현한 수묵화 원테이크 단편. 선지 여백과 먹의 농담만으로 화면을 채우고 단 하나의 주홍색 기름종이 우산을 강조.',
    },
  },
  {
    id: '2131720079981310390',
    rank: 5,
    animatedPreview: false,
    summaries: {
      en: 'Structured 18-cut timecoded Kling 4.5 script (CUT01–CUT18 across 45s): 2.5D painterly rooftop kunoichi battle with match-on-action pacing, whip pans, spark VFX, and a giant yokai climax.',
      zh: '18 镜精确时间轴脚本（CUT01–CUT18 覆盖 45 秒）：2.5D 夜幕天台女忍除魔战，动作接剪、甩镜运镜与巨型妖怪高潮一气呵成。',
      es: 'Guion cronometrado de 18 cortes en Kling 4.5 (CUT01–CUT18 en 45s): duelo 2.5D de una kunoichi en tejados con paneos látigo, chispas VFX y un clímax contra un yokai gigante.',
      ja: 'CUT01〜CUT18まで秒単位で組まれた45秒タイムコード脚本。2.5D夜の屋上で繰り広げられるくノ一と巨大妖怪の高速バトル。',
      ko: 'CUT01~CUT18까지 초 단위로 정교하게 설계된 45초 타임코드 스크립트. 2.5D 밤 옥상에서 펼쳐지는 쿠노이치와 거대 요괴의 고속 액션.',
    },
  },
  {
    id: '2134064397677219878',
    rank: 6,
    animatedPreview: false,
    summaries: {
      en: 'Green-black graded brickfilm stop-motion horror-action ("BRICK PROTOCOL") locking glossy ABS plastic minifigure proportions, translucent red brick VFX, and mechanical stop-motion cadence (48s).',
      zh: '绿黑色调积木定格恐怖动作短片（BRICK PROTOCOL）：死锁亮面 ABS 塑料人仔比例、半透红砖特效与逐帧定格机械感（原帖成片 48s）。',
      es: 'Acción y terror en stop-motion brickfilm con etalonaje verde-negro ("BRICK PROTOCOL") que fija proporciones de minifiguras en plástico ABS brillante y VFX de bloques rojos translúcidos (48s).',
      ja: '緑黒グレーディングで描く48秒ブロック・ストップモーション。ABS樹脂の光沢やミニフィグ比率まで厳密に固定。',
      ko: '녹흑 색보정의 48초 브릭필름 스톱모션 액션. 유광 ABS 플라스틱 미니피규어 비율과 반투명 브릭 VFX를 정밀하게 고정.',
    },
  },
  {
    id: '2132508645753803132',
    rank: 7,
    animatedPreview: false,
    summaries: {
      en: 'Hand-drawn graphite & colored-pencil high school basketball clash on textured paper — visible construction lines, manga speed lines, and a strict 4-color accent palette (50s).',
      zh: '纸面铅笔 + 彩铅高中篮球对决：保留手绘草稿结构线、漫画速度线与炭笔排线，仅用亮橙篮球与红球鞋点睛（原帖成片 50s）。',
      es: 'Partido de baloncesto escolar en grafito y lápiz de color sobre papel texturizado: líneas de construcción visibles, líneas cinéticas manga y paleta limitada de 4 acentos de color (50s).',
      ja: '紙の質感と鉛筆のラフ線を生かした50秒の高校バスケ作画。黒鉛の陰影にオレンジのボールと赤いバッシュだけが映える限定配色。',
      ko: '종이 질감과 연필 스케치 선을 살린 50초 고교 농구 애니메이션. 흑연 음영 속에 선명한 오렌지 농구공과 붉은 농구화만 강조한 제한 팔레트.',
    },
  },
  {
    id: '2133161774132101134',
    rank: 8,
    animatedPreview: false,
    summaries: {
      en: '50 hard cuts in 45 seconds: stylized 3D gothic comedy following a regal fluffy bat racing the sunrise back to her valley castle without ever looking hurried.',
      zh: '45 秒切出 50 个硬切镜头：风格化 3D 哥特喜剧，毛绒绒的蝙蝠公爵夫人必须在日出前赶回山谷城堡，却还要全程保持从容优雅。',
      es: '50 cortes secos en 45 segundos: comedia gótica 3D estilizada sobre una aristocrática murciélago esponjosa que corre contra el amanecer rumbo a su castillo sin perder la compostura.',
      ja: '45秒で50カットの高速モンタージュ。夜明け前に城へ戻らなければならないのに、決して急いで見えないように振る舞うモフモフ吸血コウモリ貴婦人の3Dコメディ。',
      ko: '45초 안에 50개의 하드 컷. 해가 뜨기 전 성으로 돌아가야 하지만 절대 서두르는 티를 내지 않으려는 복슬복슬한 박쥐 공작부인의 3D 고딕 코미디.',
    },
  },
];

function cleanPromptText(raw) {
  if (!raw) return '';
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/\u00A0/g, ' ')
    .replace(/^```[\w-]*\s*\n?/i, '')
    .replace(/\n?```\s*$/i, '')
    .trim();
}

function computeAspectRatio(res) {
  if (!res || !res.includes('x')) return '16:9';
  const [w, h] = res.split('x').map(Number);
  if (!w || !h) return '16:9';
  const ratio = w / h;
  if (Math.abs(ratio - 16 / 9) < 0.16) return '16:9';
  if (Math.abs(ratio - 9 / 16) < 0.12) return '9:16';
  if (Math.abs(ratio - 1) < 0.12) return '1:1';
  if (Math.abs(ratio - 4 / 3) < 0.12) return '4:3';
  if (Math.abs(ratio - 3 / 4) < 0.12) return '3:4';
  if (ratio > 1.9) return '21:9';
  return `${w}:${h}`;
}

function detectFeatures(prompt, durationSec) {
  const cutMatches = prompt.match(
    /\b(?:CUT\s*\d+|SHOT\s*\d+|SCENE\s*\d+|\[?\d{1,2}:\d{2}\s*[-–—~]\s*\d{1,2}:\d{2}\]?|\b\d{1,2}\s*[-–—~]\s*\d{1,2}\s*(?:s|sec|seconds|秒)|【\s*\d{1,2}\s*[-–—~]\s*\d{1,2}\s*秒|分镜\s*\d+|镜头\s*\d+)/gi,
  );
  const cutCount = cutMatches ? new Set(cutMatches.map((m) => m.toLowerCase().trim())).size : 0;
  const isMultiShot = cutCount >= 2 || /\bmulti-?shot\b|fast-?cut|hard cuts|分镜|カット/i.test(prompt);
  const isStartFrameI2V =
    /\b(start frame|first frame|attached image|reference image|reference sheet|frame one|opening image|uploaded image|@image)\b|首帧|第一帧|开始图|開始画像|第一画/i.test(
      prompt,
    );
  const isJsonPrompt = prompt.trim().startsWith('{');
  const hasAudioCue =
    /\b(audio|sfx|sound effects?|foley|dialogue|voiceover|bgm|music|whisper|spoken)\b|音效|对白|配乐|台詞|音声|BGM/i.test(
      prompt,
    );
  const isLongForm = (durationSec || 0) >= 40;
  const isExtendedOver45s = (durationSec || 0) > 45;

  return {
    isLongForm,
    isExtendedOver45s,
    isMultiShot,
    cutCount,
    isStartFrameI2V,
    isJsonPrompt,
    hasAudioCue,
    promptChars: prompt.length,
  };
}

function extractRichTags(prompt, styleSlug, features) {
  const tags = new Set([styleSlug]);
  // Strip negative constraints ("NO neon colors", "Negative: ...", "Avoid: ...") to prevent false-positive tags!
  const positiveText = prompt
    .replace(/(?:^|\n)\s*(?:negative|avoid|do not include|exclude)\s*:.*$/gim, '')
    .replace(/\b(?:strictly\s+)?no\s+[a-z0-9-]+(?:\s+[a-z0-9-]+){0,3}/gi, '');

  if (features.isLongForm) tags.add('long-form-45s');
  if (features.isMultiShot) tags.add('multi-shot');
  if (features.isStartFrameI2V) tags.add('i2v-start-frame');
  if (features.isJsonPrompt) tags.add('json-prompt');
  if (features.hasAudioCue) tags.add('audio-cues');

  const rules = [
    ['combat-action', /\b(fight|battle|duel|sword|katana|martial arts|combat|blade|knife)\b|打斗|战斗|格斗|決闘/i],
    ['sakuga', /\b(sakuga|smear frames?|impact frames?|squash and stretch)\b|作画|残影|三コマ/i],
    ['camera-choreography', /\b(whip pan|360-?degree|orbit|crash zoom|tracking shot|handheld|dutch|crane|push-in)\b|甩镜|环绕|推镜|跟拍/i],
    ['dialogue', /\b(dialogue|whisper|spoken|lip-?sync)\b|对白|台词|台詞/i],
    ['no-music-sfx-only', /\bno music\b|sfx only|无配乐|音楽なし/i],
    ['fantasy-magic', /\b(magic|yokai|dragon|spirit|witch|demon|spell|temple|castle|myth)\b|妖怪|龙|仙侠|兰若寺|魔法/i],
    ['sci-fi-cyberpunk', /\b(cyberpunk|mecha|robot|spaceship|sci-fi|space opera|futuristic|matrix)\b|科幻|机甲|赛博|宇宙/i],
    ['sports', /\b(basketball|skateboard|soccer|football|boxing|octagon|street racing)\b|篮球|滑板|拳击/i],
    ['comedy-cute', /\b(comedy|funny|cute|cozy|storybook|christmas)\b|喜剧|治愈|可爱|圣诞/i],
    ['noir-horror', /\b(noir|horror|thriller|gothic|gun-fu|eerie)\b|恐怖|哥特|惊悚/i],
  ];

  for (const [tag, regex] of rules) {
    // Allow no-music-sfx-only to inspect full prompt, all others inspect positiveText
    const target = tag === 'no-music-sfx-only' ? prompt : positiveText;
    if (regex.test(target)) tags.add(tag);
  }
  return [...tags];
}

function extractAutoSummary(record, features, durationSec, lang) {
  const prompt = cleanPromptText(record['完整的Prompt']);
  const firstLines = prompt
    .replace(/^\{[\s\S]*?"(?:visual_style|style|description|summary|concept|scene)"\s*:\s*"([^"]+)"[\s\S]*$/i, '$1')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !/^(\[|\{|"|title:|duration:|aspect|【全局|===|---)/i.test(l));

  let excerpt = (firstLines[0] || prompt.replace(/\s+/g, ' ')).replace(/\s+/g, ' ').trim();
  if (excerpt.length > 155) {
    excerpt = `${excerpt.slice(0, 152).replace(/[\s,.;:]+$/, '')}…`;
  }

  const durLabel = durationSec ? `${durationSec}s` : 'Kling 4.5';
  const styleEn = record['主分类'];
  const styleZh = CATEGORY_META[styleEn]?.names.zh || record['画风中文'];
  const cutEn = features.cutCount >= 2 ? ` · ${features.cutCount} timed cuts` : features.isMultiShot ? ' · multi-shot' : '';
  const cutZh = features.cutCount >= 2 ? ` · ${features.cutCount} 段分镜` : features.isMultiShot ? ' · 多镜头' : '';

  return {
    en: excerpt && lang === 'en' ? excerpt : `${durLabel} ${styleEn} Kling 4.5 prompt${cutEn}.`,
    zh: excerpt && lang === 'zh' ? excerpt : `${durLabel} ${styleZh} Kling 4.5 脚本${cutZh}。`,
    ja: excerpt && lang === 'ja' ? excerpt : `${durLabel}・${CATEGORY_META[styleEn]?.names.ja || styleEn} の Kling 4.5 プロンプト。`,
    ko: `${durLabel} · ${CATEGORY_META[styleEn]?.names.ko || styleEn} Kling 4.5 프롬프트.`,
  };
}

function main() {
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Source JSON not found: ${sourcePath}`);
  }
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Manifest JSON not found: ${manifestPath}`);
  }

  const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const collectedAt = source.collectedAt || '2026-12-24';

  const mainAssetByPost = new Map();
  const extraAssetsByPost = new Map();
  for (const asset of manifest.assets || []) {
    if (asset.role === '主视频') {
      mainAssetByPost.set(asset.postId, asset);
    } else {
      const list = extraAssetsByPost.get(asset.postId) || [];
      list.push(asset);
      extraAssetsByPost.set(asset.postId, list);
    }
  }

  const featuredMap = new Map(FEATURED_CONFIG.map((f) => [f.id, f]));

  const prompts = source.recordsData.map((record) => {
    const id = String(record['记录ID']);
    const asset = mainAssetByPost.get(id);
    const extras = extraAssetsByPost.get(id) || [];
    const prompt = cleanPromptText(record['完整的Prompt']);
    const durationSec = asset ? Math.round(asset.durationSeconds) : null;
    const resolution = asset?.outputResolution || (record['视频输出画幅'] || '').split(' ')[0] || null;
    const fps = asset?.frameRate ? Number(asset.frameRate.split('/')[0]) || 24 : 24;
    const aspectRatio = computeAspectRatio(resolution);
    const lang = String(record['Prompt语言'] || 'EN').toLowerCase();
    const features = detectFeatures(prompt, durationSec);
    const featuredMeta = featuredMap.get(id);
    const style = record['主分类'];
    const styleInfo = CATEGORY_META[style];
    if (!styleInfo) {
      throw new Error(`Unknown style category: ${style}`);
    }

    const likes = Number(record['点赞'] || 0);
    const views = Number(record['浏览量'] || 0);
    const retweets = Number(record['转发'] || 0);
    const comments = Number(record['评论'] || 0);
    const engagementScore = likes * 5 + retweets * 10 + Math.round(views / 100);
    const tags = extractRichTags(prompt, styleInfo.slug, features);
    const promptSourceType = SOURCE_TYPE_MAP[record['Prompt来源类型']] || 'original_post';

    return {
      schemaVersion: SCHEMA_VERSION,
      id,
      title: record['作品标题'],
      style,
      styleSlug: styleInfo.slug,
      lang,
      model: record['模型'] || 'Kling 4.5',
      seoSlug: record['SEO 长尾词'] || `${id}-kling-4-5-prompt`,
      tags,
      prompt,
      summaries: featuredMeta ? featuredMeta.summaries : extractAutoSummary(record, features, durationSec, lang),
      featured: Boolean(featuredMeta),
      featuredRank: featuredMeta ? featuredMeta.rank : null,
      generation: {
        mode: features.isStartFrameI2V ? 'image-to-video' : 'text-to-video',
        durationSec,
        aspectRatio,
        resolution,
        fps,
        startFrameUrl: null,
        startFrameNote: features.isStartFrameI2V
          ? 'Original author start frame is not redistributed; see sourceUrl or coverCdnUrl (output frame 0) for visual reference.'
          : 'Pure text-to-video prompt (no start frame reference detected).',
      },
      author: {
        name: record['作者X账号名字'],
        url: record['作者URL'],
      },
      sourceUrl: record['原帖 URL'],
      promptSourceUrl: record['Prompt来源URL'],
      promptSourceType,
      publishedAt: record['原帖发布时间'],
      metrics: {
        likes,
        views,
        retweets,
        comments,
        engagementScore,
        capturedAt: collectedAt,
      },
      media: {
        videoCdnUrl: record['视频CDN地址'] || asset?.videoCdnUrl,
        coverCdnUrl: record['首帧封面CDN地址'] || asset?.coverCdnUrl,
        videoBytes: record['视频压缩后字节'] || asset?.videoBytes || null,
        coverBytes: record['封面压缩后字节'] || asset?.coverBytes || null,
        mutedPreview: true,
        extraVideos: extras.map((e) => ({
          item: e.item,
          videoCdnUrl: e.videoCdnUrl,
          coverCdnUrl: e.coverCdnUrl,
          durationSec: Math.round(e.durationSeconds),
          resolution: e.outputResolution,
          videoBytes: e.videoBytes,
        })),
      },
      features,
      rights: {
        promptOwner: 'original_creator',
        attributionRequired: true,
        sourceUrl: record['原帖 URL'],
      },
    };
  });

  prompts.sort((a, b) => {
    if (a.featured && b.featured) return a.featuredRank - b.featuredRank;
    if (a.featured) return -1;
    if (b.featured) return 1;
    if (b.metrics.engagementScore !== a.metrics.engagementScore) {
      return b.metrics.engagementScore - a.metrics.engagementScore;
    }
    return String(b.publishedAt).localeCompare(String(a.publishedAt));
  });

  // Curated uniform 16:9 highlight covers for the 4x3 README style grid
  // (avoids black/blank fade-in frame 0, vertical 9:16, split-screen, and 3rd-party watermarks)
  const STYLE_COVER_OVERRIDES = {
    'painterly-illustrated': '2132751070543925684', // A Crayon Crush (16:9)
    'pencil-sketch': '2133382421525532695', // The Last Crumb (16:9)
    'chinese-ink-wash': '2132846705657971043', // The Ink Dragon (16:9)
    'manga-graphic-novel': '2133342568356433974', // Out of Ink (16:9)
    'stop-motion-puppets': '2134273613725667623', // Brickstreet Burn (16:9)
    'motion-graphics': '2133677263569007074', // Six Styles in Six Seconds (16:9)
    'pixel-voxel': '2133027400565039483', // Dark King and Knight of Light (16:9)
  };

  const categories = Object.entries(CATEGORY_META)
    .map(([style, meta]) => {
      const items = prompts.filter((p) => p.style === style);
      const overrideId = STYLE_COVER_OVERRIDES[meta.slug];
      const coverItem = (overrideId && items.find((p) => p.id === overrideId)) || items[0];
      return {
        style,
        slug: meta.slug,
        emoji: meta.emoji,
        count: items.length,
        names: meta.names,
        descriptions: meta.descriptions,
        coverCdnUrl: coverItem?.media.coverCdnUrl || '',
        coverTitle: coverItem?.title || style,
        sampleIds: items.slice(0, 3).map((p) => p.id),
      };
    })
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count);

  const langCounts = {};
  let longFormCount = 0;
  let extendedOver45sCount = 0;
  let multiShotCount = 0;
  let startFrameCount = 0;
  let totalVideos = 0;
  const promptLens = [];

  for (const p of prompts) {
    langCounts[p.lang] = (langCounts[p.lang] || 0) + 1;
    if (p.features.isLongForm) longFormCount++;
    if (p.features.isExtendedOver45s) extendedOver45sCount++;
    if (p.features.isMultiShot) multiShotCount++;
    if (p.features.isStartFrameI2V) startFrameCount++;
    totalVideos += 1 + (p.media.extraVideos?.length || 0);
    promptLens.push(p.features.promptChars);
  }
  promptLens.sort((a, b) => a - b);
  const medianPromptChars = promptLens[Math.floor(promptLens.length / 2)] || 0;
  const longFormPct = Number(((longFormCount / prompts.length) * 100).toFixed(1));

  const meta = {
    schemaVersion: SCHEMA_VERSION,
    title: 'Awesome Kling 4.5 Prompts',
    collectedAt,
    cdnDomain: source.mediaDelivery?.cdnDomain || manifest.delivery?.cdnDomain || 'd13xwf8k0c9y00.cloudfront.net',
    totalPrompts: prompts.length,
    featuredCount: prompts.filter((p) => p.featured).length,
    totalVideos,
    categoryCount: categories.length,
    languageCounts: langCounts,
    longForm40sPlusCount: longFormCount,
    longForm40sPlusPct: longFormPct,
    extendedOver45sCount,
    multiShotCount,
    startFrameI2VCount: startFrameCount,
    medianPromptChars,
    engagementFormula: 'likes * 5 + retweets * 10 + round(views / 100)',
  };

  fs.mkdirSync(dataDir, { recursive: true });
  fs.mkdirSync(perPromptJsonDir, { recursive: true });
  fs.mkdirSync(perPromptTxtDir, { recursive: true });

  // Clean old split files
  for (const f of fs.readdirSync(perPromptJsonDir)) {
    if (f.endsWith('.json')) fs.unlinkSync(path.join(perPromptJsonDir, f));
  }
  for (const f of fs.readdirSync(perPromptTxtDir)) {
    if (f.endsWith('.txt')) fs.unlinkSync(path.join(perPromptTxtDir, f));
  }

  // 1. Write full master dataset (for batch pipelines & build script)
  fs.writeFileSync(path.join(dataDir, 'prompts.json'), `${JSON.stringify({ meta, prompts }, null, 2)}\n`, 'utf8');

  // 2. Write categories.json
  fs.writeFileSync(path.join(dataDir, 'categories.json'), `${JSON.stringify(categories, null, 2)}\n`, 'utf8');

  // 3. Write NDJSON streamable dataset (data/prompts.jsonl)
  const jsonl = prompts.map((p) => JSON.stringify(p)).join('\n') + '\n';
  fs.writeFileSync(path.join(dataDir, 'prompts.jsonl'), jsonl, 'utf8');

  // 4. Write per-ID JSON & pure verbatim TXT files (zero-truncation single-prompt fetch!)
  for (const p of prompts) {
    fs.writeFileSync(path.join(perPromptJsonDir, `${p.id}.json`), `${JSON.stringify(p, null, 2)}\n`, 'utf8');
    fs.writeFileSync(path.join(perPromptTxtDir, `${p.id}.txt`), `${p.prompt}\n`, 'utf8');
  }

  // 5. Update featured-videos.json cleanly (top 4 auto-playing Animated WebP for fast page load; #5-#8 crisp covers)
  const featuredVideosPath = path.join(dataDir, 'featured-videos.json');
  const existingFv = fs.existsSync(featuredVideosPath)
    ? JSON.parse(fs.readFileSync(featuredVideosPath, 'utf8')).entries || {}
    : {};

  const featuredEntries = Object.fromEntries(
    FEATURED_CONFIG.map((f) => {
      const item = prompts.find((p) => p.id === f.id);
      const prev = existingFv[f.id] || {};
      return [
        f.id,
        {
          title: item?.title || '',
          style: item?.style || '',
          githubVideoUrl: prev.githubVideoUrl || '',
          animatedPreviewUrl: f.animatedPreview ? `assets/previews/${f.id}.webp` : '',
        },
      ];
    }),
  );

  fs.writeFileSync(
    featuredVideosPath,
    `${JSON.stringify(
      {
        schemaVersion: SCHEMA_VERSION,
        _note:
          'Top 4 featured works use lightweight (<500 KB) looping Animated WebP previews for instant auto-play without bloating page weight. Set githubVideoUrl to any GitHub user-attachments MP4 URL to switch an entry to an inline HTML5 player.',
        entries: featuredEntries,
      },
      null,
      2,
    )}\n`,
    'utf8',
  );

  console.log(
    JSON.stringify(
      {
        status: 'ok',
        schemaVersion: SCHEMA_VERSION,
        totalPrompts: meta.totalPrompts,
        perPromptFilesWritten: prompts.length,
        longForm40sPlusPct: meta.longForm40sPlusPct,
        extendedOver45sCount: meta.extendedOver45sCount,
        languageCounts: meta.languageCounts,
      },
      null,
      2,
    ),
  );
}

main();
