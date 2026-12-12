/* ==========================================================================
   Suhani & Parthav · Shubh Vivah
   All editable content lives in CONFIG below.
   ========================================================================== */

const VENUE = {
  name: 'Lotus Party Lawns',
  area: 'Near Vasantpur Patiya',
  city: 'Jamjodhpur, Dist. Jamnagar',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Lotus+Party+Lawns+Jamjodhpur',
};

const CONFIG = {
  names: 'Suhani & Parthav',
  mainEvent: '2027-01-26T19:30:00+05:30',            // countdown target (Hast Melap)
  siteUrl: 'https://parthavk.github.io/suhani-weds-parthav/',
  shareText: '🪔 You are warmly invited to the wedding of Suhani & Parthav · 25–26 January 2027, Lotus Party Lawns, Jamjodhpur.',

  // Optional: WhatsApp number with country code, digits only (e.g. '919876543210'). Empty hides RSVP.
  rsvpWhatsApp: '',

  // Optional background music: drop a file here and the button appears automatically.
  music: 'audio/music.mp3',

  // start: ISO time in IST · hours: used for calendar entries
  // Optional art: images/events/<id>.png (transparent) replaces the line icon in the medallion.
  events: [
    { id: 'mandap',  day: 'Day One · Mon 25 Jan', title: 'Mandap Ropan',     gu: 'મંડપ રોપણ',   start: '2027-01-25T09:00:00+05:30', hours: 2,
      note: 'The mandap is raised and Ganesh is invited first, so every ritual that follows is free of obstacles.' },
    { id: 'sangeet', day: 'Day One · Mon 25 Jan', title: 'Sangeet Sandhya',  gu: 'સંગીત સંધ્યા', start: '2027-01-25T20:00:00+05:30', hours: 3,
      note: 'An evening of music, dance and garba with both families. Comfortable footwear recommended.' },
    { id: 'haldi',   day: 'Day Two · Tue 26 Jan', title: 'Haldi Rasam',      gu: 'હલ્દી રસમ',    start: '2027-01-26T09:00:00+05:30', hours: 2,
      note: 'Turmeric, blessings and a lot of laughter on the morning of the wedding. Come dressed in soft pastel pinks.',
      dress: { label: 'Pastel pink', swatches: ['#F4C6CF', '#EBB2BE', '#F8DDE2'] } },
    { id: 'jaan',    day: 'Day Two · Tue 26 Jan', title: 'Jaan Prasthan',    gu: 'જાન પ્રસ્થાન',  start: '2027-01-26T15:30:00+05:30', hours: 2,
      note: "The groom's procession sets out, with music, dancing and the whole family." },
    { id: 'hast',    day: 'Day Two · Tue 26 Jan', title: 'Hast Melap',       gu: 'હસ્ત મેળાપ',    start: '2027-01-26T19:30:00+05:30', hours: 2, featured: true,
      note: 'The auspicious joining of hands. Suhani and Parthav are united in marriage with Vedic rites.' },
    { id: 'bhojan',  day: 'Day Two · Tue 26 Jan', title: 'Bhojan Samarambh', gu: 'ભોજન સમારંભ',  start: '2027-01-26T19:30:00+05:30', hours: 3,
      note: 'Please join us for the wedding feast.' },
  ],

  gallery: [
    { n: '01', caption: 'Where it all began',     note: 'Two families said yes, and two hearts quietly began to say forever.' },
    { n: '02', caption: 'Our engagement',         note: 'A ring, a promise, and a lifetime of choosing each other, starting today.' },
    { n: '03', caption: 'Made for each other',    note: 'Even the stars picked the same day for us to arrive. It was always going to be us.' },
    { n: '04', caption: 'Navratri nights',        note: 'Nine nights of garba, and every turn of the dance leads back to you.' },
    { n: '05', caption: 'Kanku Pagla',            note: 'Each kumkum footprint a quiet promise: this home is yours, and so is my heart.' },
    { n: '06', caption: 'First family gathering', note: 'Our first family celebration as a pair, and our eyes still found each other first.' },
    { n: '07', caption: 'First trip together',    note: 'No plans needed. Any road is the right one when we take it together.' },
    { n: '08', caption: 'Making more memories',   note: 'Still waters, carved marble, and a love that feels just as timeless.' },
  ].map(g => ({ ...g, thumb: `images/gallery/${g.n}-thumb.webp`, full: `images/gallery/${g.n}.webp` })),
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const f1 = n => n.toFixed(1);
let seed = 7;
const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

/* ==========================================================================
   ORNAMENT GENERATORS (SVG strings)
   ========================================================================== */
function marigold(x, y, r, yellow) {
  const g = yellow ? 'url(#g-mgy)' : 'url(#g-mg)';
  const edge = yellow ? '#C77F08' : '#A84A08';
  let s = `<g transform="translate(${f1(x)} ${f1(y)})"><circle r="${r}" fill="${g}"/>`;
  for (let i = 0; i < 9; i++) {
    const a = i * 40 * Math.PI / 180;
    s += `<circle cx="${f1(Math.cos(a) * r * .62)}" cy="${f1(Math.sin(a) * r * .62)}" r="${f1(r * .42)}" fill="${g}" stroke="${edge}" stroke-opacity=".38" stroke-width=".6"/>`;
  }
  return s + `<circle r="${f1(r * .4)}" fill="${g}" stroke="${edge}" stroke-opacity=".45" stroke-width=".6"/></g>`;
}

function leaf(x, y, len, ang) {
  const w = len * .22;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})">` +
    `<path d="M0 0C${f1(len * .3)} ${f1(-w)} ${f1(len * .75)} ${f1(-w * .8)} ${len} 0C${f1(len * .75)} ${f1(w * .8)} ${f1(len * .3)} ${f1(w)} 0 0Z" fill="url(#g-leaf)"/>` +
    `<path d="M1 0H${f1(len * .9)}" stroke="#2F4A16" stroke-width=".6" opacity=".55"/></g>`;
}

function toranSVG(W) {
  const top = 8, H = 132;
  const n = Math.max(3, Math.round(W / 125));
  const step = W / n;
  let leaves = '', swags = '', strands = '';
  for (let x = 4, i = 0; x < W; x += 15, i++) leaves += leaf(x, top, 26, 90 + (i % 2 ? -14 : 14));
  for (let k = 0; k < n; k++) {
    const x0 = k * step, x1 = (k + 1) * step, cx = (x0 + x1) / 2;
    const depth = Math.min(56, step * .4), y0 = top + 6, cy = y0 + depth * 2;
    const count = Math.max(7, Math.round(step / 12.5));
    for (let j = 1; j < count; j++) {
      const t = j / count;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y0;
      swags += marigold(x, y, 7.2, j % 2 === 0);
    }
  }
  for (let k = 0; k <= n; k++) {
    const x = k * step;
    let s = `<path d="M${f1(x)} ${top}V${top + 74}" stroke="#8C5F18" stroke-width=".9"/>`;
    for (let j = 0; j < 5; j++) s += marigold(x, top + 14 + j * 13, 6.6, j % 2 === 1);
    s += `<path d="M${f1(x - 6)} ${top + 86}Q${f1(x)} ${top + 70} ${f1(x + 6)} ${top + 86}L${f1(x + 7)} ${top + 92}H${f1(x - 7)}Z" fill="url(#g-gold)"/>` +
         `<circle cx="${f1(x)}" cy="${top + 95}" r="2.2" fill="#9E6C1C"/>`;
    strands += `<g class="sway" style="transform-origin:${f1(x)}px ${top}px;animation-delay:${f1(-(k * .9) % 3.8)}s">${s}</g>`;
  }
  return `<svg viewBox="0 0 ${f1(W)} ${H}" preserveAspectRatio="xMidYMin meet">` +
    `<path d="M0 ${top}H${f1(W)}" stroke="#8C5F18" stroke-width="1.8"/>${leaves}${swags}${strands}</svg>`;
}

