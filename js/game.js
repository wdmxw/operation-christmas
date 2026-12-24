'use strict';
/* The game itself: screen, bag, locks, notebook, help, ending. */
let open = null; // the close-up that is open: { id, arg }
let hand = null; // the item in the hand
let wheelShape = null, digits = [null, null, null], slot = 0, panel = null, sayTimer;

/* ---------- drawing ---------- */
const svgBox = (w, h, inner, more = '') => `<svg viewBox="0 0 ${w} ${h}" ${more}>${inner}</svg>`;
function redrawRoom() { $('room').innerHTML = svgBox(1600, 900, ROOMS[S.room].draw()); $('roomName').textContent = ROOMS[S.room].name(); }
function redrawView() {
  const box = $('view'); box.hidden = !open; $('say').classList.toggle('up', !!open); if (!open) return;
  const V = VIEWS[open.id], arg = open.arg, buttons = V.buttons ? V.buttons(arg) : [], cap = V.cap ? V.cap(arg) : '';
  box.innerHTML = `<div class="sheet"><header><h2>${esc(V.title(arg))}</h2><button class="x" id="closeView" aria-label="${t('Close', 'Uždaryti')}">✕</button></header>
    ${svgBox(1000, 700, `${V.svg(arg)}<mask id="uvm"><rect width="1000" height="700" fill="#000"/><circle id="uvc" cx="-300" cy="-300" r="125" fill="url(#uvg)"/></mask><g id="uvlayer" mask="url(#uvm)" pointer-events="none" ${hand === 'uv' ? '' : 'visibility="hidden"'}><rect width="1000" height="700" fill="#2a1a7a" opacity=".42"/>${V.uv ? V.uv(arg) : ''}</g>`)}
    ${cap || buttons.length ? `<footer>${cap ? `<p>${esc(cap)}</p>` : ''}${buttons.map(([l], i) => `<button class="btn" data-vb="${i}">${esc(l)}</button>`).join('')}</footer>` : ''}</div>`;
  $('closeView').onclick = () => closeView();
  box.querySelectorAll('[data-vb]').forEach((b) => { b.onclick = () => { Sound.play('click'); buttons[b.dataset.vb][1](); }; });
  const svg = box.querySelector('svg'); let last = null;
  svg.addEventListener('pointermove', (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    if (hand === 'uv') { $('uvc').setAttribute('cx', p.x); $('uvc').setAttribute('cy', p.y); }
    if (V.move) V.move(p.x, p.y, last ? Math.hypot(p.x - last.x, p.y - last.y) : 0); last = p;
  });
  V.mount?.();
}
function drawBag() {
  $('bag').innerHTML = S.items.map((k) => `<button class="item${hand === k ? ' on' : ''}" data-item="${k}" title="${esc(ITEM[k].name())}" aria-label="${esc(ITEM[k].name())}">${svgBox(120, 120, g(60, 60, 0.98, ITEM[k].art()))}</button>`).join('') || `<p class="empty">${t('Your bag is empty.', 'Krepšys tuščias.')}</p>`;
  $('inHand').innerHTML = hand ? `<b>${esc(ITEM[hand].name())}</b> ${hand === 'uv' ? t('Open something up close and move the lamp over it.', 'Apžiūrėk ką nors iš arti ir vedžiok lempa virš to.') : t('Click where you want to use it, or click it again to look at it.', 'Spustelėk, kur panaudoti, arba spustelėk dar kartą, kad apžiūrėtum.')}` : t('Click an item to pick it up.', 'Spustelėk daiktą, kad jį paimtum.');
  const ghost = $('ghost'); ghost.hidden = !hand; if (hand) ghost.innerHTML = svgBox(120, 120, g(60, 60, 0.9, ITEM[hand].art()));
}
function drawSide() {
  $('goal').textContent = goal(); $('time').textContent = clock(S.ms); $('lang').textContent = lang === 'lt' ? 'EN' : 'LT';
  $('mute').textContent = Sound.muted ? '🔇' : '🔊';
  $('wheelBtn').querySelector('span').textContent = t('Code wheel', 'Kodų ratas'); $('noteBtn').querySelector('span').textContent = t('Notebook', 'Užrašinė'); $('helpBtn').querySelector('span').textContent = t('Help', 'Pagalba');
  $('bagTitle').textContent = t('Your bag', 'Tavo krepšys'); $('goalTitle').textContent = t('Now', 'Dabar');
  for (const [id, en, lt] of [['lang', 'Lietuviškai', 'In English'], ['mute', 'Sound on or off', 'Įjungti ar išjungti garsą'], ['full', 'Full screen', 'Visas ekranas'], ['menuBtn', 'Menu', 'Meniu']]) { $(id).title = t(en, lt); $(id).setAttribute('aria-label', t(en, lt)); }
  document.documentElement.lang = lang; document.title = t('Operation Christmas', 'Operacija „Kalėdos“');
}
function redraw() { save(); redrawRoom(); redrawView(); drawBag(); drawSide(); }

