/* ABC Star — core: state, storage, speech, sound, router */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
/* the free host floats a badge over the bottom edge: leave room for it */
if (/(^|\.)ship\.(place|page)$/.test(location.hostname)) document.body.classList.add('host-badge');
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const KEY = 'abcstar.v1';
const DEF = {
  stars: 0, stickers: [], done: [], hints: true, voiceURI: null, rate: 0.85,
  sfx: true, sessionMin: 10, correct: 0, sessionEndsAt: 0
};

function load() {
  try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch (e) { return Object.assign({}, DEF); }
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function fmt(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
}
function secsLeft() { return S.sessionEndsAt ? Math.max(0, Math.ceil((S.sessionEndsAt - Date.now()) / 1000)) : 0; }

/* ---------- speech (browser speech synthesis, English voice) ---------- */
const Speech = (function () {
  const synth = window.speechSynthesis || null;
  const PREF = ['samantha', 'google us english', 'aria', 'jenny', 'karen', 'daniel', 'serena', 'alex',
    'ava', 'allison', 'susan', 'moira', 'tessa', 'google uk english female', 'zira'];
  let en = [], chosen = null, seq = 0, unlocked = false;

  function refresh() {
    if (!synth) return;
    let all = [];
    try { all = synth.getVoices() || []; } catch (e) {}
    en = all.filter(v => String(v.lang || '').toLowerCase().indexOf('en') === 0);
    chosen = null;
    if (S.voiceURI) chosen = en.filter(v => v.voiceURI === S.voiceURI)[0] || null;
    if (!chosen) {
      for (let i = 0; i < PREF.length && !chosen; i++) {
        chosen = en.filter(v => v.name.toLowerCase().indexOf(PREF[i]) >= 0)[0] || null;
      }
    }
    if (!chosen) chosen = en.filter(v => /^en[-_]US/i.test(v.lang))[0] || en[0] || null;
    document.dispatchEvent(new CustomEvent('abc:voices'));
  }
  if (synth) {
    refresh();
    try { synth.addEventListener('voiceschanged', refresh); } catch (e) { synth.onvoiceschanged = refresh; }
  }

  function unlock() {
    if (unlocked || !synth) return;
    unlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (e) {}
  }

  function say(text, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      if (!synth || !text) return resolve(false);
      const my = ++seq;
      const busy = (function () { try { return synth.speaking || synth.pending; } catch (e) { return false; } })();
      try { synth.cancel(); } catch (e) {}
      const run = () => {
        if (my !== seq) return resolve(false);
        let u;
        try { u = new SpeechSynthesisUtterance(String(text)); } catch (e) { return resolve(false); }
        u.lang = (chosen && chosen.lang) || 'en-US';
        if (chosen) u.voice = chosen;
        u.rate = opts.rate || S.rate || 0.85;
        u.pitch = opts.pitch || 1.05;
        u.volume = 1;
        let done = false;
        const fin = ok => { if (!done) { done = true; resolve(ok); } };
        u.onend = () => fin(true);
        u.onerror = () => fin(false);
        setTimeout(() => fin(true), 12000);
        try { synth.speak(u); } catch (e) { fin(false); }
      };
      /* speak inside the tap when the engine is idle (iOS needs the gesture), else wait for the cancel */
      if (busy) setTimeout(run, 90); else run();
    });
  }

  return {
    ok: !!synth,
    list() { return en.slice(); },
    name() { return chosen ? chosen.name : ''; },
    lang() { return chosen ? chosen.lang : ''; },
    set(uri) { S.voiceURI = uri; save(); refresh(); },
    unlock, say,
    stop() { try { synth && synth.cancel(); } catch (e) {} },
    sayLetter(l, opts) { return say(l.toUpperCase(), opts); }
  };
})();

