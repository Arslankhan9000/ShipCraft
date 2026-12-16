#!/usr/bin/env node
/**
 * ShipCraft Human-Vision Motion Pack Extractor for UI/UX animation videos (.mp4, .mov, .webm, .gif).
 * Generates 4 animator-grade artifacts so ANY vision AI perceives motion like a human eye:
 *   1. contact_sheet.png   — Single 4xN filmstrip with exact ms timestamps burned onto every tile
 *   2. motion_trail.png    — Onion-skin composite revealing path curvature, easing spacing & spring overshoot
 *   3. motion_diff.png     — Pixel-difference filmstrip highlighting every moving/fading/scaling element
 *   4. motion_timeline.json — Metadata (width, height, fps, durationSec) + exact frame-to-ms map
 *
 * Uses host `ffmpeg`/`ffprobe` when installed; degrades gracefully if absent.
 * Usage:
 *   node scripts/extract-keyframes.mjs <video-path> [--fps 15] [--max-frames 16] [--cols 4] [--out <dir>]
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

function parseArgs(argv) {
  const opts = { video: '', fps: 15, maxFrames: 16, cols: 4, out: '', help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--fps' && argv[i + 1]) opts.fps = Math.max(1, Number(argv[++i]) || 15);
    else if (a === '--max-frames' && argv[i + 1]) opts.maxFrames = Math.max(2, Number(argv[++i]) || 16);
    else if (a === '--cols' && argv[i + 1]) opts.cols = Math.max(2, Number(argv[++i]) || 4);
    else if (a === '--out' && argv[i + 1]) opts.out = argv[++i];
    else if (a === '--help' || a === '-h') opts.help = true;
    else if (!a.startsWith('-') && !opts.video) opts.video = a;
  }
  return opts;
}

function hasBinary(name) {
  try {
    execFileSync(name, ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function runFfmpegSafe(args) {
  try {
    execFileSync('ffmpeg', args, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || !opts.video) {
    console.log('Usage: node scripts/extract-keyframes.mjs <video-path> [--fps 15] [--max-frames 16] [--cols 4] [--out <dir>]');
    process.exit(opts.help ? 0 : 1);
  }

  const absVideo = path.resolve(opts.video);
  if (!fs.existsSync(absVideo)) {
    console.error(`Video file not found: ${absVideo}`);
    process.exit(1);
  }

  if (!hasBinary('ffmpeg')) {
    console.log(JSON.stringify({
      status: 'DEGRADED — ffmpeg not installed',
      fallbackStrategy: [
        '1. If your agent supports native video reading (e.g., Gemini/Antigravity read_file on .mp4/.mov), inspect the video directly first.',
        '2. Install ffmpeg (`brew install ffmpeg` on macOS, `apt install ffmpeg` on Linux) to generate the 4-view Human-Vision Motion Pack (contact_sheet.png, motion_trail.png, motion_diff.png, motion_timeline.json).',
        '3. Otherwise ask the user for 5 sequential screenshots: rest -> touch-down -> mid-flight -> peak/overshoot -> settle.',
      ],
      video: absVideo,
    }, null, 2));
    process.exit(0);
  }

  let meta = {};
  if (hasBinary('ffprobe')) {
    try {
      const probe = execFileSync(
        'ffprobe',
        ['-v', 'quiet', '-print_format', 'json', '-show_format', '-show_streams', absVideo],
        { encoding: 'utf8' }
      );
      const parsed = JSON.parse(probe);
      const vStream = (parsed.streams || []).find((s) => s.codec_type === 'video') || {};
      meta = {
        width: vStream.width || null,
        height: vStream.height || null,
        sourceFps: vStream.r_frame_rate || null,
        durationSec: parsed.format?.duration ? Number(Number(parsed.format.duration).toFixed(3)) : null,
      };
    } catch {
      // Non-fatal
    }
  }

  const outDir = opts.out
    ? path.resolve(opts.out)
    : fs.mkdtempSync(path.join(os.tmpdir(), 'shipcraft-motion-'));
  fs.mkdirSync(outDir, { recursive: true });

  // 1. Extract individual keyframes at high temporal resolution
  const framePattern = path.join(outDir, 'frame_%03d.png');
  runFfmpegSafe(['-y', '-i', absVideo, '-vf', `fps=${opts.fps}`, '-frames:v', String(opts.maxFrames), framePattern]);

  const frameFiles = fs.readdirSync(outDir).filter((f) => /^frame_\d+\.png$/.test(f)).sort();
  const rows = Math.max(1, Math.ceil(frameFiles.length / opts.cols));
  const stepMs = Math.round(1000 / opts.fps);

  // 2. Chronological Contact Sheet (all frames side-by-side in ONE image; tries ms timestamp overlay, falls back to clean tile)
  const contactSheet = path.join(outDir, 'contact_sheet.png');
  const tileFilterWithText = `fps=${opts.fps},scale=360:-1,drawbox=x=0:y=0:w=110:h=26:color=black@0.75:t=fill,drawtext=text='%{pts\\:hms}':x=8:y=6:fontsize=16:fontcolor=white,tile=${opts.cols}x${rows}`;
  const tileFilterPlain = `fps=${opts.fps},scale=360:-1,tile=${opts.cols}x${rows}`;
  const hasContactSheet =
    runFfmpegSafe(['-y', '-i', absVideo, '-vf', tileFilterWithText, '-frames:v', '1', contactSheet]) ||
    runFfmpegSafe(['-y', '-i', absVideo, '-vf', tileFilterPlain, '-frames:v', '1', contactSheet]);

  // 3. Onion-Skin Motion Trail Composite (reveals curved path, acceleration spacing & spring overshoot)
  const motionTrail = path.join(outDir, 'motion_trail.png');
  const mixFrames = Math.min(8, Math.max(2, frameFiles.length));
  const hasMotionTrail = runFfmpegSafe([
    '-y', '-i', absVideo,
    '-vf', `fps=${opts.fps},scale=540:-1,tmix=frames=${mixFrames}:weights='1 1 1 1 1 1 1 1'`,
    '-frames:v', '1', motionTrail,
  ]);

  // 4. Pixel-Difference Heatmap Contact Sheet (static pixels turn black; every moving/fading element glows)
  const motionDiff = path.join(outDir, 'motion_diff.png');
  const hasMotionDiff = runFfmpegSafe([
    '-y', '-i', absVideo,
    '-vf', `fps=${opts.fps},scale=360:-1,tblend=all_mode=difference,eq=brightness=0.05:contrast=2.5,tile=${opts.cols}x${rows}`,
    '-frames:v', '1', motionDiff,
  ]);

  // 5. Quantitative Motion Timeline JSON
  const timeline = {
    status: 'OK',
    video: absVideo,
    metadata: meta,
    extractedFps: opts.fps,
    stepMs,
    frameCount: frameFiles.length,
    outputDir: outDir,
    artifacts: {
      contactSheet: hasContactSheet ? contactSheet : null,
      motionTrail: hasMotionTrail ? motionTrail : null,
      motionDiff: hasMotionDiff ? motionDiff : null,
    },
    frames: frameFiles.map((f, idx) => ({
      file: path.join(outDir, f),
      index: idx + 1,
      timestampMs: idx * stepMs,
    })),
  };

  fs.writeFileSync(path.join(outDir, 'motion_timeline.json'), JSON.stringify(timeline, null, 2), 'utf8');
  console.log(JSON.stringify(timeline, null, 2));
}

main();