/* ---------- things that happen ---------- */
function say(s, who = 'elf') {
  const b = $('say'); clearTimeout(sayTimer);
  b.innerHTML = `${svgBox(110, 110, who === 'santa' ? g(52, 62, 0.62, santa(0, 0, 1, { eyes: S.opStage >= 3 ? 'half' : 'closed' })) : g(52, 178, 0.78, elf(0, 0, 1, { nurse: 1, grump: 1 })))}<p>${esc(s)}</p>`;
  b.hidden = false; b.classList.remove('in'); void b.offsetWidth; b.classList.add('in');
  sayTimer = setTimeout(() => { b.hidden = true; }, 2600 + s.length * 50);
}
function view(id, arg) { open = { id, arg }; if (VIEWS[id].doc) markDoc(id); Sound.play('paper'); redraw(); }
function closeView() { const back = open && (open.id === 'found' && open.arg.includes('b_heart') ? 'manual' : VIEWS[open.id].back); Sound.play('click'); open = back ? { id: back } : null; redraw(); }
function markDoc(id) { if (!S.docs.includes(id)) { S.docs.push(id); $('noteBtn').classList.add('new'); } }
function take(item, quiet) { if (!has(item)) S.items.push(item); if (!quiet) { Sound.play('take'); if (item.startsWith('half')) markDoc(item); } save(); drawBag(); }
function drop(item) { S.items = S.items.filter((i) => i !== item); if (hand === item) hand = null; }
function hold(item) { hand = item; save(); drawBag(); if (open) $('uvlayer')?.setAttribute('visibility', hand === 'uv' ? 'visible' : 'hidden'); }
function sawLock(s) { if (!S.seen.includes(s)) S.seen.push(s); }
function go(room) { S.room = room; open = null; Sound.play('open'); redraw(); const k = 'in_' + room; if (!S.flags[k]) { S.flags[k] = 1; say(ENTER[room]()); save(); } }
const ENTER = {
  scrub: () => t(`Doctor ${P.name}. Good. I'm the night nurse. The patient is through that door, but it only opens once you're dressed and the checklist is right. Have a look around.`, `Daktarė ${P.name}. Gerai. Aš – budintis slaugytojas. Pacientas už tų durų, bet jos atsidarys tik tada, kai apsirengsite ir sutvarkysite patikros lapą. Apsižvalgykite.`),
  or: () => t('The operating room. Everything in here is sterile, apart from the decorations.', 'Operacinė. Čia viskas sterilu, išskyrus papuošimus.'),
  recovery: () => t("He's waking up. He'll talk nonsense for a while. Listen to it anyway.", 'Jis bunda. Kurį laiką kalbės niekus. Vis tiek paklausykite.'),
};
function useItem(item, target, inView) {
  if (inView && open) { const f = VIEWS[open.id].use?.[item]; if (f) { const r = f(target); if (r !== false) return; } }
  else if (!inView && target) {
    const room = ROOMS[S.room]; const before = open; room.on[target]?.();
    if (open && open !== before) { const f = VIEWS[open.id].use?.[item]; if (f) f(''); }
    return;
  }
  if (item === 'uv') return;
  if (item === 'key' && !solved('heart') && inView) return say(t("Not here. It's a sleigh key, so try something to do with the sleigh.", 'Ne čia. Tai rogių raktas, tad ieškokite ko nors, kas susiję su rogėmis.'));
  if (item.startsWith('b_')) return say(t('Baubles go on the tree.', 'Žaisliukų vieta – ant eglės.'));
  say(cycle('no', [t("That doesn't do anything.", 'Iš to nieko nebus.'), t('No. Creative, but no.', 'Ne. Kūrybiška, bet ne.'), t('No.', 'Ne.')]));
}

