"use strict";

/* ============================== 基础工具 ============================== */

const app = document.getElementById("main");
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const STORE_KEY = "lingohub.v1";

function defaultStore() {
  return { xp: 0, streak: 0, lastDate: null, done: {}, speakCount: 0 };
}

function loadStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY));
    return Object.assign(defaultStore(), raw || {});
  } catch (e) {
    return defaultStore();
  }
}

let store = loadStore();

function saveStore() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
}

function localDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return localDateStr(d);
}

function markActive() {
  const today = localDateStr();
  if (store.lastDate === today) return;
  if (store.lastDate === yesterdayStr()) store.streak += 1;
  else store.streak = 1;
  store.lastDate = today;
  saveStore();
}

function addXp(n) {
  store.xp += n;
  saveStore();
}

function isDone(langKey, unitId) {
  return !!(store.done[langKey] && store.done[langKey].includes(unitId));
}

function markDone(langKey, unitId) {
  if (!store.done[langKey]) store.done[langKey] = [];
  if (!store.done[langKey].includes(unitId)) {
    store.done[langKey].push(unitId);
    addXp(20);
  }
  markActive();
  saveStore();
}

function toast(msg) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.style.cssText =
      "position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom,0px));transform:translateX(-50%) translateY(10px);" +
      "background:rgba(20,22,40,0.92);color:#fff;padding:10px 18px;border-radius:999px;font-size:14px;font-weight:600;" +
      "z-index:200;opacity:0;transition:0.25s;max-width:86vw;text-align:center;pointer-events:none;";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => {
    t.style.opacity = "1";
    t.style.transform = "translateX(-50%) translateY(0)";
  });
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.opacity = "0";
    t.style.transform = "translateX(-50%) translateY(10px)";
  }, 2200);
}

/* ============================== 语音合成 / 识别 ============================== */

const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

function speechSupported() {
  return !!SpeechRec && "speechSynthesis" in window;
}

function speak(text, lang) {
  if (!("speechSynthesis" in window)) {
    toast("当前浏览器不支持语音合成");
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.82;
  const base = lang.split("-")[0].toLowerCase();
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(base)) ||
    voices.find((v) => v.lang && v.lang.toLowerCase() === lang);
  if (match) u.voice = match;
  window.speechSynthesis.speak(u);
}

// 预热语音列表
if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function recognize(lang, { onResult, onError, onEnd } = {}) {
  if (!SpeechRec) {
    if (onError) onError(new Error("unsupported"));
    return null;
  }
  const rec = new SpeechRec();
  rec.lang = lang;
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    let text = "";
    for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
    if (onResult) onResult(text.trim());
  };
  rec.onerror = (e) => {
    if (onError) onError(new Error(e.error || "unknown"));
  };
  rec.onend = () => { if (onEnd) onEnd(); };
  try { rec.start(); } catch (e) { if (onError) onError(e); }
  return rec;
}

/* ============================== 相似度计算 ============================== */

