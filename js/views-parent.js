/* ABC Star — parent screens (Arabic, gated), overlays, all actions */
'use strict';

const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function showOverlay(html) {
  const o = $('#overlay');
  o.innerHTML = '<div class="sheet">' + html + '</div>';
  o.hidden = false;
  o.onclick = function (e) { if (e.target === o) hideOverlay(); };
}
function hideOverlay() { const o = $('#overlay'); o.hidden = true; o.innerHTML = ''; }

/* ---------------- parent gate ---------------- */
const GATE = { a: 0, b: 0, val: '', tries: 0, open: false };
function newGate() {
  GATE.a = 3 + Math.floor(Math.random() * 5);
  GATE.b = 2 + Math.floor(Math.random() * 4);
  GATE.val = ''; GATE.tries = 0;
}

VIEWS.gate = function () {
  if (!GATE.a) newGate();
  return '<div class="screen"><div class="appbar">'
    + '<button class="iconbtn" data-act="home" aria-label="رجوع">' + ICON.next + '</button>'
    + '<div><div class="appbar-title">إعدادات الأهل</div><div class="appbar-sub">للأهل فقط</div></div></div>'
    + '<div class="card gatecard">'
    + '<div class="lock">🔒</div>'
    + '<h2>قبل ما تدخل</h2>'
    + '<div class="hint">اكتب ناتج الجمع ده عشان تتأكد إنك من الأهل مش الطفل</div>'
    + '<div class="q">' + GATE.a + ' + ' + GATE.b + ' = <span style="color:#5B3BE0">' + (GATE.val || '?') + '</span></div>'
    + '<div class="gate-err" id="gateErr"></div>'
    + '<div class="keypad">'
    + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) {
      return '<button class="key" data-act="gateKey" data-k="' + n + '">' + n + '</button>';
    }).join('')
    + '<button class="key del" data-act="gateKey" data-k="del">⌫</button>'
    + '<button class="key" data-act="gateKey" data-k="0">0</button>'
    + '<button class="key ok" data-act="gateKey" data-k="ok">✓</button>'
    + '</div></div></div>';
};
VIEWS.gate.rtl = true;

/* ---------------- parent settings ---------------- */
function voiceList() {
  const list = Speech.list();
  if (!list.length) {
    return '<div class="warn">مفيش صوت إنجليزي متاح على الجهاز ده دلوقتي. التطبيق هيشتغل بالصوت الافتراضي بتاع الموبايل. لو مفيش صوت خالص، جرّب تفتح التطبيق من الأيقونة على الشاشة الرئيسية، أو نزّل صوت إنجليزي من إعدادات الموبايل.</div>';
  }
  return list.map(function (v) {
    const sel = v.voiceURI === (Speech.list().filter(function (x) { return x.name === Speech.name(); })[0] || {}).voiceURI;
    return '<button class="voicebtn' + (sel ? ' sel' : '') + '" data-act="setVoice" data-uri="' + esc(v.voiceURI) + '">'
      + '<span class="vn">' + esc(v.name) + '</span><span class="vl">' + esc(v.lang) + (v.localService ? '' : ' · online') + '</span></button>';
  }).join('');
}

