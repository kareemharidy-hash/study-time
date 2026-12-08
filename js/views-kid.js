/* ABC Star — child screens: home, letters, quiz, read, play */
'use strict';

const MASCOT = '<svg class="mascot" viewBox="0 0 120 120" aria-hidden="true">'
  + '<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD84D"/><stop offset="1" stop-color="#FFA51F"/></linearGradient></defs>'
  + '<path d="M60 6l15.6 33.4 36.4 4-26.8 24.9 7 35.9L60 86.6 27.8 104.2l7-35.9L8 43.4l36.4-4z" fill="url(#mg)" stroke="#F08A00" stroke-width="2.4" stroke-linejoin="round"/>'
  + '<circle cx="48" cy="55" r="5.6" fill="#3A2A12"/><circle cx="72" cy="55" r="5.6" fill="#3A2A12"/>'
  + '<path d="M50 68c4 5.2 16 5.2 20 0" stroke="#3A2A12" stroke-width="4.6" fill="none" stroke-linecap="round"/>'
  + '<circle cx="35" cy="67" r="5.4" fill="#FF8FA3" opacity=".5"/><circle cx="85" cy="67" r="5.4" fill="#FF8FA3" opacity=".5"/>'
  + '</svg>';

function starsChip() {
  return '<button class="chip" data-act="play"><span class="star">★</span><span>' + S.stars + '</span></button>';
}
function timerChip() {
  if (!S.sessionEndsAt) return '';
  return '<span class="chip timer live" id="timerChip">' + fmt(secsLeft()) + '</span>';
}
function bar(title, sub, backAct) {
  return '<div class="appbar">'
    + '<button class="iconbtn" data-act="' + (backAct || 'home') + '" aria-label="Back">' + ICON.back + '</button>'
    + '<div><div class="appbar-title">' + title + '</div>' + (sub ? '<div class="appbar-sub">' + sub + '</div>' : '') + '</div>'
    + '<div class="grow"></div>' + timerChip() + starsChip()
    + '<button class="iconbtn ghost" data-act="gate" aria-label="Parents">' + ICON.gear + '</button>'
    + '</div>';
}

/* ---------------- home ---------------- */
VIEWS.home = function () {
  const doneCount = S.done.length;
  return '<div class="screen">'
    + '<div class="appbar"><div class="grow"></div>' + timerChip() + starsChip()
    + '<button class="iconbtn ghost" data-act="gate" aria-label="Parents">' + ICON.gear + '</button></div>'
    + '<div class="hero">' + MASCOT + '<div><h1>Study Time</h1><p>Let\'s learn English!</p></div></div>'
    + '<div class="tiles">'
    + '<button class="tile abc" data-act="letters"><span class="ico">🔤</span><span class="lbl">ABC</span><span class="hint">Letters &amp; sounds</span></button>'
    + '<button class="tile quiz" data-act="quiz"><span class="ico">🧠</span><span class="lbl">Quiz</span><span class="hint">Answer questions</span></button>'
    + '<button class="tile read" data-act="read"><span class="ico">📖</span><span class="lbl">Read</span><span class="hint">Short sentences</span></button>'
    + '<button class="tile play" data-act="play"><span class="ico">⏱️</span><span class="lbl">Play time</span><span class="hint">Timer &amp; stickers</span>'
    + (S.stickers.length ? '<span class="badge">' + S.stickers.length + '</span>' : '') + '</button>'
    + '</div>'
    + '<button class="strip" data-act="play"><span class="em">🎁</span>'
    + '<span><span class="t1">Sticker book</span><br><span class="t2">' + S.stickers.length + ' of ' + STICKERS.length + ' stickers &middot; ' + doneCount + ' of 26 letters</span></span>'
    + '<span class="go">›</span></button>'
    + '</div>';
};