function mandalaSVG() {
  const R = (n, fn) => Array.from({ length: n }, (_, i) => fn(i * 360 / n)).join('');
  return `<svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor" stroke-width="1">
    <circle r="197"/><circle r="189" stroke-dasharray="2 5"/>
    ${R(36, a => `<path transform="rotate(${f1(a)})" d="M0-150Q10-170 0-186Q-10-170 0-150Z"/>`)}
    ${R(36, a => `<circle transform="rotate(${f1(a + 5)})" cy="-176" r="2" fill="currentColor" stroke="none"/>`)}
    <circle r="148"/><circle r="142"/>
    ${R(24, a => `<path transform="rotate(${f1(a)})" d="M0-84C22-98 20-124 0-138C-20-124-22-98 0-84Z"/>`)}
    ${R(24, a => `<path transform="rotate(${f1(a + 7.5)})" d="M0-92C10-102 9-116 0-126C-9-116-10-102 0-92Z"/>`)}
    <circle r="82"/><circle r="76" stroke-dasharray="1 4"/>
    ${R(16, a => `<path transform="rotate(${f1(a)})" d="M0-32C14-44 12-62 0-72C-12-62-14-44 0-32Z"/>`)}
    <circle r="30"/>
    ${R(8, a => `<path transform="rotate(${f1(a)})" d="M0-6C6-12 6-20 0-26C-6-20-6-12 0-6Z"/>`)}
    <circle r="4" fill="currentColor"/>
  </svg>`;
}

// Each mandala is 150+ SVG nodes and there are 11 of them; as live SVG they made every
// frame's layer pass expensive on phones. Bake each into one <img> in its host's colour.
function paintMandala(el) {
  if (getComputedStyle(el).display === 'none') return;
  const svg = mandalaSVG().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replaceAll('currentColor', getComputedStyle(el).color);
  el.innerHTML = `<img alt="" decoding="async" src="data:image/svg+xml,${encodeURIComponent(svg)}">`;
}

function diyaSVG() {
  return `<svg class="diya" viewBox="0 0 60 64">
    <circle class="glow" cx="30" cy="20" r="22" fill="url(#g-glow)"/>
    <path class="flame" d="M30 3C36 12 38 20 34.5 27C32.5 31 27.5 31 25.5 27C22 20 24 12 30 3Z" fill="url(#g-flame)"/>
    <path d="M30 25V33" stroke="#4A2208" stroke-width="1.4"/>
    <path d="M3 33C6 32 9 32 11 33C19 37 41 37 49 33C52 31.6 56 31 58 32C56 47 44 56 30 56C16 56 5 47 3 33Z" fill="url(#g-diya)"/>
    <path d="M8 35.5C18 40.5 42 40.5 52 35.5" fill="none" stroke="#F1D592" stroke-width="1.2" opacity=".85"/>
    <g fill="#F1D592" opacity=".9"><circle cx="16" cy="45" r="1.3"/><circle cx="23" cy="48" r="1.3"/><circle cx="30" cy="49" r="1.4"/><circle cx="37" cy="48" r="1.3"/><circle cx="44" cy="45" r="1.3"/></g>
    <ellipse cx="30" cy="58" rx="11" ry="3" fill="#7A2F0E"/>
  </svg>`;
}

function pileSVG() {
  // marigold heap, denser toward the outside corner
  let s = '';
  const W = 230, H = 96;
  for (let i = 0; i < 9; i++) s += leaf(20 + i * 22, 70 - rand() * 30, 26 + rand() * 10, -150 + rand() * 120);
  const rows = [{ y: 82, n: 9, r: 11 }, { y: 66, n: 7, r: 10.5 }, { y: 51, n: 5, r: 10 }, { y: 38, n: 3, r: 9 }];
  rows.forEach((row, ri) => {
    for (let i = 0; i < row.n; i++) {
      const x = 14 + ri * 10 + i * (row.r * 2.05) + (rand() - .5) * 4;
      s += marigold(x, row.y + (rand() - .5) * 5, row.r, (i + ri) % 3 === 0);
    }
  });
  s += `<g fill="#C2185B" opacity=".85">${[30, 74, 118, 52, 96].map((x, i) => `<circle cx="${x}" cy="${60 + (i % 2) * 18}" r="3"/>`).join('')}</g>`;
  return `<svg viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function lotusDivider() {
  return `<svg viewBox="0 0 240 30" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
    <path class="dl" d="M4 22H92"/><path class="dl" d="M148 22H236"/>
    <path d="M4 22l-3 0M236 22h3"/><circle cx="96" cy="22" r="1.8" fill="currentColor"/><circle cx="144" cy="22" r="1.8" fill="currentColor"/>
    <path d="M120 25C112 17 113 9 120 2C127 9 128 17 120 25Z"/>
    <path d="M120 25C110 23 104 16 104 9C112 10 118 16 120 25Z"/>
    <path d="M120 25C130 23 136 16 136 9C128 10 122 16 120 25Z"/>
    <path d="M120 25C108 27 99 24 95 18C104 16 114 19 120 25Z"/>
    <path d="M120 25C132 27 141 24 145 18C136 16 126 19 120 25Z"/>
    <path d="M104 28H136"/>
  </svg>`;
}

/* ---------- hero: multifoil arch and botanicals ---------- */
const qpt = (a, c, b, t) => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
const deg = (dx, dy) => Math.atan2(dy, dx) * 180 / Math.PI;

// soft, layered bloom: translucent petals read like watercolour
function bloom(x, y, r, tone = 0) {
  const P = [['#F8DCD6', '#F0B9B4', '#E08E92', '#C9646F'], ['#FBEAE0', '#F4CFC0', '#E8A994', '#D08670']][tone];
  const petal = (n, rr, w, fill, op, off) => {
    const d = `M0 0C${f1(w)} ${f1(-rr * .15)} ${f1(w * 1.05)} ${f1(-rr * .95)} 0 ${f1(-rr)}C${f1(-w * 1.05)} ${f1(-rr * .95)} ${f1(-w)} ${f1(-rr * .15)} 0 0Z`;
    let s = '';
    for (let i = 0; i < n; i++) s += `<path transform="rotate(${f1(off + i * 360 / n)})" d="${d}"/>`;
    return `<g fill="${fill}" opacity="${op}">${s}</g>`;
  };
  return `<g transform="translate(${f1(x)} ${f1(y)})"><g class="bloom">` +
    petal(7, r, r * .55, P[0], .95, 8) + petal(7, r * .8, r * .46, P[1], .85, 34) +
    petal(6, r * .56, r * .34, P[2], .8, 12) + petal(5, r * .34, r * .22, P[3], .75, 40) +
    `<circle r="${f1(r * .12)}" fill="#E9C98B"/>` +
    [0, 72, 144, 216, 288].map(a => `<circle cx="${f1(Math.cos(a * Math.PI / 180) * r * .2)}" cy="${f1(Math.sin(a * Math.PI / 180) * r * .2)}" r="${f1(r * .035)}" fill="#B98A3E"/>`).join('') +
    `</g></g>`;
}

// eucalyptus-style sprig: thin stem, round sage leaves in pairs
function eucalyptus(x0, y0, x1, y1, bend, n, r) {
  const a = [x0, y0], b = [x1, y1];
  const c = [(x0 + x1) / 2 + bend * (y1 - y0) * .3, (y0 + y1) / 2 - bend * (x1 - x0) * .3];
  let s = `<path d="M${f1(x0)} ${f1(y0)}Q${f1(c[0])} ${f1(c[1])} ${f1(x1)} ${f1(y1)}" fill="none" stroke="#8E9E7E" stroke-width="${f1(Math.max(.8, r * .1))}" stroke-linecap="round"/>`;
  for (let i = 1; i <= n; i++) {
    const t = i / (n + .4), p = qpt(a, c, b, t), q = qpt(a, c, b, t + .01);
    const ang = deg(q[0] - p[0], q[1] - p[1]), rr = r * (1 - t * .45);
    [1, -1].forEach(side => {
      const ox = Math.cos((ang + side * 90) * Math.PI / 180) * rr * .9, oy = Math.sin((ang + side * 90) * Math.PI / 180) * rr * .9;
      s += `<ellipse cx="${f1(p[0] + ox)}" cy="${f1(p[1] + oy)}" rx="${f1(rr)}" ry="${f1(rr * .78)}" transform="rotate(${f1(ang)} ${f1(p[0] + ox)} ${f1(p[1] + oy)})" fill="${i % 2 ? '#B7C4A6' : '#A3B492'}" opacity=".9"/>`;
    });
  }
  return s;
}

// fine gold line leaf / fern stroke
function goldFrond(x0, y0, x1, y1, bend, n, len) {
  const a = [x0, y0], b = [x1, y1];
  const c = [(x0 + x1) / 2 + bend * (y1 - y0) * .3, (y0 + y1) / 2 - bend * (x1 - x0) * .3];
  let s = `<path d="M${f1(x0)} ${f1(y0)}Q${f1(c[0])} ${f1(c[1])} ${f1(x1)} ${f1(y1)}"/>`;
  for (let i = 1; i <= n; i++) {
    const t = i / (n + .5), p = qpt(a, c, b, t), q = qpt(a, c, b, t + .01);
    const ang = deg(q[0] - p[0], q[1] - p[1]), L = len * (1 - t * .5);
    [1, -1].forEach(side => {
      const r = (ang + side * 34) * Math.PI / 180;
      const ex = p[0] + Math.cos(r) * L, ey = p[1] + Math.sin(r) * L;
      const m = (ang + side * 34 + side * 22) * Math.PI / 180;
      s += `<path d="M${f1(p[0])} ${f1(p[1])}Q${f1(p[0] + Math.cos(m) * L * .6)} ${f1(p[1] + Math.sin(m) * L * .6)} ${f1(ex)} ${f1(ey)}"/>`;
    });
  }
  return `<g fill="none" stroke="url(#g-gold)" stroke-width=".9" stroke-linecap="round" opacity=".85">${s}</g>`;
}

function bud(x, y, r, ang) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})">` +
    `<path d="M0 0C${f1(r * .7)} ${f1(-r * .3)} ${f1(r * .6)} ${f1(-r * 1.2)} 0 ${f1(-r * 1.6)}C${f1(-r * .6)} ${f1(-r * 1.2)} ${f1(-r * .7)} ${f1(-r * .3)} 0 0Z" fill="#EBA9AA" opacity=".9"/>` +
    `<path d="M0 0C${f1(r * .5)} ${f1(-r * .1)} ${f1(r * .5)} ${f1(-r * .6)} ${f1(r * .2)} ${f1(-r * .9)}M0 0C${f1(-r * .5)} ${f1(-r * .1)} ${f1(-r * .5)} ${f1(-r * .6)} ${f1(-r * .2)} ${f1(-r * .9)}" fill="none" stroke="#97A886" stroke-width="1.2"/></g>`;
}