/* ---------- code wheel ---------- */
function wheel(s) { if (s) { sawLock(s); setWheel(s); } else setWheel(wheelShape && !solved(wheelShape) ? wheelShape : S.seen.find((x) => !solved(x)) || null); showPanel('wheel'); }
// Every lock keeps the digits that were set on it. null: nothing set yet.
function setWheel(s) { wheelShape = s; if (!s) return; if (!Array.isArray(S.codes[s])) S.codes[s] = []; digits = S.codes[s]; for (let i = 0; i < 3; i++) if (!(digits[i] >= 0 && digits[i] <= 9) || digits[i] === null) digits[i] = null; slot = digits.indexOf(null); if (slot < 0) slot = 3; }
function setDigit(i, d, next) { digits[i] = d; slot = next; Sound.play('turn'); save(); drawPanel(); }
function wheelHtml() {
  const left = Math.ceil((S.jam - Date.now()) / 1000), jam = left > 0;
  if (!S.seen.length) return `<h2>${t('Code wheel', 'Kodų ratas')}</h2><p>${t('No locks found yet. Each one has its own shape.', 'Dar neradai nė vienos spynos. Kiekviena turi savo figūrą.')}</p>`;
  const n = SHAPES.length;
  const ring = SHAPES.map((s, i) => { const a = (i * 360 / n - 90) * Math.PI / 180, x = 260 + Math.cos(a) * 196, y = 260 + Math.sin(a) * 196, seen = S.seen.includes(s), ok = solved(s), on = s === wheelShape; return `<g class="${seen && !ok ? 'hs' : ''}" ${seen && !ok ? `data-shape="${s}" tabindex="0" role="button" aria-label="${SHAPE_NAME[s]()}"` : ''}>${circ(x, y, 46, on ? '#ffd45c' : ok ? '#7fc79a' : seen ? '#fff8e6' : '#7d9ba0', st(on ? 6 : 3))}${seen ? shape(s, x, y, 0.56, on ? '#c8373f' : ok ? '#fff' : '#3f979b') : text(x, y + 14, '?', 40, `${MID} font-weight="800" fill="#c9d8da"`)}${ok ? path(`M${x + 18} ${y + 26} l9 10 l17 -24`, 'none', st(7, '#2f7a5c')) : ''}</g>`; }).join('');
  const active = wheelShape && !solved(wheelShape);
  return `<div class="wheel"><svg viewBox="0 0 520 520">${circ(260, 260, 254, 'url(#steel)', st(6))}${circ(260, 260, 140, '#24464c', st(6))}${ring}
    ${active ? [0, 1, 2].map((i) => { const x = 180 + i * 80; return `<g class="hs" data-dig="${i},1" tabindex="0" role="button" aria-label="+">${rect(x - 34, 176, 68, 44, 8, '#3f979b')}${path(`M${x - 12} 206 l12 -14 l12 14`, 'none', st(7, '#fff'))}</g><g class="hs" data-slot="${i}">${rect(x - 34, 224, 68, 74, 8, i === slot ? '#ffe9a8' : '#fff8e6', st(4))}${text(x, 282, digits[i] ?? '–', 60, `${MID} font-weight="800" ${ink(digits[i] === null ? '#b9ae93' : undefined)}`)}</g><g class="hs" data-dig="${i},9" tabindex="0" role="button" aria-label="-">${rect(x - 34, 302, 68, 44, 8, '#3f979b')}${path(`M${x - 12} 316 l12 14 l12 -14`, 'none', st(7, '#fff'))}</g>`; }).join('') : text(260, 272, '✓', 90, `${MID} fill="#7fc79a" font-weight="800"`)}</svg>
    <div class="wheelSide"><h2>${active ? SHAPE_NAME[wheelShape]() : t('Code wheel', 'Kodų ratas')}</h2><p>${active ? t("Choose the lock's shape and set three digits, with the arrows or the keyboard. They stay as you leave them, so you can set one now and the rest later.", 'Pasirink spynos figūrą ir nustatyk tris skaitmenis rodyklėmis arba klaviatūra. Jie išliks, tad vieną gali nustatyti dabar, o kitus – vėliau.') : t("Every lock you've found is open.", 'Visos rastos spynos atrakintos.')}</p>
    ${active ? `<button class="btn big" id="tryCode" ${jam ? 'disabled' : ''}>${jam ? t(`Jammed for ${left} s`, `Užstrigo: liko ${left} s`) : t('Open', 'Atrakinti')}</button>` : ''}${active && digits.some((d) => d !== null) ? `<button class="btn plain" id="clearCode">${t('Clear', 'Išvalyti')}</button>` : ''}<p id="wheelSay" role="status"></p></div></div>`;
}
function tryCode() {
  if (!wheelShape || solved(wheelShape) || S.jam > Date.now()) return;
  if (digits.includes(null)) { $('wheelSay').textContent = t('Three digits, please.', 'Reikia trijų skaitmenų.'); return; }
  const s = wheelShape; S.tries++;
  if (digits.join('') !== CODES[s]) {
    S.wrong++; const jam = S.wrong % 3 === 0; if (jam) S.jam = Date.now() + 15000;
    Sound.play(jam ? 'jam' : 'wrong'); save(); slot = 3; drawPanel(); $('wheelSay').textContent = jam ? t('Three wrong codes in a row, so the wheel has jammed. Look around while you wait.', 'Trys neteisingi kodai iš eilės, todėl ratas užstrigo. Kol lauki, apsižvalgyk.') : pick(WRONG_CODE());
    document.querySelector('.wheel svg').classList.add('shake'); return;
  }
  S.wrong = 0; S.solved.push(s); Sound.play('right'); if (s === 'moon') S.flags.halfB = 1; closePanel();
  REWARD[s].forEach((i) => take(i, true)); if (s === 'moon') markDoc('halfB'); if (s === 'heart') markDoc('manual');
  if (s === 'star') { open = null; redraw(); return finale(); }
  open = { id: 'found', arg: REWARD[s] }; redraw(); say(AFTER[s]());
}
const AFTER = {
  triangle: () => t("A UV lamp, for things that don't show in normal light. And a bauble. Hold on to it.", 'UV lempa – tam, ko įprastoje šviesoje nesimato. Ir žaisliukas. Pasilaikykite.'),
  circle: () => t("Fine, I was in a hurry. The door's open.", 'Na gerai, skubėjau. Durys atrakintos.'),
  moon: () => t("So that's where the key is. And there's half a paper strip. I was using it as a bookmark.", 'Štai kur raktas. Ir pusė popieriaus juostelės. Naudojau ją kaip skirtuką.'),
  square: () => t('Tongs for swallowed objects. We bought them after the trumpet.', 'Žnyplės prarytiems daiktams. Nusipirkome po to trimito.'),
  cross: () => t("That's better. He's properly out now.", 'Taip geriau. Dabar jis tikrai miega.'),
  heart: () => t("A page from the sleigh manual. It's in your notebook. And that's the last bauble.", 'Rogių instrukcijos lapas. Jis jūsų užrašinėje. Ir paskutinis žaisliukas.'),
};