/* ---------------- letters ---------------- */
VIEWS.letters = function () {
  const tiles = LETTERS.map(function (L, i) {
    return '<button class="ltile' + (S.done.indexOf(L.l) >= 0 ? ' done' : '') + '" data-act="letter" data-i="' + i + '">'
      + '<span class="L">' + L.l + '<span style="color:#7C5CFF">' + L.l.toLowerCase() + '</span></span>'
      + '<span class="e">' + L.emoji + '</span></button>';
  }).join('');
  return '<div class="screen">' + bar('ABC', 'Tap a letter', 'home') + '<div class="letters">' + tiles + '</div></div>';
};

VIEWS.letter = function (p) {
  const L = LETTERS[p.i];
  return '<div class="screen">'
    + '<div class="appbar"><button class="iconbtn" data-act="letters" aria-label="Back">' + ICON.back + '</button>'
    + '<div><div class="appbar-title">' + L.l + ' ' + L.l.toLowerCase() + '</div><div class="appbar-sub">Listen &amp; say it</div></div>'
    + '<div class="grow"></div>' + starsChip() + '<button class="iconbtn ghost" data-act="gate" aria-label="Parents">' + ICON.gear + '</button></div>'
    + '<div class="card bigcard"><div class="emoji">' + L.emoji + '</div>'
    + '<div class="pair">' + L.l + '<span class="low">' + L.l.toLowerCase() + '</span></div>'
    + '<div class="word">' + L.word + '</div>'
    + (L.note ? '<div class="note">' + L.note + '</div>' : '') + '</div>'
    + '<div class="sayrow">'
    + sayBtn('name', L.l, 'Name', 'name')
    + sayBtn('sound', L.sound, 'Sound', 'sound')
    + sayBtn('word', L.word, 'Word', 'word')
    + '</div>'
    + '<div class="navrow">'
    + '<button class="round" data-act="letterPrev"' + (p.i === 0 ? ' disabled' : '') + ' aria-label="Previous">' + ICON.back + '</button>'
    + '<button class="btn-done" data-act="letters">Done</button>'
    + '<button class="round" data-act="letterNext"' + (p.i === LETTERS.length - 1 ? ' disabled' : '') + ' aria-label="Next">' + ICON.next + '</button>'
    + '</div></div>';
};
function sayBtn(kind, main, cap, k) {
  return '<button class="saybtn ' + kind + '" data-act="say" data-k="' + k + '">'
    + '<span class="sp">' + ICON.spk + '</span>'
    + '<span class="txt"><span class="main">' + esc(main) + '</span><span class="cap">' + cap + '</span></span></button>';
}
VIEWS.letter.after = function (p) {
  const L = LETTERS[p.i];
  if (S.done.indexOf(L.l) < 0) { S.done.push(L.l); save(); }
  let live = true;
  (async function () {
    await new Promise(r => setTimeout(r, 320)); if (!live) return;
    await Speech.say(L.l.toUpperCase()); if (!live) return;
    await new Promise(r => setTimeout(r, 180)); if (!live) return;
    await Speech.say(L.sound); if (!live) return;
    await new Promise(r => setTimeout(r, 200)); if (!live) return;
    await Speech.say(L.word);
  })();
};

/* ---------------- quiz ---------------- */
const Q = { list: [], i: 0, wrong: 0, locked: false };
function startQuiz() {
  Q.list = shuffle(QUESTIONS.slice()).slice(0, 8).map(function (q) {
    const c = Object.assign({}, q);
    c.opts = shuffle(q.opts.slice());
    return c;
  });
  Q.i = 0; Q.wrong = 0; Q.locked = false;
}
function curQ() { return Q.list[Q.i]; }

