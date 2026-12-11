const DELTAS = [];
const BY_ID = {};

function registerDelta(delta) {
  delta.parts = delta.parts.filter(part => part.name !== "Дополнительно");
  DELTAS.push(delta);
  BY_ID[delta.id] = delta;
  delta.partName = {};
  delta.parts.forEach(part => { delta.partName[part.id] = part.name; });
}

const ICON_OK = '<svg class="mark" viewBox="0 0 16 16" aria-label="Верно"><path d="M3 8.2 6.2 11.5 13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_NO = '<svg class="mark" viewBox="0 0 16 16" aria-label="Неверно"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function plural(n, one, few, many) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return n + " " + one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return n + " " + few;
  return n + " " + many;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}
function fold(s) {
  return String(s).toLowerCase().replace(/ё/g, "е");
}
function highlight(s, query) {
  const q = query.trim();
  if (!q) return esc(s);
  const folded = fold(q);
  const src = fold(s);
  let out = "";
  let i = 0;
  while (i < s.length) {
    const at = src.indexOf(folded, i);
    if (at < 0) { out += esc(s.slice(i)); break; }
    out += esc(s.slice(i, at)) + "<mark>" + esc(s.slice(at, at + folded.length)) + "</mark>";
    i = at + folded.length;
  }
  return out;
}
function catCodes(cat) {
  return String(cat == null ? "" : cat).match(/\d+/g) || [];
}
function inCourse(question, courseId, mode) {
  if (!courseId || courseId === "0") return true;
  const cat = String(question.cat == null ? "" : question.cat);
  const code = String(courseId);
  if (mode === "digit") return cat.replace(/\D/g, "").split("").includes(code);
  if (mode === "like") return cat.includes(code);
  if (mode === "eq") return cat === code;
  return catCodes(cat).includes(code);
}
function mediaHtml(deltaId, file, query) {
  if (!file) return "";
  const src = "img/" + deltaId + "/" + file;
  const ext = file.split(".").pop().toLowerCase();
  if (ext === "wav" || ext === "mp3" || ext === "ogg") {
    return '<div class="shot-wrap"><audio controls preload="none" src="' + esc(src) + '"></audio></div>';
  }
  return '<div class="shot-wrap pic"><img class="shot" loading="lazy" src="' + esc(src) + '" alt="" data-full="' + esc(src) + '"></div>';
}
function cardHtml(delta, question, query, showDelta) {
  const answers = question.answers.map(answer => {
    const pics = (answer.img || []).map(file => mediaHtml(delta.id, file)).join("");
    const text = answer.text ? highlight(answer.text, query) : "";
    const body = '<div class="ans-body">' + text + pics + "</div>";
    if (answer.ok === true) return '<li class="ok">' + ICON_OK + body + "</li>";
    if (answer.ok === false) return '<li class="no">' + ICON_NO + body + "</li>";
    return '<li class="info">' + body + "</li>";
  }).join("");
  const images = (question.img || []).map(file => mediaHtml(delta.id, file)).join("");
  const audio = question.audio ? mediaHtml(delta.id, question.audio) : "";
  let note = "";
  const noteText = question.note && question.note.trim() && question.note.trim().toUpperCase() !== "NULL" ? question.note : "";
  if (noteText || (question.noteImg && question.noteImg.length)) {
    const pics = (question.noteImg || []).map(file => mediaHtml(delta.id, file)).join("");
    const text = noteText ? highlight(noteText, query).replace(/\n/g, "<br>") : "";
    note = '<details class="note"><summary>Комментарий</summary>' + pics + text + "</details>";
  }
  const where = showDelta
    ? '<a class="delta-link" href="delta.html?id=' + encodeURIComponent(delta.id) + "&part=" + question.part + "#q" + question.id + '">' + esc(delta.title) + "</a> · "
    : "";
  const domId = showDelta ? "d" + delta.id + "-q" + question.id : "q" + question.id;
  return '<article class="card" id="' + domId + '">' +
    '<div class="meta"><div>' + where + "<b>№ " + question.id + "</b> · " + esc(delta.partName[question.part] || "") + "</div>" +
    favButton(delta.id, question.id) + "</div>" +
    '<p class="q">' + highlight(question.text, query) + "</p>" +
    images + audio +
    '<ul class="answers">' + answers + "</ul>" +
    note +
    "</article>";
}

const FAV_KEY = "delta-favorites";
const TEST_KEY = "delta-test";
const HISTORY_KEY = "delta-history";