function normalizeText(s) {
  return String(s).toLowerCase().replace(/[.,!?;:¿¡…"'。，！？、：；（）()\-]/g, "").replace(/\s+/g, " ").trim();
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const m = a.length, n = b.length;
  const dp = new Array(m + 1);
  for (let i = 0; i <= m; i++) {
    dp[i] = new Array(n + 1);
    dp[i][0] = i;
  }
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function similarity(a, b) {
  const na = normalizeText(a);
  const nb = normalizeText(b);
  if (!na || !nb) return 0;
  const maxLen = Math.max(na.length, nb.length);
  const charSim = 1 - levenshtein(na, nb) / maxLen;

  const aw = na.split(" ").filter(Boolean);
  const bw = nb.split(" ").filter(Boolean);
  let wordSim = 0;
  if (aw.length && bw.length) {
    const used = new Set();
    let hits = 0;
    for (const w of aw) {
      for (const v of bw) {
        if (used.has(v)) continue;
        if (w === v) { hits++; used.add(v); break; }
      }
    }
    wordSim = hits / Math.max(aw.length, bw.length);
  }
  return Math.max(charSim, wordSim);
}

function scoreTier(s) {
  if (s >= 0.82) return { label: "太棒了！发音很接近 🎉", cls: "good" };
  if (s >= 0.6) return { label: "不错！再练几遍就更好了 👍", cls: "good" };
  if (s >= 0.4) return { label: "有点接近了，听一下示范再试试 💪", cls: "bad" };
  return { label: "差距较大，先跟读示范找找感觉", cls: "bad" };
}

/* ============================== 导航 ============================== */

const state = {
  view: "home",
  lang: null,
  unitId: null,
  tab: "vocab",
  cardIndex: 0,
  flipped: false,
  quiz: null,
  deck: null,
  deckIndex: 0,
  deckFlipped: false,
  exam: null,
  speak: {
    lang: "en", mode: "shadow", phrase: null, scenario: null, turn: 0, history: [], done: false,
    topic: null, step: 0, aiChat: { messages: [], busy: false },
  },
};

function go(view, opts = {}) {
  state.view = view;
  if (opts.lang !== undefined) state.lang = opts.lang;
  if (opts.unitId !== undefined) state.unitId = opts.unitId;
  if (opts.tab) state.tab = opts.tab;
  if (opts.resetLesson) {
    state.cardIndex = 0;
    state.flipped = false;
    state.quiz = null;
  }
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
  syncHash();
}

function syncHash() {
  let h = state.view;
  if (state.view === "speak") h += ":" + state.speak.mode;
  else if (state.view === "units") h += ":" + (state.lang || "en");
  else if (state.view === "lesson") h += ":" + (state.lang || "en") + ":" + (state.unitId || "");
  else if (state.view === "vocab" || state.view === "exam") h += ":" + (state.lang || "en");
  try {
    if (location.hash !== "#" + h) history.replaceState(null, "", "#" + h);
  } catch (e) { /* ignore */ }
}

function initFromHash() {
  const h = (location.hash || "").replace(/^#\/?/, "");
  const parts = h.split(":");
  const view = parts[0];
  if (!["home", "courses", "units", "lesson", "speak", "progress", "vocab", "exam"].includes(view)) return;
  state.view = view;
  if (view === "speak" && ["shadow", "dialog", "qa", "ai"].includes(parts[1])) state.speak.mode = parts[1];
  if (view === "units" && LANGUAGES[parts[1]]) state.lang = parts[1];
  if (view === "lesson" && LANGUAGES[parts[1]]) {
    state.lang = parts[1];
    state.unitId = parts[2] || null;
  }
  if ((view === "vocab" || view === "exam") && LANGUAGES[parts[1]]) state.lang = parts[1];
}

function setActiveNav(view) {
  const map = { home: "home", courses: "courses", units: "courses", lesson: "courses", vocab: "vocab", exam: "courses", speak: "speak", progress: "progress" };
  const active = map[view] || view;
  $$(".nav-link, .bn-item").forEach((b) => b.classList.toggle("is-active", b.dataset.nav === active));
}

function bindNav() {
  $$("[data-nav]").forEach((b) => {
    b.addEventListener("click", () => {
      const target = b.dataset.nav;
      if (target === "home") go("home");
      else if (target === "courses") go("courses");
      else if (target === "speak") go("speak");
      else if (target === "progress") go("progress");
      else if (target === "vocab") go("vocab", { lang: state.lang || "en" });
    });
  });
}

/* ============================== 通用片段 ============================== */

function langCard(lang, extra = "") {
  const L = LANGUAGES[lang];
  const total = COURSES[lang].units.length;
  const doneCount = COURSES[lang].units.filter((u) => isDone(lang, u.id)).length;
  return `
    <button class="lang-card" data-lang="${lang}" style="--ac:${L.accent};--ac2:${L.accent2}">
      <div class="lang-flag">${L.flag}</div>
      <div class="lang-name">${L.name}</div>
      <div class="lang-en">${L.englishName}</div>
      <div class="lang-meta"><span class="dot"></span>${doneCount}/${total} 单元</div>
      ${extra}
    </button>`;
}

function accentStyle(lang) {
  const L = LANGUAGES[lang];
  return `--ac:${L.accent};--ac2:${L.accent2}`;
}

/* ============================== 页面渲染 ============================== */

function render() {
  setActiveNav(state.view);
  if (state.view === "home") renderHome();
  else if (state.view === "courses") renderCourses();
  else if (state.view === "units") renderUnits();
  else if (state.view === "lesson") renderLesson();
  else if (state.view === "speak") renderSpeak();
  else if (state.view === "progress") renderProgress();
  else if (state.view === "vocab") renderVocabBank();
  else if (state.view === "exam") renderExam();
}

function renderHome() {
  const doneCount = Object.keys(COURSES).reduce(
    (sum, k) => sum + COURSES[k].units.filter((u) => isDone(k, u.id)).length, 0
  );
  app.innerHTML = `
    <section class="hero">
      <h1>四门语言，开口就会 🌍</h1>
      <p>英语、日语、韩语、西语 · 单词卡 + 情景对话 + 语音跟读打分，手机上也能轻松学。</p>
      <div class="hero-tags">
        <span class="hero-tag">📚 场景化课程</span>
        <span class="hero-tag">🔊 真人发音</span>
        <span class="hero-tag">🎤 口语跟读打分</span>
        <span class="hero-tag">📱 移动端友好</span>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">选择语言开始学习</h2>
      <div class="lang-grid">${Object.keys(LANGUAGES).map((k) => langCard(k)).join("")}</div>
    </section>

    <section class="section">
      <h2 class="section-title">学习方式</h2>
      <div class="stats">
        <div class="stat"><div class="stat-num">📇</div><div class="stat-label">单词卡</div></div>
        <div class="stat"><div class="stat-num">🎤</div><div class="stat-label">跟读打分</div></div>
        <div class="stat"><div class="stat-num">💬</div><div class="stat-label">情景对话</div></div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">我的数据</h2>
      <div class="stats">
        <div class="stat"><div class="stat-num">${store.xp}</div><div class="stat-label">经验值 XP</div></div>
        <div class="stat"><div class="stat-num">🔥 ${store.streak}</div><div class="stat-label">连续天数</div></div>
        <div class="stat"><div class="stat-num">${doneCount}</div><div class="stat-label">完成单元</div></div>
      </div>
    </section>

    <p class="footer-note">LingoHub · 纯前端学习小站 · 数据保存在本地浏览器</p>
  `;
  $$(".lang-card", app).forEach((c) =>
    c.addEventListener("click", () => go("units", { lang: c.dataset.lang }))
  );
}

function renderCourses() {
  app.innerHTML = `
    <div class="page-head">
      <h1 class="page-title">课程中心</h1>
      <p class="page-desc">四门语言，每门 3 个实用场景单元，从零开始。</p>
    </div>
    <div class="lang-grid">${Object.keys(LANGUAGES).map((k) => langCard(k)).join("")}</div>
  `;
  $$(".lang-card", app).forEach((c) =>
    c.addEventListener("click", () => go("units", { lang: c.dataset.lang }))
  );
}

function renderUnits() {
  const lang = state.lang || "en";
  const L = LANGUAGES[lang];
  const units = COURSES[lang].units;
  app.innerHTML = `
    <div class="back-row">
      <button class="back-btn" data-back="courses">‹</button>
      <span class="crumb">${L.flag} ${L.name} · 课程</span>
    </div>
    <p class="section-hint" style="margin-bottom:14px">${L.desc}</p>
    <div class="unit-list">
      ${units.map((u, i) => {
        const done = isDone(lang, u.id);
        return `
          <button class="unit-card" data-unit="${u.id}" style="${accentStyle(lang)}">
            <div class="unit-num">${done ? "✓" : i + 1}</div>
            <div class="unit-body">
              <div class="unit-title">${u.title}</div>
              <div class="unit-sub">${u.subtitle}</div>
            </div>
            ${done ? '<span class="unit-done">🎉</span>' : '<span class="unit-done" style="opacity:.35">›</span>'}
          </button>`;
      }).join("")}
    </div>

    <div class="section">
      <h2 class="section-title">更多练习</h2>
      <div class="unit-list">
        <button class="unit-card" data-extra="vocab" style="${accentStyle(lang)}">
          <div class="unit-num">📚</div>
          <div class="unit-body">
            <div class="unit-title">词汇库</div>
            <div class="unit-sub">数字、颜色、星期、动词等拓展卡组</div>
          </div>
          <span class="unit-done">›</span>
        </button>
        <button class="unit-card" data-extra="exam" style="${accentStyle(lang)}">
          <div class="unit-num">🏁</div>
          <div class="unit-body">
            <div class="unit-title">综合测验</div>
            <div class="unit-sub">16 道综合题，检验整体掌握</div>
          </div>
          <span class="unit-done">›</span>
        </button>
      </div>
    </div>
  `;
  $("[data-back=courses]", app).addEventListener("click", () => go("courses"));
  $$("[data-unit]", app).forEach((c) =>
    c.addEventListener("click", () => go("lesson", { unitId: c.dataset.unit, resetLesson: true }))
  );
  $$("[data-extra]", app).forEach((c) =>
    c.addEventListener("click", () => go(c.dataset.extra === "exam" ? "exam" : "vocab", { lang }))
  );
}

function renderLesson() {
  const lang = state.lang;
  const course = COURSES[lang];
  if (!course) return go("courses");
  const unit = course.units.find((u) => u.id === state.unitId);
  if (!unit) return go("units", { lang });
  const tabs = [
    ["vocab", "📇 词汇"],
    ["phrases", "💬 短语"],
    ["dialog", "🗣 对话"],
    ["quiz", "✅ 测验"],
  ];
  app.innerHTML = `
    <div class="back-row">
      <button class="back-btn" data-back="units">‹</button>
      <span class="crumb">${unit.title}</span>
      ${isDone(lang, unit.id) ? '<span class="pill ok">已完成</span>' : ""}
    </div>
    <div class="tabs" style="${accentStyle(lang)}">
      ${tabs.map(([k, label]) => `<button class="tab ${state.tab === k ? "is-active" : ""}" data-tab="${k}">${label}</button>`).join("")}
    </div>
    <div id="lessonBody"></div>
  `;
  $("[data-back=units]", app).addEventListener("click", () => go("units", { lang }));
  $$(".tab", app).forEach((t) =>
    t.addEventListener("click", () => {
      state.tab = t.dataset.tab;
      render();
    })
  );
  renderLessonBody();
}

function renderLessonBody() {
  const lang = state.lang;
  const unit = COURSES[lang].units.find((u) => u.id === state.unitId);
  const body = $("#lessonBody");
  if (!body) return;

  if (state.tab === "vocab") renderVocab(body, lang, unit);
  else if (state.tab === "phrases") renderPhrases(body, lang, unit);
  else if (state.tab === "dialog") renderDialog(body, lang, unit);
  else if (state.tab === "quiz") renderQuiz(body, lang, unit);
}

function imageKeyFor(w) {
  if (!w) return "study";
  var key = String(w).toLowerCase();
  if (typeof IMG_KEYS !== "undefined" && (IMG_KEYS[w] || IMG_KEYS[key])) return IMG_KEYS[w] || IMG_KEYS[key];
  return /^[a-z]+$/.test(key) ? key : "study";
}

function visualImg(item) {
  var url = (item && item.img) || (typeof IMG_URL === "function" ? IMG_URL(imageKeyFor(item && item.w)) : "");
  if (!url) return "";
  return `<div style="margin-top:12px"><img src="${url}" alt="" loading="lazy" onerror="this.parentElement.style.display='none'" style="width:100%;max-width:260px;height:150px;object-fit:cover;border-radius:12px;display:block;margin:0 auto;" /></div>`;
}

function renderVocab(body, lang, unit) {
  const v = unit.vocab;
  body.innerHTML = `
    <div class="flash-stage">
      <div class="flash-card ${state.flipped ? "is-flipped" : ""}" id="flashCard" style="${accentStyle(lang)}">
        <div class="flash-inner">
          <div class="flash-face">
            <div class="flash-kicker"><span>词汇 ${state.cardIndex + 1}/${v.length}</span><span>点卡片看释义</span></div>
            <div class="flash-word">${v[state.cardIndex].w}</div>
            ${v[state.cardIndex].p ? `<div class="flash-romaji">${v[state.cardIndex].p}</div>` : ""}
          </div>
          <div class="flash-face flash-back">
            <div class="flash-kicker"><span>释义</span><span>${state.cardIndex + 1}/${v.length}</span></div>
            <div class="flash-meaning">${v[state.cardIndex].m}</div>
            ${visualImg(v[state.cardIndex])}
            ${v[state.cardIndex].ex ? `<div class="flash-example">${escapeHtml(v[state.cardIndex].ex)}</div>` : ""}
            <div class="flash-word" style="font-size:20px">${v[state.cardIndex].w}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="flash-controls">
      <button class="btn round" id="prevCard" ${state.cardIndex === 0 ? "disabled" : ""}>‹</button>
      <button class="btn speak" id="speakWord">🔊 发音</button>
      <button class="btn round" id="nextCard" ${state.cardIndex === v.length - 1 ? "disabled" : ""}>›</button>
    </div>
    <div style="text-align:center;margin-top:8px"><span class="flash-counter">点击卡片翻转 · 左右翻页</span></div>
  `;
  $("#flashCard").addEventListener("click", () => { state.flipped = !state.flipped; render(); });
  $("#speakWord").addEventListener("click", (e) => { e.stopPropagation(); speak(v[state.cardIndex].w, LANGUAGES[lang].code); });
  $("#prevCard").addEventListener("click", (e) => { e.stopPropagation(); state.cardIndex--; state.flipped = false; render(); });
  $("#nextCard").addEventListener("click", (e) => { e.stopPropagation(); state.cardIndex++; state.flipped = false; render(); });
}

function renderPhrases(body, lang, unit) {
  body.innerHTML = `
    <p class="section-hint">点击 🔊 听发音，跟着读几遍。</p>
    <div class="phrase-list">
      ${unit.phrases.map((p) => `
        <div class="phrase-item">
          <div class="body">
            <div class="phrase-t">${p.t}</div>
            ${p.p ? `<div class="phrase-m" style="font-size:13px;color:var(--text-faint)">${p.p}</div>` : ""}
            <div class="phrase-m">${p.m}</div>
          </div>
          <button class="icon-btn speak" data-say="${p.t}">🔊</button>
        </div>`).join("")}
    </div>
  `;
  $$(".speak", body).forEach((b) =>
    b.addEventListener("click", () => speak(b.dataset.say, LANGUAGES[lang].code))
  );
}

function renderDialog(body, lang, unit) {
  body.innerHTML = `
    <p class="section-hint">先听一遍完整对话，再逐句跟读。</p>
    <div class="dialog-list">
      ${unit.dialogue.map((d, i) => {
        const isUser = i % 2 === 1;
        const avatar = isUser ? "你" : "👤";
        return `
          <div class="dialog-item ${isUser ? "user" : ""}" style="${accentStyle(lang)}">
            <div class="dialog-who"><span class="avatar" style="background:${isUser ? LANGUAGES[lang].accent : "#8a90a6"}">${avatar}</span> ${isUser ? "你（跟读）" : "对方"}</div>
            <div class="dialog-text">${d.text}</div>
            ${d.p ? `<div class="dialog-m" style="font-size:12.5px;color:var(--text-faint)">${d.p}</div>` : ""}
            <div class="dialog-m">${d.m}</div>
            <div style="margin-top:8px"><button class="icon-btn speak" data-say="${d.text}">🔊</button></div>
          </div>`;
      }).join("")}
    </div>
  `;
  $$(".speak", body).forEach((b) =>
    b.addEventListener("click", () => speak(b.dataset.say, LANGUAGES[lang].code))
  );
}

function renderQuiz(body, lang, unit) {
  const q = unit.quiz;
  if (!state.quiz || state.quiz.unitId !== unit.id) {
    state.quiz = { unitId: unit.id, idx: 0, score: 0, answered: false, finished: false };
  }
  const quiz = state.quiz;
  if (quiz.finished) {
    body.innerHTML = `
      <div class="quiz-result">
        <div style="font-size:40px">${quiz.score === q.length ? "🏆" : quiz.score >= q.length / 2 ? "🎉" : "💪"}</div>
        <div class="quiz-score">${quiz.score} / ${q.length}</div>
        <p style="color:var(--text-soft);margin:8px 0 18px">${quiz.score === q.length ? "满分！这个单元掌握得很好。" : "继续加油，可以重做或复习词汇。"}</p>
        <button class="btn primary" id="retryQuiz">再测一次</button>
        <button class="btn ghost" id="backToUnits">返回单元</button>
      </div>`;
    $("#retryQuiz").addEventListener("click", () => {
      state.quiz = { unitId: unit.id, idx: 0, score: 0, answered: false, finished: false };
      render();
    });
    $("#backToUnits").addEventListener("click", () => go("units", { lang }));
    return;
  }

  const cur = q[quiz.idx];
  body.innerHTML = `
    <div class="quiz-box">
      <div class="quiz-progress"><span style="width:${((quiz.idx) / q.length) * 100}%"></span></div>
      <p class="quiz-q">第 ${quiz.idx + 1} 题 · ${cur.q}</p>
      <div class="quiz-opts">
        ${cur.options.map((o, i) => {
          let cls = "";
          if (quiz.answered) {
            if (i === cur.answer) cls = "right";
            else if (i === quiz.picked) cls = "wrong";
          }
          return `<button class="quiz-opt ${cls}" data-i="${i}" ${quiz.answered ? "disabled" : ""}>
            <span class="key">${"ABCD"[i]}</span><span>${o}</span></button>`;
        }).join("")}
      </div>
      <div id="quizFeedback"></div>
      ${quiz.answered ? `<div style="margin-top:16px"><button class="btn primary" id="nextQ">${quiz.idx === q.length - 1 ? "查看结果" : "下一题"}</button></div>` : ""}
    </div>
  `;

  if (quiz.answered) {
    const fb = $("#quizFeedback");
    const ok = quiz.picked === cur.answer;
    fb.innerHTML = `<div class="quiz-feedback ${ok ? "good" : "bad"}">${ok ? "✔ 回答正确！" : "✘ 正确答案是 " + "ABCD"[cur.answer] + "：" + cur.options[cur.answer]}</div>`;
    $("#nextQ").addEventListener("click", () => {
      if (quiz.idx === q.length - 1) {
        quiz.finished = true;
        if (quiz.score >= q.length / 2) markDone(lang, unit.id);
      } else {
        quiz.idx++;
        quiz.answered = false;
        quiz.picked = null;
      }
      render();
    });
  } else {
    $$(".quiz-opt", body).forEach((btn) =>
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.i);
        quiz.picked = i;
        quiz.answered = true;
        if (i === cur.answer) {
          quiz.score++;
          addXp(5);
          markActive();
        }
        render();
      })
    );
  }
}

/* ============================== 口语练习 ============================== */

function renderSpeak() {
  const sp = state.speak;
  app.innerHTML = `
    <div class="page-head">
      <h1 class="page-title">口语交际 🎤</h1>
      <p class="page-desc">用麦克风练习发音：跟读打分，或进入情景对话模拟。</p>
    </div>

    <div class="section">
      <h2 class="section-title">选择语言</h2>
      <div class="seg" id="langSeg">
        ${Object.keys(LANGUAGES).map((k) => `<button class="seg-btn ${sp.lang === k ? "is-active" : ""}" data-lang="${k}">${LANGUAGES[k].flag} ${LANGUAGES[k].name}</button>`).join("")}
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">选择模式</h2>
      <div class="mode-grid">
        <button class="mode-card" data-mode="shadow" style="${accentStyle(sp.lang)}">
          <div class="m-ico">🔊</div>
          <h3>跟读打分</h3>
          <p>听示范 → 开口跟读 → 自动评分</p>
        </button>
        <button class="mode-card" data-mode="dialog" style="${accentStyle(sp.lang)}">
          <div class="m-ico">💬</div>
          <h3>情景对话</h3>
          <p>和“对方”一来一回，模拟真实交流</p>
        </button>
        <button class="mode-card" data-mode="qa" style="${accentStyle(sp.lang)}">
          <div class="m-ico">⚡</div>
          <h3>快问快答</h3>
          <p>对方提问，你开口回答，再看参考答案</p>
        </button>
        <button class="mode-card" data-mode="ai" style="${accentStyle(sp.lang)}">
          <div class="m-ico">🤖</div>
          <h3>AI 自由对话</h3>
          <p>接入真实 AI，想聊什么聊什么</p>
        </button>
      </div>
    </div>

    <div id="speakArea" style="margin-top:20px"></div>

    ${speechSupported() ? "" : `<div class="notice">⚠️ 当前浏览器不支持语音识别。请使用最新版 Chrome / Edge（桌面或安卓），并允许麦克风权限；语音识别通常需要 HTTPS 环境。</div>`}
  `;

  $$("#langSeg .seg-btn", app).forEach((b) =>
    b.addEventListener("click", () => {
      sp.lang = b.dataset.lang;
      sp.phrase = null;
      sp.scenario = null;
      sp.history = [];
      sp.turn = 0;
      sp.done = false;
      sp.topic = null;
      sp.step = 0;
      render();
    })
  );
  $$(".mode-card", app).forEach((b) =>
    b.addEventListener("click", () => {
      sp.mode = b.dataset.mode;
      sp.phrase = null;
      sp.scenario = null;
      sp.history = [];
      sp.turn = 0;
      sp.done = false;
      sp.topic = null;
      sp.step = 0;
      render();
    })
  );

  renderSpeakArea();
}

function allPhrases(lang) {
  return COURSES[lang].units.flatMap((u) => u.phrases);
}

function renderSpeakArea() {
  const sp = state.speak;
  const area = $("#speakArea");
  if (!area) return;
  if (sp.mode === "shadow") renderShadow(area);
  else if (sp.mode === "dialog") renderDialogPractice(area);
  else if (sp.mode === "qa") renderQa(area);
  else if (sp.mode === "ai") renderAiChat(area);
}

function renderShadow(area) {
  const sp = state.speak;
  const lang = sp.lang;
  const code = LANGUAGES[lang].code;
  const pool = allPhrases(lang);
  if (!sp.phrase) sp.phrase = pool[Math.floor(Math.random() * pool.length)];
  const ph = sp.phrase;
  area.innerHTML = `
    <div class="speak-stage" style="${accentStyle(lang)}">
      <div class="target-card">
        <div class="label">跟读下面这句话</div>
        <div class="target-text">${ph.t}</div>
        ${ph.p ? `<div class="target-romaji">${ph.p}</div>` : ""}
        <div class="target-meaning">${ph.m}</div>
        <div style="margin-top:14px"><button class="btn speak" id="hearTarget">🔊 听示范</button></div>
      </div>

      <div class="mic-wrap">
        <button class="mic-btn" id="micBtn" aria-label="开始录音">🎤</button>
        <div class="mic-hint" id="micHint">点击麦克风，对着手机说话</div>
      </div>

      <div id="shadowResult"></div>
      <div style="margin-top:18px"><button class="btn ghost" id="nextPhrase">换一句 ↗</button></div>
    </div>
  `;

  $("#hearTarget").addEventListener("click", () => speak(ph.t, code));
  $("#nextPhrase").addEventListener("click", () => {
    sp.phrase = pool[Math.floor(Math.random() * pool.length)];
    render();
  });

  let rec = null;
  const micBtn = $("#micBtn");
  micBtn.addEventListener("click", () => {
    if (rec) {
      try { rec.stop(); } catch (e) { /* ignore */ }
      return;
    }
    micBtn.classList.add("recording");
    $("#micHint").textContent = "正在聆听，请说……";
    $("#shadowResult").innerHTML = "";
    rec = recognize(code, {
      onResult: (text) => {
        const s = similarity(ph.t, text);
        const tier = scoreTier(s);
        store.speakCount += 1;
        addXp(5);
        markActive();
        $("#shadowResult").innerHTML = `
          <div class="transcript-box">
            <div class="label">你说的</div>
            <div class="text">${escapeHtml(text) || "（没有识别到内容）"}</div>
            <div class="score-row">
              <div class="score-num">${Math.round(s * 100)}%</div>
              <div class="score-bar"><span style="width:${Math.round(s * 100)}%"></span></div>
            </div>
            <div class="quiz-feedback ${tier.cls}" style="margin-top:8px">${tier.label}</div>
          </div>`;
        cleanup();
      },
      onError: (e) => {
        $("#micHint").textContent =
          e.message === "not-allowed" ? "麦克风被拒绝，请在浏览器设置里允许" :
          e.message === "unsupported" ? "当前浏览器不支持语音识别" :
          e.message === "no-speech" ? "没听到声音，再试一次" :
          "识别出错：" + e.message;
        cleanup();
      },
      onEnd: () => { /* onresult 已处理 */ },
    });
    function cleanup() {
      rec = null;
      micBtn.classList.remove("recording");
    }
  });
}

function renderDialogPractice(area) {
  const sp = state.speak;
  const lang = sp.lang;
  const code = LANGUAGES[lang].code;
  const scenarios = COURSES[lang].units.map((u) => ({ title: u.title, lines: u.dialogue }));

  // 选择场景
  if (!sp.scenario) {
    area.innerHTML = `
      <p class="section-hint">选一个场景，和“对方”进行一轮对话。对方说话后，你来回应。</p>
      <div class="unit-list">
        ${scenarios.map((s, i) => `
          <button class="unit-card" data-scenario="${i}" style="${accentStyle(lang)}">
            <div class="unit-num">💬</div>
            <div class="unit-body"><div class="unit-title">${s.title}</div><div class="unit-sub">${s.lines.length} 句对话 · 适合跟读与应答</div></div>
            <span class="unit-done">›</span>
          </button>`).join("")}
      </div>`;
    $$("[data-scenario]", area).forEach((b) =>
      b.addEventListener("click", () => {
        sp.scenario = Number(b.dataset.scenario);
        sp.turn = 0;
        sp.history = [];
        sp.done = false;
        render();
        // 自动播报第一句（对方）
        setTimeout(() => speak(scenarios[sp.scenario].lines[0].text, code), 350);
      })
    );
    return;
  }

  const sc = scenarios[sp.scenario];
  const lines = sc.lines;
  const turn = sp.turn;

  const botLine = lines[turn];
  const userLine = lines[turn + 1];
  const isOver = !userLine;

  area.innerHTML = `
    <div class="speak-stage" style="${accentStyle(lang)}">
      <div class="back-row" style="margin-bottom:12px">
        <button class="back-btn" id="exitScenario">‹</button>
        <span class="crumb">${sc.title}</span>
      </div>

      <div class="chat-stack" id="chatStack"></div>

      ${isOver ? `
        <div class="quiz-result">
          <div style="font-size:40px">🎉</div>
          <h3 style="margin:8px 0 4px">对话完成！</h3>
          <p style="color:var(--text-soft)">完成一轮情景对话，已记录口语练习。</p>
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn primary" id="restartDialog">再来一轮</button>
            <button class="btn ghost" id="pickScenario">换场景</button>
          </div>
        </div>` : `
        <div class="target-card" style="padding:18px">
          <div class="label">对方说（第 ${Math.floor(turn / 2) + 1} 轮）</div>
          <div class="target-text" style="font-size:20px">${botLine.text}</div>
          ${botLine.p ? `<div class="target-romaji">${botLine.p}</div>` : ""}
          <div class="target-meaning">${botLine.m}</div>
          <div style="margin-top:12px"><button class="btn speak" id="hearBot">🔊 听对方说</button></div>
        </div>
        <div class="mic-wrap">
          <button class="mic-btn" id="micBtn" aria-label="开始录音">🎤</button>
          <div class="mic-hint" id="micHint">现在轮到你回应了，点击麦克风说话</div>
        </div>
        <div id="dialogResult"></div>`}
    </div>
  `;

  renderDialogHistory(area);

  $("#exitScenario").addEventListener("click", () => { sp.scenario = null; render(); });
  if ($("#hearBot")) $("#hearBot").addEventListener("click", () => speak(botLine.text, code));
  if ($("#restartDialog")) $("#restartDialog").addEventListener("click", () => { sp.turn = 0; sp.history = []; sp.done = false; render(); });
  if ($("#pickScenario")) $("#pickScenario").addEventListener("click", () => { sp.scenario = null; render(); });

  let rec = null;
  const micBtn = $("#micBtn");
  if (micBtn) {
    micBtn.addEventListener("click", () => {
      if (rec) { try { rec.stop(); } catch (e) { /* ignore */ } return; }
      micBtn.classList.add("recording");
      $("#micHint").textContent = "正在聆听，请回应……";
      $("#dialogResult").innerHTML = "";
      rec = recognize(code, {
        onResult: (text) => {
          const s = similarity(userLine.text, text);
          const tier = scoreTier(s);
          store.speakCount += 1;
          addXp(5);
          markActive();
          $("#dialogResult").innerHTML = `
            <div class="transcript-box">
              <div class="label">你说的</div>
              <div class="text">${escapeHtml(text) || "（没有识别到内容）"}</div>
              <div class="label" style="margin-top:10px">参考答案</div>
              <div class="text">${escapeHtml(userLine.text)}</div>
              <div class="dialog-m" style="font-size:13px;color:var(--text-soft)">${userLine.m}</div>
              <div class="score-row">
                <div class="score-num">${Math.round(s * 100)}%</div>
                <div class="score-bar"><span style="width:${Math.round(s * 100)}%"></span></div>
              </div>
              <div class="quiz-feedback ${tier.cls}" style="margin-top:8px">${tier.label}</div>
            </div>
            <div style="margin-top:16px"><button class="btn primary" id="nextTurn">${sp.turn + 2 >= lines.length ? "结束对话" : "下一句 →"}</button></div>`;
          $("#nextTurn").addEventListener("click", () => {
            sp.history.push({ bot: botLine.text, user: text || "……" });
            sp.turn += 2;
            if (sp.turn >= lines.length) {
              sp.done = true;
              render();
            } else {
              render();
              setTimeout(() => speak(lines[sp.turn].text, code), 350);
            }
          });
          cleanup();
        },
        onError: (e) => {
          $("#micHint").textContent =
            e.message === "not-allowed" ? "麦克风被拒绝，请在浏览器设置里允许" :
            e.message === "no-speech" ? "没听到声音，再试一次" :
            e.message === "unsupported" ? "当前浏览器不支持语音识别" : "识别出错：" + e.message;
          cleanup();
        },
      });
      function cleanup() { rec = null; micBtn.classList.remove("recording"); }
    });
  }
}

function renderDialogHistory(area) {
  const sp = state.speak;
  const stack = $("#chatStack");
  if (!stack) return;
  const items = sp.history.map((h) => {
    return `
      <div class="bubble bot"><div class="b-who">👤 对方</div>${escapeHtml(h.bot)}</div>
      <div class="bubble user"><div class="b-who">你</div>${escapeHtml(h.user)}</div>`;
  }).join("");
  stack.innerHTML = items || `<p class="section-hint" style="margin:0">对话将从这里开始……</p>`;
}

function renderQa(area) {
  const sp = state.speak;
  const lang = sp.lang;
  const code = LANGUAGES[lang].code;
  const topics = TALK_TOPICS[lang].topics;

  if (sp.topic === null) {
    area.innerHTML = `
      <p class="section-hint">选一个话题：对方会用目标语言提问，你开口回答，再看参考答案。</p>
      <div class="unit-list">
        ${topics.map((t, i) => `
          <button class="unit-card" data-topic="${i}" style="${accentStyle(lang)}">
            <div class="unit-num">⚡</div>
            <div class="unit-body"><div class="unit-title">${t.title}</div><div class="unit-sub">${t.steps.length} 个问题 · 开口作答</div></div>
            <span class="unit-done">›</span>
          </button>`).join("")}
      </div>`;
    $$("[data-topic]", area).forEach((b) =>
      b.addEventListener("click", () => {
        sp.topic = Number(b.dataset.topic);
        sp.step = 0;
        render();
        setTimeout(() => speak(topics[sp.topic].steps[0].q, code), 350);
      })
    );
    return;
  }

  const topic = topics[sp.topic];
  const steps = topic.steps;
  const isOver = sp.step >= steps.length;
  const step = isOver ? null : steps[sp.step];

  area.innerHTML = `
    <div class="speak-stage" style="${accentStyle(lang)}">
      <div class="back-row" style="margin-bottom:12px">
        <button class="back-btn" id="exitTopic">‹</button>
        <span class="crumb">${topic.title}</span>
      </div>

      ${isOver ? `
        <div class="quiz-result">
          <div style="font-size:40px">🎉</div>
          <h3 style="margin:8px 0 4px">话题完成！</h3>
          <p style="color:var(--text-soft)">回答了 ${steps.length} 个问题，口语就是练出来的。</p>
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn primary" id="restartTopic">再来一次</button>
            <button class="btn ghost" id="pickTopic">换话题</button>
          </div>
        </div>` : `
        <div class="target-card" style="padding:18px">
          <div class="label">对方问（第 ${sp.step + 1}/${steps.length} 题）</div>
          <div class="target-text" style="font-size:20px">${step.q}</div>
          <div class="target-meaning">${step.qm}</div>
          <div style="margin-top:12px"><button class="btn speak" id="hearQ">🔊 听问题</button></div>
        </div>
        <div class="mic-wrap">
          <button class="mic-btn" id="micBtn" aria-label="开始录音">🎤</button>
          <div class="mic-hint" id="micHint">点击麦克风，用目标语言回答</div>
        </div>
        <div id="qaResult"></div>`}
    </div>
  `;

  $("#exitTopic").addEventListener("click", () => { sp.topic = null; render(); });
  if ($("#hearQ")) $("#hearQ").addEventListener("click", () => speak(step.q, code));
  if ($("#restartTopic")) $("#restartTopic").addEventListener("click", () => { sp.step = 0; render(); });
  if ($("#pickTopic")) $("#pickTopic").addEventListener("click", () => { sp.topic = null; render(); });

  let rec = null;
  const micBtn = $("#micBtn");
  if (micBtn) {
    micBtn.addEventListener("click", () => {
      if (rec) { try { rec.stop(); } catch (e) { /* ignore */ } return; }
      micBtn.classList.add("recording");
      $("#micHint").textContent = "正在聆听，请回答……";
      $("#qaResult").innerHTML = "";
      rec = recognize(code, {
        onResult: (text) => {
          store.speakCount += 1;
          addXp(5);
          markActive();
          $("#qaResult").innerHTML = `
            <div class="transcript-box">
              <div class="label">你说的</div>
              <div class="text">${escapeHtml(text) || "（没有识别到内容）"}</div>
              <div class="label" style="margin-top:10px">参考答案</div>
              <div class="text">${escapeHtml(step.hint)}</div>
              <div class="dialog-m" style="font-size:13px;color:var(--text-soft)">${step.hintM}</div>
            </div>
            <div style="margin-top:16px"><button class="btn primary" id="nextQa">${sp.step === steps.length - 1 ? "完成话题" : "下一题 →"}</button></div>`;
          $("#nextQa").addEventListener("click", () => {
            sp.step += 1;
            if (sp.step >= steps.length) {
              render();
            } else {
              render();
              setTimeout(() => speak(steps[sp.step].q, code), 350);
            }
          });
          cleanup();
        },
        onError: (e) => {
          $("#micHint").textContent =
            e.message === "not-allowed" ? "麦克风被拒绝，请在浏览器设置里允许" :
            e.message === "no-speech" ? "没听到声音，再试一次" :
            e.message === "unsupported" ? "当前浏览器不支持语音识别" : "识别出错：" + e.message;
          cleanup();
        },
      });
      function cleanup() { rec = null; micBtn.classList.remove("recording"); }
    });
  }
}

/* ============================== AI 自由对话 ============================== */

const AI_CONFIG_KEY = "lingohub.ai.v1";

const AI_PRESETS = {
  openai: { name: "OpenAI", baseUrl: "https://api.openai.com/v1", model: "gpt-4o-mini" },
  deepseek: { name: "DeepSeek", baseUrl: "https://api.deepseek.com/v1", model: "deepseek-chat" },
  moonshot: { name: "Kimi (Moonshot)", baseUrl: "https://api.moonshot.cn/v1", model: "moonshot-v1-8k" },
  qwen: { name: "通义千问 (Qwen)", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1", model: "qwen-plus" },
};

function loadAiConfig() {
  try { return JSON.parse(localStorage.getItem(AI_CONFIG_KEY)) || null; } catch (e) { return null; }
}

function saveAiConfig(cfg) {
  try { localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(cfg)); } catch (e) { /* ignore */ }
}

function aiSystemPrompt(lang) {
  const L = LANGUAGES[lang];
  return [
    `你是${L.name}口语陪练，正在帮助一位中文母语者练习${L.name}。`,
    "规则：",
    `1. 始终用${L.name}回复，句子简短、自然，适合 A1-A2 初学者。`,
    "2. 每次回复后另起一行，以“中：”开头附上简短中文翻译。",
    "3. 如果用户有明显语法或用词错误，可在最后以“💡”开头，用中文友好提示一句。",
    "4. 保持友善鼓励，多提问引导用户开口，围绕日常话题自然展开。",
  ].join("\n");
}

function splitAiReply(text) {
  const m = String(text).match(/\n\s*(中|译|翻译)\s*[：:]\s*/);
  if (!m || m.index === undefined) return { target: String(text).trim(), translation: "" };
  const idx = m.index;
  return {
    target: String(text).slice(0, idx).trim(),
    translation: String(text).slice(idx + m[0].length).trim(),
  };
}

function friendlyAiError(e) {
  const m = String((e && e.message) || e || "").toLowerCase();
  if (m.includes("401") || m.includes("invalid") || m.includes("api key") || m.includes("apikey")) return "API Key 无效或没有权限，请检查设置。";
  if (m.includes("429")) return "请求太频繁或额度不足，请稍后再试。";
  if (m.includes("404") || m.includes("model")) return "模型名称或接口地址可能不对，请检查设置。";
  if (m.includes("cors") || m.includes("failed to fetch") || m.includes("network") || m.includes("load")) return "网络或跨域错误：该服务商可能不允许浏览器直连，请换服务商或配置转发代理。";
  return "出错了：" + ((e && e.message) || "未知错误");
}

async function aiRequest(msgs, cfg) {
  const url = String(cfg.baseUrl).replace(/\/+$/, "") + "/chat/completions";
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cfg.apiKey },
    body: JSON.stringify({ model: cfg.model, messages: msgs, temperature: 0.7, max_tokens: 400 }),
  });
  if (!res.ok) {
    let msg = "请求失败 (" + res.status + ")";
    try { const e = await res.json(); if (e && e.error && e.error.message) msg = e.error.message; } catch (e) { /* ignore */ }
    throw new Error(msg);
  }
  const data = await res.json();
  const reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!reply) throw new Error("AI 没有返回内容");
  return reply;
}