VIEWS.settings = function () {
  if (!GATE.open) { nav('gate'); return ''; }
  const rates = [[0.7, 'بطيء'], [0.85, 'عادي'], [1, 'أسرع']];
  const mins = [5, 10, 15, 20];
  const steps = isIOS
    ? 'آيفون: افتح اللينك في <b>Safari</b>، دوس على زر المشاركة <b>⬆️</b>، اختار <b>إضافة إلى الشاشة الرئيسية</b>، وبعدها افتح التطبيق من الأيقونة.'
    : 'أندرويد: افتح اللينك في <b>Chrome</b>، من القائمة اللي فوق اختار <b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b>.';
  return '<div class="screen"><div class="appbar">'
    + '<button class="iconbtn" data-act="home" aria-label="رجوع">' + ICON.next + '</button>'
    + '<div><div class="appbar-title">إعدادات الأهل</div><div class="appbar-sub">الصوت · المدة · البيانات</div></div></div>'

    + '<div class="section-h">الصوت</div>'
    + '<div class="srow" style="flex-direction:column;align-items:stretch;gap:2px">'
    + '<div style="display:flex;align-items:center;gap:10px"><span class="ico">🔊</span><div class="txt"><div class="t1">صوت الكلام الإنجليزي</div>'
    + '<div class="t2">' + (Speech.name() ? 'المستخدم دلوقتي: ' + esc(Speech.name()) + ' (' + esc(Speech.lang()) + ')' : 'الصوت الافتراضي بتاع الموبايل') + '</div></div></div>'
    + voiceList()
    + '<button class="smallbtn" data-act="testVoice" style="margin-top:10px;align-self:flex-start">جرّب الصوت: A · ah · Apple</button>'
    + '</div>'

    + '<div class="srow"><span class="ico">🐢</span><div class="txt"><div class="t1">سرعة الكلام</div>'
    + '<div class="t2">بطيء أوضح للطفل في الأول</div></div>'
    + '<div class="pills three">' + rates.map(function (r) {
      return '<button class="pill' + (Math.abs(S.rate - r[0]) < 0.01 ? ' sel' : '') + '" data-act="rate" data-r="' + r[0] + '">' + r[1] + '</button>';
    }).join('') + '</div></div>'

    + '<div class="srow"><span class="ico">🔔</span><div class="txt"><div class="t1">المؤثرات الصوتية</div>'
    + '<div class="t2">نغمة صح وغلط وتشجيع</div></div>'
    + '<button class="switch' + (S.sfx ? ' on' : '') + '" data-act="toggle" data-key="sfx" aria-label="المؤثرات"></button></div>'

    + '<div class="section-h">وقت اللعب</div>'
    + '<div class="srow"><span class="ico">⏱️</span><div class="txt"><div class="t1">مدة الجلسة الافتراضية</div>'
    + '<div class="t2">التطبيق بيقفل بهدوء مش فجأة</div></div>'
    + '<div class="pills four">' + mins.map(function (m) {
      return '<button class="pill' + (S.sessionMin === m ? ' sel' : '') + '" data-act="setMinDefault" data-m="' + m + '">' + m + '</button>';
    }).join('') + '</div></div>'

    + '<div class="section-h">التقدّم</div>'
    + '<div class="srow"><span class="ico">⭐</span><div class="txt"><div class="t1">النجوم</div>'
    + '<div class="t2 mono">' + S.stars + ' نجمة · ' + S.correct + ' إجابة صح</div></div>'
    + '<button class="smallbtn danger" data-act="resetStars">تصفير</button></div>'
    + '<div class="srow"><span class="ico">🎁</span><div class="txt"><div class="t1">الملصقات</div>'
    + '<div class="t2 mono">' + S.stickers.length + ' من ' + STICKERS.length + ' · الحروف: ' + S.done.length + ' من 26</div></div>'
    + '<button class="smallbtn danger" data-act="resetStickers">تصفير</button></div>'

    + '<div class="section-h">التطبيق</div>'
    + '<div class="srow"><span class="ico">📲</span><div class="txt"><div class="t1">تثبيت على الموبايل</div>'
    + '<div class="t2">' + steps + '</div></div></div>'
    + '<div class="srow"><span class="ico">ℹ️</span><div class="txt"><div class="t1">عن التطبيق</div>'
    + '<div class="t2">Study Time · الإصدار 1.0 · شغال أوفلاين · البيانات محفوظة على الموبايل بس</div></div></div>'
    + '<div class="srow"><span class="ico">🗑️</span><div class="txt"><div class="t1">مسح كل البيانات</div>'
    + '<div class="t2">يرجّع التطبيق زي أول مرة</div></div>'
    + '<button class="smallbtn danger" data-act="resetAll">مسح</button></div>'
    + '</div>';
};
VIEWS.settings.rtl = true;

/* ---------------- time-up overlay (gentle) ---------------- */
VIEWS.timeup = function () {
  showOverlay('<div class="big-emoji">' + MASCOT.replace('class="mascot"', 'style="width:86px;height:86px"') + '</div>'
    + '<h2>Time\'s up!</h2>'
    + '<p>You did great today. Your stars are safe.</p>'
    + '<div class="starsline">★ ' + S.stars + ' stars</div>'
    + '<div class="row" style="margin-top:16px">'
    + '<button class="btn" data-act="timeupKeep">Keep playing</button>'
    + '<button class="btn primary" data-act="timeupDone">Done</button>'
    + '</div>');
};

/* ---------------- actions ---------------- */
ACTIONS.home = function () { hideOverlay(); nav('home'); };
ACTIONS.letters = function () { nav('letters'); };
ACTIONS.letter = function (el) { nav('letter', { i: +el.dataset.i }); };
ACTIONS.letterPrev = function () { if (V.p.i > 0) nav('letter', { i: V.p.i - 1 }); };
ACTIONS.letterNext = function () { if (V.p.i < LETTERS.length - 1) nav('letter', { i: V.p.i + 1 }); };

ACTIONS.say = function (el) {
  const L = LETTERS[V.p.i]; if (!L) return;
  Sfx.tap();
  const k = el.dataset.k;
  const text = k === 'name' ? L.l.toUpperCase() : (k === 'sound' ? L.sound : L.word);
  Speech.say(text);
};

ACTIONS.quiz = function () { Sfx.tap(); startQuiz(); nav('quiz'); };
ACTIONS.repeatQ = function () { Sfx.tap(); if (curQ()) Speech.say(curQ().say); };

