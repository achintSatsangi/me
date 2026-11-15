import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { CHARTS } from './charts.mjs';
import { THEMES } from './chart-theme.mjs';
import { SO_PALETTE, SO_FONT, SO_ICONS } from './so-palette.mjs';

const OUT = 'public/images/charts';
const LAYOUTS = {
  wide: { w: 640, font: 14, left: 64, right: 16, top: 62, plotH: 240, keyRow: 22 },
  narrow: { w: 280, font: 13, left: 58, right: 22, top: 62, plotH: 275, keyRow: 18 },
};
const DAY = 86400000;
const days = (iso) => Math.round(Date.parse(iso) / DAY);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const label = (iso) => `${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fmt = (n) => Math.round(n * 10) / 10;

function frame(layout, theme, height, body, family = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif") {
  const { w, font } = LAYOUTS[layout];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${height}" width="${w}" height="${height}" font-family="${family.replace(/"/g, "'")}" font-size="${font}" aria-hidden="true">\n${body}</svg>\n`;
}

const bandLabelChoices = [['Opus 4.7', '1'], ['Capped', '2'], ['After update', 'After', '3']];

function render({ layout, theme, bars, colourByBand, first, last, step = 1, hueOrder = [0, 1, 2], bandLabels = bandLabelChoices, labels = [], plotTop, palette, yMax, yStep, yFormat, yTitle, series, bands, mean, markers = [], guide, xTicks, key }) {
  const L = { ...LAYOUTS[layout], ...(plotTop !== undefined && { top: plotTop }) };
  const T = { ...THEMES[theme], ...palette?.[theme] };
  const plotW = L.w - L.left - L.right;
  const slotOf = (iso) => (days(iso) - days(first)) / step;
  const span = slotOf(last) + 1;
  const x = (iso) => L.left + ((slotOf(iso) + 0.5) / span) * plotW;
  const edge = (iso, offset) => L.left + ((slotOf(iso) + offset) / span) * plotW;
  const y = (v) => L.top + L.plotH - (v / yMax) * L.plotH;
  const bottom = L.top + L.plotH;
  const keyLines = key[layout];
  const height = bottom + 34 + keyLines.length * L.keyRow + 8;
  const o = [];
  const bandIndex = (iso) => Math.max(0, bands.findIndex((b) => iso >= b.from && iso <= b.to));
  const splitByBand = (seg) => {
    const runs = [];
    seg.forEach((p, i) => {
      const index = bandIndex(p.date);
      if (!runs.length || runs.at(-1).index !== index) runs.push({ index, tone: T.hues[hueOrder[index]], points: i ? [seg[i - 1]] : [] });
      runs.at(-1).points.push(p);
    });
    return runs;
  };

  if (bands) {
    bands.forEach((b, i) => {
      const x0 = edge(b.from, 0);
      const x1 = edge(b.to, 1);
      o.push(`<rect x="${fmt(x0)}" y="${L.top}" width="${fmt(x1 - x0)}" height="${L.plotH}" fill="${T.hues[hueOrder[i]]}" fill-opacity="${T.bandOpacities[hueOrder[i]]}"/>`);
      if (bandLabels) o.push(`<text x="${fmt((x0 + x1) / 2)}" y="${L.top - 8}" text-anchor="middle" fill="${T.ink}" font-weight="600">${esc(bandLabels[i].find((t) => t.length === 1 || t.length * L.font * 0.6 + 8 <= x1 - x0))}</text>`);
    });
  }
  for (let v = 0; v <= yMax; v += yStep) {
    o.push(`<line x1="${L.left}" x2="${L.w - L.right}" y1="${fmt(y(v))}" y2="${fmt(y(v))}" stroke="${T.rule}" stroke-width="1"/>`);
    o.push(`<text x="${L.left - 8}" y="${fmt(y(v) + 4.5)}" text-anchor="end" fill="${T.muted}">${yFormat(v)}</text>`);
  }
  o.push(`<line x1="${L.left}" x2="${L.w - L.right}" y1="${bottom}" y2="${bottom}" stroke="${T.muted}" stroke-width="1"/>`);
  (Array.isArray(xTicks) ? xTicks : xTicks[layout]).forEach((iso) => {
    o.push(`<line x1="${fmt(x(iso))}" x2="${fmt(x(iso))}" y1="${bottom}" y2="${bottom + 5}" stroke="${T.muted}" stroke-width="1"/>`);
    o.push(`<text x="${fmt(x(iso))}" y="${bottom + 22}" text-anchor="middle" fill="${T.muted}">${label(iso)}</text>`);
  });
  o.push(`<text transform="translate(14 ${fmt(L.top + L.plotH / 2)}) rotate(-90)" text-anchor="middle" fill="${T.muted}">${esc(yTitle[layout])}</text>`);

  if (mean) {
    bands.forEach((b, i) => {
      const m = typeof mean[i] === 'number' ? { value: mean[i], from: b.from, to: b.to } : mean[i];
      o.push(`<line x1="${fmt(edge(m.from, 0))}" x2="${fmt(edge(m.to, 1))}" y1="${fmt(y(m.value))}" y2="${fmt(y(m.value))}" stroke="${T.hues[hueOrder[i]]}" stroke-width="3"/>`);
    });
  }
  markers.forEach((m) => {
    const mx = fmt(x(m.date));
    o.push(`<line x1="${mx}" x2="${mx}" y1="${L.top - 24}" y2="${bottom}" stroke="${T.ink}" stroke-width="${m.solid ? 2 : 1.5}"${m.solid ? '' : ' stroke-dasharray="2 3"'}/>`);
    const lines = m.lines[layout];
    const gap = m.side === 'left' ? -6 : 6;
    lines.forEach((line, i) => {
      const ly = L.top - 30 - (lines.length - 1 - i) * (L.font + 2) + (m.lowered ?? 0);
      o.push(`<text x="${fmt(Number(mx) + gap)}" y="${ly}" text-anchor="${m.side === 'left' ? 'end' : 'start'}" fill="${T.ink}">${esc(line)}</text>`);
    });
  });
  if (bars) {
    const slot = plotW / span;
    const barShare = layout === 'narrow' ? 0.58 : 0.7;
    series[0].forEach((p) => {
      const top = y(p.value);
      const tone = T.hues[hueOrder[bandIndex(p.date)]];
      o.push(`<rect x="${fmt(x(p.date) - (slot * barShare) / 2)}" y="${fmt(top)}" width="${fmt(slot * barShare)}" height="${fmt(bottom - top)}" fill="${tone}"/>`);
    });
  } else series.forEach((seg) => {
    const runs = colourByBand ? splitByBand(seg) : [{ tone: T.ink, points: seg }];
    runs.forEach((run) => {
      const pts = run.points.map((p) => `${fmt(x(p.date))},${fmt(y(p.value))}`).join(' ');
      o.push(`<polyline points="${pts}" fill="none" stroke="${run.tone ?? T.ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);
    });
  });
  if (guide) {
    o.push(`<line x1="${L.left}" x2="${L.w - L.right}" y1="${fmt(y(guide.value))}" y2="${fmt(y(guide.value))}" stroke="${T.ink}" stroke-width="2" stroke-dasharray="8 4"/>`);
    o.push(`<text x="${L.w - L.right - 4}" y="${fmt(y(guide.value) - 7)}" text-anchor="end" fill="${T.ink}" font-weight="600" stroke="${T.paper}" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(guide.label[layout])}</text>`);
  }
  labels.forEach((l) => {
    const lx = l.date ? x(l.date) + l.dx : L.w - L.right - 4;
    l.lines[layout].forEach((line, i) => {
      o.push(`<text x="${fmt(lx)}" y="${fmt(y(l.value) + (l.dy ?? 0) + i * (L.font + 2))}" text-anchor="${l.date && !l.anchorEnd ? 'start' : 'end'}" fill="${T.ink}" font-weight="600" stroke="${T.paper}" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(line)}</text>`);
    });
  });
  keyLines.forEach((line, i) => {
    const ky = bottom + 34 + 14 + i * L.keyRow - 4;
    const x0 = layout === 'narrow' ? 4 : L.left - 8;
    if (line.swatch !== undefined) o.push(`<rect x="${x0}" y="${ky - 11}" width="12" height="12" rx="2" fill="${T.hues[line.swatch]}"/>`);
    o.push(`<text x="${x0 + 18}" y="${ky}" fill="${line.indent ? T.muted : T.ink}">${esc(line.text)}</text>`);
  });
  return frame(layout, theme, height, o.join('\n') + '\n');
}

const write = (name, layout, theme, svg) => writeFileSync(`${OUT}/${name}-${theme}${layout === 'narrow' ? '-narrow' : ''}.svg`, svg);
mkdirSync(OUT, { recursive: true });
const wanted = new Set(CHARTS.map((c) => c.name));
for (const file of readdirSync(OUT)) {
  const name = file.match(/^(.*)-(?:light|dark)(?:-narrow)?\.svg$/)?.[1];
  if (!wanted.has(name)) rmSync(`${OUT}/${file}`);
}

const spend = JSON.parse(readFileSync('src/data/chart-spend-billing.json', 'utf8'));
const byPeriod = (p) => spend.filter((r) => r.period === p);
const periodBounds = ['A', 'B', 'C'].map((p) => ({ from: byPeriod(p)[0].date, to: byPeriod(p).at(-1).date }));
const periodMean = ['A', 'B', 'C'].map((p) => byPeriod(p).reduce((s, r) => s + r.index, 0) / byPeriod(p).length);
const segments = [];
spend.forEach((r, i) => {
  const point = { date: r.date, value: r.index };
  if (i === 0 || days(r.date) - days(spend[i - 1].date) > 1) segments.push([point]);
  else segments.at(-1).push(point);
});
const avg = (i) => Math.round(periodMean[i]);
const yTitleText = 'Daily billed spend (Opus 4.7 average = 100)';

const spendBillingChart = {
  first: spend[0].date,
  last: spend.at(-1).date,
  yMax: 400,
  yStep: 100,
  yFormat: String,
  yTitle: { wide: yTitleText, narrow: yTitleText },
  series: segments,
  bands: periodBounds,
  mean: periodMean,
  markers: [
    { date: '2026-10-02', side: 'left', solid: true, lines: { wide: ['Claude Code 2.1.287'], narrow: ['Claude Code', '2.1.287'] } },
    { date: '2026-10-03', side: 'right', lines: { wide: ['Habits start'], narrow: ['Habits', 'start'] } },
  ],
  xTicks: ['2026-09-01', '2026-09-15', '2026-10-01'],
  key: {
    wide: [
      { text: `1  Opus 4.7 (1M window), 25 Aug–25 Sep, average ${avg(0)}`, swatch: 0 },
      { text: `2  Opus 4.8 and 5.5, before 3 October, 27 Sep–2 Oct, average ${avg(1)}`, swatch: 1 },
      { text: `3  Opus 5.5, from 3 October, 3–14 Oct, average ${avg(2)}`, swatch: 2 },
    ],
    narrow: [
      { text: '1  Opus 4.7 (1M window)', swatch: 0 },
      { text: `25 Aug–25 Sep, average ${avg(0)}`, indent: true },
      { text: '2  Opus 4.8 and 5.5, before 3 October', swatch: 1 },
      { text: `27 Sep–2 Oct, average ${avg(1)}`, indent: true },
      { text: '3  Opus 5.5, from 3 October', swatch: 2 },
      { text: `3–14 Oct, average ${avg(2)}`, indent: true },
    ],
  },
};

const context = JSON.parse(readFileSync('src/data/chart-context.json', 'utf8'));
const contextChart = {
  first: context[0].date,
  last: context.at(-1).date,
  yMax: 1000,
  yStep: 200,
  yFormat: (v) => (v === 0 ? '0' : v === 1000 ? '1M' : `${v}k`),
  yTitle: { wide: 'Largest context per day (tokens)', narrow: 'Largest context per day (tokens)' },
  colourByBand: true,
  series: [context.map((r) => ({ date: r.date, value: r.tokens / 1000 }))],
  bands: [
    { from: '2026-09-08', to: '2026-09-26' },
    { from: '2026-09-27', to: '2026-10-01' },
    { from: '2026-10-02', to: '2026-10-14' },
  ],
  guide: { value: 167, label: { wide: '167k compaction point', narrow: '167k' } },
  markers: [
    { date: '2026-09-27', side: 'left', lines: { wide: ['Model switch'], narrow: ['Model', 'switch'] } },
    { date: '2026-10-02', side: 'right', solid: true, lines: { wide: ['Claude Code 2.1.287'], narrow: ['Claude Code', '2.1.287'] } },
  ],
  xTicks: {
    wide: ['2026-09-08', '2026-09-15', '2026-09-22', '2026-09-29', '2026-10-06', '2026-10-13'],
    narrow: ['2026-09-08', '2026-09-22', '2026-10-06'],
  },
  key: {
    wide: [
      { text: '1  Opus 4.7 (1M window), 8–26 Sep', swatch: 0 },
      { text: '2  Opus 4.8/5.5, 200k cap, 27 Sep–1 Oct', swatch: 1 },
      { text: '3  Opus 5.5 after 2.1.287, 2–14 Oct', swatch: 2 },
    ],
    narrow: [
      { text: '1  Opus 4.7 (1M window)', swatch: 0 },
      { text: '8–26 Sep', indent: true },
      { text: '2  Opus 4.8/5.5, 200k cap', swatch: 1 },
      { text: '27 Sep–1 Oct', indent: true },
      { text: '3  Opus 5.5 after 2.1.287', swatch: 2 },
      { text: '2–14 Oct', indent: true },
      { text: 'Dashed line: 167k compaction point', indent: true },
    ],
  },
};

const contextBars = {
  ...contextChart,
  bars: true,
  series: [contextChart.series[0]],
};

const alerts = JSON.parse(readFileSync('src/data/chart-alerts-weekly.json', 'utf8'));
const alertsAverage = (from, to) => {
  const rows = alerts.filter((r) => r.date >= from && r.date <= to);
  return rows.reduce((sum, r) => sum + r.total, 0) / rows.length;
};
const alertsChart = {
  bars: true,
  step: 7,
  hueOrder: [2, 1],
  bandLabels: null,
  plotTop: 14,
  palette: SO_PALETTE,
  first: alerts[0].date,
  last: alerts.at(-1).date,
  yMax: 1500,
  yStep: 500,
  yFormat: (v) => v.toLocaleString('en-US'),
  yTitle: { wide: 'Alert messages per week', narrow: 'Alert messages per week' },
  series: [alerts.map((r) => ({ date: r.date, value: r.total }))],
  bands: [
    { from: '2026-06-29', to: '2026-09-14' },
    { from: '2026-09-21', to: '2026-09-28' },
  ],
  mean: [
    { value: alertsAverage('2026-07-06', '2026-09-07'), from: '2026-07-06', to: '2026-09-07' },
    alertsAverage('2026-09-21', '2026-09-28'),
  ],
  labels: [
    { value: 572, dy: -8, date: '2026-09-07', dx: 22, lines: { wide: ['~570'], narrow: ['~570'] }, anchorEnd: true },
    { value: 131, dy: -34, lines: { wide: ['~120'], narrow: ['~120'] } },
    { value: 1267, dy: 5, date: '2026-06-29', dx: 14, lines: { wide: ['Outage, 1 July'], narrow: ['Outage,', '1 July'] } },
  ],
  xTicks: {
    wide: ['2026-06-29', '2026-07-13', '2026-07-27', '2026-08-10', '2026-08-24', '2026-09-07', '2026-09-21'],
    narrow: ['2026-06-29', '2026-07-27', '2026-08-24', '2026-09-21'],
  },
  key: {
    wide: [
      { text: 'Summer, 29 Jun–14 Sep', swatch: 2 },
      { text: 'After the alert fixes, 21–28 Sep', swatch: 1 },
      { text: 'The summer level was inflated by a move to a new alerting system.', indent: true },
      { text: 'That story goes up in December.', indent: true },
    ],
    narrow: [
      { text: 'Summer, 29 Jun–14 Sep', swatch: 2 },
      { text: 'After the alert fixes, 21–28 Sep', swatch: 1 },
      { text: 'The summer level was inflated by a', indent: true },
      { text: 'move to a new alerting system.', indent: true },
      { text: 'That story goes up in December.', indent: true },
    ],
  },
};

const SURVEY_ROWS = [
  { label: 'Visit less for simple questions', value: 64.1, hue: 0, icon: 'eye' },
  { label: 'Contribute less', value: 26.5, hue: 0, icon: 'compose' },
  { label: 'Contribute more', value: 1.2, hue: 2, icon: 'compose' },
];
const SURVEY_NOTE = {
  wide: ['Source: Stack Overflow 2026 Developer Survey, n = 16,985.', 'Respondents could pick more than one answer.'],
  narrow: ['Source: Stack Overflow 2026', 'Developer Survey, n = 16,985.', 'Respondents could pick more', 'than one answer.'],
};
const STACKS_RADIUS = 10;

function renderSurvey({ layout, theme }) {
  const L = LAYOUTS[layout];
  const T = { ...THEMES[theme], ...SO_PALETTE[theme] };
  const pad = 8;
  const valueRoom = 84;
  const plotW = L.w - pad * 2 - valueRoom;
  const top = 36;
  const rowH = 62;
  const barH = 22;
  const bottom = top + SURVEY_ROWS.length * rowH;
  const noteLines = SURVEY_NOTE[layout];
  const height = bottom + 34 + noteLines.length * L.keyRow + 4;
  const o = [`<text x="${pad}" y="16" fill="${T.muted}">Share of respondents</text>`];
  [0, 50, 100].forEach((v) => {
    const gx = fmt(pad + (v / 100) * plotW);
    o.push(`<line x1="${gx}" x2="${gx}" y1="${top}" y2="${bottom}" stroke="${T.rule}" stroke-width="1"/>`);
    o.push(`<text x="${gx}" y="${bottom + 20}" text-anchor="${v === 0 ? 'start' : v === 100 ? 'end' : 'middle'}" fill="${T.muted}">${v}%</text>`);
  });
  SURVEY_ROWS.forEach((r, i) => {
    const rowTop = top + i * rowH;
    const barY = rowTop + 28;
    const barW = (r.value / 100) * plotW;
    const icon = SO_ICONS[r.icon];
    const scale = 16 / icon.size;
    const loud = r.hue === 2;
    o.push(`<path transform="translate(${pad} ${rowTop + 4}) scale(${scale})" d="${icon.d}" fill="${T.muted}"/>`);
    o.push(`<text x="${pad + 24}" y="${rowTop + 18}" fill="${T.ink}">${esc(r.label)}</text>`);
    o.push(`<rect x="${pad}" y="${barY}" width="${fmt(barW)}" height="${barH}" rx="2" fill="${T.hues[r.hue]}"/>`);
    const boxW = loud ? 74 : 58;
    const boxH = loud ? 34 : 28;
    const boxX = pad + barW + 8;
    const boxY = barY + barH / 2 - boxH / 2;
    o.push(`<rect x="${fmt(boxX)}" y="${fmt(boxY)}" width="${boxW}" height="${boxH}" rx="${STACKS_RADIUS}" fill="${loud ? T.loudFill : T.boxFill}" stroke="${loud ? T.hues[2] : T.boxBorder}" stroke-width="${loud ? 2 : 1}"/>`);
    o.push(`<text x="${fmt(boxX + boxW / 2)}" y="${fmt(boxY + boxH / 2 + (loud ? 7.5 : 5))}" text-anchor="middle" fill="${T.ink}" font-weight="700"${loud ? ` font-size="${L.font + 6}"` : ''}>${r.value}%</text>`);
  });
  noteLines.forEach((line, i) => {
    o.push(`<text x="${pad}" y="${bottom + 34 + 14 + i * L.keyRow - 4}" fill="${T.muted}">${esc(line)}</text>`);
  });
  return frame(layout, theme, height, '<!-- Icons: Stacks Icons, Apache-2.0, Stack Exchange Inc. -->\n' + o.join('\n') + '\n', SO_FONT);
}

const definitions = { 'spend-billing': spendBillingChart, 'context-bars': contextBars, 'alerts-weekly': alertsChart };
const renderers = { 'so-ai-usage': renderSurvey };


for (const theme of Object.keys(THEMES)) {
  for (const layout of Object.keys(LAYOUTS)) {
    for (const { name } of CHARTS) write(name, layout, theme, (renderers[name] ?? ((args) => render({ ...args, ...definitions[name] })))({ layout, theme }));
  }
}