function goldBird(x, y, s, flip = 1) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * flip)} ${f1(s)})"><g class="bird">` +
    `<path d="M0 0C6-7 12-8 16-2C20-9 27-11 33-9" fill="none" stroke="url(#g-gold)" stroke-width="1.6" stroke-linecap="round"/></g></g>`;
}

/* Multifoil (cusped Mughal) arch geometry for a W x H box: straight sides from the bottom up to the
   spring line ys = y0 + hA, then a pointed crown at (W/2, y0). foil(d) gives the lobed outline at
   offset d (positive = inside), with lobes of roughly `chord` px. */
function multifoil(W, H, xo, y0, hA, chord) {
  const cx = W / 2, halfW = cx - xo, ys = y0 + hA;
  const P = [[xo, ys], [xo, ys - .58 * hA], [cx - .46 * halfW, y0 + .16 * hA], [cx, y0]];
  const pts = [];
  for (let j = 0; j <= 240; j++) {
    const t = j / 240;
    pts.push([0, 1].map(k => (1 - t) ** 3 * P[0][k] + 3 * (1 - t) ** 2 * t * P[1][k] + 3 * (1 - t) * t * t * P[2][k] + t ** 3 * P[3][k]));
  }
  // parallel curve at offset d, trimmed / extended to meet the centre line
  const offsetPts = d => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const p = [pts[i][0] - (b[1] - a[1]) / L * d, pts[i][1] + (b[0] - a[0]) / L * d];
      if (p[0] >= cx) {
        const q = out[out.length - 1];
        out.push([cx, q[1] + (p[1] - q[1]) * (cx - q[0]) / (p[0] - q[0])]);
        return out;
      }
      out.push(p);
    }
    const [q, r] = [out[out.length - 2], out[out.length - 1]];
    out.push([cx, r[1] + (r[1] - q[1]) * (cx - r[0]) / ((r[0] - q[0]) || 1)]);
    return out;
  };
  const lenOf = pp => { const l = [0]; for (let i = 1; i < pp.length; i++) l.push(l[i - 1] + Math.hypot(pp[i][0] - pp[i - 1][0], pp[i][1] - pp[i - 1][1])); return l; };
  const n = Math.max(5, Math.round(lenOf(pts).at(-1) / chord));

  // lobes: n equal arcs per side, bulging outward, cusps pointing in
  const foil = d => {
    const pp = offsetPts(d), l = lenOf(pp), nodes = [];
    for (let k = 0, j = 0; k <= n; k++) {
      const target = l.at(-1) * k / n;
      while (j < l.length - 2 && l[j + 1] < target) j++;
      const t = (target - l[j]) / ((l[j + 1] - l[j]) || 1);
      nodes.push([pp[j][0] + (pp[j + 1][0] - pp[j][0]) * t, pp[j][1] + (pp[j + 1][1] - pp[j][1]) * t]);
    }
    let left = '', right = '';
    for (let k = 1; k <= n; k++) {
      const b = nodes[k], r = Math.hypot(b[0] - nodes[k - 1][0], b[1] - nodes[k - 1][1]) * .58;
      left += `A${f1(r)} ${f1(r)} 0 0 1 ${f1(b[0])} ${f1(b[1])}`;
    }
    for (let k = n; k >= 1; k--) {
      const b = nodes[k - 1], r = Math.hypot(b[0] - nodes[k][0], b[1] - nodes[k][1]) * .58;
      right += `A${f1(r)} ${f1(r)} 0 0 1 ${f1(W - b[0])} ${f1(b[1])}`;
    }
    const x0 = nodes[0][0];
    return { nodes, path: `M${f1(x0)} ${f1(H + 2)}V${f1(nodes[0][1])}${left}${right}V${f1(H + 2)}` };
  };
  return { pts, foil, cx, halfW, ys };
}

// blooms, eucalyptus and gold fronds spilling from a top-left corner (200 x 200 units)
function cornerSpray() {
  return goldFrond(10, 4, 150, 30, -.25, 7, 16) +
    eucalyptus(0, 30, 120, 110, .35, 6, 8) +
    eucalyptus(30, 0, 20, 150, -.4, 5, 7) +
    goldFrond(4, 40, 40, 190, .3, 6, 14) +
    bloom(58, 58, 44) + bloom(112, 34, 24, 1) + bloom(26, 120, 22, 1) +
    bud(150, 64, 8, 120) + bud(84, 112, 7, 160);
}