/* ---------- panels: wheel, notebook, help, menu ---------- */
let helpShape = null, askThird = false;
function showPanel(p) { panel = p; $('panel').hidden = false; save(); drawPanel(); }
function closePanel() { panel = null; $('panel').hidden = true; save(); }
function drawPanel() {
  if (!panel) return;
  const html = { wheel: wheelHtml, notebook: notebookHtml, help: helpHtml, menu: menuHtml }[panel]();
  $('panel').innerHTML = `<div class="card p-${panel}" role="dialog"><button class="x" id="closePanel" aria-label="${t('Close', 'Uždaryti')}">✕</button>${html}</div>`;
  $('closePanel').onclick = () => { Sound.play('click'); closePanel(); };
  const P2 = $('panel');
  P2.querySelectorAll('[data-shape]').forEach((b) => { b.onclick = () => { Sound.play('turn'); setWheel(b.dataset.shape); save(); drawPanel(); }; });
  P2.querySelectorAll('[data-dig]').forEach((b) => { b.onclick = () => { const [i, d] = b.dataset.dig.split(',').map(Number); setDigit(i, digits[i] === null ? (d === 1 ? 0 : 9) : (digits[i] + d) % 10, i); }; });
  P2.querySelectorAll('[data-slot]').forEach((b) => { b.onclick = () => { slot = +b.dataset.slot; drawPanel(); }; });
  if ($('clearCode')) $('clearCode').onclick = () => { digits.fill(null); setDigit(0, null, 0); };
  if ($('tryCode')) $('tryCode').onclick = tryCode;
  if ($('notes')) $('notes').oninput = (e) => { S.notes = e.target.value; save(); };
  P2.querySelectorAll('[data-doc]').forEach((b) => { b.onclick = () => { closePanel(); view(b.dataset.doc); }; });
  P2.querySelectorAll('[data-help]').forEach((b) => { b.onclick = () => { helpShape = b.dataset.help; askThird = false; Sound.play('click'); drawPanel(); }; });
  if ($('nextHint')) $('nextHint').onclick = () => { const n = S.hints[helpShape] || 0; if (n === 2 && !askThird) { askThird = true; return drawPanel(); } askThird = false; S.hints[helpShape] = n + 1; Sound.play('paper'); save(); drawPanel(); };
  if ($('noHint')) $('noHint').onclick = () => { askThird = false; drawPanel(); };
  if ($('restart')) $('restart').onclick = () => { if ($('restart').dataset.sure) restart(); else { $('restart').dataset.sure = 1; $('restart').textContent = t('Sure? This erases your progress.', 'Tikrai? Viskas, ką padarei, dings.'); } };
  if ($('resume')) $('resume').onclick = closePanel;
}
const notebookHtml = () => { $('noteBtn').classList.remove('new'); return `<h2>${t('Notebook', 'Užrašinė')}</h2><div class="cols"><div><h3>${t('What you found', 'Ką radai')}</h3><ul class="docs">${S.docs.filter((d) => !d.startsWith('half') || !S.docs.includes('strip')).map((d) => `<li><button data-doc="${d}">${esc(VIEWS[d].title())}</button></li>`).join('') || `<li>${t('Nothing yet. Notes and signs you read show up here.', 'Kol kas nieko. Čia atsiras perskaityti užrašai ir ženklai.')}</li>`}</ul></div>
  <div><h3>${t('Your notes', 'Tavo pastabos')}</h3><textarea id="notes" spellcheck="false" placeholder="${t('Write anything here...', 'Rašyk čia, ką nori...')}">${esc(S.notes)}</textarea>
  <h3>${t('Locks', 'Spynos')}</h3><div class="locks">${S.seen.map((s) => `<span class="${solved(s) ? 'ok' : ''}">${svgBox(100, 100, shape(s, 50, 50, 0.85, solved(s) ? '#7fc79a' : '#fff8e6'))}${SHAPE_NAME[s]()}${solved(s) ? ' ✓' : S.codes[s]?.some((d) => d !== null) ? ` <b>${S.codes[s].map((d) => d ?? '–').join(' ')}</b>` : ''}</span>`).join('') || '–'}</div></div></div>`; };
