import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const previewsDir = path.join(repoRoot, 'assets', 'previews');
const featuredVideosPath = path.join(repoRoot, 'data', 'featured-videos.json');
const objcScript = path.join(__dirname, 'extract_frames.m');
const extractorBin = path.join(os.tmpdir(), 'kling-extract-frames-bin');

const mp4SourceDir =
  process.argv[2] ||
  '/Users/dongchenguang/.gemini/antigravity/brain/97a4bdd2-76b7-467d-ba8e-da1d575e3a69/scratch/featured-mp4s';

const TARGET_MAX_BYTES = 980_000; // Strictly keep every auto-playing WebP < 1 MB for instant GitHub load
const FPS = 8;
const FRAME_DELAY_MS = Math.round(1000 / FPS); // 125ms
const MAX_WIDTH = 560;

// Compile tiny native macOS AVFoundation frame extractor once (0.3s, zero Swift SDK issues)
execFileSync(
  'clang',
  [
    '-fobjc-arc',
    '-O2',
    objcScript,
    '-framework', 'Foundation',
    '-framework', 'AVFoundation',
    '-framework', 'CoreMedia',
    '-framework', 'CoreGraphics',
    '-framework', 'ImageIO',
    '-framework', 'UniformTypeIdentifiers',
    '-o', extractorBin,
  ],
  { stdio: 'pipe' },
);

fs.mkdirSync(previewsDir, { recursive: true });
const featuredData = JSON.parse(fs.readFileSync(featuredVideosPath, 'utf8'));
const entries = featuredData.entries || {};

const results = [];

for (const [id, info] of Object.entries(entries)) {
  const mp4Path = path.join(mp4SourceDir, `${id}.mp4`);
  if (!fs.existsSync(mp4Path)) {
    throw new Error(`Missing MP4 for featured item ${id}: ${mp4Path}`);
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `kling-frames-${id}-`));
  try {
    const extractOut = execFileSync(
      extractorBin,
      [mp4Path, tmpDir, String(MAX_WIDTH), String(FPS)],
      { encoding: 'utf8' },
    ).trim();
    const meta = JSON.parse(extractOut);

    const frameFiles = fs
      .readdirSync(tmpDir)
      .filter((f) => f.endsWith('.png'))
      .sort()
      .map((f) => path.join(tmpDir, f));

    if (frameFiles.length < 6) {
      throw new Error(`Too few frames extracted for ${id}: ${frameFiles.length}`);
    }

    const outWebp = path.join(previewsDir, `${id}.webp`);
    let finalBytes = 0;
    let usedQuality = 65;

    for (const q of [68, 56, 46, 38]) {
      usedQuality = q;
      const args = ['-loop', '0', '-mixed', '-q', String(q), '-m', '4', '-d', String(FRAME_DELAY_MS), ...frameFiles, '-o', outWebp];
      execFileSync('/opt/homebrew/bin/img2webp', args, { stdio: 'pipe' });
      finalBytes = fs.statSync(outWebp).size;
      if (finalBytes <= TARGET_MAX_BYTES) break;
    }

    // Update data/featured-videos.json with the local repo-relative animated preview path
    info.animatedPreviewUrl = `assets/previews/${id}.webp`;
    results.push({
      id,
      title: info.title,
      frames: frameFiles.length,
      durationSec: meta.duration,
      quality: usedQuality,
      bytes: finalBytes,
      kb: Math.round(finalBytes / 1024),
    });
    console.log(`✅ ${id} (${info.title}): ${frameFiles.length} frames -> ${Math.round(finalBytes / 1024)} KB (q=${usedQuality})`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

fs.writeFileSync(featuredVideosPath, `${JSON.stringify(featuredData, null, 2)}\n`, 'utf8');
const totalKB = results.reduce((s, r) => s + r.kb, 0);
console.log(JSON.stringify({ status: 'ok', count: results.length, totalKB, results }, null, 2));