/* ---------- sound effects (WebAudio, no files) ---------- */
const Sfx = (function () {
  let ac = null;
  function ctx() {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    if (!ac) { try { ac = new C(); } catch (e) { return null; } }
    if (ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
    return ac;
  }
  function tone(f, at, dur, type, vol) {
    const a = ctx(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.value = f;
    const t0 = a.currentTime + at;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol || 0.16, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.06);
  }
  return {
    unlock() { ctx(); },
    tap() { if (S.sfx) tone(760, 0, 0.07, 'sine', 0.08); },
    correct() { if (S.sfx) [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.085, 0.28, 'sine', 0.14)); },
    wrong() { if (S.sfx) { tone(392, 0, 0.16, 'triangle', 0.10); tone(311.13, 0.15, 0.26, 'triangle', 0.09); } },
    star() { if (S.sfx) { tone(1046.5, 0, 0.12, 'sine', 0.11); tone(1568, 0.09, 0.18, 'sine', 0.09); } },
    sticker() { if (S.sfx) [659.25, 880, 1174.66].forEach((f, i) => tone(f, i * 0.1, 0.4, 'sine', 0.12)); },
    chime() { if (S.sfx) [783.99, 659.25, 523.25, 392].forEach((f, i) => tone(f, i * 0.3, 0.95, 'sine', 0.12)); }
  };
})();

/* ---------- confetti ---------- */
function confetti(n) {
  const box = $('#confetti'); if (!box) return;
  const colors = ['#FFB020', '#FF6B57', '#7C5CFF', '#2E9BFF', '#17B978', '#FF5C93'];
  n = n || 26;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    s.style.left = (Math.random() * 100) + '%';
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = (Math.random() * 0.3).toFixed(2) + 's';
    s.style.animationDuration = (1.15 + Math.random() * 0.8).toFixed(2) + 's';
    s.style.transform = 'rotate(' + Math.floor(Math.random() * 360) + 'deg)';
    box.appendChild(s);
    setTimeout(() => s.remove(), 2600);
  }
}

/* ---------- icons ---------- */
const ICON = {
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="3.1"/><path d="M12 3.4v2.1M12 18.5v2.1M4.6 12H2.5M21.5 12h-2.1M6.8 6.8L5.3 5.3M18.7 18.7l-1.5-1.5M17.2 6.8l1.5-1.5M5.3 18.7l1.5-1.5"/></svg>',
  spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.6h3.3L12 5.3v13.4L7.3 14.4H4z" fill="currentColor" stroke="none"/><path d="M15.4 9.2a4 4 0 010 5.6M17.9 6.6a7.6 7.6 0 010 10.8"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2l11 6.8-11 6.8z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3.4 2.1"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4.6" y="10.4" width="14.8" height="10" rx="2.6"/><path d="M8.4 10.4V7.9a3.6 3.6 0 017.2 0v2.5"/></svg>'
};

/* ---------- router ---------- */
const V = { name: 'home', p: {} };
const VIEWS = {};
function nav(name, p) {
  Speech.stop();
  V.name = name; V.p = p || {};
  render();
}
function render() {
  const view = VIEWS[V.name] || VIEWS.home;
  const app = $('#app');
  app.innerHTML = view(V.p);
  document.body.classList.toggle('rtl', !!view.rtl);
  window.scrollTo(0, 0);
  if (view.after) view.after(V.p);
}

/* timer tick */
setInterval(function () {
  if (!S.sessionEndsAt) return;
  const left = secsLeft();
  const chip = document.getElementById('timerChip');
  if (chip) { chip.textContent = fmt(left); chip.classList.toggle('live', left > 0); }
  const big = document.getElementById('timerBig');
  if (big) big.textContent = fmt(left);
  if (left <= 0) {
    S.sessionEndsAt = 0; save();
    Sfx.chime();
    Speech.say('Time is up! Great playing!');
    if (VIEWS.timeup) VIEWS.timeup();
  }
}, 1000);

/* iOS pauses synthesis when the app is backgrounded */
document.addEventListener('visibilitychange', function () {
  if (!document.hidden && window.speechSynthesis) { try { window.speechSynthesis.resume(); } catch (e) {} }
});

/* unlock audio + speech on the first touch */
['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
  document.addEventListener(ev, function () { Speech.unlock(); Sfx.unlock(); }, { once: true, passive: true });
});

/* generic delegated clicks */
document.addEventListener('click', function (e) {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.getAttribute('data-act');
  if (ACTIONS[act]) { e.preventDefault(); ACTIONS[act](el, e); }
});
const ACTIONS = {};
