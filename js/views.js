'use strict';
/* Close-ups. Every picture is 1000 x 700. doc: the notebook keeps it. uv: what only the UV lamp shows. */
const bg = (c = '#24535a') => rect(0, 0, 1000, 700, 0, c);
const ink = (c = INK, more = '') => `fill="${c}" ${more}`;
/** Lines of text around a middle point. */
const mid = (x, y, arr, size, more = '') => lines(x, y - (arr.length - 1) * size * 0.68 + size * 0.34, arr, size, 1.36, `${MID} ${more}`);
const btn = (id, x, y, label, w = 220) => hs(id, label, `${rect(x - w / 2, y - 30, w, 60, 30, '#fff8e6', st(3))}${text(x, y + 9, esc(label), 25, `${MID} font-weight="700" ${ink()}`)}`);
const note = (x, y, w, h, s, size = 34, fill = '#ffe88c', n = 26, rot = -2) => { const L = wrap(s, n), top = y + h / 2 - (L.length - 1) * size * 0.68 + size * 0.3; return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">${card(x, y, w, h, '', fill)}${lines(x + w / 2, top, L.map(esc), size, 1.36, `${MID} ${HAND} ${ink('#3a2b1a')}`)}</g>`; };

const ITEM = {
  uv: { name: () => 'UV lamp', art: () => `<g transform="rotate(-35)">${rect(-60, -16, 84, 32, 10, '#3b3f6b', st())}${path('M24 -20 H52 L62 -28 V28 L52 20 H24 Z', '#5a5fae', st())}${rect(62, -28, 9, 56, 3, '#c9a6ff', st(2))}${rect(-30, -21, 22, 8, 3, '#ff4a44', st(2))}</g>` },
  film: { name: () => 'Undeveloped X-ray film', art: () => rect(-46, -46, 92, 92, 5, '#0e1c2b', st()) + path('M-34 34 L20 -36', 'none', 'stroke="#fff" stroke-width="10" opacity=".12"') },
  filmDev: { name: () => 'X-ray film', art: () => rect(-46, -46, 92, 92, 5, 'url(#film)', st()) + elli(0, 4, 32, 34, '#7fa3ba', 'opacity=".6"') + key(-8, 18, 0.3, 0, '#e9f4fb') + bell(-12, -6, 0.32, '#e9f4fb') },
  sheet: { name: () => 'Clear sheet with dots', art: () => rect(-46, -46, 92, 92, 4, '#c9f1f7', `${st()} opacity=".85"`) + path('M-15 -46 V46 M15 -46 V46 M-46 -15 H46 M-46 15 H46', 'none', st(2)) + [[-30, -30], [-26, -22], [0, 0], [30, 30], [24, 24], [36, 24], [30, -30]].map(([x, y]) => circ(x, y, 4, INK)).join('') },
  scissors: { name: () => 'Scissors', art: () => tool('scissors', 0, 0, 0.72) },
  halfA: { name: () => 'Half of a strip', art: () => path('M-46 -30 H30 L38 -18 L28 -4 L38 10 L28 22 L34 30 H-46 Z', '#fffdf6', st()) + path('M-40 14 h12 l8 -34 8 40 6 -8 h24', 'none', 'stroke="#c8373f" stroke-width="4"') },
  halfB: { name: () => 'Half of a strip', art: () => path('M46 -30 H-30 L-22 -18 L-32 -4 L-22 10 L-32 22 L-26 30 H46 Z', '#fffdf6', st()) + path('M-20 14 h10 l8 -34 8 40 6 -8 h28', 'none', 'stroke="#c8373f" stroke-width="4"') },
  strip: { name: () => 'Whole strip', art: () => rect(-50, -26, 100, 52, 2, '#fffdf6', st()) + path('M-46 12 h10 l6 -28 6 32 h16 l6 -28 6 32 h16 l6 -28 6 32 h10', 'none', 'stroke="#c8373f" stroke-width="4"') },
  tongs: { name: () => 'Tongs for swallowed objects', art: () => path('M-34 40 L20 -34 M-14 48 L34 -20', 'none', `stroke="${INK}" stroke-width="15" stroke-linecap="round"`) + path('M-34 40 L20 -34 M-14 48 L34 -20', 'none', 'stroke="#dfe9ec" stroke-width="9" stroke-linecap="round"') + path('M20 -34 q16 -14 26 -4 M34 -20 q16 -6 14 -20', 'none', st(6)) },
  key: { name: () => 'Sleigh key', art: () => key(-24, 0, 0.72, -20) },
};
for (const n of SHAPES.slice(0, 6)) ITEM['b_' + n] = { name: () => 'Christmas bauble', art: () => bauble(n, 0, 8, 0.82) };

/* ---- the numbers behind the puzzles ---- */
const TAGS = { shoes: 4, cap: 9, mask: 2, soap: 6, gown: 8 };
const DOTS = [[3, 8, 5, 1, 6], [9, 1, 7, 2, 4], [6, 5, 3, 8, 2], [2, 4, 9, 6, 1], [8, 3, 7, 5, 9]];
const PIPS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8], 7: [0, 2, 3, 4, 5, 6, 8], 8: [0, 1, 2, 3, 5, 6, 7, 8], 9: [0, 1, 2, 3, 4, 5, 6, 7, 8] };
const HEARTS = [3, 8, 5, 6];
const GLOW = { triangle: 6, circle: 8, moon: 9, square: 1, cross: 3, heart: 4 };
const TRAY = ['tweezers', 'hammer', 'scissors', 'scalpel', 'tweezers', 'mirror', 'hammer', 'scalpel', 'tweezers', 'tweezers', 'hammer', 'scissors', 'scalpel', 'tweezers', 'hammer', 'scissors', 'tweezers', 'mirror', 'hammer', 'tweezers', 'scalpel'];
const EMPTY = 11;
const HOOK = { T: [500, 196], ML: [382, 338], MR: [618, 338], BL: [264, 494], BM: [500, 494], BR: [736, 494] };

