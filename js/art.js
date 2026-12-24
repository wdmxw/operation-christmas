'use strict';
/* Drawing toolkit: every picture in the game is made here from SVG shapes. */
const INK = '#17363b';
const st = (w = 3, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const rect = (x, y, w, h, rx, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
const circ = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const elli = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
const path = (d, fill = 'none', more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const g = (x, y, s, inner, more = '') => `<g transform="translate(${x} ${y}) scale(${s})" ${more}>${inner}</g>`;
const text = (x, y, s, size = 24, more = '') => `<text x="${x}" y="${y}" font-size="${size}" ${more}>${s}</text>`;
const lines = (x, y, arr, size = 26, lh = 1.4, more = '') => arr.map((l, i) => text(x, y + i * size * lh, l, size, more)).join('');
/** Breaks a text into lines of about n letters. */
const wrap = (s, n) => s.split(' ').reduce((a, w) => { const l = a[a.length - 1]; if (l && (l + ' ' + w).length <= n) a[a.length - 1] = l + ' ' + w; else a.push(w); return a; }, []);
const HAND = 'font-family="\'Segoe Print\',\'Bradley Hand\',\'Comic Sans MS\',cursive"';
const MID = 'text-anchor="middle"';

const SHAPES = ['triangle', 'circle', 'moon', 'square', 'cross', 'heart', 'star'];
const SHAPE_D = {
  triangle: 'M0 -46 L44 34 L-44 34 Z', circle: 'M0 -42 A42 42 0 1 1 -0.1 -42 Z', square: 'M-38 -38 H38 V38 H-38 Z',
  moon: 'M14 -44 A44 44 0 1 0 38 26 A36 36 0 1 1 14 -44 Z', cross: 'M-15 -44 H15 V-15 H44 V15 H15 V44 H-15 V15 H-44 V-15 H-15 Z',
  heart: 'M0 42 C-60 0 -48 -42 -22 -42 C-8 -42 0 -32 0 -24 C0 -32 8 -42 22 -42 C48 -42 60 0 0 42 Z',
  star: 'M0 -48 L13 -16 L47 -15 L21 7 L30 40 L0 21 L-30 40 L-21 7 L-47 -15 L-13 -16 Z',
};
const shape = (n, x, y, s = 1, fill = '#fff', stroke = INK, w = 5) => `<path transform="translate(${x} ${y}) scale(${s})" d="${SHAPE_D[n]}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
/** A lock: steel plate, its shape, three little digit windows. */
const lock = (n, x, y, s = 1, open = false) => g(x, y, s, `
  ${path('M-24 -58 V-84 A24 24 0 0 1 24 -84 V-58', 'none', `stroke="${INK}" stroke-width="17" ${open ? 'transform="translate(0 -14) rotate(-28 24 -60)"' : ''}`)}
  ${path('M-24 -58 V-84 A24 24 0 0 1 24 -84 V-58', 'none', `stroke="#dfe8ea" stroke-width="10" ${open ? 'transform="translate(0 -14) rotate(-28 24 -60)"' : ''}`)}
  ${rect(-52, -60, 104, 122, 16, open ? '#7fc79a' : 'url(#gold)', st(4))}${shape(n, 0, -14, 0.68, '#fff8e6')}
  ${[-28, 0, 28].map((d) => rect(d - 11, 32, 22, 20, 4, INK)).join('')}`);

const DEFS = `<defs>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0dd"/><stop offset="1" stop-color="#93c5c3"/></linearGradient>
  <linearGradient id="wall2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d3d4"/><stop offset="1" stop-color="#74afb3"/></linearGradient>
  <linearGradient id="wall3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0e2c9"/><stop offset="1" stop-color="#dfc7a2"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b9296"/><stop offset="1" stop-color="#3d757b"/></linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98658"/><stop offset="1" stop-color="#8d5f3b"/></linearGradient>
  <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaf1f3"/><stop offset=".5" stop-color="#c3d1d6"/><stop offset="1" stop-color="#9fb2ba"/></linearGradient>
  <linearGradient id="steelv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef4f5"/><stop offset="1" stop-color="#aabbc2"/></linearGradient>
  <linearGradient id="teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f979b"/><stop offset="1" stop-color="#2a7479"/></linearGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe39a"/><stop offset=".6" stop-color="#e9b548"/><stop offset="1" stop-color="#c98d2a"/></linearGradient>
  <linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#db4a50"/><stop offset="1" stop-color="#ae2a34"/></linearGradient>
  <linearGradient id="drape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cb7b9"/><stop offset="1" stop-color="#2f8287"/></linearGradient>
  <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14284a"/><stop offset=".7" stop-color="#2d4d78"/><stop offset="1" stop-color="#5c7fa6"/></linearGradient>
  <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f4ead4"/></linearGradient>
  <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd9bd"/><stop offset="1" stop-color="#eeb693"/></linearGradient>
  <linearGradient id="film" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20384d"/><stop offset="1" stop-color="#0e1c2b"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#fff6cf" stop-opacity=".95"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient>
  <radialGradient id="uvg"><stop offset="0" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
  <radialGradient id="ball" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>
  <filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0b2a30" flood-opacity=".35"/></filter>
  <pattern id="tiles" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0 H0 V80" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/></pattern>
</defs>`;

const BULBS = ['#ff5d5d', '#ffd45c', '#5fd98a', '#62b8ff'];
/** A string of fairy lights between two points. */
const lights = (x1, y1, x2, y2, sag, n, on = true) => {
  const at = (k) => { const u = 1 - k; return [u * u * x1 + 2 * u * k * (x1 + x2) / 2 + k * k * x2, u * u * y1 + 2 * u * k * ((y1 + y2) / 2 + sag * 2) + k * k * y2]; };
  let s = path(`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`, 'none', 'stroke="#24504f" stroke-width="3"');
  for (let i = 0; i <= n; i++) { const [x, y] = at(i / n), c = BULBS[i % 4]; s += `${on ? circ(x, y + 9, 17, c, `opacity=".28" class="tw${i % 3}"`) : ''}${elli(x, y + 9, 6, 9, on ? c : '#8aa0a2', st(1.5))}`; }
  return s;
};
const snow = (x, y, w, h, n = 26) => { let s = ''; for (let i = 0; i < n; i++) s += circ(x + (i * 97.3) % w, y - 10, 2 + (i % 3) * 1.2, '#fff', `class="snow" style="--h:${h + 20}px;animation-duration:${6 + (i % 5) * 1.7}s;animation-delay:${-(i * 1.37) % 12}s" opacity=".9"`); return s; };
const fir = (x, y, s, c = '#2c6b58', white = true) => g(x, y, s, `${rect(-9, -14, 18, 26, 3, '#7a5233')}${[[0, 78], [-46, 64], [-88, 48]].map(([dy, w]) => path(`M0 ${dy - 72} L${w} ${dy - 8} Q0 ${dy + 10} ${-w} ${dy - 8} Z`, c) + (white ? path(`M0 ${dy - 72} L${w * 0.36} ${dy - 49} Q0 ${dy - 38} ${-w * 0.36} ${dy - 49} Z`, '#fff', 'opacity=".85"') : '')).join('')}`);
const candy = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${path('M0 60 V-25 A22 22 0 0 1 44 -25 V-14', 'none', `stroke="${INK}" stroke-width="22" stroke-linecap="round"`)}${path('M0 60 V-25 A22 22 0 0 1 44 -25 V-14', 'none', 'stroke="#fff" stroke-width="16" stroke-linecap="round"')}${path('M0 60 V-25 A22 22 0 0 1 44 -25 V-14', 'none', 'stroke="#d8434b" stroke-width="16" stroke-dasharray="13 13"')}</g>`;

const deer = (x, y, s, { nose = '#4a3226', dark = false, flip = false } = {}) => {
  const b = dark ? '#223349' : '#a87449', d = dark ? '#1a283b' : '#84562f', a = dark ? '#33475f' : '#e0c79a';
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
  ${[-34, -20, 24, 38].map((k) => rect(k, 30, 9, 46, 4, d)).join('')}${elli(4, 16, 54, 27, b)}${path('M36 4 Q50 -22 54 -40 L74 -30 Q70 0 56 22 Z', b)}
  ${path('M60 -58 Q50 -78 56 -100 M54 -80 L40 -92 M55 -90 L68 -106 M72 -58 Q80 -78 76 -100 M78 -80 L92 -92', 'none', `stroke="${a}" stroke-width="6" stroke-linecap="round"`)}
  ${elli(68, -42, 25, 18, b)}${elli(86, -36, 13, 11, d)}${circ(95, -39, 6, nose)}${circ(68, -47, 3.6, dark ? '#e9f2ff' : INK)}${elli(48, -54, 11, 6, d, 'transform="rotate(-28 48 -54)"')}
  ${rect(40, -12, 26, 9, 4, dark ? '#4a3a52' : '#c8373f', 'transform="rotate(24 52 -8)"')}${path('M-50 8 Q-66 2 -60 -8', 'none', `stroke="${d}" stroke-width="9" stroke-linecap="round"`)}</g>`;
};
const redNose = (x, y, s) => g(x, y, s, `${circ(0, 0, 60, 'url(#glow)', 'opacity=".35"')}${circ(0, 0, 34, '#ff3b3b', 'opacity=".35" class="tw0"')}${circ(0, 0, 13, '#ff4a44')}${circ(-4, -4, 4, '#ffd0c8')}${elli(-15, -26, 5, 7, '#fff')}${elli(15, -26, 5, 7, '#fff')}${circ(-14, -25, 2.6, INK)}${circ(16, -25, 2.6, INK)}`);

/** An elf, about 210 high; x,y is the middle of the feet. */
const elf = (x, y, s, { shoes, cap, mask, clean, dirty, gown, hair = '#c9562f', grump, nurse } = {}) => g(x, y, s, `
  ${elli(0, 2, 52, 9, '#000', 'opacity=".18"')}
  ${[-1, 1].map((k) => rect(k * 17 - 9, -52, 18, 44, 6, '#c8373f', st()) + (shoes
    ? path(`M${k * 17 - 15} -20 H${k * 17 + 15} L${k * 17 + k * 6 + 17} 0 H${k * 17 + k * 6 - 17} Z`, '#6cc3ea', st()) + path(`M${k * 17 - 15} -20 q5 6 10 0 q5 6 10 0 q5 6 10 0`, 'none', st(2))
    : path(`M${k * 17 - 11} -14 H${k * 17 + 11} V0 H${k * 17 - 11} Q${k * 17 + k * 34} 2 ${k * 17 + k * 34} -18 Q${k * 17 + k * 24} -8 ${k * 17 + k * 11} -14 Z`, '#3d7a49', st()))).join('')}
  ${path(gown ? 'M-30 -122 H30 L48 -22 H-48 Z' : 'M-28 -122 H28 L40 -48 L20 -40 L0 -50 L-20 -40 L-40 -48 Z', gown || nurse ? '#58b3b5' : '#4b9a5a', st())}
  ${gown ? '' : nurse ? `${rect(6, -100, 20, 20, 3, '#fff', st(2))}` : rect(-34, -84, 68, 10, 2, '#7a5233', st(2)) + rect(-8, -87, 16, 16, 3, '#e9b548', st(2))}
  ${[-1, 1].map((k) => path(`M${k * 26} -116 Q${k * 58} -104 ${k * 56} -70`, 'none', `stroke="${INK}" stroke-width="23" stroke-linecap="round"`) + path(`M${k * 26} -116 Q${k * 58} -104 ${k * 56} -70`, 'none', `stroke="${gown || nurse ? '#58b3b5' : '#4b9a5a'}" stroke-width="17" stroke-linecap="round"`)
    + circ(k * 56, -58, 12, '#f6c9a6', st()) + (dirty ? circ(k * 56 - 4, -60, 4.5, '#5b3417') + circ(k * 56 + 5, -55, 4, '#5b3417') + circ(k * 56 + 1, -50, 3, '#5b3417') : '')
    + (clean ? path(`M${k * 78} -84 v18 M${k * 78 - 9} -75 h18 M${k * 66} -38 v12 M${k * 66 - 6} -32 h12`, 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round"') : '')).join('')}
  ${[-1, 1].map((k) => path(`M${k * 34} -168 L${k * 72} -184 L${k * 38} -146 Z`, '#f6c9a6', st())).join('')}
  ${circ(0, -158, 42, 'url(#skin)', st())}
  ${cap ? '' : path('M-41 -166 Q-44 -212 0 -208 Q44 -212 41 -166 Q28 -190 8 -184 Q-20 -178 -41 -166 Z', hair, st())}
  ${circ(-15, grump ? -155 : -160, 4.6, INK)}${circ(15, grump ? -155 : -160, 4.6, INK)}
  ${grump ? path('M-27 -171 L-7 -165 M27 -171 L7 -165', 'none', `stroke="${hair}" stroke-width="7" stroke-linecap="round"`) : path('M-23 -173 q8 -6 15 0 M8 -173 q8 -6 15 0', 'none', st(3))}
  ${mask ? path('M-34 -154 H34 L28 -126 Q0 -112 -28 -126 Z', '#bfe6f3', st()) + path('M-20 -142 H20 M-18 -133 H18', 'none', st(2)) + path('M-34 -152 L-42 -166 M34 -152 L42 -166', 'none', st(2)) : `${circ(0, -149, 8, '#ee9f80', st(2))}${path(grump ? 'M-13 -127 Q0 -138 13 -127' : 'M-14 -134 Q0 -120 14 -134', 'none', st(3))}`}
  ${cap ? path('M-43 -170 Q-46 -214 0 -214 Q46 -214 43 -170 Q0 -184 -43 -170 Z', '#4fae86', st()) + path('M-43 -170 Q0 -184 43 -170', 'none', st(3)) : ''}
  ${nurse ? path('M-43 -174 Q-36 -214 6 -216 Q56 -214 66 -168 Q44 -186 43 -172 Q0 -188 -43 -174 Z', '#c8373f', st()) + circ(66, -164, 10, '#ffe39a', st()) + rect(-47, -184, 92, 16, 8, '#fff', st()) : ''}`);

const beard = 'M-52 -8 Q-74 40 -44 66 Q-32 96 0 98 Q32 96 44 66 Q74 40 52 -8 Q30 10 0 8 Q-30 10 -52 -8 Z';
const santa = (x, y, s, { eyes = 'closed', cap = 'both' } = {}) => g(x, y, s, `
  ${circ(0, -10, 54, 'url(#skin)', st())}${path(beard, '#fff', st())}${path('M-30 40 q8 14 18 8 M8 58 q12 6 20 -8 M-10 74 q8 6 16 0', 'none', 'stroke="#cbd8dc" stroke-width="4" stroke-linecap="round"')}
  ${path('M0 14 Q-18 2 -38 16 Q-24 32 0 22 Q24 32 38 16 Q18 2 0 14 Z', '#fff', st(2.5))}${circ(0, 2, 11, '#ee8f78', st(2.5))}${circ(-32, 2, 9, '#f08d7c', 'opacity=".5"')}${circ(32, 2, 9, '#f08d7c', 'opacity=".5"')}
  ${eyes === 'closed' ? path('M-27 -14 q9 8 18 0 M9 -14 q9 8 18 0', 'none', st(3.5)) : eyes === 'half' ? circ(-18, -13, 5.5, INK) + circ(18, -13, 5.5, INK) + path('M-28 -17 H-8 M8 -17 H28', 'none', st(4)) : circ(-18, -13, 5.5, INK) + circ(18, -13, 5.5, INK)}
  ${path('M-30 -30 q10 -8 20 -2 M10 -32 q10 -6 20 2', 'none', 'stroke="#fff" stroke-width="8" stroke-linecap="round"')}
  ${path('M-54 -36 Q-50 -92 -4 -96 Q56 -96 84 -34 Q58 -58 54 -36 Q0 -54 -54 -36 Z', 'url(#red)', st())}${rect(-62, -50, 124, 24, 12, '#fff', st())}${circ(84, -30, 15, '#fff', st())}
  ${cap === 'both' ? path('M-34 -62 Q-30 -86 2 -88 Q32 -86 38 -62 Q0 -74 -34 -62 Z', '#7cd0cf', st(2.5)) : ''}`);
const skeleton = (x, y, s) => g(x, y, s, `${path('M0 -10 V74', 'none', 'stroke="#f7f3e3" stroke-width="9" stroke-linecap="round"')}${[4, 22, 40].map((k) => path(`M-28 ${k + 6} Q0 ${k - 8} 28 ${k + 6}`, 'none', 'stroke="#f7f3e3" stroke-width="8" stroke-linecap="round"')).join('')}${path('M-30 0 L-50 40 L-42 78 M30 0 L56 -24 L50 -62 M-14 80 L-20 128 L-18 172 M14 80 L20 128 L18 172 M-20 78 H20', 'none', 'stroke="#f7f3e3" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"')}
  ${path('M-32 -52 Q-32 -88 0 -88 Q32 -88 32 -52 Q32 -36 20 -32 V-18 H-20 V-32 Q-32 -36 -32 -52 Z', '#f7f3e3', st())}${elli(-13, -52, 8, 10, INK)}${elli(13, -52, 8, 10, INK)}${path('M0 -42 l-4 9 h8 Z', INK)}${path('M-10 -28 V-20 M0 -28 V-20 M10 -28 V-20', 'none', st(2.5))}
  ${path('M-36 -70 Q-30 -118 8 -120 Q50 -118 60 -76 Q40 -92 36 -70 Z', 'url(#red)', st())}${rect(-42, -80, 84, 16, 8, '#fff', st())}${circ(60, -72, 10, '#fff', st())}`);

/* The surgical instruments, upright, about 60 x 150, middle at 0,0. */
const TOOL = {
  scissors: `${path('M-6 10 L16 -72 M6 10 L-16 -72', 'none', `stroke="${INK}" stroke-width="15" stroke-linecap="round"`)}${path('M-6 10 L16 -72 M6 10 L-16 -72', 'none', 'stroke="#dfe9ec" stroke-width="9" stroke-linecap="round"')}${circ(0, -8, 5, INK)}${path('M-5 8 L-13 34 M5 8 L13 34', 'none', `stroke="${INK}" stroke-width="13"`)}${path('M-5 8 L-13 34 M5 8 L13 34', 'none', 'stroke="#c3d1d6" stroke-width="7"')}${elli(-17, 52, 12, 18, 'none', `stroke="${INK}" stroke-width="13"`)}${elli(17, 52, 12, 18, 'none', `stroke="${INK}" stroke-width="13"`)}${elli(-17, 52, 12, 18, 'none', 'stroke="#e0777b" stroke-width="7"')}${elli(17, 52, 12, 18, 'none', 'stroke="#e0777b" stroke-width="7"')}`,
  tweezers: `${path('M0 74 Q-22 20 -5 -74 M0 74 Q22 20 5 -74', 'none', `stroke="${INK}" stroke-width="14" stroke-linecap="round"`)}${path('M0 74 Q-22 20 -5 -74 M0 74 Q22 20 5 -74', 'none', 'stroke="#dfe9ec" stroke-width="8" stroke-linecap="round"')}${path('M-12 6 h4 M-12 16 h4 M8 6 h4 M8 16 h4', 'none', st(2))}`,
  hammer: `${rect(-7, -46, 14, 120, 6, '#c99a5f', st())}${rect(-34, -74, 68, 34, 8, '#b9c7cf', st())}${rect(-34, -74, 14, 34, 6, '#8fa2ab', st(2))}${rect(20, -74, 14, 34, 6, '#8fa2ab', st(2))}`,
  scalpel: `${rect(-7, -8, 14, 82, 6, '#3f979b', st())}${path('M-7 -8 L-7 -34 Q-4 -66 10 -74 L7 -8 Z', '#eef4f5', st())}${path('M-3 10 h6 M-3 20 h6 M-3 30 h6', 'none', st(2))}`,
  mirror: `${path('M0 -24 V72', 'none', `stroke="${INK}" stroke-width="13" stroke-linecap="round"`)}${path('M0 -24 V72', 'none', 'stroke="#c3d1d6" stroke-width="7" stroke-linecap="round"')}${circ(0, -48, 25, '#dff3f8', st())}${path('M-12 -48 Q-10 -62 4 -62', 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round"')}`,
};
const tool = (k, x, y, s = 1, rot = 0, more = '') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" ${more}>${TOOL[k]}</g>`;

const BAUBLE = { triangle: '#c8373f', circle: '#3f979b', moon: '#5a5fae', square: '#d98a2b', cross: '#3f8f57', heart: '#d4567f' };
const bauble = (n, x, y, s = 1) => g(x, y, s, `${rect(-9, -58, 18, 14, 3, 'url(#gold)', st())}${path('M0 -58 q-9 -14 0 -18 q9 4 0 18', 'none', st(3))}${circ(0, 0, 46, BAUBLE[n], st())}${circ(0, 0, 46, 'url(#ball)')}${shape(n, 0, 0, 0.55, '#fff8e6')}`);
const key = (x, y, s, rot = 0, c = 'url(#gold)') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${path('M18 -8 H86 V22 H74 V8 H62 V22 H50 V8 H18 Z', c, st())}${circ(-6, 0, 28, c, st())}${circ(-6, 0, 11, '#fff8e6', st())}</g>`;
const bell = (x, y, s, c = 'url(#gold)') => g(x, y, s, `${circ(0, 0, 32, c, st())}${path('M-30 4 H30', 'none', st())}${circ(0, 12, 5, INK)}${path('M0 12 V30', 'none', st(4))}${path('M-8 -32 q8 -16 16 0', 'none', st(5))}`);
const ginger = (x, y, s, c = '#b9763f') => g(x, y, s, `${path('M0 -44 a19 19 0 0 1 15 31 L38 -14 a9 9 0 0 1 2 18 L18 8 L28 38 a10 10 0 0 1 -18 8 L0 22 L-10 46 a10 10 0 0 1 -18 -8 L-18 8 L-40 4 a9 9 0 0 1 2 -18 L-15 -13 A19 19 0 0 1 0 -44 Z', c, st())}${circ(-7, -28, 2.6, INK)}${circ(7, -28, 2.6, INK)}${path('M-7 -19 q7 6 14 0', 'none', st(2.4))}${path('M-34 -6 q4 5 0 9 M34 -6 q-4 5 0 9', 'none', 'stroke="#fff" stroke-width="3"')}`);
const tag = (n, x, y, s = 1) => g(x, y, s, `${path('M0 -40 V-60', 'none', st(3))}${path('M0 -46 L44 32 H-44 Z', '#fff8e6', st(4))}${text(0, 24, n, 40, `${MID} font-weight="800" fill="${INK}"`)}`);
const card = (x, y, w, h, inner = '', fill = 'url(#paper)') => `<g filter="url(#sh)">${rect(x, y, w, h, 10, fill, st(2, '#b9a888'))}</g>${inner}`;
const tape = (x, y, rot = -4) => `<rect x="-45" y="-13" width="90" height="26" fill="#f6e4a6" opacity=".85" transform="translate(${x} ${y}) rotate(${rot})"/>`;
/** The heart trace: beats across the width, peaks h squares high, r small waves after each beat. q is the size of a square. */
const trace = (x, base, w, beats, h, r, q) => {
  const step = w / beats; let d = `M${x} ${base}`;
  for (let i = 0; i < beats; i++) {
    const a = x + i * step, u = Math.min(step, 150), s = a + (step - u) * 0.3;
    d += ` L${s + u * 0.08} ${base} L${s + u * 0.13} ${base + q * 0.35} L${s + u * 0.2} ${base - h * q} L${s + u * 0.27} ${base + q * 0.6} L${s + u * 0.32} ${base}`;
    const rw = u * 0.6 / Math.max(r, 5); for (let k = 0; k < r; k++) d += ` q${rw / 2} ${-q * 1.5} ${rw} 0`;
    d += ` L${a + step} ${base}`;
  }
  return d;
};