VIEWS.quiz = function () {
  if (!Q.list.length) startQuiz();
  const q = curQ();
  if (!q) { startQuiz(); }
  const qq = curQ();
  const dots = Q.list.map(function (_, i) {
    return '<i class="' + (i < Q.i ? 'ok' : (i === Q.i ? 'on' : '')) + '"></i>';
  }).join('');
  let display = '';
  if (qq.kind === 'count') {
    let row = '';
    for (let i = 0; i < qq.n; i++) row += '<span>' + qq.emoji + '</span>';
    display = '<div class="countrow">' + row + '</div>';
  } else if (qq.emoji) {
    display = '<div class="qemoji">' + qq.emoji + '</div>';
  }
  const opts = qq.opts.map(function (o, i) {
    let inner = '';
    if (o.hex) inner = '<span class="swatch" style="background:' + o.hex + '"></span>';
    else if (o.shape) inner = shapeSVG(o.shape);
    else if (o.emoji) inner = '<span class="oem">' + o.emoji + '</span>';
    else inner = '<span class="otx">' + esc(o.text || '') + '</span>';
    return '<button class="opt" data-act="opt" data-i="' + i + '">' + inner + '</button>';
  }).join('');
  return '<div class="screen">'
    + '<div class="appbar"><button class="iconbtn" data-act="home" aria-label="Home">' + ICON.back + '</button>'
    + '<div><div class="appbar-title">Quiz</div><div class="appbar-sub">Question ' + (Q.i + 1) + ' of ' + Q.list.length + '</div></div>'
    + '<div class="grow"></div>' + starsChip() + '<button class="iconbtn ghost" data-act="gate" aria-label="Parents">' + ICON.gear + '</button></div>'
    + '<div class="qdots">' + dots + '</div>'
    + '<div class="qwrap">'
    + '<div class="qcard"><div class="qtext">' + esc(qq.say) + '</div>' + display
    + '<button class="listen" data-act="repeatQ">' + ICON.spk + ' Listen again</button></div>'
    + '<div class="opts ' + (qq.opts.length === 2 ? 'c2' : 'c3') + '">' + opts + '</div>'
    + '<div class="feedback" id="fb"></div>'
    + '</div></div>';
};
VIEWS.quiz.after = function () {
  setTimeout(function () { if (V.name === 'quiz' && curQ()) Speech.say(curQ().say); }, 420);
};
function shapeSVG(kind) {
  const c = { circle: '#2E9BFF', square: '#17B978', triangle: '#FFA51F' }[kind] || '#7C5CFF';
  if (kind === 'circle') return '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="' + c + '"/></svg>';
  if (kind === 'square') return '<svg viewBox="0 0 60 60"><rect x="5" y="5" width="50" height="50" rx="7" fill="' + c + '"/></svg>';
  return '<svg viewBox="0 0 60 60"><path d="M30 6l26 48H4z" fill="' + c + '" stroke="' + c + '" stroke-width="4" stroke-linejoin="round"/></svg>';
}
function fb(msg, bad) {
  const el = $('#fb'); if (!el) return;
  el.textContent = msg;
  el.classList.add('on');
  el.classList.toggle('bad', !!bad);
}
function nextQuestion() {
  Q.wrong = 0; Q.locked = false;
  if (Q.i + 1 >= Q.list.length) { Q.list = []; nav('quizDone'); }
  else { Q.i++; render(); }
}

VIEWS.quizDone = function () {
  return '<div class="screen"><div class="appbar"><div class="grow"></div>' + starsChip() + '</div>'
    + '<div class="card bigcard" style="margin-top:8px">'
    + '<div class="emoji">🏆</div>'
    + '<div class="word" style="font-size:26px">You did it!</div>'
    + '<div class="ar" style="font-family:Baloo,sans-serif;direction:ltr;color:#6E6485;font-size:15px">8 questions finished</div>'
    + '<div class="starsline" style="margin-top:6px">★ ' + S.stars + ' stars</div>'
    + '</div>'
    + '<div class="sayrow" style="margin-top:auto">'
    + '<button class="readall" data-act="quiz">' + ICON.play + ' Play again</button>'
    + '<button class="btn" data-act="home">Home</button></div></div>';
};