/* ---- folding: polygons around 0,0; the corners reach 335 out and fold at 135 ---- */
const FOLD = ['bottom', 'left', 'right', 'top'], K = 335, D = 135;
const N = { bottom: [0, 1], left: [-1, 0], right: [1, 0], top: [0, -1] };
/** Keeps the part of a polygon where a*x + b*y <= c. */
const cut = (poly, a, b, c) => { const out = []; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], u = a * p[0] + b * p[1] - c, v = a * q[0] + b * q[1] - c; if (u <= 0) out.push(p); if ((u < 0 && v > 0) || (u > 0 && v < 0)) { const k = u / (u - v); out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } }); return out; };
const pts = (poly) => poly.map((p) => p.map((v) => Math.round(v * 10) / 10).join(',')).join(' ');
const DIAMOND = [[0, -K], [K, 0], [0, K], [-K, 0]];
const cornerPoly = (s, folded) => { let p = cut(DIAMOND, -N[s][0], -N[s][1], -D); for (const o of folded) if (o !== s) p = cut(p, N[o][0], N[o][1], D); return p; };
const flapPoly = (s, folded) => { const [a, b] = N[s]; let p = cut(DIAMOND, -a, -b, -D).map(([x, y]) => { const d = a * x + b * y - D; return [x - 2 * d * a, y - 2 * d * b]; }); for (const o of folded) if (o !== s) p = cut(p, N[o][0], N[o][1], D); return p; };
const three = (a) => a.map((k, i) => tool(k, (i - 1) * 84, 4, 0.78)).join('');
const PICTURE = ['scissors', 'tweezers', 'hammer'];
const WRONG = { bottom: ['mirror', 'hammer', 'scalpel'], left: ['hammer', 'scalpel', 'mirror'], right: ['scalpel', 'mirror', 'tweezers'], top: ['mirror', 'scissors', 'scalpel'] };
const foldedRight = () => S.folds.join() === FOLD.join();
const clothArt = () => {
  const folds = S.folds; let base = DIAMOND; for (const o of folds) base = cut(base, N[o][0], N[o][1], D);
  let s = `<g filter="url(#sh)"><polygon points="${pts(base)}" fill="#8fd0cf" ${st(4)}/></g><clipPath id="cb"><polygon points="${pts(base)}"/></clipPath><g clip-path="url(#cb)">${rect(-240, -240, 480, 480, 0, 'none', 'transform="rotate(45)" stroke="#fff" stroke-width="5" stroke-dasharray="14 10" opacity=".7"')}${shape('square', 0, 0, 1.9, '#fff8e6')}</g>`;
  for (const f of FOLD) if (!folds.includes(f)) { const [a, b] = N[f]; s += hs('fold_' + f, 'Fold this corner', `<polygon points="${pts(cornerPoly(f, folds))}" fill="#79c2c1" ${st(3)}/>${path('M-16 0 H16 M4 -13 L18 0 L4 13', 'none', `${st(7, '#fff8e6')} transform="translate(${a * 208} ${b * 208}) rotate(${Math.atan2(-b, -a) * 180 / Math.PI})"`)}`); }
  folds.forEach((f, i) => {
    const poly = flapPoly(f, folds), id = 'fl' + f;
    s += `<clipPath id="${id}"><polygon points="${pts(poly)}"/></clipPath><g filter="url(#sh)"><polygon points="${pts(poly)}" fill="#fdf3dc" ${st(3)}/></g><g clip-path="url(#${id})">${three(PICTURE)}`;
    // Where a corner should lie under a later one, its back shows a scrap of something else.
    for (const o of FOLD.slice(FOLD.indexOf(f) + 1)) s += `<clipPath id="${id}${o}"><polygon points="${pts(flapPoly(o, FOLD))}"/></clipPath><g clip-path="url(#${id}${o})">${rect(-240, -240, 480, 480, 0, '#fdf3dc')}${three(WRONG[f])}</g>`;
    s += `<polygon points="${pts(poly)}" fill="none" ${st(3)}/></g>`;
    if (i === folds.length - 1) s = `${s}${hs('unfold', 'Unfold this corner', `<polygon points="${pts(poly)}" fill="#fff" fill-opacity="0"/>`)}`;
  });
  if (foldedRight()) s += rect(-D + 8, -D + 8, 2 * D - 16, 2 * D - 16, 8, 'none', 'stroke="#d98a2b" stroke-width="5" stroke-dasharray="12 8" pointer-events="none"');
  return s;
};

/* ---- light box ---- */
const CELL = 116;
const cellAt = (r, c) => [c * CELL - 2 * CELL, r * CELL - 2 * CELL];
const filmArt = () => `${rect(-300, -300, 600, 600, 8, 'url(#film)', st(3))}${path('M-150 -290 Q-190 -40 -150 290 M150 -290 Q190 -40 150 290', 'none', 'stroke="#9fc3d8" stroke-width="7" opacity=".28"')}${elli(0, 40, 205, 232, '#7fa3ba', 'opacity=".3"')}${[0, 1, 2, 3].map((i) => path(`M-20 ${-270 + i * 40} Q-150 ${-280 + i * 40} -190 ${-215 + i * 44} M20 ${-270 + i * 40} Q150 ${-280 + i * 40} 190 ${-215 + i * 44}`, 'none', 'stroke="#c5dfec" stroke-width="13" opacity=".22" stroke-linecap="round"')).join('')}
  ${[1, 2, 3, 4].map((i) => path(`M${-290 + i * CELL} -290 V290 M-290 ${-290 + i * CELL} H290`, 'none', 'stroke="#bfe0ee" stroke-width="2" opacity=".5"')).join('')}
  ${g(...cellAt(3, 1), 1, bell(0, 0, 1.05, '#e9f4fb'))}${g(...cellAt(1, 3), 1, candyBone())}${g(...cellAt(2, 2), 1, ginger(0, 0, 0.92, '#dcebf4'))}${g(...cellAt(4, 2), 1, key(-30, 0, 0.78, 0, '#e9f4fb'))}
  ${[[0, 0, -1], [3, 4, 1]].map(([r, c, k]) => { const [x, y] = cellAt(r, c); return shape('moon', x + k * 40, y + k * 40, 0.31, 'none', '#ffe39a', 9); }).join('')}`;
const candyBone = () => `<g transform="translate(-20 6)">${path('M0 40 V-18 A20 20 0 0 1 40 -18 V-6', 'none', `stroke="${INK}" stroke-width="21" stroke-linecap="round"`)}${path('M0 40 V-18 A20 20 0 0 1 40 -18 V-6', 'none', 'stroke="#e9f4fb" stroke-width="15" stroke-linecap="round"')}${path('M0 40 V-18 A20 20 0 0 1 40 -18 V-6', 'none', 'stroke="#7f9db0" stroke-width="15" stroke-dasharray="9 11"')}</g>`;
const sheetArt = () => `${rect(-290, -290, 580, 580, 4, '#9fe6f2', 'opacity=".22"')}${rect(-290, -290, 580, 580, 4, 'none', st(3, '#d9fbff'))}${[1, 2, 3, 4].map((i) => path(`M${-290 + i * CELL} -290 V290 M-290 ${-290 + i * CELL} H290`, 'none', 'stroke="#d9fbff" stroke-width="3" opacity=".7"')).join('')}
  ${DOTS.map((row, r) => row.map((n, c) => { const [x, y] = cellAt(r, c); return PIPS[n].map((p) => circ(x + (p % 3 - 1) * 26, y + (Math.floor(p / 3) - 1) * 26, 9.5, '#ffd21f', `stroke="${INK}" stroke-width="3.5"`)).join(''); }).join('')).join('')}
  ${[[0, 0, -1], [3, 4, 1]].map(([r, c, k]) => { const [x, y] = cellAt(r, c); return shape('moon', x + k * 40, y + k * 40, 0.29, '#ffb03a', INK, 5); }).join('')}`;

/* ---- heart monitor and strip ---- */
const Q = 18;
const gridArt = (x, y, w, dark) => { let s = ''; for (let i = 0; i <= w / Q; i++) s += `M${x + i * Q} ${y} V${y + 11 * Q}`; for (let i = 0; i <= 11; i++) s += `M${x} ${y + i * Q} H${x + w}`; return path(s, 'none', `stroke="${dark ? '#2c6a5a' : '#e7a9a4'}" stroke-width="1.4"`); };
/** A piece of the printed strip: 'a' the left half, 'b' the right half, 'ab' both. The whole is 792 wide, like the screen. */
const stripArt = (x, y, part) => {
  const W = 792, H = 11 * Q, m = x + W / 2, tear = `L${m + 9} ${y + 22} L${m - 7} ${y + 50} L${m + 10} ${y + 84} L${m - 8} ${y + 118} L${m + 9} ${y + 150} L${m - 5} ${y + 178} L${m} ${y + H}`, back = `L${m - 5} ${y + 178} L${m + 9} ${y + 150} L${m - 8} ${y + 118} L${m + 10} ${y + 84} L${m - 7} ${y + 50} L${m + 9} ${y + 22} L${m} ${y}`;
  const body = `${rect(x, y, W, H, 0, '#fffdf6')}${gridArt(x, y, W)}${shape('cross', m, y + 34, 0.52, '#f7d9d6', '#c8373f', 5)}${path(trace(x, y + 10 * Q, W, 4, 9, 2, Q), 'none', 'stroke="#b3222d" stroke-width="4" stroke-linejoin="round"')}`;
  const id = 'st' + part + Math.round(y);
  const half = (p) => (p === 'a' ? `M${x} ${y} H${m} ${tear} H${x} Z` : `M${x + W} ${y} V${y + H} H${m} ${back} Z`);
  return part.split('').map((p) => `<clipPath id="${id}${p}"><path d="${half(p)}"/></clipPath><g filter="url(#sh)">${path(half(p), '#fffdf6', st(2, '#b9a888'))}</g><g clip-path="url(#${id}${p})">${body}</g>`).join('') + (part === 'ab' ? path(`M${m} ${y} ${tear}`, 'none', 'stroke="#b9a888" stroke-width="2"') : '');
};
const dial = (i, x, y) => `${circ(x, y, 74, 'url(#steelv)', st(4))}${[...Array(10)].map((_, n) => { const a = (n * 36 - 90) * Math.PI / 180; return text(x + Math.cos(a) * 58, y + Math.sin(a) * 58 + 8, n, n === S.dials[i] ? 26 : 21, `${MID} font-weight="800" ${ink(n === S.dials[i] ? '#c8373f' : '#54757b')}`); }).join('')}${circ(x, y, 38, '#fff', st(3))}${path(`M${x} ${y} V${y - 30}`, 'none', `${st(8, '#c8373f')} transform="rotate(${S.dials[i] * 36} ${x} ${y})"`)}
  ${hs(`dn${i}`, 'Turn down', `${circ(x - 104, y, 25, '#fff8e6', st(3))}${path(`M${x - 114} ${y} h20`, 'none', st(6))}`)}${hs(`up${i}`, 'Turn up', `${circ(x + 104, y, 25, '#fff8e6', st(3))}${path(`M${x + 94} ${y} h20 M${x + 104} ${y - 10} v20`, 'none', st(6))}`)}`;