function renderAiChat(area) {
  const sp = state.speak;
  const lang = sp.lang;
  const L = LANGUAGES[lang];
  const cfg = loadAiConfig();

  if (!cfg || !cfg.apiKey || !cfg.baseUrl || !cfg.model) {
    const base = cfg && cfg.baseUrl ? cfg.baseUrl : AI_PRESETS.openai.baseUrl;
    const model = cfg && cfg.model ? cfg.model : AI_PRESETS.openai.model;
    const key = cfg && cfg.apiKey ? cfg.apiKey : "";
    area.innerHTML = `
      <div class="speak-stage" style="${accentStyle(lang)}">
        <div class="notice">🤖 AI 自由对话需要一个 OpenAI 兼容接口的 API Key（支持 OpenAI、DeepSeek、Kimi、通义千问等）。Key 只保存在你本机浏览器，不会上传到我们的任何服务器。</div>
        <div class="target-card" style="text-align:left;margin-top:14px">
          <div class="label">1. 选择服务商（自动填好地址和模型）</div>
          <div class="seg" style="margin-top:10px" id="presetRow">
            ${Object.keys(AI_PRESETS).map((k) => `<button class="seg-btn" data-preset="${k}">${AI_PRESETS[k].name}</button>`).join("")}
          </div>
          <label class="field"><span>接口地址 Base URL</span><input id="aiBase" value="${escapeHtml(base)}" placeholder="https://api.openai.com/v1" /></label>
          <label class="field"><span>模型 Model</span><input id="aiModel" value="${escapeHtml(model)}" placeholder="gpt-4o-mini" /></label>
          <label class="field"><span>API Key</span><input id="aiKey" type="password" value="${escapeHtml(key)}" placeholder="sk-..." /></label>
          <div style="margin-top:16px"><button class="btn primary" id="aiSave">保存并开始</button></div>
        </div>
      </div>`;

    $$("#presetRow .seg-btn", area).forEach((b) =>
      b.addEventListener("click", () => {
        const p = AI_PRESETS[b.dataset.preset];
        if (p) { $("#aiBase").value = p.baseUrl; $("#aiModel").value = p.model; }
      })
    );
    $("#aiSave").addEventListener("click", () => {
      saveAiConfig({
        baseUrl: $("#aiBase").value.trim(),
        model: $("#aiModel").value.trim(),
        apiKey: $("#aiKey").value.trim(),
      });
      render();
    });
    return;
  }

  area.innerHTML = `
    <div class="speak-stage" style="${accentStyle(lang)}">
      <div class="back-row" style="margin-bottom:10px">
        <span class="crumb">🤖 AI 对话 · ${L.name}</span>
        <button class="btn ghost" id="aiSettings" style="margin-left:auto;padding:7px 13px;font-size:13px">设置</button>
      </div>
      <div class="chat-stack" id="aiChatStack"></div>
      <div class="ai-input-row">
        <input id="aiInput" placeholder="用${L.name}说点什么…" />
        <button class="btn primary" id="aiSend">发送</button>
        <button class="btn round speak" id="aiMic">🎤</button>
      </div>
      <div class="mic-hint" style="margin-top:8px" id="aiHint">支持文字或语音输入 · 回车发送</div>
    </div>`;

  $("#aiSettings").addEventListener("click", () => {
    const c = loadAiConfig();
    saveAiConfig({ baseUrl: c.baseUrl, model: c.model, apiKey: "" });
    render();
  });

  const input = $("#aiInput");
  const send = () => {
    const text = input.value.trim();
    if (!text || sp.aiChat.busy) return;
    input.value = "";
    sendAiMessage(text);
  };
  $("#aiSend").addEventListener("click", send);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") send(); });

  let rec = null;
  $("#aiMic").addEventListener("click", () => {
    if (sp.aiChat.busy) return;
    if (rec) { try { rec.stop(); } catch (e) { /* ignore */ } return; }
    $("#aiMic").classList.add("recording");
    $("#aiHint").textContent = "正在聆听，请说……";
    rec = recognize(LANGUAGES[lang].code, {
      onResult: (text) => {
        if (text) { input.value = text; send(); }
        cleanup();
      },
      onError: (e) => {
        $("#aiHint").textContent =
          e.message === "not-allowed" ? "麦克风被拒绝，请在浏览器设置里允许" :
          e.message === "no-speech" ? "没听到声音，再试一次" :
          e.message === "unsupported" ? "当前浏览器不支持语音识别" : "识别出错：" + e.message;
        cleanup();
      },
    });
    function cleanup() { rec = null; $("#aiMic").classList.remove("recording"); $("#aiHint").textContent = "支持文字或语音输入 · 回车发送"; }
  });

  refreshAiChat();
}