function loadFavs() {
  try {
    const data = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}
function isFav(deltaId, questionId) {
  return loadFavs().some(item => item.d === deltaId && item.q === questionId);
}
function toggleFav(deltaId, questionId) {
  const favs = loadFavs();
  const index = favs.findIndex(item => item.d === deltaId && item.q === questionId);
  if (index >= 0) favs.splice(index, 1);
  else favs.push({ d: deltaId, q: questionId });
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
}
function favButton(deltaId, questionId) {
  const on = isFav(deltaId, questionId);
  return '<button type="button" class="fav-btn' + (on ? " on" : "") + '" data-fav data-delta="' + esc(deltaId) + '" data-q="' + questionId + '">' +
    (on ? "★ В избранном" : "☆ В избранное") + "</button>";
}
function paintFav(button) {
  const on = isFav(button.dataset.delta, Number(button.dataset.q));
  button.classList.toggle("on", on);
  button.textContent = on ? "★ В избранном" : "☆ В избранное";
}
function questionHay(delta, question) {
  return fold([
    question.text,
    String(question.id),
    delta.title,
    delta.partName[question.part] || "",
    question.note || "",
    ...question.answers.map(answer => answer.text)
  ].join("\n"));
}
function graded(question, picks) {
  const correct = question.answers.map((answer, index) => answer.ok === true ? index : -1).filter(index => index >= 0);
  const chosen = (picks || []).slice().sort((a, b) => a - b);
  const wanted = correct.slice().sort((a, b) => a - b);
  const right = wanted.length > 0 && wanted.length === chosen.length && wanted.every((index, at) => index === chosen[at]);
  return { right, correct };
}
function shuffle(items) {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    const hold = copy[index];
    copy[index] = copy[swap];
    copy[swap] = hold;
  }
  return copy;
}
function loadTest() {
  try { return JSON.parse(sessionStorage.getItem(TEST_KEY) || "null"); }
  catch (error) { return null; }
}
function saveTest(state) {
  sessionStorage.setItem(TEST_KEY, JSON.stringify(state));
}
function loadHistory() {
  try {
    const data = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}
function historyFor(deltaId) {
  return loadHistory().filter(item => item.d === deltaId);
}
function deleteHistory(entryId) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(loadHistory().filter(item => item.id !== entryId)));
}
const TRASH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5l1-2zm-2 6h2v9H7V9zm4 0h2v9h-2V9zm4 0h2v9h-2V9zM6 20h12l1-12H5l1 12z"/></svg>';
function historyCard(href, label, entryId) {
  return '<div class="sec hist-row"><a class="hist-open" href="' + href + '">' + label + "</a>" +
    '<button type="button" class="trash" data-del="' + esc(entryId) + '" aria-label="Удалить из истории">' + TRASH_ICON + "</button></div>";
}
function historyLabel(entry, delta, withTitle) {
  const score = scoreEntry(delta, entry);
  const head = esc(formatWhen(entry.at)) + (withTitle ? " · " + esc(delta.title) : "");
  return "<b>" + head + "</b> <span>правильно " + score.correct +
    " · неправильно " + score.wrong + " · " + plural(score.total, "вопрос", "вопроса", "вопросов") + "</span>";
}
function pushHistory(deltaId, state) {
  const entry = {
    id: Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36),
    d: deltaId,
    at: Date.now(),
    ids: state.ids.slice(),
    picks: JSON.parse(JSON.stringify(state.picks || {}))
  };
  const all = loadHistory();
  all.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(all.slice(0, 40)));
  return entry;
}
function formatWhen(ts) {
  try {
    return new Date(ts).toLocaleString("ru-RU", {
      day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
    });
  } catch (error) {
    return "";
  }
}
function scoreEntry(delta, entry) {
  let correct = 0;
  (entry.ids || []).forEach(questionId => {
    const question = delta.questions.find(item => item.id === questionId);
    if (!question) return;
    const picks = (entry.picks && entry.picks[questionId]) || [];
    if (graded(question, picks).right) correct += 1;
  });
  const total = (entry.ids || []).length;
  return { correct, wrong: total - correct, total };
}
function setHeadLink(id, href, label, count, active) {
  const link = document.getElementById(id);
  if (!link) return;
  link.href = href;
  link.textContent = count ? label + " (" + count + ")" : label;
  link.classList.toggle("on", !!active);
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-fav]");
  if (!button) return;
  toggleFav(button.dataset.delta, Number(button.dataset.q));
  if (window.paintHeadFav) window.paintHeadFav();
  if (window.afterFav) window.afterFav();
  else paintFav(button);
});

