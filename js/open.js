'use strict';
/* The online version: the photos, the name and the message are locked. The key is in the part of the link after the #. */
(() => {
  const V = new URL(document.currentScript.src).search; // the version, so that a browser never mixes old and new files
  const KEEP = 'operation-christmas-key', bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const saved = () => { try { return localStorage.getItem(KEEP); } catch { return null; } };
  async function unlock(k) {
    const key = await crypto.subtle.importKey('raw', bytes(k.replace(/-/g, '+').replace(/_/g, '/') + '=='), 'AES-GCM', false, ['decrypt']);
    const all = bytes(window.SEALED), open = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12));
    return JSON.parse(new TextDecoder().decode(open));
  }
  function ask() {
    const b = document.getElementById('cover');
    b.innerHTML = `<div class="story"><h2>🎁</h2><p>This present needs the whole link, with everything after the # sign. Ask the person who sent it.</p></div>`;
  }
  async function start() {
    let personal = null, used = null;
    for (const k of [location.hash.slice(1), saved()]) { if (!k || personal) continue; try { personal = await unlock(k); used = k; } catch { /* a wrong key: try the next */ } }
    if (!personal) return ask();
    try { localStorage.setItem(KEEP, used); } catch { /* private mode */ }
    window.PERSONAL = personal; window.SEALED = null;
    for (const f of ['core', 'art', 'rooms', 'views', 'help', 'game']) { const s = document.createElement('script'); s.src = `js/${f}.js${V}`; s.async = false; document.body.append(s); }
  }
  window.addEventListener('hashchange', () => { if (!window.PERSONAL) start(); });
  start();
})();