function aiBubble(text) {
  const { target, translation } = splitAiReply(text);
  const tts = target || text;
  return `
    <div class="bubble bot">
      <div class="b-who">🤖 AI 陪练</div>
      ${escapeHtml(target)}
      ${translation ? `<div class="b-m">${escapeHtml(translation)}</div>` : ""}
      <button class="read-btn" data-say="${escapeHtml(tts)}">🔊</button>
    </div>`;
}

function refreshAiChat() {
  const sp = state.speak;
  const stack = $("#aiChatStack");
  if (!stack) return;
  const msgs = sp.aiChat.messages;
  if (!msgs.length) {
    stack.innerHTML = `
      <p class="section-hint" style="margin:8px 0 12px">和 AI 随便聊聊吧：自我介绍、点餐、问路、旅行……</p>
      <button class="btn primary" id="aiGreet">👋 让 AI 先开口</button>`;
    $("#aiGreet").addEventListener("click", () => sendAiGreeting());
    return;
  }
  stack.innerHTML = msgs.map((m) =>
    m.role === "user"
      ? `<div class="bubble user"><div class="b-who">你</div>${escapeHtml(m.content)}</div>`
      : aiBubble(m.content)
  ).join("") + (sp.aiChat.busy ? `<div class="bubble bot typing">对方正在输入…</div>` : "");
  $$(".read-btn", stack).forEach((b) =>
    b.addEventListener("click", () => speak(b.dataset.say, LANGUAGES[state.speak.lang].code))
  );
  stack.scrollTop = stack.scrollHeight;
}