function helpHtml() {
  if (!helpShape || !S.seen.includes(helpShape)) helpShape = S.seen.find((s) => !solved(s)) || S.seen[S.seen.length - 1] || null;
  const n = helpShape ? S.hints[helpShape] || 0 : 0, titles = [t('Card 1: what you need', '1 kortelė: ko reikia'), t('Card 2: the idea', '2 kortelė: esmė'), t('Card 3: the solution', '3 kortelė: sprendimas')];
  return `<h2>${t('Help cards', 'Pagalbos kortelės')}</h2><p class="now"><b>${t('Now', 'Dabar')}:</b> ${esc(goal())}</p>${!helpShape ? `<p>${t('Help cards appear when you find a lock.', 'Pagalbos kortelės atsiras, kai rasi spyną.')}</p>` : `<div class="tabs">${S.seen.map((s) => `<button data-help="${s}" class="${s === helpShape ? 'on' : ''}" aria-label="${SHAPE_NAME[s]()}" title="${SHAPE_NAME[s]()}">${svgBox(100, 100, shape(s, 50, 50, 0.85, solved(s) ? '#7fc79a' : '#fff8e6'))}</button>`).join('')}</div>
  <h3>${SHAPE_NAME[helpShape]()}</h3>${HELP[helpShape]().slice(0, n).map((h, i) => `<div class="hint"><b>${titles[i]}</b><p>${esc(h)}</p></div>`).join('')}
  ${n < 3 ? (askThird ? `<div class="ask"><p>${t('The third card gives the full solution, including the code. Open it?', 'Trečioje kortelėje – visas sprendimas su kodu. Atversti?')}</p><button class="btn" id="nextHint">${t('Yes, show me', 'Taip, rodyk')}</button> <button class="btn plain" id="noHint">${t('Not yet', 'Dar ne')}</button></div>` : `<button class="btn" id="nextHint">${[t('Open card 1', 'Atversti 1 kortelę'), t('Open card 2', 'Atversti 2 kortelę'), t('Open card 3: the solution', 'Atversti 3 kortelę: sprendimą')][n]}</button>`) : ''}`}`;
}
const menuHtml = () => `<h2>${t('Menu', 'Meniu')}</h2><p>${t('The game saves itself. You can close it and continue later.', 'Žaidimas išsisaugo pats. Gali jį uždaryti ir tęsti vėliau.')}</p><ul class="tips"><li>${t('Click things in the room to look at them or use them.', 'Spustelėk daiktus kambaryje, kad juos apžiūrėtum ar panaudotum.')}</li><li>${t('Click an item in your bag to pick it up, then click where to use it. You can also drag it.', 'Spustelėk daiktą krepšyje, kad jį paimtum, tada spustelėk, kur panaudoti. Galima ir nutempti.')}</li><li>${t('Things marked with the same shape belong together.', 'Kas pažymėta ta pačia figūra, priklauso tai pačiai spynai.')}</li></ul><button class="btn" id="resume">${t('Back to the game', 'Atgal į žaidimą')}</button> <button class="btn plain" id="restart">${t('Start again', 'Pradėti iš naujo')}</button>`;
function restart() { wiped = true; try { localStorage.removeItem(SAVE); sessionStorage.removeItem(SAVE); } catch { /* fine */ } location.reload(); }