ACTIONS.opt = function (el) {
  if (Q.locked) return;
  const q = curQ(); if (!q) return;
  const idx = +el.dataset.i;
  const o = q.opts[idx];
  if (!o) return;
  if (o.ok) {
    Q.locked = true;
    el.classList.add('correct');
    Sfx.correct(); confetti(30);
    S.stars++; S.correct++;
    const got = S.correct % 4 === 0 && S.stickers.length < STICKERS.length;
    if (got) { S.stickers.push(S.stickers.length); }
    save();
    const msg = pick(PRAISE);
    fb(msg, false);
    Speech.say(msg);
    if (got) setTimeout(function () { Sfx.sticker(); }, 900);
    setTimeout(nextQuestion, 1750);
  } else {
    el.classList.add('wrong');
    Q.wrong++;
    Sfx.wrong();
    if (Q.wrong >= 2) {
      Q.locked = true;
      const good = $$('.opt').filter(function (n) { return q.opts[+n.dataset.i].ok; })[0];
      if (good) good.classList.add('reveal');
      fb('This one!', false);
      Speech.say('This one. ' + (q.opts.filter(function (x) { return x.ok; })[0].say || ''));
      setTimeout(nextQuestion, 2700);
    } else {
      const n = pick(NUDGE);
      fb(n, true);
      Speech.say(n);
    }
  }
};

ACTIONS.read = function () { Sfx.tap(); nav('read'); };
ACTIONS.sentence = function (el) { nav('sentence', { i: +el.dataset.i }); };
ACTIONS.sentPrev = function () { if (V.p.i > 0) nav('sentence', { i: V.p.i - 1 }); };
ACTIONS.sentNext = function () { if (V.p.i < SENTENCES.length - 1) nav('sentence', { i: V.p.i + 1 }); };
ACTIONS.word = function (el) {
  Sfx.tap();
  Speech.say(el.dataset.w);
};
ACTIONS.readAll = function () {
  const s = SENTENCES[V.p.i]; if (!s) return;
  Sfx.tap();
  Speech.say(s.text.replace(/[.,!?]/g, ''), { rate: Math.max(0.6, S.rate - 0.12) });
};

ACTIONS.play = function () { Sfx.tap(); hideOverlay(); nav('play'); };
ACTIONS.setMin = function (el) { S.sessionMin = +el.dataset.m; save(); Sfx.tap(); render(); };
ACTIONS.startTimer = function () {
  S.sessionEndsAt = Date.now() + S.sessionMin * 60000; save();
  Sfx.star(); Speech.say('Let\'s play! ' + S.sessionMin + ' minutes.');
  render();
};
ACTIONS.stopTimer = function () { S.sessionEndsAt = 0; save(); render(); };

ACTIONS.timeupKeep = function () { hideOverlay(); S.sessionEndsAt = Date.now() + 5 * 60000; save(); nav('home'); };
ACTIONS.timeupDone = function () { hideOverlay(); nav('home'); };

/* parent */
ACTIONS.gate = function () { Sfx.tap(); Speech.stop(); newGate(); nav('gate'); };
ACTIONS.gateKey = function (el) {
  const k = el.dataset.k;
  const err = $('#gateErr');
  if (k === 'del') { GATE.val = GATE.val.slice(0, -1); }
  else if (k === 'ok') {
    if (+GATE.val === GATE.a + GATE.b) {
      GATE.open = true;
      nav('settings');
      return;
    }
    GATE.tries++;
    GATE.val = '';
    if (err) err.textContent = GATE.tries >= 3 ? 'جرّب تاني، السؤال اتغيّر' : 'مش صح، جرّب تاني';
    if (GATE.tries >= 3) newGate();
  } else if (GATE.val.length < 3) {
    GATE.val += k;
  }
  render();
};
ACTIONS.toggle = function (el) {
  const k = el.dataset.key;
  S[k] = !S[k]; save();
  Sfx.tap();
  render();
};
ACTIONS.setVoice = function (el) { Speech.set(el.dataset.uri); Sfx.tap(); render(); };
ACTIONS.testVoice = function () {
  Speech.say('A'); setTimeout(function () { Speech.say('ah'); }, 900);
  setTimeout(function () { Speech.say('Apple'); }, 1700);
};
ACTIONS.rate = function (el) { S.rate = +el.dataset.r; save(); Sfx.tap(); render(); Speech.say('Hello! Let us learn English.'); };
ACTIONS.setMinDefault = function (el) { S.sessionMin = +el.dataset.m; save(); Sfx.tap(); render(); };
ACTIONS.resetStars = function () { S.stars = 0; S.correct = 0; save(); render(); };
ACTIONS.resetStickers = function () { S.stickers = []; S.done = []; save(); render(); };
ACTIONS.resetAll = function () {
  showOverlay('<h2>مسح كل البيانات؟</h2><p>هيتمسح النجوم والملصقات والحروف والإعدادات.</p>'
    + '<div class="row"><button class="btn" data-act="closeOverlay">إلغاء</button>'
    + '<button class="btn primary" data-act="confirmReset">مسح</button></div>');
};
ACTIONS.closeOverlay = function () { hideOverlay(); };
ACTIONS.confirmReset = function () {
  S = Object.assign({}, DEF); save();
  hideOverlay(); GATE.open = false;
  nav('home');
};

/* ---------------- boot ---------------- */
document.addEventListener('abc:voices', function () {
  if (V.name === 'settings') render();
});
nav('home');
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