/* ---------------- read ---------------- */
VIEWS.read = function () {
  const cards = SENTENCES.map(function (s, i) {
    return '<button class="rcard" data-act="sentence" data-i="' + i + '">'
      + '<span class="re">' + s.emoji + '</span>'
      + '<span><span class="rt">' + esc(s.text) + '</span></span>'
      + '<span class="go">›</span></button>';
  }).join('');
  return '<div class="screen">' + bar('Read', 'Tap a sentence', 'home') + '<div class="rlist">' + cards + '</div></div>';
};

VIEWS.sentence = function (p) {
  const s = SENTENCES[p.i];
  const words = s.text.split(' ');
  const chips = words.map(function (w) {
    return '<button class="wordchip" data-act="word" data-w="' + esc(w.replace(/[.,!?]/g, '')) + '">' + esc(w) + '</button>';
  }).join('');
  return '<div class="screen">'
    + '<div class="appbar"><button class="iconbtn" data-act="read" aria-label="Back">' + ICON.back + '</button>'
    + '<div><div class="appbar-title">Read</div><div class="appbar-sub">Tap a word, then read it all</div></div>'
    + '<div class="grow"></div>' + starsChip() + '<button class="iconbtn ghost" data-act="gate" aria-label="Parents">' + ICON.gear + '</button></div>'
    + '<div class="card fill" style="gap:16px"><div class="scene">' + s.emoji + '</div>'
    + '<div class="words">' + chips + '</div></div>'
    + '<div class="sayrow" style="margin-top:auto">'
    + '<button class="readall" data-act="readAll">' + ICON.spk + ' Read it</button>'
    + '<div class="navrow" style="padding-top:2px">'
    + '<button class="round" data-act="sentPrev"' + (p.i === 0 ? ' disabled' : '') + ' aria-label="Previous">' + ICON.back + '</button>'
    + '<button class="btn-done" data-act="read">All sentences</button>'
    + '<button class="round" data-act="sentNext"' + (p.i === SENTENCES.length - 1 ? ' disabled' : '') + ' aria-label="Next">' + ICON.next + '</button>'
    + '</div></div></div>';
};
VIEWS.sentence.after = function () {
  setTimeout(function () { if (V.name === 'sentence') ACTIONS.readAll(); }, 380);
};

/* ---------------- play: timer + stickers ---------------- */
VIEWS.play = function () {
  const mins = [5, 10, 15, 20];
  const left = secsLeft();
  const running = left > 0;
  const pills = mins.map(function (m) {
    return '<button class="pill' + (S.sessionMin === m ? ' sel' : '') + '" data-act="setMin" data-m="' + m + '">' + m + ' min</button>';
  }).join('');
  const stickers = STICKERS.map(function (st, i) {
    const got = S.stickers.indexOf(i) >= 0;
    return '<div class="st' + (got ? '' : ' locked') + '">' + (got ? st.e : '?') + '</div>';
  }).join('');
  return '<div class="screen">' + bar('Play time', 'Timer &amp; stickers', 'home')
    + '<div class="card">'
    + '<div class="timerface"><div class="timerlabel">' + (running ? 'Playing now' : 'Session timer') + '</div>'
    + '<div class="timerbig" id="timerBig">' + fmt(running ? left : S.sessionMin * 60) + '</div></div>'
    + '<div class="pills four">' + pills + '</div>'
    + '<button class="startbtn' + (running ? ' stop' : '') + '" data-act="' + (running ? 'stopTimer' : 'startTimer') + '">'
    + (running ? 'Stop' : 'Start playing') + '</button>'
    + '</div>'
    + '<div class="section-h">Sticker book &middot; ' + S.stickers.length + ' of ' + STICKERS.length + '</div>'
    + '<div class="stickers">' + stickers + '</div>'
    + '<button class="strip" data-act="home"><span class="em">★</span><span><span class="t1">' + S.stars + ' stars</span><br><span class="t2">Keep going to get more stickers</span></span></button>'
    + '</div>';
};