/* ---------- start and end ---------- */
function startScreen() {
  const b = $('cover'); b.hidden = false;
  b.innerHTML = `${svgBox(1600, 900, `${rect(0, 0, 1600, 900, 0, 'url(#night)')}${path('M0 640 Q400 540 860 630 T1600 590 V900 H0 Z', '#e9f3fb')}${path('M0 760 Q500 680 1000 760 T1600 730 V900 H0 Z', '#fff')}${fir(120, 700, 2)}${fir(300, 660, 1.2)}${fir(1500, 700, 2.1)}${fir(1330, 650, 1.1)}
    <g>${rect(980, 470, 250, 190, 6, '#e8f3f2', st(4))}${rect(1230, 520, 110, 140, 4, '#d3e6e6', st(4))}${path('M966 474 Q1100 430 1244 474 Z', '#fff', st(4))}${path('M1224 522 Q1290 498 1352 522 Z', '#fff', st(4))}${rect(1078, 584, 54, 76, 4, '#3f979b', st(3))}${[0, 1, 2, 3].map((i) => rect(1002 + (i % 2) * 168, 500 + Math.floor(i / 2) * 76, 40, 44, 4, '#ffe08a', st(3))).join('')}${[0, 1].map((i) => rect(1250 + i * 44, 552, 28, 34, 4, '#ffe08a', st(3))).join('')}${rect(1080, 496, 50, 50, 8, '#fff', st(3))}${path('M1105 506 v30 M1090 521 h30', 'none', st(9, '#c8373f'))}${lights(980, 478, 1230, 478, 14, 9)}</g>
    ${elf(420, 860, 1.5, { nurse: 1, grump: 1 })}${candy(600, 800, 1.3, 10)}${snow(0, 0, 1600, 900, 80)}`, 'preserveAspectRatio="xMidYMid slice"')}
    <div class="title"><h1>${t('Operation<br>Christmas', 'Operacija<br>„Kalėdos“')}</h1><p>${t(`An escape room for Doctor ${P.name}`, `Pabėgimo kambarys daktarei ${P.nameTo || P.name}`)}</p>
    ${S.started ? `<button class="btn big" id="start">${t('Continue', 'Tęsti')} (${clock(S.ms)})</button><button class="btn plain" id="again">${t('Start again', 'Pradėti iš naujo')}</button>` : `<button class="btn big" id="start">${t('Start the shift', 'Pradėti pamainą')}</button>`}
    <button class="btn plain" id="lang0">${lang === 'lt' ? 'English' : 'Lietuviškai'}</button></div>`;
  $('lang0').onclick = () => { switchLang(); drawSide(); startScreen(); };
  if ($('again')) $('again').onclick = (e) => { if (e.target.dataset.sure) restart(); else { e.target.dataset.sure = 1; e.target.textContent = t('Sure? This erases your progress.', 'Tikrai? Viskas, ką padarei, dings.'); } };
  $('start').onclick = () => { Sound.start(); Sound.play('bell'); if (S.started) comeBack(S.finished); else intro(); };
}
function intro() {
  const b = $('cover');
  b.innerHTML = `<div class="story">${svgBox(1000, 330, `${rect(0, 0, 1000, 330, 24, 'url(#night)')}${path('M0 250 Q300 190 640 246 T1000 230 V330 H0 Z', '#e9f3fb')}${fir(90, 290, 1.1)}${fir(920, 290, 1.2)}${g(330, 190, 1.5, santa(0, 0, 1, { eyes: 'open', cap: '' }))}${key(470, 190, 0.9, -12)}${elf(710, 316, 1.15, { nurse: 1, grump: 1 })}${snow(0, 0, 1000, 330, 30)}`)}
    <h2>${t('Christmas Eve, night shift', 'Kūčių naktis, budėjimas')}</h2><p>${t('The hospital is snowed in. Santa is on the operating table, because he has swallowed the key to his sleigh. The surgeon is stuck in the snow, and the operating wing has locked itself.', 'Ligoninę užpustė. Kalėdų Senelis guli ant operacinio stalo, nes prarijo savo rogių raktą. Chirurgas įstrigo sniege, o operacinių skyrius užsirakino.')}</p>
    <p>${t(`That leaves you, Doctor ${P.name}. Get the key out so he can get on with his night.`, `Lieki tu, daktare ${P.name}. Išimk raktą, kad jis dar spėtų išvežioti dovanas.`)}</p>
    <p class="tip">${t('Click things to look at them. Every lock has a shape and a three-digit code, and anything marked with that shape belongs to it. If you get stuck, there are help cards.', 'Spustelėk daiktus, kad juos apžiūrėtum. Kiekviena spyna turi figūrą ir trijų skaitmenų kodą, o viskas, kas pažymėta ta figūra, priklauso jai. Jei užstrigsi, yra pagalbos kortelės.')}</p><button class="btn big" id="begin">${t('Go in', 'Įeiti')}</button></div>`;
  $('begin').onclick = () => { S.started = true; b.hidden = true; playing(); go('scrub'); };
}
function rating() { const cost = Object.values(S.hints).reduce((a, n) => a + [0, 1, 3, 6][n], 0); return Math.max(2, 5 - (cost > 2) - (cost > 8) - (cost > 18) - (S.ms > 75 * 60000)); }
function finale() {
  if (!S.finished) { S.finished = true; save(); }
  closePanel(); $('say').hidden = true; const b = $('cover'); b.hidden = false;
  const sleigh = `<g class="fly">${[0, 1, 2].map((i) => deer(520 - i * 130, 60 + i * 16, 0.8, { nose: i === 0 ? '#ff4a44' : undefined })).join('')}${path('M190 96 L560 76', 'none', 'stroke="#e9b548" stroke-width="4"')}${path('M-60 90 Q-66 150 0 150 H140 Q196 150 204 80 Q170 100 150 94 Q136 40 100 40 Q90 96 40 96 Z', 'url(#red)', st(4))}${path('M-50 176 H190 Q226 174 222 146 M0 150 V176 M130 150 V176', 'none', 'stroke="#e9b548" stroke-width="8" stroke-linecap="round"')}${santa(76, 30, 0.7, { eyes: 'open', cap: '' })}${rect(-30, 40, 56, 50, 5, '#5a5fae', st(3))}${rect(-10, 8, 44, 40, 5, '#3f8f57', st(3))}</g>`;
  b.innerHTML = `${svgBox(1600, 900, `${rect(0, 0, 1600, 900, 0, 'url(#night)')}${sleigh}${path('M0 700 Q400 620 860 690 T1600 660 V900 H0 Z', '#e9f3fb')}${fir(140, 760, 2)}${fir(1480, 760, 2.1)}${snow(0, 0, 1600, 900, 80)}
    <g id="gift" class="hs" tabindex="0" role="button" aria-label="${t('Unwrap the present', 'Išpakuoti dovaną')}"><g class="bounce">${rect(660, 560, 280, 210, 12, 'url(#red)', st(6))}${rect(640, 510, 320, 70, 12, '#db4a50', st(6))}${rect(776, 510, 48, 260, 0, '#ffe39a', st(4))}${path('M800 510 q-100 -90 -112 -20 q6 40 112 20 q100 -90 112 -20 q-6 40 -112 20', '#ffe39a', st(5))}</g></g>`, 'preserveAspectRatio="xMidYMid slice"')}
    <div class="end" id="endText"><h1>${t('Operation complete', 'Operacija baigta')}</h1><p>${t(`Santa has left, more or less on time. He asked me to give you this, ${P.name}.`, `Kalėdų Senelis išvyko beveik laiku. Paprašė tau tai perduoti, ${P.name}.`)}<br>${t('Click the present.', 'Spustelėk dovaną.')}</p></div>`;
  Sound.play('ho'); setTimeout(() => Sound.play('bell'), 900);
  const unwrap = () => {
    Sound.play('right'); const r = rating(), used = Object.values(S.hints).reduce((a, n) => a + n, 0), place = both(P.presentPlace);
    b.insertAdjacentHTML('beforeend', `<div class="letterWrap"><div class="letter"><div class="pics">${P.photos.map((p) => `<img src="${esc(p.file)}" alt="">`).join('')}</div><p class="msg">${esc(P.message)}</p>${place ? `<p class="place">${esc(place)}</p>` : ''}
      <div class="stats"><div><b>${clock(S.ms)}</b>${t('time', 'laikas')}</div><div><b>${used}</b>${t('help cards', 'pagalbos kortelės')}</div><div><b class="stars">${'★'.repeat(r)}<i>${'★'.repeat(5 - r)}</i></b>${t('rating', 'įvertinimas')}</div></div>
      <button class="btn plain" id="look">${t('Back to the hospital', 'Atgal į ligoninę')}</button> <button class="btn plain" id="again2">${t('Start again', 'Pradėti iš naujo')}</button></div></div>`);
    save(); $('look').onclick = () => { b.hidden = true; redraw(); };
    $('again2').onclick = (e) => { if (e.target.dataset.sure) restart(); else { e.target.dataset.sure = 1; e.target.textContent = t('Sure? This erases your progress.', 'Tikrai? Viskas, ką padarei, dings.'); } };
  };
  $('gift').onclick = unwrap; $('gift').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') unwrap(); };
  save(); return unwrap;
}