const stamp = (x, y, w, h, c, name, rot, pic) => `<g transform="translate(${x} ${y}) rotate(${rot})" opacity=".92">${rect(-w / 2, -h / 2, w, h, 14, 'none', `stroke="${c}" stroke-width="6"`)}${rect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 8, 'none', `stroke="${c}" stroke-width="2"`)}${text(0, h / 2 - 40, name, 25, `${MID} font-weight="800" fill="${c}"`)}${text(0, h / 2 - 18, 'CHRISTMAS EVE', 14, `${MID} font-weight="700" fill="${c}"`)}<g transform="translate(0 -24)" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${pic}</g></g>`;

const paperView = (inner) => bg('#2f646b') + `<g transform="rotate(-1 500 350)">${card(190, 30, 620, 640)}</g>` + inner;
const MANUAL = () => [
  'The memories hang in the middle of the bottom row.',
  'What let you see inside Santa and what you had to count hang next to each other in one row, with no bauble between them. The first of the two is on the left.',
  'The clothes hang lower than the sleeping heartbeat.',
  'The mistakes hang further left than the clothes.'];
const MUMBLE = () => [
  'Mmh... first I passed a candy cane, tall as a house... two people under it, kissing in the rain...',
  '...then mountains... somebody with both arms in the air... waving at me, possibly...',
  '...and last, two people dressed all in black... I took them for security...'];