async function sendAiGreeting() {
  const sp = state.speak;
  const cfg = loadAiConfig();
  if (!cfg || sp.aiChat.busy) return;
  sp.aiChat.busy = true;
  refreshAiChat();
  const lang = sp.lang;
  const msgs = [
    { role: "system", content: aiSystemPrompt(lang) },
    { role: "user", content: `（请主动开启对话：先用${LANGUAGES[lang].name}和用户打招呼，再提一个简单的问题）` },
  ];
  try {
    const reply = await aiRequest(msgs, cfg);
    sp.aiChat.messages.push({ role: "assistant", content: reply });
    store.speakCount += 1; addXp(10); markActive();
    speak(splitAiReply(reply).target, LANGUAGES[lang].code);
  } catch (e) {
    sp.aiChat.messages.push({ role: "assistant", content: "[系统] " + friendlyAiError(e) });
  } finally {
    sp.aiChat.busy = false;
    refreshAiChat();
  }
}

async function sendAiMessage(text) {
  const sp = state.speak;
  const cfg = loadAiConfig();
  if (!cfg || sp.aiChat.busy) return;
  const lang = sp.lang;
  sp.aiChat.messages.push({ role: "user", content: text });
  sp.aiChat.busy = true;
  refreshAiChat();
  const msgs = [
    { role: "system", content: aiSystemPrompt(lang) },
    ...sp.aiChat.messages.filter((m) => m.role !== "system"),
  ];
  try {
    const reply = await aiRequest(msgs, cfg);
    sp.aiChat.messages.push({ role: "assistant", content: reply });
    store.speakCount += 1; addXp(10); markActive();
    speak(splitAiReply(reply).target, LANGUAGES[lang].code);
  } catch (e) {
    sp.aiChat.messages.push({ role: "assistant", content: "[系统] " + friendlyAiError(e) });
  } finally {
    sp.aiChat.busy = false;
    refreshAiChat();
  }
}