/* ---------- input ---------- */
function clicked(e) {
  if (e.defaultPrevented) return;
  const inView = !!e.target.closest('#view svg'), hs1 = e.target.closest('[data-id]'), id = hs1?.dataset.id;
  if (e.target.id === 'view') return closeView();
  if (hand && hand !== 'uv' && (inView || (id && !open))) return useItem(hand, id, inView);
  if (!id) { if (hand && !inView && !e.target.closest('#side')) hold(null); return; }
  if (inView) VIEWS[open.id].on?.[id]?.(); else if (!open) { Sound.play('click'); ROOMS[S.room].on[id]?.(); }
}
$('stage').addEventListener('click', clicked);
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'TEXTAREA') return;
  if (panel === 'wheel' && /^[0-9]$/.test(e.key)) { if (wheelShape && !solved(wheelShape)) { const i = slot > 2 ? 0 : slot; setDigit(i, +e.key, i + 1); } return; }
  if (panel === 'wheel' && (e.key === 'Backspace' || e.key === 'Delete')) { if (wheelShape && !solved(wheelShape)) { const i = slot > 2 || digits[slot] === null ? Math.max(0, slot - 1) : slot; setDigit(i, null, i); } return; }
  if (panel === 'wheel' && e.key === 'Enter' && !e.target.closest('[data-dig],[data-shape],button')) return tryCode();
  if (e.key === 'Escape') { if (panel) closePanel(); else if (hand) hold(null); else if (open) closeView(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('g[role=button]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); }
});
let drag = null;
$('bag').addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-item]'); if (!b) return; e.preventDefault(); drag = { item: b.dataset.item, x: e.clientX, y: e.clientY, was: hand, moved: false }; });
document.addEventListener('pointermove', (e) => {
  $('ghost').style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  if (drag && !drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 9) { drag.moved = true; hold(drag.item); }
  if (drag?.moved && drag.item === 'uv' && open) document.querySelector('#view svg').dispatchEvent(new PointerEvent('pointermove', { clientX: e.clientX, clientY: e.clientY }));
});
document.addEventListener('pointerup', (e) => {
  if (!drag) return; const d = drag; drag = null; const el = document.elementFromPoint(e.clientX, e.clientY), other = el?.closest('[data-item]')?.dataset.item;
  if (!d.moved) { // a click: first take it in the hand, the second time look at it
    if (d.was && d.was !== d.item && combine(d.was, d.item)) return;
    if (d.was === d.item) { hold(null); return lookAt(d.item); }
    Sound.play('click'); return hold(d.item);
  }
  if (other && other !== d.item) { if (!combine(d.item, other)) hold(null); return; }
  if (d.item === 'uv') return;
  const inView = !!el?.closest('#view svg'), id = el?.closest('[data-id]')?.dataset.id;
  if (inView || (id && !open)) useItem(d.item, id, inView);
  hold(null);
});
function combine(a, b) { if ([a, b].sort().join() !== 'halfA,halfB') return false; drop('halfA'); drop('halfB'); take('strip', true); Sound.play('take'); hold(null); say(t('The two halves fit.', 'Abi pusės sutampa.')); view('strip'); return true; }
function lookAt(k) { if (k.startsWith('b_')) view('bauble', k.slice(2)); else if (['halfA', 'halfB', 'strip'].includes(k)) view(k); else view('item', k); }

