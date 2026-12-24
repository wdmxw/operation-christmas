'use strict';
/* The three rooms: how they look, and what happens when something is clicked. */
const hs = (id, label, inner) => `<g class="hs" data-id="${id}" tabindex="0" role="button" aria-label="${esc(label)}"><title>${esc(label)}</title>${inner}</g>`;
const hit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>`;
const floor = (y = 690) => `${rect(0, y, 1600, 900 - y, 0, 'url(#floor)')}${[-900, -500, -200, 60, 320, 560, 800, 1040, 1280, 1540, 1800, 2100, 2500].map((x) => `<path d="M${800 + (x - 800) * 0.62} ${y} L${x} 900" stroke="#fff" stroke-opacity=".16" stroke-width="3"/>`).join('')}${[y + 45, y + 115].map((v) => `<path d="M0 ${v} H1600" stroke="#fff" stroke-opacity=".16" stroke-width="3"/>`).join('')}${rect(0, y - 14, 1600, 16, 0, '#e8f3f2', st(2))}`;
const windowPane = (x, y, w, h, inner) => `<clipPath id="wp${x}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>${rect(x - 14, y - 14, w + 28, h + 28, 14, '#f7fbfb', st(4))}<g clip-path="url(#wp${x})">${rect(x, y, w, h, 0, 'url(#night)')}${path(`M${x} ${y + h * 0.72} Q${x + w * 0.3} ${y + h * 0.55} ${x + w * 0.6} ${y + h * 0.7} T${x + w} ${y + h * 0.64} V${y + h} H${x} Z`, '#e9f3fb')}${inner}${snow(x, y, w, h)}</g>${path(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, 'none', 'stroke="#f7fbfb" stroke-width="9"')}${rect(x - 26, y + h + 10, w + 52, 20, 6, '#fff', st(3))}${path(`M${x - 20} ${y + h + 10} q30 -18 70 -6 q40 -16 80 0 q30 -10 60 6 Z`, '#fff')}`;
const arrow = (x, y, dir) => `<g class="arrow" transform="translate(${x} ${y}) scale(${dir} 1)">${circ(0, 0, 34, '#fff8e6', st(4))}${path('M-10 -16 L12 0 L-10 16', 'none', st(8))}</g>`;

const quip = {}; // what the elf says next about each thing
const cycle = (id, arr) => { const i = quip[id] ?? 0; quip[id] = (i + 1) % arr.length; return arr[i]; };

const ROOMS = {
  scrub: {
    name: () => 'Scrub room',
    draw() {
      const F = S.flags, dark = F.dark;
      const win = hs('window', 'Window', `<g>${windowPane(450, 120, 300, 260, `${fir(480, 340, 1)}${fir(722, 318, 0.7)}${dark ? redNose(716, 326, 0.42) : ''}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => deer(500 + (i % 4) * 56, 292 + Math.floor(i / 4) * 42, 0.36, { dark, flip: i % 3 === 1 })).join('')}`)}</g>`);
      return `${rect(0, 0, 1600, 700, 0, 'url(#wall)')}${rect(0, 0, 1600, 700, 0, 'url(#tiles)')}${floor()}
      ${hs('lights', 'String lights', lights(0, 40, 800, 40, 50, 22, !F.lightsOff) + lights(800, 40, 1600, 40, 50, 22, !F.lightsOff))}
      ${rect(48, 172, 376, 528, 10, '#2a7479', st(4))}
      ${hs('belongings', "Santa's locker", `${rect(60, 186, 112, 500, 6, 'url(#teal)', st())}${[0, 1, 2].map((i) => rect(84, 214 + i * 16, 64, 7, 3, '#17555a')).join('')}${rect(76, 280, 80, 46, 5, '#fff8e6', st(2))}${lines(116, 300, wrap("Patient's things", 9), 14, 1.15, `${MID} font-weight="700" fill="${INK}"`)}${path('M108 420 h16 v44 h-16 Z', '#dfe8ea', st())}${path('M96 684 Q104 640 128 650 Q150 660 140 684 Z', 'url(#red)', st())}`)}
      ${hs('plate', 'Locker with a triangle lock', solved('triangle')
        ? `${rect(180, 186, 112, 500, 6, '#174f54', st())}${rect(188, 420, 96, 8, 2, '#3f979b')}${path('M180 186 L140 206 V704 L180 686 Z', 'url(#teal)', st())}`
        : `${rect(180, 186, 112, 500, 6, 'url(#teal)', st())}${[0, 1, 2].map((i) => rect(204, 214 + i * 16, 64, 7, 3, '#17555a')).join('')}${rect(188, 282, 96, 62, 5, 'url(#steel)', st(2))}${[0, 1, 2].map((i) => elf(206 + i * 30, 338, 0.2, { shoes: 1, cap: i > 0, mask: i > 0 })).join('')}${lock('triangle', 236, 470, 0.72)}`)}
      ${hs('skeleton', 'Locker', F.skeleton
        ? `${rect(300, 186, 112, 500, 6, '#174f54', st())}${skeleton(354, 440, 1.02)}${path('M412 186 L450 206 V704 L412 686 Z', 'url(#teal)', st())}`
        : `${rect(300, 186, 112, 500, 6, 'url(#teal)', st())}${[0, 1, 2].map((i) => rect(324, 214 + i * 16, 64, 7, 3, '#17555a')).join('')}${path('M320 420 h16 v44 h-16 Z', '#dfe8ea', st())}${path('M398 660 q20 -6 16 12 q16 4 4 12 l-14 -4 Z', '#f7f3e3', st(2))}`)}
      ${dark ? '' : win}
      ${rect(438, 498, 324, 16, 5, 'url(#wood)', st())}${rect(466, 514, 12, 26, 2, '#8d5f3b', st(2))}${rect(722, 514, 12, 26, 2, '#8d5f3b', st(2))}
      ${hs('caps', 'Box of caps', `${rect(450, 436, 88, 62, 6, '#4fae86', st())}${path('M466 440 Q470 404 494 408 Q520 404 522 440 Z', '#7fd3ad', st())}${tag(9, 494, 474, 0.42)}`)}
      ${hs('masks', 'Box of masks', `${rect(556, 436, 88, 62, 6, '#6cb9d8', st())}${path('M574 440 L582 418 H618 L626 440 Z', '#dff3fa', st())}${tag(2, 600, 474, 0.42)}`)}
      ${hs('gloves', 'Box of gloves', `${rect(662, 436, 88, 62, 6, '#8d86c9', st())}${path('M690 440 V414 q4 -8 8 0 V408 q5 -8 9 0 V414 q5 -7 9 1 V440 Z', '#cfe9f5', st())}${tag(5, 706, 474, 0.42)}`)}
      ${rect(438, 640, 324, 20, 6, 'url(#wood)', st())}${[456, 726].map((x) => rect(x, 660, 18, 70, 3, '#8d5f3b', st())).join('')}
      ${hs('shoes', 'Box of shoe covers', `${rect(456, 578, 112, 62, 6, '#4c9fd0', st())}${path('M480 582 Q486 556 510 562 L540 570 Q548 576 544 582 Z', '#a9dcf5', st())}${tag(4, 512, 618, 0.42)}`)}
      ${hs('radio', 'Radio', `${rect(610, 576, 130, 64, 12, '#c8373f', st())}${circ(642, 610, 20, '#f7e6c9', st())}${path('M630 610 h24 M633 602 h18 M633 618 h18', 'none', st(2))}${rect(674, 590, 52, 16, 4, '#fff8e6', st(2))}${circ(686, 624, 7, '#fff8e6', st(2))}${circ(712, 624, 7, '#fff8e6', st(2))}${path('M720 576 L744 530', 'none', st(4))}`)}
      ${hs('mirror', 'Mirror', `${rect(800, 112, 250, 204, 18, '#fff', st(4))}${rect(814, 126, 222, 176, 10, '#d9f0f4', st(2))}${path('M840 290 L930 136 M880 296 L976 132', 'none', 'stroke="#fff" stroke-width="14" opacity=".8"')}<g transform="rotate(4 985 262)">${rect(944, 236, 82, 54, 3, '#ffe88c', st(2))}${path('M954 252 h60 M954 263 h52 M954 274 h40', 'none', st(2))}</g>`)}
      ${hs('sinkSign', 'Sign above the sink', `${rect(820, 336, 210, 62, 8, '#2a7479', st())}${path('M842 354 h166 M842 367 h166 M842 380 h110', 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round"')}`)}
      ${hs('sink', 'Sink', `${path('M906 470 V436 q0 -18 20 -18 q20 0 20 18 v8', 'none', `stroke="${INK}" stroke-width="16" stroke-linecap="round"`)}${path('M906 470 V436 q0 -18 20 -18 q20 0 20 18 v8', 'none', 'stroke="#dfe8ea" stroke-width="10" stroke-linecap="round"')}${F.tap ? path('M946 446 V484', 'none', 'stroke="#8fd6f2" stroke-width="9" class="tw0"') : ''}${path('M790 470 H1060 L1040 556 Q1036 572 1016 572 H834 Q814 572 810 556 Z', '#fff', st(4))}${path('M812 488 H1038', 'none', 'stroke="#c8dcdf" stroke-width="6"')}${rect(900, 572, 50, 118, 6, '#e3eef0', st())}`)}
      ${hs('soap', 'Soap', `${rect(1084, 330, 74, 112, 12, '#fff', st())}${rect(1096, 344, 50, 42, 6, '#7fd3e6', st(2))}${rect(1108, 442, 26, 18, 4, '#aabbc2', st(2))}${tag(6, 1121, 420, 0.42)}`)}
      ${hs('gown', 'Gown', `${path('M1204 168 v18', 'none', st(6))}${path('M1176 200 Q1204 176 1232 200 L1268 236 L1254 330 L1240 322 L1250 520 H1158 L1168 322 L1154 330 L1140 236 Z', 'url(#drape)', st())}${path('M1190 196 Q1204 214 1218 196 M1204 214 V518 M1180 340 q24 12 48 0', 'none', st(2))}${tag(8, 1204, 432, 0.5)}`)}
      ${hs('switch', 'Light switch', `${rect(1284, 300, 40, 58, 8, '#fff', st())}${rect(1294, dark ? 328 : 310, 20, 20, 4, dark ? '#6d8488' : '#ffd45c', st(2))}`)}
      ${hs('checklist', 'Clipboard with a circle', `${rect(1276, 392, 76, 108, 6, '#8d5f3b', st())}${rect(1284, 404, 60, 88, 3, '#fffdf6', st(2))}${rect(1298, 384, 32, 16, 4, '#c3d1d6', st(2))}${shape('circle', 1314, 426, 0.3, '#ffe39a', INK, 6)}${path('M1294 448 h40 M1294 460 h40 M1294 472 h40', 'none', st(2))}`)}
      ${hs('door', solved('circle') ? 'To the operating room' : 'Door with a circle lock', `${rect(1372, 150, 216, 548, 8, '#e8f3f2', st(4))}${solved('circle')
        ? `${rect(1390, 168, 180, 526, 4, '#1c4c52', st())}${rect(1390, 168, 180, 526, 4, '#ffedb5', 'opacity=".25"')}${path('M1390 168 L1420 190 V712 L1390 694 Z', 'url(#teal)', st())}${arrow(1490, 440, 1)}`
        : `${rect(1390, 168, 180, 526, 4, 'url(#teal)', st())}${circ(1480, 270, 44, '#bfe6f3', st(4))}${path('M1454 290 L1494 236', 'none', 'stroke="#fff" stroke-width="9" opacity=".8"')}${lock('circle', 1480, 460, 0.8)}`}
        ${path('M1420 150 q60 -34 120 0', 'none', 'stroke="#2c6b58" stroke-width="20" stroke-linecap="round"')}${circ(1480, 134, 11, '#c8373f', st(2))}${circ(1462, 138, 8, '#c8373f', st(2))}`)}
      ${hs('log', 'Night log', `${rect(1110, 610, 210, 18, 5, 'url(#steelv)', st())}${[1122, 1294].map((x) => rect(x, 628, 12, 150, 3, '#aabbc2', st())).join('')}${rect(1122, 700, 184, 12, 3, 'url(#steelv)', st(2))}${path('M1150 606 L1168 566 H1282 L1272 606 Z', '#fffdf6', st())}${path('M1172 580 h86 M1168 591 h90', 'none', st(2))}${candy(1304, 588, 0.42, 0)}`)}
      ${hs('bin', 'Bin', `${path('M1010 690 H1084 L1076 806 H1018 Z', 'url(#steelv)', st())}${F.bin ? path('M1004 690 L996 632 L1070 640 L1090 684 Z', '#c3d1d6', st()) + path('M1026 690 q4 -34 20 -24 q18 -22 24 24 Z', '#e8c99a', st(2)) : rect(1002, 676, 90, 18, 8, '#c3d1d6', st())}${rect(1030, 806, 34, 10, 4, INK)}`)}
      ${hs('wet', 'Wet floor sign', `<g transform="translate(70 24)">${path('M820 740 H880 L908 850 H792 Z', '#ffd45c', st(4))}${path('M838 818 q8 -34 22 -20 M848 786 q14 -2 12 14', 'none', st(5))}${circ(850, 772, 8, INK)}${path('M830 832 q20 8 44 0', 'none', st(4))}</g>`)}
      ${hs('elf', 'Night nurse', elf(700, 886, 0.98, { nurse: 1, grump: 1 }))}
      ${dark ? `<rect width="1600" height="900" fill="#071529" opacity=".74" pointer-events="none"/>${win}<g pointer-events="none">${circ(1304, 338, 60, 'url(#glow)', 'opacity=".5"')}</g>` : ''}`;
    },
    on: {
      window: () => view('window'), plate: () => (solved('triangle') ? say(cycle('p', ["Empty. You've already cleared it out."])) : view('plate')), belongings: () => view('belongings'),
      skeleton() { S.flags.skeleton = !S.flags.skeleton; Sound.play(S.flags.skeleton ? 'rattle' : 'open'); say(S.flags.skeleton ? cycle('sk', ["That's Gerald. He's been on the waiting list for a while.", 'Close the door, please. Patient privacy.']) : 'Thank you.'); redraw(); },
      caps: () => view('tag', 'cap'), masks: () => view('tag', 'mask'), shoes: () => view('tag', 'shoes'), soap: () => view('tag', 'soap'), gown: () => view('tag', 'gown'), gloves: () => view('gloves'),
      mirror: () => view('mirror'), sinkSign: () => view('sinkSign'), checklist: () => view('checklist'), log: () => view('log'),
      sink() { S.flags.tap = !S.flags.tap; if (S.flags.tap) Sound.play('water'); say(cycle('si', ['Between the fingers as well, please. I do the audits.', "Water off when you're done."])); redraw(); },
      radio() { Sound.start(); Sound.nextTune(); Sound.play('switch'); say(cycle('ra', ["This one again. They've been playing it since October.", 'A bit quieter. People are trying to be unconscious.', 'I know all the verses now. Nobody should.'])); },
      lights() { S.flags.lightsOff = !S.flags.lightsOff; Sound.play('switch'); say(S.flags.lightsOff ? 'Thank you. Those were giving me a headache.' : 'And the headache is back.'); redraw(); },
      switch() { S.flags.dark = !S.flags.dark; Sound.play('switch'); say(S.flags.dark ? 'Dark. The window is about all I can see now.' : 'Better. I was about to walk into the bin.'); redraw(); },
      bin() { S.flags.bin = !S.flags.bin; Sound.play('open'); say(S.flags.bin ? 'Gingerbread wrappers. No idea whose.' : "Fine. It's been a long shift."); redraw(); },
      wet: () => { Sound.play('squeak'); say(cycle('we', ["It isn't wet. People just walk better when the sign is out.", 'Still not wet.'])); },
      elf: () => { Sound.play('bell'); say(cycle('e1', [`Doctor ${P.name}, please don't poke the staff.`, "The surgeon is stuck in the snow, so it's you. No pressure. Well, some.", 'Same shape, same lock. I labelled everything myself.'])); },
      door: () => (solved('circle') ? go('or') : wheel('circle')),
    },
  },

  or: {
    name: () => 'Operating room',
    draw() {
      const F = S.flags, asleep = solved('cross'), done = S.opStage >= 3;
      const [a, b, r] = S.dials;
      return `${rect(0, 0, 1600, 700, 0, 'url(#wall2)')}${rect(0, 0, 1600, 700, 0, 'url(#tiles)')}${floor()}
      ${hs('back', 'Back to the scrub room', `${path('M0 170 L70 200 V730 L0 790 Z', '#1c4c52', st(4))}${arrow(44, 450, -1)}`)}
      ${windowPane(520, 110, 210, 210, `${fir(560, 290, 0.8)}${fir(690, 280, 0.6)}`)}
      ${hs('lightbox', 'X-ray light box', `${rect(110, 120, 330, 250, 12, 'url(#steel)', st(4))}${rect(126, 136, 298, 218, 6, '#f3fdff', st())}${F.filmUp ? rect(180, 142, 206, 206, 3, 'url(#film)', st(2)) + elli(283, 250, 66, 78, '#6f93ac', 'opacity=".5"') + bell(256, 270, 0.4, '#e9f4fb') + key(270, 318, 0.35, 0, '#e9f4fb') + (F.sheetUp ? rect(186, 148, 194, 194, 3, '#8ee0ee', 'opacity=".25"') : '') : ''}${circ(424, 362, 5, '#5fd98a')}`)}
      ${hs('moonCab', 'Cabinet with a moon lock', solved('moon') ? `${rect(110, 430, 190, 190, 8, '#174f54', st(4))}${path('M110 430 L80 446 V640 L110 620 Z', 'url(#steelv)', st())}` : `${rect(110, 430, 190, 190, 8, 'url(#steelv)', st(4))}${rect(122, 442, 166, 166, 4, 'none', st(2, '#8fa2ab'))}${lock('moon', 205, 532, 0.72)}`)}
      ${hs('developer', 'Tank for developing films', `${rect(312, 560, 150, 60, 6, 'url(#steelv)', st())}${path('M320 560 L332 520 H444 L456 560 Z', '#c8373f', st())}${path('M338 526 H438 L446 548 H330 Z', '#7a1f2a', st(2))}${path('M346 536 q12 -6 24 0 t24 0 t24 0', 'none', 'stroke="#ffb3ae" stroke-width="3"')}${rect(318, 620, 138, 70, 4, 'url(#steelv)', st())}`)}
      ${F.sheet ? '' : hs('sheetEnv', 'Envelope with a moon', `<g transform="rotate(-5 390 420)">${rect(340, 386, 104, 72, 5, '#f0dcae', st())}${path('M340 388 L392 426 L444 388', 'none', st())}${shape('moon', 392, 440, 0.24, '#fff8e6', INK, 7)}</g>`)}
      ${hs('poster', 'Poster', `${rect(756, 150, 0, 0, 0, 'none')}${rect(462, 348, 0, 0, 0, 'none')}<g transform="translate(-6 0)">${rect(764, 112, 118, 158, 5, '#fffdf6', st())}${rect(774, 122, 98, 20, 3, '#d98a2b')}${[0, 1, 2, 3].map((i) => `<g transform="translate(${798 + (i % 2) * 50} ${172 + Math.floor(i / 2) * 52})">${path('M0 -20 L20 0 L0 20 L-20 0 Z', '#8fd0cf', st(2))}</g>`).join('')}</g>`)}
      ${hs('lamp', 'Operating lamp', `${path('M940 0 V60 L1000 96', 'none', `stroke="${INK}" stroke-width="20"`)}${path('M940 0 V60 L1000 96', 'none', 'stroke="#dfe8ea" stroke-width="13"')}${F.lampOff ? '' : path('M900 190 L700 520 H1300 L1100 190 Z', '#fff6cf', 'opacity=".22"')}${elli(1000, 150, 140, 58, 'url(#steelv)', st(4))}${elli(1000, 168, 116, 38, F.lampOff ? '#8fa2ab' : '#fffbe2', st())}${[-60, -20, 20, 60].map((d) => elli(1000 + d, 170, 14, 10, F.lampOff ? '#74888f' : '#fff', st(2))).join('')}${lights(862, 152, 1138, 152, 58, 12, !F.lampOff)}`)}
      ${F.scissors ? '' : hs('scissors', 'Something is hanging in the lights', `<g transform="translate(1112 236) rotate(12)">${hit(-34, -60, 68, 120)}${tool('scissors', 0, 0, 0.72, 180)}</g>`)}
      ${hs('santa', 'Santa', `${rect(800, 640, 60, 130, 6, 'url(#steelv)', st())}${rect(740, 766, 180, 22, 10, '#8fa2ab', st())}${rect(560, 602, 590, 42, 16, 'url(#steelv)', st(4))}${rect(572, 560, 150, 46, 22, '#fff', st())}
        ${path('M690 604 Q700 540 760 520 Q800 440 900 438 Q1000 440 1030 520 Q1090 548 1112 604 Z', 'url(#drape)', st(4))}${path('M760 520 Q800 552 790 604 M1030 520 Q1000 556 1010 604', 'none', st(2))}${done ? path('M900 440 V520', 'none', 'stroke="#fff" stroke-width="6" stroke-dasharray="8 6"') : ''}
        ${path('M1096 604 V560 q4 -22 26 -16 q14 6 10 24 V604 Z', '#c8373f', st())}${rect(1092, 588, 44, 16, 6, '#fff', st(2))}<g transform="rotate(-16 650 540)">${santa(646, 522, 0.82, { eyes: 'closed' })}</g>${asleep ? text(690, 400, 'z', 34, `class="tw0" font-weight="800" fill="#fff"`) + text(716, 372, 'z', 46, `class="tw1" font-weight="800" fill="#fff"`) : ''}`)}
      ${hs('machine', 'Anaesthesia machine and heart monitor', `${path('M1150 604 Q1190 560 1180 470', 'none', 'stroke="#5cb7b9" stroke-width="9"')}${rect(1176, 330, 210, 370, 14, 'url(#steelv)', st(4))}${rect(1160, 176, 242, 160, 14, '#24464c', st(4))}${rect(1174, 190, 214, 118, 6, '#0d2a2c', st(2))}<clipPath id="mon"><rect x="1174" y="190" width="214" height="118"/></clipPath><g clip-path="url(#mon)">${path(trace(1180, 296, 202, 10 - a, b + 1, r, 9.6), 'none', 'stroke="#6df2a5" stroke-width="3" stroke-linejoin="round"')}</g>${shape('cross', 1281, 372, 0.44, '#fff8e6')}${[0, 1, 2].map((i) => `${circ(1218 + i * 63, 440, 26, '#fff', st())}<g transform="rotate(${S.dials[i] * 36} ${1218 + i * 63} 440)">${path(`M${1218 + i * 63} 440 v-20`, 'none', st(5))}</g>`).join('')}${rect(1196, 496, 170, 60, 6, '#c3d1d6', st(2))}${rect(1200, 590, 40, 96, 16, '#5fae7c', st())}${rect(1262, 590, 40, 96, 16, '#f2f7f7', st())}${rect(1322, 590, 40, 96, 16, '#6c8fcb', st())}`)}
      ${F.halfA ? '' : hs('halfA', 'A strip of paper in the printer', `${rect(1396, 262, 26, 58, 4, '#24464c', st(2))}${path('M1410 276 H1476 l-8 8 8 8 -8 8 8 8 H1410 Z', '#fffdf6', st())}${path('M1418 300 l8 -16 8 22 8 -10 h18', 'none', 'stroke="#c8373f" stroke-width="3"')}`)}
      ${hs('crossCab', 'Cabinet with a cross lock', solved('cross') ? `${rect(1434, 340, 130, 140, 8, '#174f54', st(4))}${path('M1564 340 L1592 352 V492 L1564 480 Z', 'url(#steelv)', st())}` : `${rect(1434, 340, 130, 140, 8, 'url(#steelv)', st(4))}${lock('cross', 1499, 418, 0.6)}`)}
      ${hs('forward', done ? 'To the recovery room' : 'Door to the recovery room', `${path('M1600 505 L1430 505 V760 L1600 850 Z', done ? '#ffedb5' : 'url(#teal)', st(4))}${done ? arrow(1530, 640, 1) : `${path('M1450 630 v44', 'none', st(9))}${path('M1500 560 L1570 562 V650 L1500 634 Z', '#bfe6f3', st())}`}`)}
      ${hs('squareDrawer', 'Drawer with a square lock', `${rect(130, 762, 330, 92, 8, 'url(#steelv)', st(4))}${solved('square') ? rect(142, 790, 306, 74, 6, '#dfe8ea', st()) + rect(260, 826, 70, 12, 5, INK) : `${rect(144, 774, 302, 68, 4, 'none', st(2, '#8fa2ab'))}${lock('square', 296, 818, 0.44)}`}`)}
      ${hs('tray', 'Instrument tray', `${path('M112 762 L150 690 H440 L478 762 Z', '#3f979b', st(4))}${path('M126 754 L158 698 H432 L464 754 Z', '#c3d1d6', st(2))}${tool('tweezers', 196, 728, 0.36, 8)}${tool('hammer', 232, 730, 0.36, -6)}${tool('scissors', 268, 726, 0.36, 4)}${tool('scalpel', 300, 730, 0.36, -4)}${path('M318 712 H384 L392 744 H312 Z', '#fff', st(2))}${tool('mirror', 412, 728, 0.34, 6)}`)}
      ${hs('cloth', 'Cloth with a square', `<g transform="translate(520 770)">${path('M0 -34 L74 0 L0 40 L-74 0 Z', '#8fd0cf', st())}${path('M0 -14 L30 1 L0 17 L-30 1 Z', '#fff8e6', st())}${path('M-60 8 V70 M60 8 V70 M0 40 V88', 'none', 'stroke="#aabbc2" stroke-width="7"')}</g>`)}
      ${hs('gas', 'Balloon with laughing gas', `${path('M1352 330 q-14 -30 6 -60', 'none', st(2))}<g class="float">${elli(1362, 96, 42, 52, '#d4567f', st())}${elli(1348, 78, 9, 15, '#fff', 'opacity=".6"')}${path('M1356 148 h12 l-6 -8 Z', '#d4567f', st(2))}${path('M1362 148 Q1350 170 1362 178', 'none', st(2))}</g>`)}
      ${hs('foot', "Santa's foot", hit(1088, 536, 52, 70))}
      ${hs('stool', 'Stool', `<g ${F.spin ? 'class="spin"' : ''} style="transform-origin:985px 800px">${path('M985 760 V830 M985 826 L942 858 M985 826 L1028 858', 'none', `stroke="${INK}" stroke-width="12" stroke-linecap="round"`)}${elli(985, 752, 56, 17, '#c8373f', st())}</g>`)}
      ${hs('button', 'Big red button', `${rect(740, 330, 0, 0, 0, 'none')}${rect(462, 404, 0, 0, 0, 'none')}<g transform="translate(-14 22)">${rect(782, 268, 90, 76, 10, '#ffd45c', st())}${elli(827, 312, 30, 20, '#8f1f28', st())}${elli(827, F.pressed ? 310 : 303, 30, 20, '#ff4a44', st())}</g>`)}
      ${hs('elf', 'Night nurse', elf(690, 868, 0.92, { nurse: 1, grump: 1, mask: 1 }))}`;
    },
    on: {
      back: () => go('scrub'),
      forward: () => (S.opStage >= 3 ? go('recovery') : say("The recovery room is for after the operation. We haven't had one yet.")),
      lightbox: () => view('lightbox'), developer: () => view('developer'), poster: () => view('poster'), tray: () => view('tray'), cloth: () => view('cloth'), machine: () => view('machine'),
      moonCab: () => (solved('moon') ? say('Empty. Very clean, though.') : wheel('moon')),
      squareDrawer: () => (solved('square') ? say('Empty. Mind your knee on the drawer.') : wheel('square')),
      crossCab: () => (solved('cross') ? say('Empty. That was everything.') : wheel('cross')),
      sheetEnv() { S.flags.sheet = 1; take('sheet'); view('found', ['sheet']); },
      halfA() { S.flags.halfA = 1; take('halfA'); view('halfA'); },
      scissors() { S.flags.scissors = 1; take('scissors'); say("There they are. I used them when I put the lights up. Let's leave that out of the report."); redraw(); },
      santa: () => view(S.opStage >= 3 ? 'santaDone' : solved('moon') && solved('square') && solved('cross') ? 'operation' : 'santaWait'),
      lamp() { S.flags.lampOff = !S.flags.lampOff; Sound.play('switch'); say(S.flags.lampOff ? 'Operating in the dark. Bold choice.' : 'The decorations on the lamp were approved. By me.'); redraw(); },
      gas() { Sound.play('squeak'); say(cycle('ga', ['Laughing gas. Please put it back. This is my serious voice.', 'Still serious.'])); },
      foot() { Sound.play('ho'); say('Mmh. Not the feet.', 'santa'); },
      stool() { S.flags.spin = 1; Sound.play('turn'); redraw(); setTimeout(() => { S.flags.spin = 0; }, 900); say(cycle('st', ["It spins. It isn't supposed to.", "It's for sitting on. That's the whole idea."])); },
      button() { S.flags.pressed = !S.flags.pressed; Sound.play(pick(['buzz', 'bell', 'pop'])); say(cycle('bu', ["Please don't press that.", 'I did ask.', "It isn't connected to anything. People just can't leave it alone.", "The patient couldn't leave things alone either. Look where he is now."])); redraw(); },
      elf: () => { Sound.play('bell'); say(cycle('e2', ['You touched me. Now neither of us is sterile.', 'He swallows something every year. Last year it was a trumpet.', "You're doing fine. That's an assessment, not a compliment."])); },
    },
  },

  recovery: {
    name: () => 'Recovery room',
    draw() {
      const F = S.flags, spots = { T: [842, 250], ML: [800, 372], MR: [884, 372], BL: [756, 500], BM: [842, 500], BR: [928, 500] };
      const frame = (i, x, y, w, h, rot) => hs('photo' + i, 'Photo', `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">${path(`M${x + w / 2 - 24} ${y} L${x + w / 2} ${y - 22} L${x + w / 2 + 24} ${y}`, 'none', st(2))}${rect(x - 11, y - 11, w + 22, h + 22, 6, 'url(#wood)', st())}<image href="${esc(P.photos[i].file)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>${rect(x, y, w, h, 0, 'none', st(2))}${F['turned' + i] ? path(`M${x + w + 11} ${y + h - 20} V${y + h + 11} H${x + w - 20} Z`, '#fff8e6', st(2)) : ''}</g>`);
      return `${rect(0, 0, 1600, 700, 0, 'url(#wall3)')}${[...Array(20)].map((_, i) => rect(i * 80 + 30, 0, 20, 690, 0, '#fff', 'opacity=".18"')).join('')}${rect(0, 560, 1600, 130, 0, '#b98d62', st())}${[...Array(14)].map((_, i) => rect(i * 118 + 14, 580, 92, 92, 6, 'none', st(3, '#96704b'))).join('')}
      ${rect(0, 690, 1600, 210, 0, 'url(#wood)')}${[735, 790, 850].map((y) => path(`M0 ${y} H1600`, 'none', 'stroke="#6d4729" stroke-width="3" opacity=".5"')).join('')}${rect(0, 682, 1600, 14, 0, '#f4e6cf', st(2))}
      ${elli(860, 812, 420, 66, '#a8323c', st(4))}${elli(860, 812, 380, 52, 'none', 'stroke="#f4e6cf" stroke-width="5" stroke-dasharray="16 12"')}
      ${hs('back', 'Back to the operating room', `${path('M0 170 L62 200 V730 L0 790 Z', '#2a7479', st(4))}${arrow(40, 450, -1)}`)}
      ${hs('lights', 'String lights', lights(0, 36, 800, 36, 44, 22, !F.lights3) + lights(800, 36, 1600, 36, 44, 22, !F.lights3))}
      ${frame(0, 110, 130, 108, 144, -3)}${frame(1, 262, 120, 168, 126, 2)}${frame(2, 474, 130, 108, 144, -2)}${frame(3, 262, 290, 168, 126, -1)}
      ${hs('santa', 'Santa, waking up', `${rect(84, 430, 26, 330, 8, 'url(#steelv)', st())}${rect(584, 560, 26, 210, 8, 'url(#steelv)', st())}${path('M110 470 Q120 440 180 446 H280 Q320 450 318 500 V600 H110 Z', '#fff', st())}${path('M128 600 Q140 548 214 548 Q300 548 312 600 Z', 'url(#red)', st())}${santa(214, 510, 0.98, { eyes: 'half', cap: '' })}${path('M96 640 V604 Q150 580 250 592 Q330 560 420 580 Q540 574 596 610 V690 H96 Z', 'url(#drape)', st(4))}${path('M96 640 Q340 604 596 640', 'none', 'stroke="#fff" stroke-width="10"')}${rect(92, 690, 516, 26, 6, 'url(#steelv)', st())}`)}
      ${hs('drip', 'Drip stand', `${path('M70 300 V0', 'none', '')}${path('M640 740 V280 M612 280 H668', 'none', `stroke="${INK}" stroke-width="10" stroke-linecap="round"`)}${path('M640 740 V280 M612 280 H668', 'none', 'stroke="#dfe8ea" stroke-width="5" stroke-linecap="round"')}${path('M614 744 L640 724 L668 744', 'none', st(6))}${rect(590, 290, 46, 76, 10, '#8a5a3a', st())}${rect(596, 304, 34, 24, 3, '#fff8e6', st(2))}${path('M602 316 h22', 'none', st(2))}${candy(654, 312, 0.5)}${path('M613 366 Q612 460 560 520', 'none', 'stroke="#8a5a3a" stroke-width="4"')}`)}
      ${hs('tree', 'Christmas tree with hooks', `<g transform="translate(0 6)">${rect(816, 640, 52, 80, 4, '#7a5233', st())}${path('M790 700 H894 L882 764 H802 Z', 'url(#red)', st())}${[[176, 330, 74], [262, 452, 118], [372, 660, 168]].reverse().map(([y1, y2, w]) => path(`M842 ${y1} Q${842 + w * 0.5} ${y2 - 60} ${842 + w} ${y2 - 14} Q842 ${y2 + 26} ${842 - w} ${y2 - 14} Q${842 - w * 0.5} ${y2 - 60} 842 ${y1} Z`, '#2f7a5c', st(4))).join('')}
        ${path('M842 190 Q842 220 842 250 Q850 320 884 372 Q850 460 756 500', 'none', 'stroke="#e9b548" stroke-width="9" stroke-linecap="round" opacity=".95"')}${Object.entries(spots).map(([k, [x, y]]) => (S.tree[k] ? bauble(S.tree[k], x, y + 14, 0.42) : circ(x, y, 7, '#ffe39a', st(2)))).join('')}${shape('star', 842, 172, 0.72, '#ffd45c')}</g>`)}
      ${hs('heartCab', 'Bedside cabinet with a heart lock', `${rect(664, 566, 0, 0, 0, 'none')}${rect(656, 590, 130, 134, 8, 'url(#wood)', st(4))}${solved('heart') ? `${rect(668, 604, 106, 108, 4, '#4d3019', st())}${path('M656 590 L632 606 V740 L656 724 Z', 'url(#wood)', st())}` : `${rect(668, 602, 106, 110, 4, 'none', st(2, '#6d4729'))}${lock('heart', 721, 668, 0.52)}`}`)}
      ${hs('cocoa', 'Cup of cocoa', `${path('M690 552 H740 L734 590 H696 Z', '#fff', st())}${path('M740 560 q18 2 12 14 q-4 8 -16 6', 'none', st(4))}${elli(715, 552, 25, 6, '#7a4a2a', st(2))}${path('M704 540 q-6 -12 2 -20 M722 540 q-6 -12 2 -20', 'none', 'stroke="#fff" stroke-width="5" opacity=".8" class="tw1" stroke-linecap="round"')}`)}
      ${hs('balcony', 'Balcony door', `${rect(1096, 108, 420, 586, 12, '#f7fbfb', st(4))}<clipPath id="bal"><rect x="1116" y="128" width="380" height="546" rx="4"/></clipPath><g clip-path="url(#bal)">${rect(1116, 128, 380, 546, 0, 'url(#night)')}${path('M1116 520 Q1220 480 1330 510 T1500 500 V680 H1110 Z', '#e9f3fb')}${fir(1150, 520, 0.9)}${fir(1478, 500, 0.7)}
        ${path('M1180 560 Q1176 610 1230 610 H1390 Q1440 610 1446 540 Q1420 560 1400 556 Q1390 500 1350 500 Q1340 560 1290 560 Z', 'url(#red)', st(4))}${path('M1190 636 H1430 Q1464 636 1460 606 M1230 610 V636 M1384 610 V636', 'none', 'stroke="#e9b548" stroke-width="9" stroke-linecap="round"')}${path('M1290 556 Q1284 470 1340 474 Q1392 478 1384 552 Z', '#8a5a3a', st())}${path('M1318 478 q20 -20 40 0', 'none', st(5))}${snow(1116, 128, 380, 546, 40)}</g>${path('M1306 128 V674', 'none', 'stroke="#f7fbfb" stroke-width="18"')}${path('M1296 128 V674 M1316 128 V674', 'none', st(2))}
        ${solved('star') ? '' : F.keyIn ? lock('star', 1306, 430, 0.8) : `${rect(1258, 370, 96, 110, 12, 'url(#steelv)', st(4))}${shape('star', 1306, 404, 0.4, '#ffe39a')}${circ(1306, 444, 9, INK)}${path('M1306 444 v20', 'none', st(8))}`}`)}
      ${hs('slippers', 'Slippers', `${path('M200 790 q-4 -34 40 -32 q60 4 72 32 Z', 'url(#red)', st())}${path('M196 790 h120', 'none', 'stroke="#fff" stroke-width="10" stroke-linecap="round"')}${circ(300, 768, 9, '#ffe39a', st(2))}${path('M330 806 q-4 -34 40 -32 q60 4 72 32 Z', 'url(#red)', st())}${path('M326 806 h120', 'none', 'stroke="#fff" stroke-width="10" stroke-linecap="round"')}${circ(430, 784, 9, '#ffe39a', st(2))}`)}
      ${hs('gingerhouse', 'Gingerbread house', `${rect(1026, 640, 0, 0, 0, 'none')}${path('M984 700 V640 L1030 596 L1076 640 V700 Z', '#b9763f', st())}${path('M972 646 L1030 588 L1088 646', 'none', `stroke="${INK}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"`)}${path('M972 646 L1030 588 L1088 646', 'none', 'stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"')}${path('M1018 700 V668 q12 -14 24 0 V700 Z', F.bite ? '#4d3019' : '#7a4a2a', st(2))}${F.bite ? path('M1076 700 V660 q-22 4 -16 18 q-12 10 4 22 Z', '#dfc7a2', st(2)) : ''}`)}
      ${hs('blanket', 'Present under the tree', `${rect(936, 728, 84, 62, 5, '#5a5fae', st())}${path('M978 728 V790 M936 758 H1020', 'none', 'stroke="#ffe39a" stroke-width="10"')}${path('M978 728 q-26 -26 -30 -6 q2 10 30 6 q26 -26 30 -6 q-2 10 -30 6', '#ffe39a', st(2))}`)}
      ${hs('elf', 'Night nurse', elf(1200, 862, 0.92, { nurse: 1, grump: !solved('heart') }))}`;
    },
    on: {
      back: () => go('or'), santa: () => view('mumble'), tree: () => view('tree'), balcony: () => (solved('star') ? finale() : view('balcony')),
      photo0: () => view('photo', 0), photo1: () => view('photo', 1), photo2: () => view('photo', 2), photo3: () => view('photo', 3),
      heartCab: () => (solved('heart') ? say('Empty. The chocolate was gone when I got here.') : wheel('heart')),
      lights() { S.flags.lights3 = !S.flags.lights3; Sound.play('switch'); redraw(); },
      drip: () => { Sound.play('water'); say(cycle('dr', ["Cocoa, intravenously. Let's not write that down.", 'Leave the drip alone, please.'])); },
      cocoa: () => { Sound.play('squeak'); say(cycle('co', ['His cup. The moustache print gives it away.', 'Still his cup.'])); },
      slippers: () => { Sound.play('bell'); say(cycle('sl', ['Slippers with bells on. He wanders the corridors in them. At night.', "They're warm. I checked."])); },
      gingerhouse() { S.flags.bite = !S.flags.bite; Sound.play('pop'); say(S.flags.bite ? 'That wall was load-bearing.' : "Repaired, with icing. It'll hold."); redraw(); },
      blanket: () => { Sound.play('rattle'); say(cycle('bl', ["That one's mine. From me.", "It's socks. I wrapped them."])); },
      elf: () => { Sound.play('bell'); say(cycle('e3', ["He's awake. He isn't making much sense, so it's hard to tell if anything changed.", "Nice photos. Whoever hung them didn't own a spirit level.", "Every lock gave you a bauble. I'd assume there's a reason."])); },
    },
  },
};