/* ============================== 我的 ============================== */

function renderProgress() {
  const rows = Object.keys(LANGUAGES).map((k) => {
    const total = COURSES[k].units.length;
    const doneCount = COURSES[k].units.filter((u) => isDone(k, u.id)).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const L = LANGUAGES[k];
    return `
      <div class="lp-row" style="${accentStyle(k)}">
        <div class="lp-flag">${L.flag}</div>
        <div class="lp-body">
          <div class="lp-top"><span class="lp-name">${L.name}</span><span class="lp-count">${doneCount}/${total}</span></div>
          <div class="lp-bar"><span style="width:${pct}%"></span></div>
        </div>
      </div>`;
  }).join("");

  app.innerHTML = `
    <div class="page-head">
      <h1 class="page-title">我的学习</h1>
      <p class="page-desc">进度保存在这台设备的浏览器里。</p>
    </div>

    <div class="progress-hero">
      <div class="avatar-big">🦉</div>
      <div>
        <h2>坚持就是胜利</h2>
        <p>已累计 ${store.xp} XP · 连续 ${store.streak} 天 · 口语练习 ${store.speakCount} 次</p>
      </div>
    </div>

    <section class="section">
      <h2 class="section-title">各语言进度</h2>
      <div class="lang-progress">${rows || '<div class="empty"><div class="e-ico">📚</div><p>还没有学习记录</p></div>'}</div>
    </section>

    <section class="section">
      <button class="btn ghost" id="resetBtn">清空学习记录</button>
    </section>
  `;
  $("#resetBtn").addEventListener("click", () => {
    if (confirm("确定清空所有学习记录吗？此操作不可恢复。")) {
      store = defaultStore();
      saveStore();
      render();
      toast("已清空学习记录");
    }
  });
}

