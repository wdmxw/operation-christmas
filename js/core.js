'use strict';
/* State, saving, language, sound. */
const P = window.PERSONAL;
const SAVE = 'operation-christmas-1';
const fresh = () => ({
  started: false, finished: false, ms: 0, room: 'scrub',
  items: [], used: [], seen: [], solved: [], hints: {}, docs: [], notes: '', flags: {}, wrong: 0, jam: 0, tries: 0,
  codes: {}, at: null, folds: [], dials: [3, 3, 7], sheet: { turn: 1, flip: true }, tree: {}, front: [true, true, true, true], opStage: 0, opFails: 0,
});
let S = fresh();
try { const s = JSON.parse(localStorage.getItem(SAVE)), kind = (x) => (Array.isArray(x) ? 'list' : typeof x);
  if (s && s.items) for (const k in S) if (k === 'at' || (s[k] !== null && kind(s[k]) === kind(S[k]))) S[k] = s[k] ?? S[k]; } catch { /* a broken or blocked save: start fresh */ }
let wiped = false; // true: this window must not save any more (started again, or the game goes on in another window)
const save = () => { if (wiped || !S.started) return; S.at = whereNow(); try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch { /* private mode */ } };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const $ = (id) => document.getElementById(id);
/* Two languages. The choice is kept apart from the game, so starting again does not change it. */
let lang = P.startLanguage === 'lt' ? 'lt' : 'en';
try { const l = localStorage.getItem(SAVE + '-lang'); if (l === 'lt' || l === 'en') lang = l; } catch { /* fine */ }
const t = (en, lt) => (lang === 'lt' ? lt : en);
const both = (x) => (x && typeof x === 'object' ? x[lang] : x) || ''; // a text from personal.js: one for both languages, or { en, lt }
const switchLang = () => { lang = lang === 'lt' ? 'en' : 'lt'; try { localStorage.setItem(SAVE + '-lang', lang); } catch { /* fine */ } };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const has = (i) => S.items.includes(i);
const solved = (s) => S.solved.includes(s);
const clock = (ms) => { const s = Math.floor(ms / 1000), p = (n) => String(n).padStart(2, '0'); return (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + p(Math.floor(s / 60) % 60) + ':' + p(s % 60); };

/* ---------- sound: everything is made by the browser, no files ---------- */
const Sound = (() => {
  let ctx, master, music, timer, next = 0, at = 0, tune = 0;
  let muted = false;
  try { muted = localStorage.getItem(SAVE + '-mute') === '1'; } catch { /* fine */ }
  const start = () => {
    if (!ctx) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
      ctx = new A(); master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
      music = ctx.createGain(); music.gain.value = 0.5; music.connect(master);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  };
  const tone = (f, len = 0.2, { type = 'sine', vol = 0.15, when = 0, to = 0, out = master } = {}) => {
    if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + when;
    o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + len);
    g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(vol, s + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, s + len);
    o.connect(g).connect(out); o.start(s); o.stop(s + len + 0.05);
  };
  const noise = (len = 0.15, vol = 0.12, freq = 2500, when = 0) => {
    if (!ctx) return;
    const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(master); s.start(ctx.currentTime + when);
  };
  const FX = {
    click: () => tone(700, 0.06, { vol: 0.05 }), paper: () => { noise(0.16, 0.2, 3200); noise(0.1, 0.12, 2200, 0.08); },
    take: () => { tone(620, 0.12); tone(930, 0.18, { when: 0.07 }); }, open: () => { noise(0.05, 0.3, 900); tone(220, 0.25, { type: 'triangle', to: 130, when: 0.05 }); },
    turn: () => noise(0.03, 0.25, 1800), wrong: () => { tone(190, 0.25, { type: 'square', vol: 0.05 }); tone(150, 0.35, { type: 'square', vol: 0.05, when: 0.16 }); },
    right: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, { when: i * 0.09, vol: 0.13 })), jam: () => { noise(0.4, 0.25, 500); tone(90, 0.5, { type: 'sawtooth', vol: 0.06 }); },
    water: () => { for (let i = 0; i < 6; i++) noise(0.25, 0.12, 1500 + i * 250, i * 0.12); }, buzz: () => { tone(110, 0.35, { type: 'sawtooth', vol: 0.12 }); tone(114, 0.35, { type: 'square', vol: 0.06 }); },
    beep: () => tone(880, 0.09, { vol: 0.06 }), bell: () => [2093, 2637, 3136].forEach((f, i) => tone(f, 0.5, { when: i * 0.05, vol: 0.05 })), pop: () => tone(300, 0.12, { to: 900, vol: 0.2 }),
    ho: () => [0, 0.28, 0.56].forEach((w) => tone(170, 0.22, { type: 'triangle', to: 110, when: w, vol: 0.25 })), squeak: () => tone(900, 0.25, { to: 1700, vol: 0.1 }), switch: () => noise(0.03, 0.4, 1200), rattle: () => { for (let i = 0; i < 7; i++) noise(0.03, 0.25, 1400 + (i % 3) * 500, i * 0.06); },
  };
  // Old carols, long in the public domain: [note, beats]. Notes are semitones from C5; null is a rest.
  const TUNES = [
    { bpm: 92, notes: [[7, 1.5], [9, .5], [7, 1], [4, 3], [7, 1.5], [9, .5], [7, 1], [4, 3], [14, 2], [14, 1], [11, 3], [12, 2], [12, 1], [7, 3], [9, 2], [9, 1], [12, 1.5], [11, .5], [9, 1], [7, 1.5], [9, .5], [7, 1], [4, 3], [9, 2], [9, 1], [12, 1.5], [11, .5], [9, 1], [7, 1.5], [9, .5], [7, 1], [4, 3], [14, 2], [14, 1], [17, 1.5], [14, .5], [11, 1], [12, 3], [16, 3], [12, 1.5], [7, .5], [4, 1], [7, 1.5], [5, .5], [2, 1], [0, 5], [null, 3]] },
    { bpm: 150, notes: [[4, 1], [4, 1], [4, 2], [4, 1], [4, 1], [4, 2], [4, 1], [7, 1], [0, 1.5], [2, .5], [4, 4], [5, 1], [5, 1], [5, 1.5], [5, .5], [5, 1], [4, 1], [4, 1], [4, .5], [4, .5], [4, 1], [2, 1], [2, 1], [4, 1], [2, 2], [7, 2], [4, 1], [4, 1], [4, 2], [4, 1], [4, 1], [4, 2], [4, 1], [7, 1], [0, 1.5], [2, .5], [4, 4], [5, 1], [5, 1], [5, 1.5], [5, .5], [5, 1], [4, 1], [4, 1], [4, .5], [4, .5], [7, 1], [7, 1], [5, 1], [2, 1], [0, 4], [null, 4]] },
    { bpm: 132, notes: [[7, 1.5], [5, .5], [4, 1], [2, 1], [0, 1], [2, 1], [4, 1], [0, 1], [2, .5], [4, .5], [5, .5], [2, .5], [4, 1.5], [2, .5], [0, 1], [-1, 1], [0, 2], [7, 1.5], [5, .5], [4, 1], [2, 1], [0, 1], [2, 1], [4, 1], [0, 1], [2, .5], [4, .5], [5, .5], [2, .5], [4, 1.5], [2, .5], [0, 1], [-1, 1], [0, 2], [null, 4]] },
  ];
  const feed = () => {
    if (!ctx || document.hidden) { at = 0; return; }
    if (at < ctx.currentTime) at = ctx.currentTime + 0.1;
    while (at < ctx.currentTime + 1.2) {
      const T = TUNES[tune], [n, b] = T.notes[next], len = b * 60 / T.bpm;
      if (n !== null) {
        const f = 523.25 * 2 ** (n / 12), when = at - ctx.currentTime;
        tone(f, Math.min(1.6, len + 0.7), { vol: 0.05, when, out: music }); tone(f * 2, 0.5, { vol: 0.016, when, out: music }); if (b >= 2) tone(f / 4, len, { type: 'triangle', vol: 0.03, when, out: music });
      }
      at += len; next = (next + 1) % T.notes.length;
    }
  };
  return {
    start() { if (start() && !timer) timer = setInterval(feed, 300); },
    play(name) { if (ctx && !muted) FX[name]?.(); },
    nextTune() { tune = (tune + 1) % TUNES.length; next = 0; at = 0; },
    get muted() { return muted; },
    mute(m) { muted = m; if (master) master.gain.value = m ? 0 : 1; try { localStorage.setItem(SAVE + '-mute', m ? '1' : '0'); } catch { /* fine */ } },
  };
})();
