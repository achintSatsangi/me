import { readFileSync } from 'node:fs';
import { THEMES } from './chart-theme.mjs';
import { SO_PALETTE } from './so-palette.mjs';

const FONT = `-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, system-ui, sans-serif`;
const SUMMER_HUE = 2;
const AFTER_HUE = 1;
const FIRST_AFTER_FIX_WEEK = '2026-09-21';

export const COVER = { w: 960, h: 640, margin: 60, baseline: 560, maxBarH: 340, numeral: 56, summerNumeralY: 300, afterNumeralY: 470 };
export const OG = { w: 1200, h: 630, margin: 60, baseline: 570, maxBarH: 250, numeral: 104, summerNumeralY: 385, afterNumeralY: 430, title: ['I solved it with Claude.', 'Nobody else will find it.'] };

export function alertsCoverSvg(theme, g) {
  const T = { ...THEMES[theme], ...SO_PALETTE[theme] };
  const weeks = JSON.parse(readFileSync('src/data/chart-alerts-weekly.json', 'utf8'));
  const slot = (g.w - g.margin * 2) / weeks.length;
  const barW = slot * 0.7;
  const top = Math.max(...weeks.map((r) => r.total));
  const o = [`<rect width="${g.w}" height="${g.h}" fill="${T.paper}"/>`];
  weeks.forEach((r, i) => {
    const h = (r.total / top) * g.maxBarH;
    const hue = r.date >= FIRST_AFTER_FIX_WEEK ? AFTER_HUE : SUMMER_HUE;
    o.push(`<rect x="${(g.margin + i * slot + (slot - barW) / 2).toFixed(1)}" y="${(g.baseline - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${T.hues[hue]}"/>`);
  });
  o.push(`<line x1="${g.margin}" x2="${g.w - g.margin}" y1="${g.baseline}" y2="${g.baseline}" stroke="${T.muted}" stroke-width="2"/>`);
  const numeral = (x, y, anchor, text) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${g.numeral}" font-weight="700" letter-spacing="-0.02em" fill="${T.ink}">${text}</text>`;
  o.push(numeral(g.margin + slot * 4, g.summerNumeralY, 'start', '~570'));
  o.push(numeral(g.w - g.margin, g.afterNumeralY, 'end', '~120'));
  (g.title ?? []).forEach((line, i) => {
    o.push(`<text x="${g.margin}" y="${g.margin + 52 + i * 66}" font-size="58" font-weight="700" letter-spacing="-0.02em" fill="${T.ink}">${line}</text>`);
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${g.w} ${g.h}" width="${g.w}" height="${g.h}" font-family="${FONT}">\n${o.join('\n')}\n</svg>`;
}