/* ============================== 词汇库 / 综合测验 ============================== */

function renderVocabBank() {
  const lang = state.lang || "en";
  const L = LANGUAGES[lang];
  const decks = VOCAB_BANK[lang];

  if (state.deck === null) {
    const icons = ["🔢", "🎨", "📅", "🔧"];
    app.innerHTML = `
      <div class="back-row">
        <button class="back-btn" data-back="units">‹</button>
        <span class="crumb">${L.flag} ${L.name} · 词汇库</span>
      </div>
      <div class="seg" id="vocabLangSeg">
        ${Object.keys(LANGUAGES).map((k) => `<button class="seg-btn ${k === lang ? "is-active" : ""}" data-lang="${k}">${LANGUAGES[k].flag} ${LANGUAGES[k].name}</button>`).join("")}
      </div>
      <p class="section-hint">按主题扩充词汇，点卡片翻转看释义。</p>
      <div class="unit-list">
        ${decks.map((d, i) => `
          <button class="unit-card" data-deck="${i}" style="${accentStyle(lang)}">
            <div class="unit-num">${icons[i] || "📚"}</div>
            <div class="unit-body">
              <div class="unit-title">${d.title}</div>
              <div class="unit-sub">${d.items.length} 个词</div>
            </div>
            <span class="unit-done">›</span>
          </button>`).join("")}
      </div>`;
    $("[data-back=units]", app).addEventListener("click", () => go("units", { lang }));
    $$("#vocabLangSeg .seg-btn", app).forEach((b) =>
      b.addEventListener("click", () => go("vocab", { lang: b.dataset.lang }))
    );
    $$("[data-deck]", app).forEach((b) =>
      b.addEventListener("click", () => {
        state.deck = Number(b.dataset.deck);
        state.deckIndex = 0;
        state.deckFlipped = false;
        render();
      })
    );
    return;
  }

  const deck = decks[state.deck];
  const items = deck.items;
  const item = items[state.deckIndex];
  app.innerHTML = `
    <div class="back-row">
      <button class="back-btn" id="deckBack">‹</button>
      <span class="crumb">${deck.title}</span>
      <span class="pill soft">${state.deckIndex + 1} / ${items.length}</span>
    </div>
    <div class="flash-stage">
      <div class="flash-card ${state.deckFlipped ? "is-flipped" : ""}" id="deckCard" style="${accentStyle(lang)}">
        <div class="flash-inner">
          <div class="flash-face">
            <div class="flash-kicker"><span>词汇</span><span>点卡片看释义</span></div>
            <div class="flash-word">${item.w}</div>
            ${item.p ? `<div class="flash-romaji">${item.p}</div>` : ""}
          </div>
          <div class="flash-face flash-back">
            <div class="flash-kicker"><span>释义</span><span>${state.deckIndex + 1}/${items.length}</span></div>
            <div class="flash-meaning">${item.m}</div>
            ${visualImg(item)}
            <div class="flash-word" style="font-size:20px">${item.w}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="flash-controls">
      <button class="btn round" id="deckPrev" ${state.deckIndex === 0 ? "disabled" : ""}>‹</button>
      <button class="btn speak" id="deckSpeak">🔊 发音</button>
      <button class="btn round" id="deckNext" ${state.deckIndex === items.length - 1 ? "disabled" : ""}>›</button>
    </div>`;
  $("#deckBack").addEventListener("click", () => { state.deck = null; render(); });
  $("#deckCard").addEventListener("click", () => { state.deckFlipped = !state.deckFlipped; render(); });
  $("#deckSpeak").addEventListener("click", (e) => { e.stopPropagation(); speak(item.w, LANGUAGES[lang].code); });
  $("#deckPrev").addEventListener("click", (e) => { e.stopPropagation(); state.deckIndex--; state.deckFlipped = false; render(); });
  $("#deckNext").addEventListener("click", (e) => { e.stopPropagation(); state.deckIndex++; state.deckFlipped = false; render(); });
}

