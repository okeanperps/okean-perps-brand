// Renders the Okean Perps logo, wordmark and X banner from the mark's paths and colours in
// src/brand.mjs. Text is drawn as outlines from DM Sans and DM Mono, so no file needs a font.
//
//   node scripts/render.mjs           writes every file
//   node scripts/render.mjs --check   fails if any file differs from a fresh render
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import opentype from "opentype.js";
import sharp from "sharp";
import { BRAND_COLOURS, CLEAR_SPACE, LOCKUP, MARK_RING, MARK_RING_WIDTH, MARK_WAVE } from "../src/brand.mjs";

const ROOT = resolve(import.meta.dirname, "..");
const require = createRequire(import.meta.url);

function loadFont(pkg, file) {
  return opentype.loadSync(join(dirname(require.resolve(`${pkg}/package.json`)), "files", file));
}

const FONTS = {
  sans400: loadFont("@fontsource/dm-sans", "dm-sans-latin-400-normal.woff"),
  sans700: loadFont("@fontsource/dm-sans", "dm-sans-latin-700-normal.woff"),
  mono400: loadFont("@fontsource/dm-mono", "dm-mono-latin-400-normal.woff"),
};

const num = (n) => String(Math.round(n * 100) / 100);

/** The mark at (x, y), `size` wide, in one colour. */
function mark(colour, x, y, size) {
  const s = size / 32;
  return (
    `<g transform="translate(${num(x)} ${num(y)}) scale(${num(s)})">` +
    `<path d="${MARK_RING}" fill="none" stroke="${colour}" stroke-width="${MARK_RING_WIDTH}" stroke-linecap="round"/>` +
    `<path d="${MARK_WAVE}" fill="${colour}"/>` +
    `</g>`
  );
}

/**
 * Runs of text set as outlines from `x` on the baseline `y`. Each run has its own font, size,
 * colour and tracking (in em, after every letter, as CSS letter-spacing). Returns the paths and
 * the width up to the last letter's edge.
 */
function textRuns(runs, x, y) {
  let cx = x;
  let parts = "";
  let lastTracking = 0;
  for (const run of runs) {
    cx += (run.space ?? 0) * run.size;
    const font = run.font;
    const scale = run.size / font.unitsPerEm;
    const glyphs = font.stringToGlyphs(run.text);
    let d = "";
    glyphs.forEach((glyph, i) => {
      d += glyph.getPath(cx, y, run.size).toPathData(2);
      cx += glyph.advanceWidth * scale + run.tracking * run.size;
      if (i < glyphs.length - 1) cx += font.getKerningValue(glyph, glyphs[i + 1]) * scale;
    });
    parts += `<path d="${d}" fill="${run.fill}"/>`;
    lastTracking = run.tracking * run.size;
  }
  return { svg: parts, width: cx - lastTracking - x };
}

function capHeight(font, size) {
  return (font.tables.os2.sCapHeight / font.unitsPerEm) * size;
}

/** The mark and the wordmark, the mark `size` high, its top left at (x, y). */
function lockup(theme, x, y, size) {
  const c = BRAND_COLOURS[theme];
  const fontSize = LOCKUP.fontSize * size;
  const baseline = y + size / 2 + capHeight(FONTS.sans700, fontSize) / 2;
  const text = textRuns(
    [
      { text: LOCKUP.name.text, font: FONTS.sans700, size: fontSize, tracking: LOCKUP.name.tracking, fill: c.ink },
      {
        text: LOCKUP.product.text,
        font: FONTS.sans400,
        size: fontSize,
        tracking: LOCKUP.product.tracking,
        space: LOCKUP.product.space,
        fill: c.muted,
      },
    ],
    x + size + LOCKUP.gap * size,
    baseline,
  );
  return { svg: mark(c.mark, x, y, size) + text.svg, width: size + LOCKUP.gap * size + text.width };
}

function svgDoc(width, height, body) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${num(width)}" height="${num(height)}" viewBox="0 0 ${num(width)} ${num(height)}">` +
    `${body}</svg>\n`
  );
}

/** The mark on a solid square, 9 grid units of space on each side, as the profile pictures use. */
function logoSvg(theme) {
  const c = BRAND_COLOURS[theme];
  const size = 1024;
  const markSize = (size * 32) / 50;
  const pad = (size - markSize) / 2;
  return svgDoc(size, size, `<rect width="${size}" height="${size}" fill="${c.background}"/>${mark(c.mark, pad, pad, markSize)}`);
}

/** The lockup on a clear background, with the clear space around it. */
function wordmarkSvg(theme) {
  const size = 128;
  const pad = CLEAR_SPACE * size;
  const { svg, width } = lockup(theme, pad, pad, size);
  return svgDoc(width + pad * 2, size + pad * 2, svg);
}