/* The hero arch is drawn to the hero's real pixel size so the lobes never stretch.
   Returns the two SVG layers plus `top`: the y where the arch is wide enough for the heading. */
function heroFrame(W, H, archH) {
  const u = Math.min(1.6, Math.max(.9, W / 420));
  const xo = Math.round(18 * u);
  const y0 = 34 * u;
  const hA = archH ? archH(W, H) : Math.min(W * .62, H * .5);
  const { pts, foil, cx, halfW, ys } = multifoil(W, H, xo, y0, hA, 52 * u);

  const main = foil(0), outerLine = foil(-8 * u), innerLine = foil(7 * u);
  const id = 'hf' + Math.round(W) + 'x' + Math.round(H);

  /* back layer: paper outside the arch, ivory inside (colours come from css :root) */
  const back = `<svg viewBox="0 0 ${f1(W)} ${f1(H)}" width="${f1(W)}" height="${f1(H)}" aria-hidden="true">` +
    `<defs><linearGradient id="${id}o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--paper)"/><stop offset=".55" style="stop-color:var(--paper)"/><stop offset="1" style="stop-color:var(--cream)"/></linearGradient>` +
    `<radialGradient id="${id}i" cx="50%" cy="42%" r="72%"><stop offset="0" style="stop-color:var(--card)"/><stop offset=".55" style="stop-color:var(--ivory)"/><stop offset="1" style="stop-color:var(--ivory)"/></radialGradient></defs>` +
    `<rect width="${f1(W)}" height="${f1(H)}" fill="url(#${id}o)"/>` +
    `<path d="${main.path}Z" fill="url(#${id}i)"/></svg>`;

  /* front layer: gold lines, cusp beads, spring-line capitals, finial, botanicals, birds */
  const cusps = main.nodes.slice(1, -1).map(([x, y]) => {
    const dx = cx - x, dy = (ys + y0) / 2 - y, L = Math.hypot(dx, dy);
    const bx = x + dx / L * 5 * u, by = y + dy / L * 5 * u;
    return `<circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(2 * u)}"/><circle cx="${f1(W - bx)}" cy="${f1(by)}" r="${f1(2 * u)}"/>`;
  }).join('');
  const lines = `<g fill="none" stroke-linejoin="round">` +
    `<path d="${outerLine.path}" stroke="#D6A64A" stroke-width="${f1(.9 * u)}" opacity=".75"/>` +
    `<path d="${main.path}" stroke="url(#g-gold)" stroke-width="${f1(2.2 * u)}"/>` +
    `<path d="${innerLine.path}" stroke="#D6A64A" stroke-width="${f1(.7 * u)}" opacity=".45"/></g>` +
    `<g fill="url(#g-gold)">${cusps}</g>`;

  const cap = x => {
    const w = 22 * u, yy = ys + 4 * u;
    return `<g fill="url(#g-gold)"><rect x="${f1(x - w / 2)}" y="${f1(yy)}" width="${f1(w)}" height="${f1(2.4 * u)}" rx="${f1(1.2 * u)}"/>` +
      `<rect x="${f1(x - w * .32)}" y="${f1(yy + 4.4 * u)}" width="${f1(w * .64)}" height="${f1(1.6 * u)}" rx="${f1(.8 * u)}"/>` +
      `<path d="M${f1(x)} ${f1(yy - 9 * u)}L${f1(x + 3 * u)} ${f1(yy - 3 * u)}L${f1(x)} ${f1(yy - .5 * u)}L${f1(x - 3 * u)} ${f1(yy - 3 * u)}Z"/></g>`;
  };
  const capitals = cap(xo - 4 * u) + cap(W - xo + 4 * u);

  const finial = `<g transform="translate(${f1(cx)} ${f1(y0 - 9 * u)}) scale(${f1(u)})" fill="url(#g-gold)">` +
    `<path d="M0-24C3-19 4.2-16 0-11C-4.2-16-3-19 0-24Z"/><circle cy="-6.5" r="2.8"/><path d="M-6 0C-4-3.2-2-4 0-4C2-4 4-3.2 6 0Z"/></g>`;

  const sp = Math.min(hA * .7, halfW * .8) / 200;
  const corner = `<g transform="scale(${f1(sp)})">${cornerSpray()}</g>`;
  const corners = `<g>${corner}</g><g transform="translate(${f1(W)} 0) scale(-1 1)">${corner}</g>`;

  const fu = u * .85;
  const foot = `<g transform="translate(${f1(xo - 10 * u)} ${f1(H)}) scale(${f1(fu)})">` +
    goldFrond(10, 0, 30, -120, .25, 6, 13) + eucalyptus(0, 0, 76, -64, -.3, 5, 7) + eucalyptus(20, 0, 4, -92, .3, 4, 6.5) +
    bloom(36, -24, 26) + bloom(74, -12, 15, 1) + bud(60, -46, 7, 30) + `</g>`;
  const feet = foot + `<g transform="translate(${f1(W)} 0) scale(-1 1)">${foot}</g>`;

  const birds = goldBird(xo + .26 * halfW, y0 + .8 * hA, .9 * u) + goldBird(xo + .36 * halfW, y0 + .88 * hA, .6 * u) +
    goldBird(W - xo - .26 * halfW, y0 + .96 * hA, .75 * u, -1);

  const front = `<svg viewBox="0 0 ${f1(W)} ${f1(H)}" width="${f1(W)}" height="${f1(H)}" aria-hidden="true">` +
    lines + capitals + finial + corners + feet + birds + `</svg>`;

  // heading starts where the opening is wide enough for the kicker line
  const need = Math.min(W * .32, 200) + 10 * u;
  let top = ys;
  for (let i = pts.length - 1; i >= 0; i--) if (cx - pts[i][0] >= need) { top = pts[i][1]; break; }
  return { back, front, top: Math.max(y0 + 50 * u, top - 22) };
}

/* Hosts that get the full arch frame (only the hero: it's the hero's signature look).
   archH optionally fixes the arch height from the width alone. */
const ARCH_HOSTS = [
  { sel: '.hero', archH: null },
];
function paintHeroFrame() {
  ARCH_HOSTS.forEach(({ sel, archH }) => {
    const host = $(sel);
    const back = host && host.querySelector(':scope > .hero__frame--back'), front = host && host.querySelector(':scope > .hero__frame--front');
    if (!back || !front) return;
    const W = host.clientWidth, H = host.clientHeight;
    if (!W || !H) return;  // hidden or not laid out yet
    if (host._fw === W && Math.abs((host._fh || 0) - H) < 2) return;
    host._fw = W; host._fh = H;
    const f = heroFrame(W, H, archH);
    back.innerHTML = f.back;
    front.innerHTML = f.front;
    host.style.setProperty('--hero-top', Math.round(f.top) + 'px');
  });
}

/* a small multifoil window (3:4) used by save the date */
function archWindowSVG(gid) {
  const W = 300, H = 396, { foil } = multifoil(W, H, 10, 16, 156, 40);
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">` +
    `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ivory)"/><stop offset="1" style="stop-color:var(--cream)"/></linearGradient></defs>` +
    `<path d="${foil(0).path}Z" fill="url(#${gid})"/>` +
    `<path d="${foil(-6).path}" fill="none" stroke="#D6A64A" stroke-width=".9" opacity=".7"/>` +
    `<path d="${foil(0).path}Z" fill="none" stroke="url(#g-gold)" stroke-width="1.8"/>` +
    `<path d="M4 ${H + 6}H${W - 4}" stroke="#D6A64A" stroke-width=".9" opacity=".7"/></svg>`;
}

function spraySVG() {
  return `<svg viewBox="0 0 200 200" aria-hidden="true">${cornerSpray()}</svg>`;
}