function renderExam() {
  const lang = state.lang || "en";
  const L = LANGUAGES[lang];
  const qs = EXTRA_QUIZZES[lang];
  if (!state.exam || state.exam.lang !== lang) {
    state.exam = { lang, idx: 0, score: 0, answered: false, picked: null, finished: false };
  }
  const ex = state.exam;

  if (ex.finished) {
    app.innerHTML = `
      <div class="back-row">
        <button class="back-btn" id="examBack">‹</button>
        <span class="crumb">${L.name} · 综合测验</span>
      </div>
      <div class="quiz-result">
        <div style="font-size:40px">${ex.score === qs.length ? "🏆" : ex.score >= qs.length / 2 ? "🎉" : "💪"}</div>
        <div class="quiz-score">${ex.score} / ${qs.length}</div>
        <p style="color:var(--text-soft);margin:8px 0 18px">${ex.score === qs.length ? "满分，太厉害了！" : ex.score >= qs.length / 2 ? "不错，继续保持！" : "多复习词汇和单元，再来一次。"}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn primary" id="examRetry">再测一次</button>
          <button class="btn ghost" id="examToUnits">返回单元</button>
        </div>
      </div>`;
    $("#examBack").addEventListener("click", () => go("units", { lang }));
    $("#examToUnits").addEventListener("click", () => go("units", { lang }));
    $("#examRetry").addEventListener("click", () => {
      state.exam = { lang, idx: 0, score: 0, answered: false, picked: null, finished: false };
      render();
    });
    return;
  }

  const cur = qs[ex.idx];
  app.innerHTML = `
    <div class="back-row">
      <button class="back-btn" id="examBack2">‹</button>
      <span class="crumb">${L.name} · 综合测验</span>
      <span class="pill soft">${ex.idx + 1}/${qs.length}</span>
    </div>
    <div class="quiz-box">
      <div class="quiz-progress"><span style="width:${(ex.idx / qs.length) * 100}%"></span></div>
      <p class="quiz-q">第 ${ex.idx + 1} 题 · ${cur.q}</p>
      <div class="quiz-opts">
        ${cur.options.map((o, i) => {
          let cls = "";
          if (ex.answered) {
            if (i === cur.answer) cls = "right";
            else if (i === ex.picked) cls = "wrong";
          }
          return `<button class="quiz-opt ${cls}" data-i="${i}" ${ex.answered ? "disabled" : ""}>
            <span class="key">${"ABCD"[i]}</span><span>${o}</span></button>`;
        }).join("")}
      </div>
      <div id="examFeedback"></div>
      ${ex.answered ? `<div style="margin-top:16px"><button class="btn primary" id="examNext">${ex.idx === qs.length - 1 ? "查看结果" : "下一题"}</button></div>` : ""}
    </div>`;
  $("#examBack2").addEventListener("click", () => go("units", { lang }));

  if (ex.answered) {
    const fb = $("#examFeedback");
    const ok = ex.picked === cur.answer;
    fb.innerHTML = `<div class="quiz-feedback ${ok ? "good" : "bad"}">${ok ? "✔ 回答正确！" : "✘ 正确答案是 " + "ABCD"[cur.answer] + "：" + cur.options[cur.answer]}</div>`;
    $("#examNext").addEventListener("click", () => {
      if (ex.idx === qs.length - 1) ex.finished = true;
      else { ex.idx++; ex.answered = false; ex.picked = null; }
      render();
    });
  } else {
    $$(".quiz-opt", app).forEach((btn) =>
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.i);
        ex.picked = i;
        ex.answered = true;
        if (i === cur.answer) { ex.score++; addXp(5); markActive(); }
        render();
      })
    );
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ============================== 初始化 ============================== */

const themeToggle = document.getElementById("themeToggle");
function applyTheme(mode) {
  document.body.classList.toggle("dark", mode === "dark");
  themeToggle.textContent = mode === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("lingohub.theme", mode); } catch (e) { /* ignore */ }
}
try {
  const saved = localStorage.getItem("lingohub.theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
} catch (e) {
  applyTheme("light");
}
themeToggle.addEventListener("click", () => {
  applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

bindNav();
initFromHash();
render();