function ensureConfirm() {
  let back = document.getElementById("confirm-back");
  if (back) return back;
  back = document.createElement("div");
  back.id = "confirm-back";
  back.className = "confirm-back";
  back.hidden = true;
  back.innerHTML =
    '<div class="panel" role="dialog" aria-modal="true" aria-labelledby="confirm-title">' +
    '<h2 id="confirm-title">Удалить этот тест из истории?</h2>' +
    '<div class="nav-row">' +
    '<button type="button" class="btn line" data-confirm="no">Отмена</button>' +
    '<button type="button" class="btn danger" data-confirm="yes">Удалить</button>' +
    "</div></div>";
  document.body.appendChild(back);
  function close(yes) {
    if (back.hidden) return;
    const run = back._onYes;
    const backTo = back._return;
    back._onYes = null;
    back._return = null;
    back.classList.remove("open");
    back.hidden = true;
    if (yes) {
      if (run) run();
    } else if (backTo && backTo.isConnected && backTo.focus) {
      backTo.focus();
    }
  }
  back.addEventListener("click", event => {
    if (event.target === back) {
      close(false);
      return;
    }
    const action = event.target.closest("[data-confirm]");
    if (!action) return;
    close(action.dataset.confirm === "yes");
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || back.hidden) return;
    event.preventDefault();
    close(false);
  });
  return back;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-del]");
  if (!button) return;
  event.preventDefault();
  const entryId = button.dataset.del;
  const back = ensureConfirm();
  back._onYes = () => {
    deleteHistory(entryId);
    if (window.afterHistory) window.afterHistory();
  };
  back._return = button;
  back.hidden = false;
  back.classList.add("open");
  const cancel = back.querySelector('[data-confirm="no"]');
  if (cancel) cancel.focus();
});

const IMG_KEY = "delta-images";
function imagesOn() {
  return localStorage.getItem(IMG_KEY) !== "0";
}
function applyImages() {
  const on = imagesOn();
  document.body.classList.toggle("no-img", !on);
  const button = document.getElementById("head-img");
  if (!button) return;
  button.classList.toggle("off", !on);
  button.textContent = on ? "Картинки" : "Без картинок";
  button.setAttribute("aria-pressed", on ? "true" : "false");
}
document.addEventListener("click", event => {
  if (!event.target.closest("#head-img")) return;
  event.preventDefault();
  localStorage.setItem(IMG_KEY, imagesOn() ? "0" : "1");
  applyImages();
});
applyImages();

const THEME_KEY = "delta-theme";
function applyTheme() {
  const dark = localStorage.getItem(THEME_KEY) === "dark";
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  const button = document.getElementById("head-theme");
  if (!button) return;
  button.setAttribute("aria-pressed", dark ? "true" : "false");
  const label = dark ? "Светлая тема" : "Тёмная тема";
  button.setAttribute("aria-label", label);
  button.title = label;
}
document.addEventListener("click", event => {
  if (!event.target.closest("#head-theme")) return;
  event.preventDefault();
  localStorage.setItem(THEME_KEY, localStorage.getItem(THEME_KEY) === "dark" ? "light" : "dark");
  applyTheme();
});
applyTheme();

(function bindScrollChrome() {
  const header = document.querySelector("header");
  const toTop = document.getElementById("to-top");
  if (!header || !toTop) return;
  let lastY = window.scrollY || 0;
  let away = false;
  let lock = 0;
  function syncHeadHeight() {
    document.documentElement.style.setProperty("--head-h", header.offsetHeight + "px");
  }
  window.syncHeadHeight = syncHeadHeight;
  syncHeadHeight();
  if (window.ResizeObserver) new ResizeObserver(syncHeadHeight).observe(header);
  window.addEventListener("resize", syncHeadHeight);
  function instantScrollTo(top) {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, top);
    root.style.scrollBehavior = prev;
  }
  function releaseLock() {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        lastY = window.scrollY || 0;
        lock = Math.max(0, lock - 1);
      });
    });
  }
  function applyAway(next, compensate) {
    if (next === away) return;
    const h = header.offsetHeight || 0;
    const y = window.scrollY || 0;
    away = next;
    lock++;
    header.classList.toggle("head-away", away);
    document.body.classList.toggle("head-away", away);
    if (compensate && h) instantScrollTo(Math.max(0, next ? y - h : y + h));
    lastY = window.scrollY || 0;
    releaseLock();
  }
  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (lock) {
      lastY = y;
      return;
    }
    const h = header.offsetHeight || 0;
    if (y < 8) {
      applyAway(false, true);
      lastY = window.scrollY || 0;
    } else {
      const dy = y - lastY;
      if (dy >= 8 || dy <= -8) {
        const wantHide = dy > 0;
        if (wantHide && y - h < 8) lastY = y;
        else {
          applyAway(wantHide, true);
          lastY = window.scrollY || 0;
        }
      }
    }
    const showTop = (window.scrollY || 0) > h;
    toTop.classList.toggle("on", showTop);
    toTop.setAttribute("aria-hidden", showTop ? "false" : "true");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => {
    applyAway(false, true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  onScroll();
})();

