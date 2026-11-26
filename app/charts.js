// NusaStat charts: small hand-rolled SVG builders. No chart library, no
// network — every chart is drawn from the data file at load time.

function svgEl(tag, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, val] of Object.entries(attrs)) el.setAttribute(key, val);
  return el;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const out = [];
  for (let v = start; v <= max + size * 0.001; v += size) out.push(v);
  return out;
}

function fmtNum(v, digits) {
  return v.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// Line chart with dots and value labels. points: [{x: label, y: number}]
function lineChart(points, opts) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 16, padT = 18, padB = 34;
  const ys = points.map((p) => p.y);
  let min = Math.min(...ys);
  let max = Math.max(...ys);
  const pad = (max - min) * 0.15 || 1;
  min -= pad;
  max += pad;
  const xAt = (i) => padL + (i * (w - padL - padR)) / Math.max(points.length - 1, 1);
  const yAt = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik garis' });
  svg.setAttribute('class', 'chart-svg');
  for (const t of niceTicks(min, max, 4)) {
    svg.appendChild(svgEl('line', { x1: padL, x2: w - padR, y1: yAt(t), y2: yAt(t), class: 'grid' }));
    const lab = svgEl('text', { x: padL - 8, y: yAt(t) + 4, class: 'tick', 'text-anchor': 'end' });
    lab.textContent = fmtNum(t, opts.decimals ?? 1);
    svg.appendChild(lab);
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('path', { d: path, class: 'line-path', fill: 'none' }));
  points.forEach((p, i) => {
    svg.appendChild(svgEl('circle', { cx: xAt(i), cy: yAt(p.y), r: 5, class: 'dot' }));
    const lab = svgEl('text', { x: xAt(i), y: yAt(p.y) - 11, class: 'val', 'text-anchor': 'middle' });
    lab.textContent = fmtNum(p.y, opts.decimals ?? 1);
    svg.appendChild(lab);
    const xl = svgEl('text', { x: xAt(i), y: h - 10, class: 'tick', 'text-anchor': 'middle' });
    xl.textContent = p.x;
    svg.appendChild(xl);
  });
  return svg;
}

// Vertical bar chart. points: [{x: label, y: number}]
function barChart(points, opts) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 16, padT = 26, padB = 34;
  const ys = points.map((p) => p.y);
  const min = Math.min(0, ...ys);
  const max = Math.max(...ys);
  const yAt = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min || 1);
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label || 'Grafik batang' });
  svg.setAttribute('class', 'chart-svg');
  const zeroY = yAt(0);
  svg.appendChild(svgEl('line', { x1: padL, x2: w - padR, y1: zeroY, y2: zeroY, class: 'axis' }));
  for (const t of niceTicks(min, max, 4)) {
    svg.appendChild(svgEl('line', { x1: padL, x2: w - padR, y1: yAt(t), y2: yAt(t), class: 'grid' }));
    const lab = svgEl('text', { x: padL - 8, y: yAt(t) + 4, class: 'tick', 'text-anchor': 'end' });
    lab.textContent = fmtNum(t, opts.decimals ?? 1);
    svg.appendChild(lab);
  }
  const slot = (w - padL - padR) / points.length;
  const bw = Math.min(56, slot * 0.6);
  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = yAt(Math.max(p.y, 0));
    const bot = yAt(Math.min(p.y, 0));
    const bar = svgEl('rect', { x: cx - bw / 2, y: top, width: bw, height: Math.max(bot - top, 2), rx: 4, class: p.y < 0 ? 'bar neg' : 'bar' });
    svg.appendChild(bar);
    const lab = svgEl('text', { x: cx, y: (p.y < 0 ? zeroY - 8 : top - 8), class: 'val', 'text-anchor': 'middle' });
    lab.textContent = fmtNum(p.y, opts.decimals ?? 1);
    svg.appendChild(lab);
    const xl = svgEl('text', { x: cx, y: h - 10, class: 'tick', 'text-anchor': 'middle' });
    xl.textContent = p.x;
    svg.appendChild(xl);
  });
  return svg;
}

// Horizontal share bars. rows: [{name, value, display}]
function shareBars(rows, opts) {
  const wrap = document.createElement('div');
  wrap.className = 'sharebars';
  const max = Math.max(...rows.map((r) => r.value));
  for (const r of rows) {
    const row = document.createElement('div');
    row.className = 'share-row';
    const name = document.createElement('div');
    name.className = 'share-name';
    name.textContent = r.name;
    const track = document.createElement('div');
    track.className = 'share-track';
    const fill = document.createElement('div');
    fill.className = 'share-fill';
    fill.style.width = `${(r.value / max) * 100}%`;
    track.appendChild(fill);
    const val = document.createElement('div');
    val.className = 'share-val';
    val.textContent = r.display;
    row.append(name, track, val);
    wrap.appendChild(row);
  }
  return wrap;
}

// Donut for a single share (used on the home page for Jawa's population share).
function donut(share, label, sub) {
  const size = 150;
  const r = 62;
  const c = 2 * Math.PI * r;
  const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': label });
  svg.setAttribute('class', 'donut');
  svg.appendChild(svgEl('circle', { cx: 75, cy: 75, r, class: 'donut-bg' }));
  const arc = svgEl('circle', { cx: 75, cy: 75, r, class: 'donut-fg' });
  arc.setAttribute('stroke-dasharray', `${(share / 100) * c} ${c}`);
  svg.appendChild(arc);
  const big = svgEl('text', { x: 75, y: 72, class: 'donut-num', 'text-anchor': 'middle' });
  big.textContent = fmtNum(share, 1) + '%';
  const small = svgEl('text', { x: 75, y: 94, class: 'donut-sub', 'text-anchor': 'middle' });
  small.textContent = sub;
  svg.append(big, small);
  return svg;
}