function lotusSmall() {
  return `<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
    <path d="M32 36C24 27 25 15 32 4C39 15 40 27 32 36Z"/>
    <path d="M32 36C21 34 14 25 14 15C23 17 30 25 32 36Z"/>
    <path d="M32 36C43 34 50 25 50 15C41 17 34 25 32 36Z"/>
    <path d="M32 36C18 39 7 35 2 27C13 24 25 28 32 36Z"/>
    <path d="M32 36C46 39 57 35 62 27C51 24 39 28 32 36Z"/>
  </svg>`;
}

/* event line icons (48 grid) */
const ICONS = {
  mandap: '<path d="M24 4v4M8 20c4-8 10-12 16-12s12 4 16 12zM12 20v20M36 20v20M6 41h36M12 25c4 4 8 4 12 0 4 4 8 4 12 0"/><circle cx="24" cy="31" r="3"/>',
  sangeet: '<path d="M9 41L29 12M39 41L19 12M26 16l4 3M22 16l-4 3"/><path d="M38 5v11"/><circle cx="35.5" cy="16" r="2.5"/><path d="M38 5l4 2"/>',
  haldi: '<path d="M8 25h32c0 9-7 15-16 15S8 34 8 25zM14 25c2-6 6-8 10-8s8 2 10 8M18 42h12"/><path d="M30 13c4-5 9-5 11-4-1 4-6 6-11 4zM30 13l-3 4"/>',
  jaan: '<ellipse cx="14" cy="26" rx="5" ry="11"/><ellipse cx="34" cy="26" rx="5" ry="11"/><path d="M14 15h20M14 37h20M17 16l4 20 3-20 4 20 3-20"/><path d="M5 7l8 6M43 7l-7 6"/>',
  hast: '<path d="M8 32h32M11 32l3 8h20l3-8"/><path d="M24 29c-6-2-7-8-3-13 0 4 3 5 4 3 1-3 0-6-1-9 6 3 9 10 7 15-1 3-4 4-7 4z"/><path d="M15 29c-2-2-2-5 0-7M33 29c2-2 2-5 0-7"/>',
  bhojan: '<circle cx="24" cy="25" r="17"/><circle cx="17" cy="19" r="4"/><circle cx="29" cy="17" r="4"/><circle cx="33" cy="28" r="4"/><path d="M13 31c3-4 9-4 12 0"/>',
};
const I_PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const I_CAL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg>';

function paintOrnaments() {
  $$('[data-mandala]').forEach(paintMandala);
  $$('[data-diya]').forEach(el => { el.innerHTML = diyaSVG(); });
  $$('[data-pile]').forEach(el => { el.innerHTML = pileSVG(); });
  $$('[data-divider]').forEach(el => { el.innerHTML = lotusDivider(); });
  $$('.family__arch').forEach(el => { el.innerHTML = lotusSmall(); });
  paintHeroFrame();
  $$('[data-arch-window]').forEach(el => { el.innerHTML = archWindowSVG(el.dataset.archWindow); });
  $$('[data-spray]').forEach(el => { el.innerHTML = spraySVG(); });
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => paintHeroFrame()); ARCH_HOSTS.forEach(h => $(h.sel) && ro.observe($(h.sel))); }
  $$('[data-sparks]').forEach(el => {
    const n = +el.dataset.sparks || 10;
    el.innerHTML = Array.from({ length: n }, () =>
      `<i class="spark" style="left:${f1(rand() * 100)}%;top:${f1(rand() * 100)}%;--s:${f1(6 + rand() * 10)}px;--d:${f1(2.4 + rand() * 3)}s;--dl:${f1(-rand() * 5)}s"></i>`).join('');
  });
  paintTorans();
}

function paintTorans() {
  $$('[data-toran]').forEach(el => {
    const w = Math.round(el.getBoundingClientRect().width || innerWidth);
    if (el._w && Math.abs(el._w - w) < 30) return;
    el._w = w;
    el.innerHTML = toranSVG(w);
  });
}

/* ==========================================================================
   EVENTS
   ========================================================================== */
function timeIST(iso) {
  return new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).toUpperCase();
}

function renderEvents() {
  const root = $('#eventStack');
  const total = CONFIG.events.length;
  root.innerHTML = CONFIG.events.map((e, i) => `
    <article class="ev ev--${e.id}" style="--i:${i}">
      <div class="ev__card">
        <div class="ev__panel">
          <span class="ev__day">${esc(e.day)}</span>
          <div class="ev__medal" data-art="images/events/${e.id}.png">
            <svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[e.id] || ''}</svg>
          </div>
          <span class="ev__num">${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
        </div>
        <div class="ev__body">
          ${e.featured ? '<div><span class="ev__tag">The Wedding</span></div>' : ''}
          <p class="ev__time">${timeIST(e.start)}</p>
          <h3 class="ev__title">${esc(e.title)}</h3>
          <p class="ev__gu gu">${esc(e.gu)}</p>
          <p class="ev__note">${esc(e.note)}</p>
          ${e.dress ? `
            <div class="dress"><b>Dress code</b>
              <span class="dress__sw">${e.dress.swatches.map(c => `<i style="background:${c}"></i>`).join('')}</span>
              <span>${esc(e.dress.label)}</span>
            </div>` : ''}
          <div class="ev__actions">
            <a class="chip" href="${VENUE.mapUrl}" target="_blank" rel="noopener">${I_PIN}Directions</a>
            <button class="chip" type="button" data-cal="${i}">${I_CAL}Add to calendar</button>
          </div>
        </div>
        <span class="ev__shade" aria-hidden="true"></span>
      </div>
    </article>`).join('');

  $$('.ev__medal[data-art]').forEach(box => {
    const img = new Image();
    img.onload = () => { box.innerHTML = ''; img.alt = ''; box.appendChild(img); };
    img.src = box.dataset.art;
  });

  root.addEventListener('click', ev => {
    const b = ev.target.closest('[data-cal]');
    if (b) addToCalendar([CONFIG.events[+b.dataset.cal]], CONFIG.events[+b.dataset.cal].id);
  });
  $('#saveAll').addEventListener('click', () => addToCalendar(CONFIG.events, 'all'));
}