/** The X header, 1500 by 500, with its copy right of the profile picture. */
function bannerSvg() {
  const c = BRAND_COLOURS.dark;
  const W = 1500;
  const H = 500;
  const left = 562;
  const defs =
    `<defs>` +
    `<radialGradient id="glow" cx="1010" cy="40" r="560" gradientUnits="userSpaceOnUse">` +
    `<stop offset="0" stop-color="${c.mark}" stop-opacity="0.16"/><stop offset="1" stop-color="${c.mark}" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="glow2" cx="1380" cy="470" r="420" gradientUnits="userSpaceOnUse">` +
    `<stop offset="0" stop-color="${c.mark}" stop-opacity="0.09"/><stop offset="1" stop-color="${c.mark}" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">` +
    `<stop offset="0.3" stop-color="#fff" stop-opacity="0"/><stop offset="0.75" stop-color="#fff" stop-opacity="1"/></linearGradient>` +
    `<mask id="gridMask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>` +
    `<pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">` +
    `<path d="M50 0H0V50" fill="none" stroke="${c.muted}" stroke-opacity="0.06" stroke-width="1"/></pattern>` +
    `</defs>`;
  const background =
    `<rect width="${W}" height="${H}" fill="${c.background}"/>` +
    `<rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#gridMask)"/>` +
    `<rect width="${W}" height="${H}" fill="url(#glow)"/>` +
    `<rect width="${W}" height="${H}" fill="url(#glow2)"/>`;
  const waves =
    `<path d="M0 418C260 404 520 448 820 404S1300 360 1500 410V500H0Z" fill="${c.mark}" fill-opacity="0.05"/>` +
    `<path d="M0 418C260 404 520 448 820 404S1300 360 1500 410" fill="none" stroke="${c.mark}" stroke-opacity="0.35" stroke-width="1.5"/>` +
    `<path d="M0 446C300 432 560 468 880 436S1320 410 1500 440V500H0Z" fill="${c.mark}" fill-opacity="0.07"/>`;

  const brand = lockup("dark", left, 108, 100);
  const tagline = textRuns(
    [
      { text: "Perpetuals for ", font: FONTS.sans400, size: 38, tracking: 0, fill: c.ink },
      { text: "every token", font: FONTS.sans700, size: 38, tracking: 0, fill: c.accentText },
      { text: ", pool and launch.", font: FONTS.sans400, size: 38, tracking: 0, fill: c.ink },
    ],
    left,
    282,
  );
  const dot = { text: "  ·  ", font: FONTS.mono400, size: 17, tracking: 0.2, fill: c.mark };
  const facts = textRuns(
    ["ISOLATED MARGIN", "TIME-AVERAGED PRICES", "NO ADMIN KEYS"].flatMap((text, i) => [
      ...(i > 0 ? [dot] : []),
      { text, font: FONTS.mono400, size: 17, tracking: 0.2, fill: c.muted },
    ]),
    left,
    340,
  );
  return svgDoc(W, H, defs + background + waves + brand.svg + tagline.svg + facts.svg);
}

/** Every file: its path, its SVG, and for a PNG the scale it is rendered at. */
const OUTPUTS = [];
for (const theme of ["dark", "light"]) {
  const logo = logoSvg(theme);
  OUTPUTS.push({ path: `logo/okean-perps-logo-${theme}.svg`, svg: logo });
  for (const size of [1024, 512]) {
    OUTPUTS.push({ path: `logo/okean-perps-logo-${theme}-${size}.png`, svg: logo, png: size / 1024 });
  }
  const wordmark = wordmarkSvg(theme);
  OUTPUTS.push({ path: `wordmark/okean-perps-wordmark-${theme}.svg`, svg: wordmark });
  OUTPUTS.push({ path: `wordmark/okean-perps-wordmark-${theme}.png`, svg: wordmark, png: 2 });
}
const banner = bannerSvg();
OUTPUTS.push({ path: "banner/okean-perps-x-banner.svg", svg: banner });
OUTPUTS.push({ path: "banner/okean-perps-x-banner.png", svg: banner, png: 1 });

function renderPng(svg, scale) {
  return sharp(Buffer.from(svg), { density: 72 * scale }).png({ compressionLevel: 9 });
}

/** How far any channel of any pixel may differ from a fresh render: PNG encoders vary by platform. */
const PIXEL_TOLERANCE = 2;

async function samePixels(file, svg, scale) {
  const [a, b] = await Promise.all([
    sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true }),
    renderPng(svg, scale).ensureAlpha().raw().toBuffer({ resolveWithObject: true }),
  ]);
  if (a.info.width !== b.info.width || a.info.height !== b.info.height) return false;
  for (let i = 0; i < a.data.length; i++) {
    if (Math.abs(a.data[i] - b.data[i]) > PIXEL_TOLERANCE) return false;
  }
  return true;
}

const check = process.argv.includes("--check");
let wrong = 0;
for (const out of OUTPUTS) {
  const file = join(ROOT, out.path);
  if (check) {
    const ok = existsSync(file) && (out.png ? await samePixels(file, out.svg, out.png) : readFileSync(file, "utf8") === out.svg);
    if (!ok) {
      console.error(`differs: ${out.path}`);
      wrong++;
    }
  } else {
    mkdirSync(dirname(file), { recursive: true });
    if (out.png) await renderPng(out.svg, out.png).toFile(file);
    else writeFileSync(file, out.svg);
  }
}
if (check && wrong > 0) {
  console.error("Run node scripts/render.mjs and commit the result.");
  process.exit(1);
}
console.log(check ? `All ${OUTPUTS.length} files match.` : `Wrote ${OUTPUTS.length} files.`);