const VIEWS = {
  /* ------------ scrub room ------------ */
  tag: { title: (k) => ({ cap: 'Caps', mask: 'Masks', shoes: 'Shoe covers', soap: 'Hand soap', gown: 'Gown' })[k],
    svg: (k) => { const pic = { cap: path('M-120 40 Q-130 -100 0 -104 Q130 -100 120 40 Q0 0 -120 40 Z', '#4fae86', st(5)) + path('M-120 40 Q0 0 120 40', 'none', st(5)), mask: path('M-120 -60 H120 L98 50 Q0 96 -98 50 Z', '#bfe6f3', st(5)) + path('M-80 -20 H80 M-74 14 H74 M-120 -56 L-180 -110 M120 -56 L180 -110', 'none', st(5)), shoes: path('M-130 -50 Q-60 -70 -30 -50 Q0 0 100 10 Q140 20 130 60 H-130 Z', '#6cc3ea', st(5)) + path('M-130 -46 q12 16 25 0 q12 16 25 0 q12 16 25 0 q12 16 24 -2', 'none', st(4)), soap: rect(-70, -110, 140, 180, 18, '#fff', st(5)) + rect(-48, -88, 96, 84, 8, '#7fd3e6', st(4)) + path('M-24 -40 q8 -28 24 -34 q16 8 24 34 a24 24 0 0 1 -48 0 Z', '#fff', st(3)) + rect(-24, 70, 48, 26, 5, '#aabbc2', st(4)), gown: g(0, -40, 1, path('M-50 -110 Q0 -150 50 -110 L130 -50 L104 70 L74 56 L88 160 H-88 L-74 56 L-104 70 L-130 -50 Z', 'url(#drape)', st(5)) + path('M-24 -118 Q0 -84 26 -114 M0 -90 V156 M-50 60 q50 24 100 0', 'none', st(4))) }[k];
      return bg() + circ(500, 330, 290, '#3a777e') + g(400, 330, 1.25, pic) + tag(TAGS[k], 730, 360, 1.7); },
    cap: (k) => ({ cap: 'Clean caps. One size. The ears are your problem.', mask: 'Masks, the kind you tie.', shoes: 'Blue shoe covers.', soap: 'Surgical soap. Unscented.', gown: 'A sterile gown.' })[k] },
  gloves: { doc: 1, title: () => 'Glove box', svg: () => `${bg()}${rect(150, 130, 700, 450, 24, '#8d86c9', st(6))}${path('M400 132 V40 q14 -30 30 0 V20 q18 -30 34 0 V34 q18 -26 32 4 V70 q16 -20 30 6 V132 Z', '#cfe9f5', st(5))}${rect(200, 190, 420, 320, 14, '#fff8e6', st(4))}${mid(410, 350, wrap('Gloves go over the cuffs of the gown.', 18), 42, `font-weight="700" ${ink()}`)}${tag(5, 730, 380, 1.7)}` },
  mirror: { doc: 1, title: () => 'Mirror', svg: () => `${bg()}${rect(90, 40, 820, 620, 40, '#fff', st(6))}${rect(120, 70, 760, 560, 24, '#d9f0f4', st(4))}${path('M200 600 L460 90 M280 610 L560 90', 'none', 'stroke="#fff" stroke-width="40" opacity=".7"')}${note(290, 210, 440, 280, 'The mask is tied OVER the cap. Every time.', 40, '#ffe88c', 18, 3)}` },
  sinkSign: { doc: 1, title: () => 'Sign above the sink', svg: () => `${bg('#bfe0dd')}${rect(100, 120, 800, 440, 30, '#2a7479', st(6))}${rect(122, 142, 756, 396, 20, 'none', 'stroke="#fff" stroke-width="5"')}${mid(500, 340, wrap('Washed hands may touch only two things: the gown and the gloves.', 28), 48, 'font-weight="700" fill="#fff"')}` },
  plate: { doc: 1, title: () => 'Locker with a triangle lock', svg: () => `${bg('url(#teal)')}${rect(60, 24, 880, 652, 22, 'url(#steel)', st(5))}${shape('triangle', 130, 92, 0.8, '#ffe39a')}${shape('triangle', 870, 92, 0.8, '#ffe39a')}${lines(500, 80, ['Three elves are getting ready.', 'What does each one need next?'], 34, 1.35, `${MID} font-weight="800" ${ink()}`)}
      ${[{ shoes: 1, dirty: 1, hair: '#c9562f' }, { shoes: 1, cap: 1, mask: 1, dirty: 1, hair: '#e3b34c' }, { shoes: 1, cap: 1, mask: 1, clean: 1, hair: '#9aa7ab' }].map((o, i) => { const x = 220 + i * 280; return `${rect(x - 125, 150, 250, 330, 14, '#e6f4f4', st(4))}${elf(x, 456, 1.24, o)}${path(`M${x} 488 v26 m-14 -13 l14 15 l14 -15`, 'none', st(7))}${rect(x - 48, 528, 96, 96, 12, '#fff8e6', `${st(4)} stroke-dasharray="12 8"`)}${text(x, 596, '?', 58, `${MID} font-weight="800" ${ink('#c8373f')}`)}`; }).join('')}`,
    buttons: () => (solved('triangle') ? [] : [['Enter the code', () => wheel('triangle')]]) },
  belongings: { title: () => "Santa's belongings", svg: () => `${bg('#1c4c52')}${rect(40, 20, 920, 660, 12, '#174f54', st(5))}${rect(40, 440, 920, 18, 4, '#3f979b', st(3))}
      ${hs('coat', 'Coat', `${path('M330 60 v34', 'none', st(9))}${g(330, 250, 1.05, coatArt(false))}`)}
      ${hs('hat', 'Hat', g(690, 260, 1, hatArt()))}
      ${hs('tin', 'Cookie tin', `${elli(690, 610, 150, 34, '#17363b', 'opacity=".4"')}${path('M550 540 V600 Q690 650 830 600 V540 Z', '#c8373f', st(4))}${elli(690, 540, 140, 40, '#e9b548', st(4))}${elli(690, 540, 118, 30, '#8a5a2a', st(3))}${ginger(660, 536, 0.5)}${ginger(720, 538, 0.5)}`)}`,
    on: { coat: () => view('coat'), hat: () => view('hat'), tin: () => view('tin') }, cap: () => 'Click something to look closer.' },
  coat: { back: 'belongings', title: () => "Santa's coat", svg: () => `${bg('#2a6067')}${g(500, 330, 1.75, coatArt(true))}${hs('passport', 'Passport', `<g transform="translate(646 474) rotate(9)">${rect(-46, -74, 92, 122, 8, '#7a1f3a', st(4))}${circ(0, -22, 20, 'none', 'stroke="#ffe39a" stroke-width="4"')}${path('M-20 20 h40 M-14 32 h28', 'none', 'stroke="#ffe39a" stroke-width="4"')}</g>`)}`,
    on: { passport: () => view('passport') }, cap: () => 'Large buttons. Mittens in one pocket, a passport in the other.' },
  hat: { back: 'belongings', title: () => "Santa's hat", svg: () => `${bg('#2a6067')}${g(500, 370, 1.9, hatArt())}`, cap: () => 'Emergency supplies.' },
  tin: { doc: 1, back: 'belongings', title: () => 'Cookie tin', svg: () => `${bg('#2a6067')}<g transform="rotate(-4 240 330)">${rect(50, 130, 380, 400, 30, '#c8373f', st(5))}${rect(76, 156, 328, 348, 18, '#fff8e6', st(3))}${lines(240, 238, [...wrap('12 cookies. The tin is full, so make them last.', 17), '', 'Mrs. Claus'], 32, 1.35, `${MID} ${HAND} ${ink('#7a1f2a')}`)}</g>
      ${rect(480, 90, 460, 520, 34, '#c8373f', st(5))}${rect(504, 114, 412, 472, 18, '#8a5a2a', st(4))}${[...Array(12)].map((_, i) => { const x = 572 + (i % 3) * 138, y = 176 + Math.floor(i / 3) * 116; return elli(x, y, 54, 46, '#6b431d') + ([1, 3, 5, 8, 10].includes(i) ? ginger(x, y, 0.86) : ''); }).join('')}` },
  passport: { doc: 1, back: 'coat', title: () => "Santa's passport", svg: () => `${bg('#2a6067')}${card(70, 60, 860, 580)}${path('M500 62 V638', 'none', 'stroke="#cdbb95" stroke-width="5"')}${path('M480 62 V638', 'none', 'stroke="#000" stroke-width="22" opacity=".05"')}${text(285, 110, 'VISITED TONIGHT', 28, `${MID} font-weight="800" ${ink('#7a1f3a')}`)}
      ${stamp(200, 210, 210, 140, '#2f7a5c', 'LITHUANIA', -7, '<path d="M-34 24 V-4 L0 -30 L34 -4 V24 Z M-10 24 V6 H10 V24"/>')}${stamp(375, 370, 200, 140, '#a8323c', 'LATVIA', 5, '<path d="M-40 18 H40 M-26 18 V-8 H26 V18 M0 -8 V-30"/>')}${stamp(200, 500, 210, 140, '#2f5fa0', 'FINLAND', 4, '<path d="M0 -32 L22 0 H8 L28 24 H-28 L-8 0 H-22 Z"/>')}${stamp(640, 200, 210, 140, '#7a4a9a', 'ICELAND', -5, '<path d="M-44 24 L-12 -22 L6 4 L18 -10 L44 24 Z M-12 -22 V-38"/>')}
      ${lines(700, 566, wrap('One stamp per country. Some countries use ink that is invisible in normal light.', 42), 18, 1.35, `${MID} ${ink('#6b5a3a')}`)}`,
    uv: () => stamp(825, 330, 190, 140, '#d9ff5c', 'JAPAN', 8, '<path d="M-36 -22 H36 M-28 -8 H28 M-22 -22 V24 M22 -22 V24"/>') + stamp(610, 440, 200, 140, '#7dffea', 'BRAZIL', -8, '<path d="M0 24 V-8 M0 -8 Q-26 -30 -40 -6 M0 -8 Q26 -30 40 -6 M0 -8 Q-8 -36 -20 -34 M0 -8 Q8 -36 20 -34"/>') },
  checklist: { doc: 1, title: () => 'Safety checklist', svg: () => { const L = [["Buttons on the patient's coat", 4], ['Cookies eaten tonight', 5], ['Mittens in his pocket', 2], ['Reindeer waiting outside', 8], ['Candy canes in his hat', 3], ['Countries visited tonight', 4]];
      return `${bg('#2f646b')}${rect(150, 16, 700, 670, 22, '#8d5f3b', st(5))}${card(180, 54, 640, 612)}${rect(410, 6, 180, 60, 12, 'url(#steelv)', st(4))}${shape('circle', 236, 118, 0.72, '#ffe39a')}${text(530, 116, 'SAFETY CHECKLIST', 36, `${MID} font-weight="800" ${ink()}`)}${text(530, 150, 'filled in by the night nurse', 21, `${MID} ${HAND} ${ink('#54757b')}`)}
      ${L.map(([l, n], i) => `${rect(214, 184 + i * 58, 32, 32, 5, '#fff', st(3))}${path(`M221 ${200 + i * 58} l8 10 l18 -26`, 'none', st(5, '#2f7a5c'))}${text(268, 209 + i * 58, l, 27, ink())}${text(766, 213 + i * 58, n, 38, `${MID} ${HAND} font-weight="700" ${ink('#2f5fa0')}`)}${path(`M214 ${228 + i * 58} H790`, 'none', 'stroke="#d8c9a6" stroke-width="2"')}`).join('')}
      ${lines(500, 566, wrap('Filled in too fast: some of these are wrong. The door takes only the corrected numbers, from top to bottom.', 48), 25, 1.3, `${MID} font-weight="700" ${ink('#c8373f')}`)}`; } },
  log: { doc: 1, title: () => 'Night log', svg: () => { const s = ['Patient is coughing. It jingles.', 'A little later: hiccups. Strong smell of peppermint.', "Right after that: searches all his pockets, then reports that he can't start the sleigh.", 'Has also eaten cookies. He does every year. Not relevant.'];
      let y = 178, o = ''; for (const p of s) { const L = wrap(p, 37); o += lines(250, y, L, 29, 1.36, `${HAND} ${ink('#2a3b52')}`); y += L.length * 39.5 + 20; }
      return paperView(`${text(500, 92, 'What did he swallow?', 32, `${MID} font-weight="800" ${ink('#c8373f')}`)}${text(500, 124, 'night log', 20, `${MID} ${ink('#54757b')}`)}${o}`); } },
  window: { title: () => 'Window', svg: () => { const d = S.flags.dark; return `${rect(0, 0, 1000, 700, 0, d ? '#0b1a33' : 'url(#night)')}${d ? '' : rect(0, 0, 1000, 700, 0, '#fff6cf', 'opacity=".1"')}${path('M0 380 Q250 280 520 360 T1000 330 V700 H0 Z', d ? '#7f97b8' : '#e9f3fb')}${path('M0 520 Q300 450 620 520 T1000 500 V700 H0 Z', d ? '#90a8c8' : '#fff', 'opacity=".7"')}${fir(90, 400, 1.7, d ? '#17303c' : '#2c6b58', !d)}${fir(890, 350, 2.1, d ? '#17303c' : '#2c6b58', !d)}${d ? redNose(890, 322, 1) : ''}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => deer([120, 318, 610, 806][i % 4] + (i > 3 ? 30 : 0), 430 + Math.floor(i / 4) * 150, 0.98, { dark: d, flip: [1, 6].includes(i) })).join('')}${snow(0, 0, 1000, 700, 40)}${path('M500 0 V700 M0 14 H1000', 'none', 'stroke="#f7fbfb" stroke-width="22"')}
      ${d ? '' : note(36, 26, 330, 178, 'One of the reindeer is shy. He never comes out while the light is on.', 24, '#ffe88c', 24, -3)}`; }, buttons: () => [[S.flags.dark ? 'Switch the light on' : 'Switch the light off', () => { S.flags.dark = !S.flags.dark; Sound.play('switch'); redraw(); }]].slice(S.flags.dark ? 0 : 1) },

  /* ------------ operating room ------------ */
  found: { title: () => 'You found something', svg: (list) => `${bg()}${circ(500, 340, 300, 'url(#glow)', 'opacity=".5"')}${list.map((k, i) => { const x = 500 + (i - (list.length - 1) / 2) * 300; return g(x, 310, 1.9, ITEM[k] ? ITEM[k].art() : '') + lines(x, 510, wrap(ITEM[k] ? ITEM[k].name() : '', 22), 30, 1.3, `${MID} font-weight="700" fill="#fff8e6"`); }).join('')}`, cap: () => "It's in your bag now." },
  lightbox: { title: () => 'X-ray light box', svg: () => { const F = S.flags, { turn, flip } = S.sheet;
      return `${bg('url(#steel)')}${rect(40, 30, 640, 640, 14, '#f3fdff', st(5))}${F.filmUp ? `<g transform="translate(360 350)">${filmArt()}${F.sheetUp ? `${rect(-300, -300, 600, 600, 8, '#12273a', 'opacity=".1"')}<g transform="rotate(${turn * 90}) scale(${flip ? -1 : 1} 1)">${sheetArt()}</g>` : ''}</g>` : hs('slot', 'Light box', hit(40, 30, 640, 640) + text(360, 360, 'An empty light box', 32, `${MID} ${ink('#9bb8c0')}`))}
      ${F.filmUp ? `${rect(712, 60, 256, 196, 12, '#fffdf6', st(3))}${shape('moon', 840, 104, 0.5, '#ffe39a')}${lines(840, 170, wrap('In the order he swallowed them', 17), 27, 1.3, `${MID} font-weight="700" ${ink()}`)}` : ''}
      ${F.sheetUp ? btn('turn', 840, 350, 'Turn ↻', 230) + btn('flip', 840, 430, 'Flip ⇋', 230) + btn('sheetOff', 840, 510, 'Take off', 230) : F.filmUp ? hs('slot', 'Film', hit(40, 30, 640, 640)) : ''}`; },
    on: { turn() { S.sheet.turn = (S.sheet.turn + 1) % 4; Sound.play('paper'); redraw(); }, flip() { S.sheet.flip = !S.sheet.flip; S.sheet.turn = (4 - S.sheet.turn) % 4; Sound.play('paper'); redraw(); }, sheetOff() { S.flags.sheetUp = 0; take('sheet', true); redraw(); },
      slot() { say(S.flags.filmUp ? "So that's what he looks like inside." : "It's for looking at X-rays, if you have one."); } },
    use: { film: () => { say("It's still black. A film has to be developed first."); return true; }, filmDev: () => { drop('filmDev'); S.flags.filmUp = 1; Sound.play('paper'); say('A bell, a candy cane, a gingerbread man and the key. All in one evening.'); redraw(); return true; }, sheet: () => { if (!S.flags.filmUp) return say('Dots on an empty light box. It needs a film behind it.'), true; drop('sheet'); S.flags.sheetUp = 1; Sound.play('paper'); redraw(); return true; } } },
  developer: { title: () => 'Developing tank', svg: () => `${bg('#3a0f16')}${rect(0, 0, 1000, 700, 0, '#ff3b3b', 'opacity=".12"')}${path('M130 150 H870 L930 610 H70 Z', 'url(#steelv)', st(6))}${path('M170 180 H830 L880 580 H120 Z', '#7a1f2a', st(4))}${S.flags.inTank ? `<g transform="translate(500 380) scale(.62)">${rect(-300, -300, 600, 600, 8, '#0e1c2b', st(5))}<g id="devpic" opacity="${(S.flags.dev || 0) / 100}">${filmArt()}</g></g>` : hs('tank', 'Developer', hit(120, 180, 760, 400))}<g pointer-events="none">${[0, 1, 2, 3].map((i) => path(`M${190 - i * 10} ${240 + i * 95} q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`, 'none', 'stroke="#ffb3ae" stroke-width="5" opacity=".35" class="wave"')).join('')}</g>`,
    cap: () => (S.flags.inTank ? 'Move the mouse back and forth over the film to rock it in the liquid.' : 'A tank of developer, for X-ray films.'),
    on: { tank: () => say('Not your fingers. A film.') },
    use: { film: () => { drop('film'); S.flags.inTank = 1; S.flags.dev = 0; Sound.play('water'); redraw(); return true; } },
    move(x, y, dist) { if (!S.flags.inTank) return; S.flags.dev = Math.min(100, (S.flags.dev || 0) + Math.min(dist, 60) / 42); const p = $('devpic'); if (p) p.setAttribute('opacity', S.flags.dev / 100); if (S.flags.dev >= 100) { S.flags.inTank = 0; take('filmDev'); say('Developed. Now it needs light behind it.'); redraw(); } } },
  poster: { doc: 1, title: () => 'Poster: how to wrap instruments', svg: () => `${bg('#2f646b')}${card(120, 20, 760, 660)}${rect(120, 20, 760, 92, 10, '#d98a2b', st(3))}${text(500, 80, 'HOW TO WRAP INSTRUMENTS', 33, `${MID} font-weight="800" fill="#fff"`)}${shape('square', 172, 66, 0.55, '#fff8e6')}${shape('square', 828, 66, 0.55, '#fff8e6')}
      ${FOLD.map((f, i) => { const x = 320 + (i % 2) * 360, y = 246 + Math.floor(i / 2) * 284, done = FOLD.slice(0, i + 1); let base = DIAMOND; for (const o of done) base = cut(base, N[o][0], N[o][1], D); const [a, b] = N[f]; return `<g transform="translate(${x} ${y}) scale(.36)"><polygon points="${pts(base)}" fill="#8fd0cf" ${st(7)}/>${done.map((o) => `<polygon points="${pts(flapPoly(o, done))}" fill="${o === f ? '#ffd98a' : '#fdf3dc'}" ${st(7)}/>`).join('')}${path('M-60 0 H50 M20 -30 L56 0 L20 30', 'none', `${st(18, '#c8373f')} transform="translate(${a * 235} ${b * 235}) rotate(${Math.atan2(-b, -a) * 180 / Math.PI})"`)}</g>${circ(x - 130, y - 96, 24, '#c8373f')}${text(x - 130, y - 86, i + 1, 30, `${MID} font-weight="800" fill="#fff"`)}`; }).join('')}` },
  cloth: { title: () => 'Cloth with a square', svg: () => `${bg('#3b7078')}<g transform="translate(500 350) scale(${[1, 1, 1, 1.2, 2.1][S.folds.length]})">${clothArt()}</g>`, cap: () => (foldedRight() ? 'That looks right.' : 'A sterile cloth. Click a corner to fold it in.'),
    on: { unfold() { S.folds.pop(); Sound.play('paper'); redraw(); }, ...Object.fromEntries(FOLD.map((f) => ['fold_' + f, () => { S.folds.push(f); Sound.play('paper'); if (foldedRight()) setTimeout(() => Sound.play('bell'), 250); redraw(); }])) },
    buttons: () => (S.folds.length > 1 ? [['Unfold everything', () => { S.folds = []; Sound.play('paper'); redraw(); }]] : []) },
  tray: { title: () => 'Instrument tray', svg: () => `${bg('url(#steel)')}${rect(24, 18, 952, 664, 26, '#3f979b', st(5))}${TRAY.map((k, i) => { const x = 96 + (i % 7) * 117, y = 128 + Math.floor(i / 7) * 190; const there = i !== EMPTY || S.flags.back; return `<g transform="translate(${x} ${y}) scale(1.02)" style="filter:brightness(0)" opacity=".28"><g transform="scale(1.1)">${TOOL[k]}</g></g>${there ? tool(k, x, y, 1.02) : ''}`; }).join('')}
      ${S.flags.back ? '' : hs('gap', 'An empty place', hit(96 + 4 * 117 - 50, 230, 100, 170))}
      ${hs('gauze', 'Gauze', `<g transform="${S.flags.gauze ? 'translate(20 505) scale(.42) rotate(6 270 318)' : ''}">${path('M166 226 L380 220 L388 404 L160 410 Z', '#fff', st(4))}${[0, 1, 2, 3, 4].map((i) => path(`M168 ${250 + i * 34} L384 ${244 + i * 34} M${196 + i * 40} 226 L${194 + i * 42} 408`, 'none', 'stroke="#dbe7e9" stroke-width="3"')).join('')}</g>`)}
      ${candy(908, 160, 1.05, 8)}${candy(912, 330, 1.05, -6)}
      <g transform="rotate(-1 600 638)">${card(260, 606, 690, 62)}${shape('square', 300, 637, 0.4, '#ffe39a')}${text(622, 647, 'Count only when every tool is back in its place.', 25, `${MID} font-weight="700" ${ink('#c8373f')}`)}</g>`,
    on: { gauze() { S.flags.gauze = !S.flags.gauze; Sound.play('paper'); redraw(); }, gap: () => say('One is missing. Check the room before you check the patient.') },
    use: { scissors: () => { drop('scissors'); S.flags.back = 1; Sound.play('take'); say('Back in place. Now the count will be right.'); redraw(); return true; } } },
  machine: { doc: 0, title: () => 'Heart monitor and anaesthesia machine', svg: () => { const [a, b, r] = S.dials, part = S.flags.clip || '';
      return `${bg('url(#steelv)')}${rect(82, 14, 836, 226, 16, '#24464c', st(4))}<clipPath id="scr"><rect x="104" y="26" width="792" height="198"/></clipPath><g clip-path="url(#scr)">${rect(104, 26, 792, 200, 0, '#0d2a2c')}${gridArt(104, 26, 792, true)}${path(trace(104, 26 + 10 * Q, 792, 10 - a, b + 1, r, Q), 'none', 'stroke="#6df2a5" stroke-width="4" stroke-linejoin="round"')}</g>
      ${part ? hs('clip', 'Strip', stripArt(104, 262, part)) : hs('clip', 'Holder for paper strips', `${rect(104, 262, 792, 198, 8, '#dce6e9', `${st(3, '#8fa2ab')} stroke-dasharray="16 10"`)}${text(500, 370, 'paper holder', 28, `${MID} ${ink('#8fa2ab')}`)}`)}${rect(430, 244, 140, 26, 6, '#8fa2ab', st(3))}
      ${[0, 1, 2].map((i) => dial(i, 220 + i * 280, 582)).join('')}${shape('cross', 60, 640, 0.6, '#ffe39a')}${shape('cross', 940, 640, 0.6, '#ffe39a')}`; },
    on: { ...Object.fromEntries([0, 1, 2].flatMap((i) => [['up' + i, 1], ['dn' + i, 9]].map(([k, d]) => [k, () => { S.dials[i] = (S.dials[i] + d) % 10; Sound.play('turn'); const n = Math.min(4, 10 - S.dials[0]); for (let j = 0; j < n; j++) setTimeout(() => Sound.play('beep'), 150 + j * (90 + S.dials[0] * 45)); if (!S.flags.dialSaid) { S.flags.dialSaid = 1; say("He's not fully asleep yet. Make this look the way it does when he is."); } redraw(); }]))),
      clip() { if (S.flags.clip) { const c = S.flags.clip; S.flags.clip = ''; take(c === 'ab' ? 'strip' : c === 'a' ? 'halfA' : 'halfB', true); redraw(); } else say('It holds a paper strip, so you can compare.'); } },
    use: Object.fromEntries([['halfA', 'a'], ['halfB', 'b'], ['strip', 'ab']].map(([k, c]) => [k, () => { const old = S.flags.clip; drop(k); if (old && old !== c && c !== 'ab') { S.flags.clip = 'ab'; say('The two halves fit.'); markDoc('strip'); } else S.flags.clip = c; Sound.play('paper'); redraw(); return true; }])) },
  halfA: { title: () => 'Half of a paper strip', svg: () => `${bg()}${stripArt(104, 200, 'a')}${text(300, 460, '"Fully asleep. Set the..."', 34, `${MID} ${HAND} fill="#fff8e6"`)}`, cap: () => 'Torn off. The other half must be somewhere.' },
  halfB: { title: () => 'Half of a paper strip', svg: () => `${bg()}${stripArt(104, 200, 'b')}${text(700, 460, '"...monitor to match."', 34, `${MID} ${HAND} fill="#fff8e6"`)}` },
  strip: { doc: 1, title: () => 'The whole strip', svg: () => `${bg()}${stripArt(104, 200, 'ab')}${text(500, 470, '"Fully asleep. Set the monitor to match."', 34, `${MID} ${HAND} fill="#fff8e6"`)}`, cap: () => "Exactly as wide as the monitor's screen." },
  santaWait: { title: () => 'The patient', svg: () => { const L = [['moon', 'We know where the key is'], ['square', 'We have the right tongs'], ['cross', 'He is fully asleep']];
      return `${bg('#2f646b')}${g(270, 330, 2.1, santa(0, 0, 1, { eyes: 'closed' }))}${card(510, 90, 440, 480)}${text(730, 150, 'BEFORE THE OPERATION', 30, `${MID} font-weight="800" ${ink('#c8373f')}`)}${L.map(([s, l], i) => `${shape(s, 570, 236 + i * 115, 0.7, solved(s) ? '#7fc79a' : '#fff')}${lines(622, 230 + i * 115, wrap(l, 19), 27, 1.25, `font-weight="700" ${ink()}`)}${solved(s) ? path(`M556 ${238 + i * 115} l12 14 l26 -36`, 'none', st(9, '#2f7a5c')) : ''}`).join('')}${S.flags.film ? '' : hs('film', 'X-ray film', `<g transform="translate(270 590) rotate(-6)">${rect(-120, -52, 240, 104, 8, '#0e1c2b', st(4))}${path('M-90 34 L20 -40', 'none', 'stroke="#fff" stroke-width="16" opacity=".12"')}${rect(-104, 18, 90, 24, 3, '#fff8e6', st(2))}${text(-59, 36, 'X-RAY', 17, `${MID} font-weight="800" ${ink()}`)}</g>`)}`; },
    on: { film() { S.flags.film = 1; take('film'); say('He was X-rayed, but nobody developed the film.'); redraw(); } }, cap: () => (S.flags.film ? '' : "There's an X-ray film on his blanket.") },
  santaDone: { title: () => 'The patient', svg: () => `${bg('#2f646b')}${g(500, 350, 3, santa(0, 0, 1, { eyes: 'closed' }))}`, cap: () => "All zipped up. He's being moved to the recovery room." },

  /* ------------ recovery room ------------ */
  mumble: { doc: 1, title: () => 'What Santa mumbled', svg: () => { const n = Math.min(3, Math.max(1, S.flags.heard || 1)), L = MUMBLE(); return `${bg('#8a5f41')}${g(190, 440, 2, santa(0, 0, 1, { eyes: 'half', cap: '' }))}${L.slice(0, n).map((s, i) => { const y = 34 + i * 202; return `${path(`M372 ${y + 90} L330 ${y + 130} L372 ${y + 124} Z`, '#fffdf6', st(3))}${rect(370, y, 590, 180, 26, '#fffdf6', st(3))}${rect(368, y + 91, 8, 32, 0, '#fffdf6')}${lines(665, y + (wrap(s, 37).length > 3 ? 48 : 64), wrap(s, 37), 28, 1.32, `${MID} ${ink('#3a2b1a')}`)}`; }).join('')}`; },
    buttons: () => ((S.flags.heard || 1) < 3 ? [['Keep listening', () => { S.flags.heard = (S.flags.heard || 1) + 1; Sound.play('ho'); redraw(); }]] : []) },
  photo: { title: () => 'Photo', svg: (i) => { const p = P.photos[i], back = !S.front[i]; const tall = i === 0 || i === 2, w = tall ? 480 : 800, h = tall ? 640 : 600, x = 500 - w / 2, y = 350 - h / 2;
      return `${bg('#8a5f41')}<g filter="url(#sh)">${rect(x - 22, y - 22, w + 44, h + 44, 10, 'url(#wood)', st(4))}</g>${back ? `${rect(x, y, w, h, 4, '#d9b98a', st(3))}${path(`M${500 - 60} ${y} L500 ${y + 34} L${500 + 60} ${y}`, 'none', st(4))}${lines(500, y + 84, wrap(p.back || '', 24), 34, 1.3, `${MID} ${HAND} ${ink('#4d3019')}`)}${[...Array(HEARTS[i])].map((_, k) => { const row = Math.floor(k / 4), inRow = Math.min(4, HEARTS[i] - row * 4); return shape('heart', 500 + (k % 4 - (inRow - 1) / 2) * 104, y + h / 2 + 10 + row * 116, 0.86, '#e0455a'); }).join('')}` : `<image href="${esc(p.file)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>${rect(x, y, w, h, 0, 'none', st(3))}`}`; },
    buttons: (i) => [[S.front[i] ? 'Turn the frame over' : 'Back to the photo', () => { S.front[i] = !S.front[i]; S.flags['turned' + i] = 1; Sound.play('paper'); redraw(); }], ['Next photo →', () => view('photo', (i + 1) % 4)]] },
  manual: { doc: 1, title: () => 'Page from the sleigh manual', svg: () => { let y = 182, o = ''; for (const r of MANUAL()) { const L = wrap(r, 52); o += circ(208, y - 8, 7, '#c8373f') + lines(232, y, L, 25, 1.3, ink()); y += L.length * 32.5 + 16; }
      return `${bg('#8a5f41')}${card(150, 16, 700, 668)}${shape('star', 210, 80, 0.8, '#ffd45c')}${shape('star', 790, 80, 0.8, '#ffd45c')}${lines(500, 72, ['The sleigh will only start', 'if the tree is decorated correctly:'], 30, 1.3, `${MID} font-weight="800" ${ink('#a8323c')}`)}${o}${path(`M200 ${y + 2} H800`, 'none', 'stroke="#d8c9a6" stroke-width="3"')}${lines(500, y + 44, wrap('Then follow the golden ribbon down from the star. The baubles hide their numbers the way the passport hid its stamps.', 48), 25, 1.34, `${MID} font-weight="700" ${ink('#8a5a14')}`)}`; } },
  tree: { title: () => 'Christmas tree', svg: () => `${bg('#a87f5c')}${rect(455, 610, 90, 90, 4, '#7a5233', st(4))}${[[92, 292, 170], [206, 460, 288], [340, 650, 400]].reverse().map(([a, b, w]) => path(`M500 ${a} Q${500 + w * 0.5} ${b - 76} ${500 + w} ${b - 16} Q500 ${b + 34} ${500 - w} ${b - 16} Q${500 - w * 0.5} ${b - 76} 500 ${a} Z`, '#2f7a5c', st(5))).join('')}
      ${path('M382 338 Q500 392 618 338', 'none', 'stroke="#8fd0a6" stroke-width="7" stroke-dasharray="3 11" stroke-linecap="round"')}${path('M500 70 V196 C500 270 600 270 618 338 C640 440 420 380 264 494', 'none', `stroke="${INK}" stroke-width="19" stroke-linecap="round"`)}${path('M500 70 V196 C500 270 600 270 618 338 C640 440 420 380 264 494', 'none', 'stroke="#f0bf52" stroke-width="12" stroke-linecap="round"')}${shape('star', 500, 62, 1.15, '#ffd45c')}
      ${Object.entries(HOOK).map(([k, [x, y]]) => hs('hook_' + k, S.tree[k] ? 'Bauble' : 'Empty hook', S.tree[k] ? bauble(S.tree[k], x, y + 36, 0.98) : `${circ(x, y, 34, '#fff', 'opacity=".16"')}${path(`M${x} ${y - 16} v14 a12 12 0 1 0 12 12`, 'none', st(9))}${path(`M${x} ${y - 16} v14 a12 12 0 1 0 12 12`, 'none', st(4, '#ffe39a'))}`)).join('')}`,
    uv: () => Object.entries(HOOK).map(([k, [x, y]]) => (S.tree[k] ? glowNum(S.tree[k], x, y + 36, 0.98) : '')).join(''),
    cap: () => 'Take a bauble from your bag and click a hook. Click a bauble on the tree to take it down.',
    on: Object.fromEntries(Object.keys(HOOK).map((k) => ['hook_' + k, () => { if (!S.tree[k]) return say('An empty hook. It needs a bauble.'); const b = S.tree[k]; delete S.tree[k]; take('b_' + b, true); redraw(); }])),
    use: Object.fromEntries(SHAPES.slice(0, 6).map((n) => ['b_' + n, (target) => { const k = (target || '').replace('hook_', ''); if (!HOOK[k]) return false; const old = S.tree[k]; S.tree[k] = n; drop('b_' + n); if (old) take('b_' + old, true); Sound.play('bell'); redraw(); return true; }])) },
  bauble: { title: () => 'Christmas bauble', svg: (n) => `${bg()}${circ(500, 360, 320, 'url(#glow)', 'opacity=".25"')}${bauble(n, 500, 380, 5)}`, uv: (n) => glowNum(n, 500, 380, 5), cap: (n) => ({ triangle: 'From the triangle locker: getting dressed.', circle: 'From the circle door: the mistakes in the checklist.', moon: 'From the moon cabinet: the X-ray.', square: 'From the square drawer: counting the instruments.', cross: 'From the cross cabinet: his heartbeat, asleep.', heart: 'From the heart cabinet: the memories in the photos.' })[n] },
  item: { title: (k) => ITEM[k].name(), svg: (k) => `${bg()}${circ(500, 340, 290, '#3a777e')}${g(500, 340, 3.6, ITEM[k].art())}`, cap: (k) => ({ uv: "Pick it up, then move it over anything you're looking at up close.", film: 'Completely black. It needs developing.', filmDev: 'Hard to make out like this. It needs light behind it.', sheet: 'Clear plastic with squares, dots and two moons. You can see through it.', scissors: "Surgical scissors. There's tinsel on them.", tongs: 'The label says: keys, coins, trumpets.', key: 'A golden key. Washed thoroughly.' })[k] || '' },
  balcony: { title: () => 'Balcony door', svg: () => `${bg('url(#night)')}${path('M0 520 Q300 440 620 510 T1000 480 V700 H0 Z', '#e9f3fb')}${snow(0, 0, 1000, 700, 40)}${rect(330, 60, 340, 580, 18, '#f7fbfb', st(6))}${S.flags.keyIn ? lock('star', 500, 380, 2.5) : hs('flap', 'Small steel door', `${rect(370, 170, 260, 330, 26, 'url(#steelv)', st(6))}${shape('star', 500, 270, 1, '#ffe39a')}${circ(500, 390, 26, INK)}${path('M500 390 V450', 'none', st(24))}`)}`, cap: () => (S.flags.keyIn ? 'The sleigh is behind this door.' : 'The star lock is behind a small steel door with a keyhole.'),
    on: { flap: () => say('A keyhole. We know where that key went.') }, use: { key: () => { drop('key'); S.flags.keyIn = 1; Sound.play('open'); say('It fits. It still smells of peppermint.'); sawLock('star'); redraw(); return true; } },
    buttons: () => (S.flags.keyIn ? [['Enter the code', () => wheel('star')]] : []) },
  operation: { title: () => 'The operation', svg: () => opArt(), cap: () => (S.opStage === 0 && !S.flags.opOpen ? 'Click the zip to begin.' : "Click the object to pick it up, then guide it along the pale path into the bowl. Don't touch the edges."), on: { zip() { S.flags.opOpen = 1; Sound.play('rattle'); redraw(); } }, mount: () => opMount() },
};
function coatArt(big) { return `${path('M-60 -150 Q0 -182 60 -150 L150 -96 L132 60 L92 50 L112 178 H-112 L-92 50 L-132 60 L-150 -96 Z', 'url(#red)', st(4))}${path('M-62 -152 Q0 -120 62 -152 L54 -174 Q0 -196 -54 -174 Z', '#fff', st(4))}${rect(-116, 152, 232, 30, 14, '#fff', st(4))}${rect(-13, -132, 26, 286, 8, '#fff', st(3))}${path('M-138 38 L-88 26 L-84 54 L-134 66 Z M138 38 L88 26 L84 54 L134 66 Z', '#fff', st(3))}${[0, 1, 2, 3].map((i) => circ(0, -100 + i * 66, big ? 17 : 15, INK) + circ(-4, -100 + i * 66 - 4, 4, '#fff', 'opacity=".7"')).join('')}${big ? `${path('M-86 62 v-24 q2 -18 16 -16 q12 2 10 18 l12 -4 q10 2 2 14 l-12 14 Z', '#3d7a49', st(3))}${path('M-66 66 v-20 q8 -18 20 -12 q10 6 4 20 l12 2 q6 6 -4 12 Z', '#3d7a49', st(3))}` : ''}${path('M-92 60 H-32 V112 Q-62 124 -92 112 Z M52 60 H112 V112 Q82 124 52 112 Z', '#ae2a34', st(3))}`; }
function hatArt() { return `${candy(-52, -32, 0.95, -14)}${candy(4, -44, 0.95, 0)}${candy(54, -30, 0.95, 14)}${path('M-120 26 Q-112 110 -30 128 Q60 150 128 92 Q160 60 118 26 Z', 'url(#red)', st(4))}${rect(-134, 2, 268, 46, 23, '#fff', st(4))}${circ(146, 104, 26, '#fff', st(4))}`; }
function glowNum(n, x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})">${circ(0, 0, 34, '#1c1147', 'opacity=".75"')}${text(0, 17, GLOW[n], 48, `${MID} font-weight="800" fill="#d9ff5c"`)}${path('M-14 26 h28', 'none', 'stroke="#d9ff5c" stroke-width="4" stroke-linecap="round"')}</g>`; }