function icsDate(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n'); }
// Open the calendar directly instead of downloading a file:
// - Apple: navigating to a real .ics URL (calendar/*.ics, served as text/calendar) opens the
//   native "Add to Calendar" sheet. If CONFIG.events changes, regenerate them from the
//   browser console: buildICS(CONFIG.events) -> calendar/all.ics, and
//   buildICS([e]) -> calendar/<e.id>.ics for each event
// - Others: one event opens Google Calendar prefilled (the app on Android). A Google event
//   link holds one event, so "save all" opens Google Calendar's add-calendar screen for the
//   hosted calendar/all.ics instead (no download)
const IS_APPLE = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
function addToCalendar(events, name) {
  if (IS_APPLE) { location.href = `calendar/${name}.ics`; return; }
  const ics = new URL(`calendar/${name}.ics`, location.href);
  if (events.length > 1 && /Android/i.test(navigator.userAgent)) {
    // ask Android to open the hosted .ics in a calendar app (all events at once);
    // if no app takes it, Chrome follows the fallback, which downloads the file as before
    location.href = `intent://${ics.host}${ics.pathname}#Intent;scheme=https;action=android.intent.action.VIEW;type=text/calendar;S.browser_fallback_url=${encodeURIComponent(ics.href)};end`;
    return;
  }
  const url = events.length === 1 ? gcalUrl(events[0])
    : `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(ics.href.replace(/^https?:/, 'webcal:'))}`;
  window.open(url, '_blank', 'noopener');
}
function gcalUrl(e) {
  const s = new Date(e.start), end = new Date(s.getTime() + (e.hours || 2) * 3600e3);
  const q = new URLSearchParams({
    action: 'TEMPLATE', text: `${e.title} · ${CONFIG.names}`, dates: `${icsDate(s)}/${icsDate(end)}`,
    location: `${VENUE.name}, ${VENUE.area}, ${VENUE.city}`, details: `${e.note}\n${VENUE.mapUrl}`, ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}
function buildICS(events) {
  const stamp = icsDate(new Date());
  const loc = `${VENUE.name}, ${VENUE.area}, ${VENUE.city}`;
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Parthav & Suhani//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  events.forEach(e => {
    const s = new Date(e.start);
    const end = new Date(s.getTime() + (e.hours || 2) * 3600e3);
    lines.push('BEGIN:VEVENT', `UID:${e.id}-2027@parthav-suhani`, `DTSTAMP:${stamp}`,
      `DTSTART:${icsDate(s)}`, `DTEND:${icsDate(end)}`,
      `SUMMARY:${icsEsc(`${e.title} · ${CONFIG.names}`)}`,
      `LOCATION:${icsEsc(loc)}`,
      `DESCRIPTION:${icsEsc(`${e.note}\n${VENUE.mapUrl}`)}`, 'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

/* ==========================================================================
   MOMENTS + LIGHTBOX
   ========================================================================== */
function renderMoments() {
  const end = $('#reelEnd');
  end.insertAdjacentHTML('beforebegin', CONFIG.gallery.map((g, i) => `
    <figure class="shot" data-i="${i}" role="button" tabindex="0" aria-label="Open photo: ${esc(g.caption)}">
      <div class="shot__frame"><img src="${g.thumb}" alt="${esc(g.caption)}" decoding="async"></div>
      <figcaption>
        <span class="shot__n">${g.n}</span>
        <span class="shot__cap">${esc(g.caption)}</span>
        <span class="shot__note">${esc(g.note)}</span>
      </figcaption>
    </figure>`).join(''));

  const lb = $('#lightbox'), img = $('#lbImg');
  let cur = 0, lastFocus = null;
  const show = i => {
    cur = (i + CONFIG.gallery.length) % CONFIG.gallery.length;
    const g = CONFIG.gallery[cur];
    img.src = g.full; img.alt = g.caption;
    $('#lbCap').textContent = g.caption;
    $('#lbNote').textContent = g.note;
  };
  const open = i => { lastFocus = document.activeElement; show(i); lb.hidden = false; lenis?.stop(); $('.lightbox__close').focus(); };
  const close = () => { lb.hidden = true; lenis?.start(); lastFocus && lastFocus.focus(); };
  const reel = $('#reel');
  reel.addEventListener('click', e => { const s = e.target.closest('.shot'); if (s) open(+s.dataset.i); });
  reel.addEventListener('keydown', e => { const s = e.target.closest('.shot'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+s.dataset.i); } });
  $('.lightbox__close').addEventListener('click', close);
  $('.lightbox__prev').addEventListener('click', () => show(cur - 1));
  $('.lightbox__next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

/* ==========================================================================
   COUNTDOWN · MUSIC · SHARE
   ========================================================================== */
function countdown() {
  const target = new Date(CONFIG.mainEvent).getTime();
  const el = k => $(`[data-cd="${k}"]`);
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    if (s === 0) { $('#countdown').innerHTML = '<p class="std__sub" style="grid-column:1/-1">Just married ✦ thank you for your blessings</p>'; return; }
    el('d').textContent = Math.floor(s / 86400); s %= 86400;
    el('h').textContent = pad(Math.floor(s / 3600)); s %= 3600;
    el('m').textContent = pad(Math.floor(s / 60));
    el('s').textContent = pad(s % 60);
    setTimeout(tick, 1000 - (Date.now() % 1000));
  };
  tick();
}

/* Browsers only allow sound after the guest taps something, so the music starts on the
   "Open the Invitation" tap. If that tap never happened (a #events link skips the cover),
   it starts on the guest's first tap or key press instead. */
const MUSIC_VOLUME = .55;
let audio = null, userPaused = false, pausedByHide = false;
function setupMusic() {
  if (!CONFIG.music) return;
  const btn = $('#musicBtn');
  audio = new Audio();
  audio.loop = true; audio.preload = 'auto'; audio.volume = 0;
  audio.addEventListener('loadedmetadata', () => { btn.hidden = false; }, { once: true });
  audio.addEventListener('error', () => { audio = null; btn.hidden = true; }, { once: true });
  audio.src = CONFIG.music;
  const sync = () => {
    const on = audio && !audio.paused;
    btn.classList.toggle('is-playing', on);
    btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  };
  btn.addEventListener('click', () => {
    if (!audio) return;
    if (audio.paused) { userPaused = false; playMusic(); } else { userPaused = true; audio.pause(); }
  });
  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);

  // pause while the guest is in another app or tab, resume when they come back
  document.addEventListener('visibilitychange', () => {
    if (!audio) return;
    if (document.hidden) { if (!audio.paused) { pausedByHide = true; audio.pause(); } }
    else if (pausedByHide) { pausedByHide = false; if (!userPaused) playMusic(); }
  });
}

function playMusic() {
  if (!audio || userPaused) return;
  const p = audio.play();
  if (!p) return;
  p.then(fadeInMusic).catch(() => {
    // blocked until the guest interacts: try again on their first tap or key press
    const types = ['pointerdown', 'keydown'];
    const retry = e => {
      if (e.target.closest && e.target.closest('#musicBtn')) return;   // the button handles itself
      types.forEach(t => removeEventListener(t, retry, true));
      playMusic();
    };
    types.forEach(t => addEventListener(t, retry, true));
  });
}

function fadeInMusic() {
  if (!audio || audio.volume >= MUSIC_VOLUME) return;   // iOS ignores volume; it simply plays
  const id = setInterval(() => {
    if (!audio || audio.paused) return clearInterval(id);
    audio.volume = Math.min(MUSIC_VOLUME, audio.volume + .03);
    if (audio.volume >= MUSIC_VOLUME) clearInterval(id);
  }, 100);
}

function shareSetup() {
  const url = CONFIG.siteUrl || location.href;
  $$('[data-share]').forEach(b => b.addEventListener('click', async () => {
    if (navigator.share) {
      try { await navigator.share({ title: `${CONFIG.names} · Wedding Invitation`, text: CONFIG.shareText, url }); } catch (_) { /* cancelled */ }
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${CONFIG.shareText}\n${url}`)}`, '_blank', 'noopener');
    }
  }));
  $('#mapBtn').href = VENUE.mapUrl;
  if (CONFIG.rsvpWhatsApp) {
    const num = CONFIG.rsvpWhatsApp.replace(/\D/g, '');
    $('[data-rsvp="yes"]').href = `https://wa.me/${num}?text=${encodeURIComponent(`Namaste! We will joyfully attend the wedding of ${CONFIG.names}. 🙏`)}`;
    $('[data-rsvp="no"]').href = `https://wa.me/${num}?text=${encodeURIComponent(`Namaste! We are sorry to miss it, sending our warmest blessings to ${CONFIG.names}. 🙏`)}`;
    $('#rsvp').hidden = false;
  }
}

/* ==========================================================================
   PETALS
   ========================================================================== */
function petals(count) {
  if (reduceMotion) return;
  const cv = $('#petals'), ctx = cv.getContext('2d');
  cv.style.display = 'block';  // hidden when idle: an empty full-screen canvas still costs a layer every frame
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const W = innerWidth, H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // wine and gold petals with a few soft rose ones; no orange or bright yellow
  const colors = ['#74172A', '#8E2439', '#B5475E', '#E8B7B0', '#D6A64A', '#F1D592', '#B8862F', '#74172A'];
  const n = count || (W < 600 ? 30 : 90);
  const P = Array.from({ length: n }, () => ({
    x: Math.random() * W, y: -20 - Math.random() * H * .7,
    r: 5 + Math.random() * 7, vy: 1.3 + Math.random() * 1.9,
    sway: .6 + Math.random() * 1.4, ph: Math.random() * 6.28,
    rot: Math.random() * 3.14, vr: (Math.random() - .5) * .08,
    c: colors[(Math.random() * colors.length) | 0],
  }));
  const t0 = performance.now();
  const frame = now => {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    P.forEach(p => {
      p.y += p.vy; p.ph += .03; p.x += Math.sin(p.ph) * p.sway; p.rot += p.vr;
      if (p.y < H + 30) alive++;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, 7 - t)) * .9;
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    if (alive && t < 8) requestAnimationFrame(frame); else { ctx.clearRect(0, 0, W, H); cv.style.display = 'none'; }
  };
  requestAnimationFrame(frame);
}

/* ==========================================================================
   MOTION (GSAP + ScrollTrigger + Lenis)
   ========================================================================== */
let lenis = null;
const hasGsap = () => !!(window.gsap && window.ScrollTrigger) && !reduceMotion;

function splitWords(el) {
  const walk = node => {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1) walk(ch);
    });
  };
  walk(el);
}