function bindLightbox() {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lb-img");
  if (!box || box.dataset.bound) return;
  box.dataset.bound = "1";
  document.getElementById("list").addEventListener("click", event => {
    const shot = event.target.closest("img.shot");
    if (!shot) return;
    img.src = shot.dataset.full || shot.src;
    img.alt = shot.alt || "";
    box.hidden = false;
    box.classList.add("open");
  });
  function close() {
    box.classList.remove("open");
    box.hidden = true;
    img.src = "";
  }
  document.getElementById("lb-close").addEventListener("click", close);
  box.addEventListener("click", event => { if (event.target === box) close(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
}

function favQuestions() {
  const found = [];
  loadFavs().forEach(item => {
    const delta = BY_ID[item.d];
    if (!delta) return;
    const question = delta.questions.find(entry => entry.id === item.q);
    if (question) found.push({ delta, question });
  });
  return found;
}

function startHome() {
  const list = document.getElementById("list");
  const status = document.getElementById("status");
  const input = document.getElementById("q");
  const params = new URLSearchParams(location.search);
  const favMode = params.get("fav") === "1";
  const histMode = params.get("hist") === "1";
  const total = DELTAS.reduce((sum, delta) => sum + delta.questions.length, 0);
  document.getElementById("subtitle").textContent = favMode
    ? "Избранные вопросы"
    : histMode
      ? "История"
      : plural(DELTAS.length, "категория", "категории", "категорий") + " · " + plural(total, "вопрос", "вопроса", "вопросов");
  function paintHomeFav() {
    setHeadLink("head-fav", "index.html?fav=1", "Избранное", loadFavs().length, favMode);
    setHeadLink("head-hist", "index.html?hist=1", "История", loadHistory().length, histMode);
  }
  window.paintHeadFav = paintHomeFav;
  paintHomeFav();

  function catalog() {
    input.hidden = false;
    status.textContent = "Выберите категорию или найдите вопрос по всем категориям.";
    const cards = DELTAS.map(delta =>
      '<a class="dcard" href="delta.html?id=' + encodeURIComponent(delta.id) + '">' +
      "<h2>" + esc(delta.title) + "</h2>" +
      "<p>" + plural(delta.questions.length, "вопрос", "вопроса", "вопросов") + " · " +
      plural(delta.parts.length, "раздел", "раздела", "разделов") + "</p></a>"
    ).join("");
    list.innerHTML = '<div class="grid">' + cards + "</div>";
    paintHomeFav();
  }

  function showHits(hits, query, emptyText) {
    const shown = hits.slice(0, 80);
    status.textContent = hits.length
      ? "Найдено " + hits.length + (hits.length > shown.length ? ". Показаны первые " + shown.length + "." : ".")
      : emptyText;
    list.innerHTML = shown.length
      ? shown.map(hit => cardHtml(hit.delta, hit.question, query, true)).join("")
      : '<div class="empty">' + emptyText + "</div>";
  }

  function renderHistory() {
    input.hidden = true;
    const items = loadHistory().filter(entry => BY_ID[entry.d]);
    status.textContent = items.length
      ? plural(items.length, "пройденный тест", "пройденных теста", "пройденных тестов")
      : "Пробных тестов пока нет.";
    const rows = items.map(entry => {
      const delta = BY_ID[entry.d];
      const href = "delta.html?id=" + encodeURIComponent(delta.id) + "&mode=report&hid=" + encodeURIComponent(entry.id);
      return historyCard(href, historyLabel(entry, delta, true), entry.id);
    }).join("");
    list.innerHTML = '<p class="crumb"><a href="index.html">← Все категории</a></p>' +
      (rows || '<div class="empty">Завершённые пробные тесты появятся здесь.</div>');
    paintHomeFav();
  }

  function renderFavs() {
    input.hidden = false;
    const query = input.value.trim();
    const hits = favQuestions().filter(hit => !query || questionHay(hit.delta, hit.question).includes(fold(query)));
    if (!query && !hits.length) {
      status.textContent = "В избранном пока ничего нет.";
      list.innerHTML = '<p class="crumb"><a href="index.html">← Все категории</a></p><div class="empty">Откройте любую категорию и нажмите «В избранное» у вопроса.</div>';
      return;
    }
    showHits(hits, query, "В избранном ничего не найдено.");
    list.insertAdjacentHTML("afterbegin", '<p class="crumb"><a href="index.html">← Все категории</a></p>');
    if (!query) status.textContent = plural(hits.length, "вопрос", "вопроса", "вопросов") + " в избранном.";
  }

  function search() {
    const query = input.value;
    if (histMode) {
      renderHistory();
      return;
    }
    if (favMode) {
      renderFavs();
      return;
    }
    if (query.trim().length < 2) {
      catalog();
      return;
    }
    const hits = [];
    DELTAS.forEach(delta => {
      delta.questions.forEach(question => {
        if (questionHay(delta, question).includes(fold(query))) hits.push({ delta, question });
      });
    });
    showHits(hits, query, "Ничего не найдено. Попробуйте другую формулировку.");
  }

  window.afterFav = favMode ? renderFavs : null;
  window.afterHistory = histMode ? renderHistory : null;
  input.addEventListener("input", search);
  bindLightbox();
  if (histMode) renderHistory();
  else if (favMode) renderFavs();
  else catalog();
}

function partCounts(delta) {
  const counts = {};
  delta.questions.forEach(question => { counts[question.part] = (counts[question.part] || 0) + 1; });
  return counts;
}
function usableQuestions(delta, partIds) {
  return delta.questions.filter(question => {
    if (!question.answers.some(answer => answer.ok === true)) return false;
    if (!partIds) return true;
    return partIds.includes(String(question.part));
  });
}

function startDelta(id) {
  const delta = BY_ID[id];
  const list = document.getElementById("list");
  const status = document.getElementById("status");
  const input = document.getElementById("q");
  const back = document.getElementById("back");
  if (!delta) {
    status.textContent = "Такая категория не найдена.";
    return;
  }
  const params = new URLSearchParams(location.search);
  const mode = params.get("mode") || "";
  const part = params.get("part");
  const home = "delta.html?id=" + encodeURIComponent(id);
  document.title = delta.title + " — Дельта";
  document.getElementById("title").textContent = delta.title;
  document.getElementById("subtitle").textContent =
    plural(delta.questions.length, "вопрос", "вопроса", "вопросов") + " · " +
    plural(delta.parts.length, "раздел", "раздела", "разделов");

  function showMenu() {
    input.hidden = false;
    back.href = "index.html";
    back.textContent = "← Все категории";
    const query = input.value.trim();
    if (query.length >= 2) {
      const hits = delta.questions.filter(question => questionHay(delta, question).includes(fold(query)));
      status.textContent = hits.length ? "Найдено " + hits.length : "Ничего не найдено.";
      list.innerHTML = hits.length
        ? hits.map(question => cardHtml(delta, question, query, false)).join("")
        : '<div class="empty">Ничего не найдено.</div>';
      return;
    }
    const counts = partCounts(delta);
    const sections = delta.parts.filter(item => counts[item.id]).map(item =>
      '<a class="sec" href="' + home + "&part=" + item.id + '"><b>' + esc(item.name) + "</b> <span>(" + counts[item.id] + ")</span></a>"
    ).join("");
    status.textContent = "Выберите раздел или начните пробный тест.";
    list.innerHTML =
      '<div class="stack">' +
      '<a class="btn danger block" href="' + home + '&mode=test">Пробный тест</a>' +
      "</div>" + sections;
  }

  function showPart() {
    input.hidden = false;
    back.href = home;
    back.textContent = "← К разделам";
    const name = delta.partName[Number(part)] || "Раздел";
    document.getElementById("subtitle").textContent = name;
    const query = input.value.trim();
    const shown = delta.questions.filter(question => String(question.part) === String(part) && (!query || questionHay(delta, question).includes(fold(query))));
    status.textContent = "Показано " + shown.length;
    list.innerHTML = shown.length
      ? '<h2 class="group-title" style="text-transform:none;letter-spacing:0;font-size:1.05rem;color:var(--navy)">' + esc(name) + "</h2>" +
        shown.map(question => cardHtml(delta, question, query, false)).join("")
      : '<div class="empty">В этом разделе ничего не найдено.</div>';
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ block: "start" });
  }

  function showFav() {
    input.hidden = false;
    back.href = home;
    back.textContent = "← К разделам";
    document.getElementById("subtitle").textContent = "Избранное";
    const query = input.value.trim();
    const shown = favQuestions().filter(hit => hit.delta.id === id && (!query || questionHay(hit.delta, hit.question).includes(fold(query))));
    status.textContent = shown.length ? plural(shown.length, "вопрос", "вопроса", "вопросов") : "В избранном этой категории пока ничего нет.";
    list.innerHTML = shown.length
      ? shown.map(hit => cardHtml(hit.delta, hit.question, query, false)).join("")
      : '<div class="empty">Нажмите «В избранное» у любого вопроса.</div>';
  }

  function showSetup() {
    input.hidden = true;
    back.href = home;
    back.textContent = "← К разделам";
    document.getElementById("subtitle").textContent = "Пробный тест";
    const counts = partCounts(delta);
    const parts = delta.parts.filter(item => counts[item.id]);
    const boxes = parts.map(item =>
      '<label class="check"><input type="checkbox" class="part-box" value="' + item.id + '" checked> ' + esc(item.name) + " (" + counts[item.id] + ")</label>"
    ).join("");
    status.textContent = "";
    list.innerHTML =
      '<form class="panel" id="setup">' +
      "<h2>Пробный тест</h2>" +
      '<div class="field"><label for="count">Количество вопросов</label><input id="count" type="number" min="1" value="10"></div>' +
      '<div class="field"><label>Разделы</label>' +
      '<label class="check"><input type="checkbox" id="all-parts" checked> Все разделы</label>' +
      boxes + "</div>" +
      '<p class="status" id="limit"></p>' +
      '<button class="btn danger block" type="submit">Начать</button>' +
      '<p class="hint">Вопросы идут по одному. Кнопка «Следующий вопрос» открывает следующий. Отчёт — только после последнего.</p>' +
      '<p class="hint"><a href="' + home + '&mode=history">История прошлых тестов</a></p>' +
      "</form>";
    const form = document.getElementById("setup");
    const countInput = document.getElementById("count");
    const allBox = document.getElementById("all-parts");
    const boxesEl = [...form.querySelectorAll(".part-box")];
    function selectedParts() {
      return boxesEl.filter(box => box.checked).map(box => box.value);
    }
    function refreshLimit() {
      const available = usableQuestions(delta, allBox.checked ? null : selectedParts()).length;
      document.getElementById("limit").textContent = available
        ? "Доступно " + plural(available, "вопрос", "вопроса", "вопросов")
        : "В выбранных разделах нет вопросов.";
      countInput.max = String(Math.max(available, 1));
      if (Number(countInput.value) > available) countInput.value = String(available || 1);
    }
    allBox.addEventListener("change", () => {
      boxesEl.forEach(box => { box.checked = allBox.checked; });
      refreshLimit();
    });
    boxesEl.forEach(box => box.addEventListener("change", () => {
      allBox.checked = boxesEl.every(item => item.checked);
      refreshLimit();
    }));
    form.addEventListener("submit", event => {
      event.preventDefault();
      const partsChosen = allBox.checked ? null : selectedParts();
      const pool = shuffle(usableQuestions(delta, partsChosen));
      let count = Number(countInput.value);
      if (!pool.length || !count || count < 1) return;
      if (count > pool.length) count = pool.length;
      saveTest({
        deltaId: id,
        ids: pool.slice(0, count).map(question => question.id),
        picks: {},
        cursor: 0
      });
      location.href = home + "&mode=run";
    });
    refreshLimit();
  }

  function showRun() {
    input.hidden = true;
    back.href = home + "&mode=test";
    back.innerHTML = '<span class="back-full">← К настройке теста</span><span class="back-mini">←</span>';
    back.title = "К настройке теста";
    back.setAttribute("aria-label", "К настройке теста");
    document.getElementById("subtitle").textContent = "Пробный тест";
    const state = loadTest();
    if (!state || state.deltaId !== id || !state.ids || !state.ids.length) {
      location.href = home + "&mode=test";
      return;
    }
    if (state.cursor < 0 || state.cursor >= state.ids.length) state.cursor = 0;
    const last = state.cursor >= state.ids.length - 1;
    const question = delta.questions.find(item => item.id === state.ids[state.cursor]);
    if (!question) return;
    const choices = question.answers.map((answer, index) => ({ answer, index })).filter(item => item.answer.ok !== null);
    const multi = choices.filter(item => item.answer.ok === true).length > 1;
    const picked = state.picks[question.id] || [];
    status.textContent = "Вопрос " + (state.cursor + 1) + " из " + state.ids.length +
      (delta.partName[question.part] ? " · " + delta.partName[question.part] : "") +
      (multi ? " · можно выбрать несколько ответов" : "");
    const options = choices.map(item => {
      const type = multi ? "checkbox" : "radio";
      const checked = picked.includes(item.index) ? " checked" : "";
      const pics = (item.answer.img || []).map(file => mediaHtml(id, file)).join("");
      return '<label class="choice"><input type="' + type + '" name="pick" value="' + item.index + '"' + checked + "> <span>" +
        esc(item.answer.text) + pics + "</span></label>";
    }).join("");
    const dots = state.ids.map((questionId, index) => {
      const answered = (state.picks[questionId] || []).length > 0;
      const cls = "qdot" + (index === state.cursor ? " on" : "") + (answered ? " done" : "");
      return '<button type="button" class="' + cls + '" data-go="' + index + '">' + (index + 1) + "</button>";
    }).join("");
    list.innerHTML =
      '<div class="qstrip" aria-label="Вопросы теста">' + dots + "</div>" +
      '<article class="card"><p class="q">' + esc(question.text) + "</p>" +
      (question.img || []).map(file => mediaHtml(id, file)).join("") +
      (question.audio ? mediaHtml(id, question.audio) : "") +
      '<form id="picks">' + options + "</form></article>" +
      '<div class="nav-row">' +
      '<button type="button" class="btn solid" id="prev"' + (state.cursor === 0 ? " disabled" : "") + ">Предыдущий</button>" +
      (last
        ? '<button type="button" class="btn danger" id="finish">Завершить тест</button>'
        : '<button type="button" class="btn danger" id="next">Следующий вопрос</button>') +
      "</div>";
    function readPicks() {
      state.picks[question.id] = [...list.querySelectorAll("input[name=pick]:checked")].map(inputEl => Number(inputEl.value));
      saveTest(state);
    }
    function goTo(index) {
      readPicks();
      state.cursor = index;
      saveTest(state);
      showRun();
      window.scrollTo(0, 0);
    }
    list.querySelectorAll("input[name=pick]").forEach(inputEl => inputEl.addEventListener("change", readPicks));
    list.querySelectorAll("[data-go]").forEach(button => {
      button.addEventListener("click", () => goTo(Number(button.dataset.go)));
    });
    const prev = document.getElementById("prev");
    if (prev) prev.addEventListener("click", () => { if (state.cursor > 0) goTo(state.cursor - 1); });
    const next = document.getElementById("next");
    if (next) next.addEventListener("click", () => { if (!last) goTo(state.cursor + 1); });
    const finish = document.getElementById("finish");
    if (finish) finish.addEventListener("click", () => {
      readPicks();
      const entry = pushHistory(id, state);
      location.href = home + "&mode=report&hid=" + encodeURIComponent(entry.id);
    });
  }

  function showHistory() {
    input.hidden = true;
    back.href = home;
    back.textContent = "← К разделам";
    document.getElementById("subtitle").textContent = "История";
    const items = historyFor(id);
    status.textContent = items.length
      ? plural(items.length, "пройденный тест", "пройденных теста", "пройденных тестов")
      : "Пробных тестов пока нет.";
    list.innerHTML = items.length
      ? items.map(entry => historyCard(home + "&mode=report&hid=" + encodeURIComponent(entry.id), historyLabel(entry, delta, false), entry.id)).join("")
      : '<div class="empty">Завершённые пробные тесты сохраняются здесь. Любой можно открыть снова и посмотреть, где ответ был верным, а где нет.</div>';
  }

  function showReport() {
    input.hidden = true;
    const hid = params.get("hid");
    const saved = hid ? loadHistory().find(item => item.id === hid && item.d === id) : null;
    const session = loadTest();
    const state = saved
      ? { deltaId: id, ids: saved.ids, picks: saved.picks || {} }
      : (session && session.deltaId === id ? session : null);
    back.href = home + "&mode=history";
    back.textContent = "← К истории";
    document.getElementById("subtitle").textContent = saved
      ? "Результат · " + formatWhen(saved.at)
      : "Результат теста";
    if (!state || !state.ids || !state.ids.length) {
      location.href = home + "&mode=history";
      return;
    }
    const rows = state.ids.map(questionId => {
      const question = delta.questions.find(item => item.id === questionId);
      if (!question) return null;
      const result = graded(question, state.picks[questionId] || []);
      return { question, result, picks: state.picks[questionId] || [] };
    }).filter(Boolean);
    const correctCount = rows.filter(row => row.result.right).length;
    const wrongCount = rows.length - correctCount;
    status.textContent = "Отчёт по каждому вопросу.";
    const cards = rows.map(row => {
      const answers = row.question.answers.map((answer, index) => {
        if (answer.ok === null) {
          return '<li class="info"><div class="ans-body">' + esc(answer.text) + "</div></li>";
        }
        const chosen = row.picks.includes(index);
        const cls = answer.ok ? "ok" : (chosen ? "no" : "info");
        const icon = answer.ok ? ICON_OK : (chosen ? ICON_NO : "");
        const mark = chosen ? " <b>ваш ответ</b>" : "";
        return '<li class="' + cls + '">' + icon + '<div class="ans-body">' + esc(answer.text) + mark + "</div></li>";
      }).join("");
      return '<article class="card ' + (row.result.right ? "right" : "wrong") + '" id="q' + row.question.id + '">' +
        '<div class="meta"><div><span class="qflag ' + (row.result.right ? "ok" : "bad") + '">' +
        (row.result.right ? "Правильно" : (row.picks.length ? "Ошибка" : "Нет ответа")) +
        "</span> · <b>№ " + row.question.id + "</b> · " + esc(delta.partName[row.question.part] || "") +
        "</div>" + favButton(id, row.question.id) + "</div>" +
        '<p class="q">' + esc(row.question.text) + "</p>" +
        (row.question.img || []).map(file => mediaHtml(id, file)).join("") +
        '<ul class="answers">' + answers + "</ul></article>";
    }).join("");
    list.innerHTML =
      '<div class="summary">' +
      '<button type="button" class="pill ok" data-filter="right">Правильно: ' + correctCount + "</button>" +
      '<button type="button" class="pill bad" data-filter="wrong">Неправильно: ' + wrongCount + "</button>" +
      "</div>" +
      '<div class="empty" id="filter-empty" hidden>Таких вопросов в этом тесте нет.</div>' +
      cards +
      '<div class="nav-row"><a class="btn line" href="' + home + '&mode=test">Ещё раз</a><a class="btn line" href="' + home + '&mode=history">История</a><a class="btn solid" href="' + home + '">К разделам</a></div>';
    let filter = "";
    function applyFilter(next) {
      filter = filter === next ? "" : next;
      list.querySelectorAll("article.card").forEach(card => {
        const match = !filter || card.classList.contains(filter);
        card.hidden = !match;
      });
      list.querySelector('[data-filter="right"]').classList.toggle("on", filter === "right");
      list.querySelector('[data-filter="wrong"]').classList.toggle("on", filter === "wrong");
      const visible = filter === "right" ? correctCount : filter === "wrong" ? wrongCount : rows.length;
      document.getElementById("filter-empty").hidden = visible !== 0;
      status.textContent = filter === "right"
        ? "Показаны только правильные ответы."
        : filter === "wrong"
          ? "Показаны только неправильные ответы."
          : "Отчёт по каждому вопросу.";
    }
    list.querySelector('[data-filter="right"]').addEventListener("click", () => applyFilter("right"));
    list.querySelector('[data-filter="wrong"]').addEventListener("click", () => applyFilter("wrong"));
  }

  const screens = { fav: showFav, test: showSetup, run: showRun, report: showReport, history: showHistory };
  function paintDeltaFav() {
    setHeadLink("head-fav", home + "&mode=fav", "Избранное", loadFavs().filter(item => item.d === id).length, mode === "fav");
    setHeadLink("head-hist", home + "&mode=history", "История", historyFor(id).length, mode === "history");
  }
  function render() {
    document.documentElement.classList.toggle("test-run", mode === "run");
    paintDeltaFav();
    if (part && !mode) showPart();
    else if (screens[mode]) screens[mode]();
    else showMenu();
    if (window.syncHeadHeight) window.syncHeadHeight();
  }
  window.paintHeadFav = paintDeltaFav;
  window.afterFav = (mode === "fav") ? render : null;
  window.afterHistory = (mode === "history") ? render : null;
  input.addEventListener("input", () => {
    if (!mode || mode === "fav" || part) render();
  });
  bindLightbox();
  render();
}