/* ------------ the operation: a steady hand ------------ */
const OPS = [
  { art: (x, y) => bell(x, y, 0.62), w: 96, p: [[720, 560], [720, 420], [560, 340], [420, 420], [300, 330], [300, 170]] },
  { art: (x, y) => candy(x - 8, y - 4, 0.5), w: 80, p: [[240, 580], [420, 580], [520, 480], [420, 370], [560, 260], [720, 330], [800, 210], [640, 130], [460, 170], [300, 170]] },
  { art: (x, y) => key(x - 14, y, 0.42), w: 68, p: [[800, 590], [640, 590], [560, 480], [700, 420], [800, 330], [680, 220], [520, 300], [400, 460], [240, 480], [180, 350], [300, 290], [300, 170]] },
];
const opWidth = () => OPS[Math.min(2, S.opStage)].w + Math.min(4, Math.floor(S.opFails / 3)) * 20;
function opArt() {
  const quilt = `${rect(60, 40, 880, 630, 90, 'url(#red)', st(6))}${[...Array(9)].map((_, i) => path(`M${60 + i * 110} 40 L${60 + i * 110 - 300} 670 M${i * 110} 40 L${i * 110 + 300} 670`, 'none', 'stroke="#fff" stroke-width="3" opacity=".13"')).join('')}`;
  if (!S.flags.opOpen) return `${bg('#5cb7b9')}${elli(500, 380, 440, 300, 'url(#red)', st(6))}${path('M500 90 V670', 'none', `stroke="${INK}" stroke-width="22"`)}${path('M500 90 V670', 'none', 'stroke="#ffe39a" stroke-width="16" stroke-dasharray="6 8"')}${hs('zip', 'Zip', `${circ(500, 130, 60, '#fff', 'opacity="0"')}${rect(478, 90, 44, 60, 10, 'url(#gold)', st(4))}${path('M500 150 v50', 'none', st(12))}${circ(500, 214, 18, 'url(#gold)', st(4))}`)}${text(500, 440, '', 1)}`;
  const o = OPS[Math.min(2, S.opStage)], w = opWidth(), d = 'M' + o.p.map((p) => p.join(' ')).join(' L');
  return `${bg('#5cb7b9')}<clipPath id="qc"><rect x="60" y="40" width="880" height="630" rx="90"/></clipPath><g clip-path="url(#qc)">${quilt}</g>${path(d, 'none', `stroke="${INK}" stroke-width="${w + 14}" stroke-linejoin="round" stroke-linecap="round"`)}${path(d, 'none', `stroke="#fff4dc" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`)}
    ${g(300, 150, 1, `${path('M-74 -34 H74 Q66 46 0 46 Q-66 46 -74 -34 Z', 'url(#steelv)', st(5))}${elli(0, -34, 74, 18, '#dfe8ea', st(4))}`)}<g id="opthing" class="hs">${circ(o.p[0][0], o.p[0][1], 44, '#ffe39a', 'opacity=".55" class="tw0"')}${o.art(...o.p[0])}</g>
    ${[0, 1, 2].map((i) => `${circ(420 + i * 80, 24, 0, 'none')}`).join('')}${text(930, 690, `${Math.min(S.opStage + 1, 3)} / 3`, 30, `text-anchor="end" font-weight="800" ${ink()}`)}`;
}
function opMount() {
  const svg = document.querySelector('#view svg'), thing = $('opthing'); if (!svg || !thing) return;
  const o = OPS[S.opStage], w = opWidth() / 2 - 13, end = o.p[o.p.length - 1]; let held = false, last = null;
  const at = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  const away = ([x, y]) => Math.min(...o.p.slice(1).map((b, i) => { const a = o.p[i], dx = b[0] - a[0], dy = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - a[0] - k * dx, y - a[1] - k * dy); }));
  const put = (x, y) => thing.setAttribute('transform', `translate(${x - o.p[0][0]} ${y - o.p[0][1]})`);
  const fail = () => { held = false; S.opFails++; S.flags.fails = (S.flags.fails || 0) + 1; save(); Sound.play('buzz'); setTimeout(() => Sound.play('ho'), 250); svg.classList.add('shake'); setTimeout(() => { svg.classList.remove('shake'); if (S.opFails % 3 === 0) { say("I'll hold him still. The path is wider now."); redraw(); } }, 350); put(...o.p[0]); if (S.opFails % 3) say(cycle('op', ['Ho ho. That tickles.', 'Mmh. Not the ribs.']), 'santa'); };
  svg.onpointerdown = (e) => { const p = at(e); if (!held && Math.hypot(p[0] - o.p[0][0], p[1] - o.p[0][1]) < 48) { held = true; last = o.p[0]; put(...last); Sound.play('click'); e.preventDefault(); } };
  svg.onpointermove = (e) => {
    if (!held) return; const p = at(e), n = Math.max(1, Math.ceil(Math.hypot(p[0] - last[0], p[1] - last[1]) / 6));
    for (let i = 1; i <= n; i++) if (away([last[0] + (p[0] - last[0]) * i / n, last[1] + (p[1] - last[1]) * i / n]) > w) return fail();
    last = p; put(...p);
    if (Math.hypot(p[0] - end[0], p[1] - end[1]) < 34) {
      held = false; S.opStage++; Sound.play('right');
      if (S.opStage < 3) say(S.opStage === 1 ? 'Bell, out.' : 'Candy cane, out. Hardly touched.'); else { drop('tongs'); take('key'); say(`That's the key. Steady hands, Doctor ${P.name}.`); setTimeout(() => { if (open?.id === 'operation') view('found', ['key']); }, 1200); }
      save(); if (S.opStage < 3) redraw(); else redrawRoom();
    }
  };
  svg.onpointerleave = () => { if (held) { held = false; put(...o.p[0]); } };
}