function setupMotion() {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false });
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Lenis only smooths mouse wheels (touch stays native), yet keeps a main-thread frame
  // running forever via the gsap ticker, so skip it on touch devices
  if (window.Lenis && !matchMedia('(pointer: coarse)').matches) {
    lenis = new window.Lenis({ lerp: .1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  gsap.set('.hero__couple', { x: 0, xPercent: -55 });  // -55: optical centring, see css

  /* hero: scroll scrub */
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 } })
    .to('.hero__n1', { xPercent: -28, ease: 'none' }, 0)
    .to('.hero__n2', { xPercent: 28, ease: 'none' }, 0)
    .to('.hero__names', { opacity: .1, ease: 'none' }, 0)
    .to('.hero__couple', { yPercent: -6, ease: 'none' }, 0)  // no zoom: resizing it on scroll looked jumpy on phones
    .to('.hero__mandala > *', { rotate: 140, scale: 1.15, ease: 'none' }, 0);

  /* marquee runs as a CSS animation on the compositor: driving it from JS forced a
     full main-thread frame (and re-layerising ~3k SVG nodes) every frame, forever */

  /* generic reveals */
  $$('[data-anim]').forEach(el => gsap.from(el, {
    y: 46, opacity: 0, duration: 1.1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 90%' },
  }));

  /* lotus dividers draw */
  $$('[data-divider] path').forEach(p => {
    const L = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('[data-divider]'), start: 'top 92%' } });
  });

  /* all section mandalas turn with scroll */
  $$('.side-mandala > *').forEach(svg => {
    gsap.to(svg, { rotate: 180, ease: 'none', scrollTrigger: { trigger: svg.closest('section, .ev'), start: 'top bottom', end: 'bottom top', scrub: .6 } });
  });

  /* blessing: words light up as you read */
  const lede = $('#lede');
  splitWords(lede);
  gsap.fromTo($$('.w', lede), { opacity: .14 }, {
    opacity: 1, stagger: .08, ease: 'none',
    scrollTrigger: { trigger: lede, start: 'top 82%', end: 'bottom 48%', scrub: true },
  });

  /* families slide in from both sides */
  gsap.from('.family--groom', { x: 140, rotate: 7, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: '.family--groom', start: 'top 95%', end: 'top 55%', scrub: 1 } });
  gsap.from('.family--bride', { x: -140, rotate: -7, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: '.family--bride', start: 'top 95%', end: 'top 55%', scrub: 1 } });
  gsap.from('.families__knot img', { y: 70, scale: .9, opacity: 0, ease: 'power3.out', duration: 1.3, scrollTrigger: { trigger: '.families__knot', start: 'top 88%' } });
  $$('.family').forEach(f => gsap.from($$('.family__first, .family__last, .family__parent, .family__and', f), {
    y: 24, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 70%' },
  }));

  /* save the date */
  const std = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: '.std__card', start: 'top 82%' } });
  std.from('.std__card', { y: 60, opacity: 0, duration: 1 })
    .from('.std__spray svg', { scale: .6, opacity: 0, transformOrigin: '0 0', stagger: .15, duration: 1.2, ease: 'back.out(1.4)' }, '-=.6')
    .from('.std__window', { y: 30, opacity: 0, duration: .9 }, '-=1')
    .from('.std__yes', { y: 12, opacity: 0, duration: .6 }, '-=.5')
    .from('.std__ring', { scale: 0, rotate: -90, duration: .7, ease: 'back.out(2.5)' }, '-=.4')
    .from(['.std__script', '.std__sub'], { y: 18, opacity: 0, stagger: .1, duration: .7 }, '-=.9')
    .from('.cal__head', { y: 10, opacity: 0, duration: .5 }, '-=.3')
    .from('.cal__grid > span', { opacity: 0, scale: .6, stagger: { each: .012 }, duration: .3 }, '-=.2')
    .from('.cal__ring path', { strokeDashoffset: 160, duration: 1.1, ease: 'power2.inOut' }, '-=.1')
    .from('.cd > div', { y: 20, opacity: 0, stagger: .08, duration: .6 }, '-=.6');

  /* celebrations: stacked cards */
  gsap.from('.days > *', { y: 30, opacity: 0, stagger: .12, duration: .9, scrollTrigger: { trigger: '.days', start: 'top 90%' } });
  const cards = $$('.ev');
  cards.forEach((ev, i) => {
    const card = $('.ev__card', ev);
    // cards are always fully visible; only a gentle lift-in + the medallion spins in
    gsap.from(card, { y: 80, rotateZ: i % 2 ? 1.5 : -1.5, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: ev, start: 'top 98%' } });
    gsap.from($('.ev__medal', ev), { scale: .6, rotate: -90, duration: 1.2, ease: 'back.out(1.5)', scrollTrigger: { trigger: ev, start: 'top 90%' } });
    if (i < cards.length - 1) {
      // card stays fully clear until the next card's top reaches mid-screen, then a soft dark
      // shade fades in (max 40%) and it shrinks a touch while the next card slides over it
      const st = { trigger: cards[i + 1], start: 'top 50%', end: () => `top ${70 + (i + 1) * 14 + 10}px`, scrub: .4, invalidateOnRefresh: true };
      gsap.to(card, { scale: .94, ease: 'none', scrollTrigger: st });
      gsap.to($('.ev__shade', card), { opacity: .4, ease: 'none', scrollTrigger: { ...st } });
    }
  });

  /* moments: pinned horizontal scroll */
  const track = $('#reel');
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const total = CONFIG.gallery.length;
  const count = $('#reelCount'), bar = $('#reelProgress');
  const hz = gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: '.moments', start: 'top top', end: () => '+=' + dist(),
      pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
      // settle with a panel centred, so a card never rests half off-screen
      snap: reduceMotion ? undefined : {
        snapTo: p => {
          const d = dist();
          if (!d) return p;
          let best = p, delta = Infinity;
          for (const el of track.children) {
            const t = Math.min(1, Math.max(0, (el.offsetLeft + el.offsetWidth / 2 - innerWidth / 2) / d));
            if (Math.abs(t - p) < delta) { delta = Math.abs(t - p); best = t; }
          }
          return best;
        },
        duration: { min: .15, max: .4 }, delay: .06, ease: 'power2.inOut',
      },
      onUpdate: self => {
        bar.style.transform = `scaleX(${self.progress})`;
        count.textContent = `${String(Math.min(total, Math.max(1, Math.ceil(self.progress * total)))).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      },
    },
  });
  $$('.shot').forEach(s => {
    gsap.fromTo($('img', s), { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: s, containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } });
    gsap.from($('.shot__frame', s), { scale: .8, opacity: .2, ease: 'none', scrollTrigger: { trigger: s, containerAnimation: hz, start: 'left 100%', end: 'left 60%', scrub: true } });
    gsap.from($('figcaption', s), { y: 30, opacity: 0, ease: 'none', scrollTrigger: { trigger: s, containerAnimation: hz, start: 'left 85%', end: 'left 55%', scrub: true } });
  });
  gsap.from('.moments__intro > *', { y: 50, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.moments', start: 'top 65%' } });
  gsap.from('.moments__twirl', { y: 60, scale: .85, rotate: -4, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.moments__end', containerAnimation: hz, start: 'left 100%', end: 'left 45%', scrub: true } });
  gsap.from('.moments__end > p', { y: 30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.moments__end', containerAnimation: hz, start: 'left 80%', end: 'left 40%', scrub: true } });

  /* venue: line art draws itself */
  $$('.venue__art .v-line, .venue__art .v-thin').forEach(p => {
    const L = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.venue__card', start: 'top 85%', end: 'top 35%', scrub: true } });
  });
  gsap.from('.v-dots circle', { scale: 0, transformOrigin: '50% 50%', stagger: .05, scrollTrigger: { trigger: '.venue__card', start: 'top 55%' } });

  /* footer */
  gsap.from('.footer__emblem > img', { scale: .5, rotate: -25, opacity: 0, duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: '.footer__emblem', start: 'top 85%' } });
  ScrollTrigger.create({ trigger: '.footer__sign', start: 'top 85%', once: true, onEnter: () => petals(60) });

  /* dock + active section */
  const dock = $('#dock');
  ScrollTrigger.create({ trigger: '.hero', start: 'bottom 70%', onEnter: () => dock.classList.add('is-shown'), onLeaveBack: () => dock.classList.remove('is-shown') });
  const links = $$('.dock a');
  ['top', 'events', 'moments', 'venue'].forEach(id => ScrollTrigger.create({
    trigger: '#' + id, start: 'top center',
    // the pinned Moments section stays on screen for the whole sideways scroll
    end: id === 'moments' ? () => `+=${dist() + innerHeight / 2}` : 'bottom center',
    invalidateOnRefresh: true,
    onToggle: self => { if (self.isActive) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id)); },
  }));

  /* smooth anchor jumps */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = id === '#top' ? 0 : $(id);
    if (target === null) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { duration: 1.6 });
    else window.scrollTo({ top: target === 0 ? 0 : target.getBoundingClientRect().top + scrollY, behavior: 'smooth' });
  }));

  addEventListener('load', () => ScrollTrigger.refresh());
  // Android fires resize every time the URL bar slides in or out. Refreshing
  // ScrollTrigger there re-measures the pin and every shot trigger mid-scroll,
  // which is what made the reel stutter, so only react to width changes.
  let rt, lastW = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === lastW) return;
    lastW = innerWidth;
    clearTimeout(rt);
    rt = setTimeout(() => { paintTorans(); ScrollTrigger.refresh(); }, 250);
  });
  addEventListener('orientationchange', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { lastW = innerWidth; paintTorans(); ScrollTrigger.refresh(); }, 300);
  });
}

function heroIntro() {
  if (!hasGsap()) return;
  const { gsap } = window;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero__mandala > *', { scale: .5, rotate: -90, opacity: 0, duration: 2.2 }, 0)
    .from('.hero__head > *', { y: 24, opacity: 0, stagger: .12, duration: .9 }, .2)
    .from('.hero > .hero__frame', { opacity: 0, duration: 1.6, ease: 'power2.out' }, 0)
    .from('.hero__couple', { y: 140, opacity: 0, duration: 1.5 }, .55)
    .from('.hero__n1', { x: -80, opacity: 0, duration: 1.3 }, .8)
    .from('.hero__n2', { x: 80, opacity: 0, duration: 1.3 }, .95)
    .from('.hero__foot > *', { y: 30, opacity: 0, stagger: .12, duration: .9 }, 1.2);
  // blooms are parts of a 600-node SVG: animating them repaints all of it each frame,
  // which Android can't keep up with while the cover is zooming away
  if (!isAndroid()) tl.from('.hero > .hero__frame--front .bloom', { scale: 0, rotate: -40, transformOrigin: '50% 50%', duration: 1.4, stagger: .06, ease: 'back.out(1.6)' }, .35);
}

/* ==========================================================================
   COVER
   ========================================================================== */
const isAndroid = () => document.documentElement.classList.contains('is-android');
let motionReady = false;
function initMotion() {
  if (motionReady || !hasGsap()) return;
  motionReady = true;
  setupMotion();
}

function openGate() {
  const gate = $('#gate');
  if (gate.dataset.open) return;
  gate.dataset.open = '1';
  document.documentElement.classList.remove('preload');
  initMotion();
  document.body.classList.remove('is-locked');
  window.scrollTo(0, 0);
  playMusic();

  const done = () => { gate.classList.add('is-gone'); lenis?.start(); if (isAndroid()) petals(18); };
  if (hasGsap()) {
    const { gsap } = window;
    const arch = $('.gate__arch').getBoundingClientRect();
    const ox = arch.left + arch.width / 2, oy = arch.top + arch.height * .5;
    gsap.timeline({ onComplete: done })
      .to('.gate__inner > :not(.gate__arch)', { opacity: 0, y: 20, duration: .45, stagger: .04, ease: 'power2.in' }, 0)
      .to(gate, { scale: isAndroid() ? 2.2 : 5, opacity: 0, transformOrigin: `${ox}px ${oy}px`, duration: 1.4, ease: 'power3.in' }, .25)
      .add(() => { heroIntro(); if (!isAndroid()) petals(); }, .9);
  } else {
    gate.style.transition = 'opacity .8s ease';
    gate.style.opacity = '0';
    petals();
    setTimeout(done, 800);
  }
}

/* ==========================================================================
   BOOT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (hasGsap()) document.documentElement.classList.add('has-gsap');
  paintOrnaments();
  renderEvents();
  renderMoments();
  countdown();
  // pause CSS loops in whatever is off-screen
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-offscreen', !e.isIntersecting)), { rootMargin: '100px 0px' });
  $$('main > *, .footer').forEach(el => io.observe(el));
  setupMusic();
  shareSetup();
  // building ~100 ScrollTriggers is heavy on phones; do it after the cover has animated in
  // (or on tap, whichever comes first) so the cover entrance doesn't stutter
  const reveal = () => document.documentElement.classList.remove('preload');
  if (hasGsap()) {
    // cover entrance: wait (briefly) for fonts so the names don't swap mid-animation, then set
    // the from-states and reveal in the same frame, so the cover only ever appears once
    const { gsap } = window;
    Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1200))]).then(() => {
    gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => setTimeout(initMotion, 60) })
      .from('.gate__mandala > *', { scale: .6, opacity: 0, rotate: -60, duration: 2.4 }, 0)
      .from('.gate__invocation', { y: 16, opacity: 0, duration: .8 }, .3)
      .from('.gate__arch', { scaleY: 0, transformOrigin: '50% 100%', duration: 1.2, ease: 'expo.out' }, .4)
      .from('.gate__mono', { scale: .7, opacity: 0, duration: 1.2 }, .9)
      .from(['.gate__kicker', '.gate__names', '.gate__date', '.gate__btn'], { y: 24, opacity: 0, stagger: .12, duration: .9 }, 1.1);
    reveal();
    });
  } else reveal();

  $('#openBtn').addEventListener('click', openGate);
  $('#openBtn').focus({ preventScroll: true });
  if (location.hash && location.hash !== '#top') {
    openGate();
    setTimeout(() => { const t = $(location.hash); if (t) (lenis ? lenis.scrollTo(t, { immediate: true }) : t.scrollIntoView()); }, 1600);
  }
});