$('wheelBtn').onclick = () => { Sound.play('click'); wheel(); };
$('noteBtn').onclick = () => { Sound.play('paper'); showPanel('notebook'); };
$('helpBtn').onclick = () => { Sound.play('click'); showPanel('help'); };
$('menuBtn').onclick = () => { Sound.play('click'); showPanel('menu'); };
$('lang').onclick = () => { switchLang(); $('say').hidden = true; redraw(); drawPanel(); };
$('mute').onclick = () => { Sound.mute(!Sound.muted); drawSide(); };
$('full').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); };
$('say').onclick = () => { $('say').hidden = true; };
$('panel').onclick = (e) => { if (e.target.id === 'panel') closePanel(); };

let tick = Date.now();
setInterval(() => {
  const now = Date.now(), d = now - tick; tick = now;
  if (S.started && !S.finished && !document.hidden && $('cover').hidden) { S.ms += Math.min(d, 2000); $('time').textContent = clock(S.ms); if (Math.floor(S.ms / 5000) !== Math.floor((S.ms - d) / 5000)) save(); }
  if (panel === 'wheel' && $('tryCode') && ($('tryCode').disabled || S.jam > now)) { const s = $('wheelSay').textContent; drawPanel(); $('wheelSay').textContent = $('tryCode')?.disabled ? s : ''; }
}, 1000);
for (const e of ['beforeunload', 'pagehide']) window.addEventListener(e, save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else if (wiped) location.reload(); });
// The game is open in two windows: the one in use saves, the other stops saving and catches up when it is used again.
window.addEventListener('storage', (e) => { if ((e.key === SAVE || e.key === null) && !document.hasFocus()) wiped = true; });
window.addEventListener('focus', () => { if (wiped) location.reload(); });
// After a refresh the game goes on without the start button, so the sound starts with the first click.
document.addEventListener('pointerdown', () => { if (here) Sound.start(); });

/* ---------- a refresh: go on in the same place ---------- */
let here = false; // true once the game is being played in this window
function playing() { here = true; try { sessionStorage.setItem(SAVE, '1'); } catch { /* fine */ } }
function whereNow() { return here ? { open, panel, shape: wheelShape, help: helpShape, hand, end: S.finished && !$('cover').hidden, letter: !!document.querySelector('.letterWrap') } : S.at; }
function comeBack(end) {
  const at = S.at || {}; playing(); $('cover').hidden = true;
  try {
    open = at.open && Object.hasOwn(VIEWS, at.open.id) ? { id: at.open.id, arg: at.open.arg ?? undefined } : null; hand = has(at.hand) ? at.hand : null; helpShape = at.help || null;
    if (S.seen.includes(at.shape)) setWheel(at.shape);
    redraw(); if (['wheel', 'notebook', 'help', 'menu'].includes(at.panel)) showPanel(at.panel);
  } catch { open = hand = null; closePanel(); redraw(); }
  if (S.finished && (end || at.end)) { const unwrap = finale(); if (at.letter && at.end) unwrap(); }
}
function repair() { // leaves out anything in the save that the game does not know
  const only = (l, ok) => [...new Set(l)].filter(ok), was = fresh();
  if (!Object.hasOwn(ROOMS, S.room)) S.room = was.room;
  S.items = only(S.items, (k) => Object.hasOwn(ITEM, k)); S.docs = only(S.docs, (k) => Object.hasOwn(VIEWS, k)); S.seen = only(S.seen, (k) => SHAPES.includes(k)); S.solved = only(S.solved, (k) => SHAPES.includes(k));
  if (S.dials.length !== 3 || S.dials.some((n) => !(n >= 0 && n <= 9))) S.dials = was.dials;
}

S.jam = Math.min(S.jam, Date.now() + 15000); // in case the computer's clock was changed
$('defs').innerHTML = `<svg width="0" height="0" style="position:absolute">${DEFS}</svg>`;
repair(); let again = false; try { again = sessionStorage.getItem(SAVE) === '1'; } catch { /* fine */ }
if (S.started && again) comeBack(false); else { redraw(); startScreen(); }
