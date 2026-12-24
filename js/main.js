/* אחוזה בנגב, ערד | אתר לדוגמה
   הטקסטים והתמונות מהמודעה ב-Weekend */

const photo = (k) => `img/photos/${k}.webp`;
const thumb = (k) => `img/thumbs/${k}.webp`;

// ---------- הגדרות ----------
const BIZ = {
  key: "negev-palace",
  phone: "054-845-5308",   // המספר בכפתור הוואטסאפ של המודעה
  wa: "972548455308",
  name: "אחוזה בנגב",
  place: "הגלעד 27, ערד",   // כשיש מיקום מדויק: להוסיף lat ו-lng
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const PHOTOS = {
  "view": [1504, 847, "הנוף מהמרפסת, וים המלח ברקע"],
  "valley": [1199, 900, "הנוף המדברי"],
  "pool": [1600, 847, "הבריכה"],
  "pool-2": [1200, 900, "שולחן ליד הבריכה"],
  "spa": [1600, 847, "הג'קוזי על הדק"],
  "living": [1600, 847, "הסלון והיציאה לחצר"],
  "table": [1600, 847, "שולחן ערוך באולם האוכל"],
  "hall": [1600, 847, "פינת האוכל הגדולה"],
  "deck": [1600, 847, "שולחן אוכל בחוץ"],
  "deck-2": [1600, 847, "פינת ישיבה על הדק"],
  "swing": [1600, 847, "נדנדה ופינת ישיבה"],
  "garden": [1600, 847, "כיסאות על הדשא"],
  "hammock": [1600, 847, "ערסל בחצר"],
  "billiard": [1326, 900, "שולחן הביליארד"],
  "jump": [1600, 847, "הטרמפולינה והבאנג'י"],
  "play": [1208, 900, "בית משחק לילדים"],
  "oven": [1200, 900, "מנגל ותנור בחצר"],
  "path": [1200, 900, "השביל לאורך הקיר הוורוד"],
  "room": [1600, 847, "חדר שינה עם שתי מיטות"],
  "room-2": [1600, 847, "חדר שינה"],
  "room-3": [1600, 847, "מגבות וסבונים בחדר"],
  "room-4": [1600, 847, "חדר עם מיטת תינוק"],
  "room-5": [1195, 900, "חדר עם שתי מיטות"],
  "bunks": [1600, 847, "חדר עם מיטות קומתיים"],
  "bath": [1600, 847, "חדר רחצה עם מקלחת"],
};

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["pool", "pool"], ["table", "in"], ["swing", "out"], ["view", "out"], ["room", "rooms"],
  ["spa", "pool"], ["jump", "out"], ["living", "in"], ["garden", "out"], ["path", "out"],
  ["bunks", "rooms"], ["billiard", "out"], ["hall", "in"], ["pool-2", "pool"], ["deck", "out"],
  ["room-3", "rooms"], ["hammock", "out"], ["oven", "out"], ["room-2", "rooms"], ["play", "out"],
  ["valley", "out"], ["bath", "rooms"], ["deck-2", "out"], ["room-4", "rooms"], ["room-5", "rooms"],
];
const GAL_TABS = [["all", "הכל"], ["pool", "בריכה"], ["out", "החצר והנוף"], ["in", "בתוך הבית"], ["rooms", "חדרים"]];
const REVIEWS = [
  [
    "ענת",
    "דצמבר 2026",
    "נקי, מאובזר, בריכה מחוממת וג'קוזי ענק. תקשורת נוחה עם בעלי המקום"
  ],
  [
    "אהרן",
    "יולי 2026",
    "חצר ממש גדולה עם דשא שלא נגמר. בריכה וגקוזי נקיים, ובאנג'י שהקפיץ את הילדים לגובה.."
  ],
  [
    "אריק",
    "יולי 2024",
    "ווילה גדולה ורחבת ידיים, יש מקום לכולם"
  ],
  [
    "ריתן",
    "יוני 2024",
    "מתאים למשפחות גדולות."
  ]
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
const WHERE = BIZ.lat ? `${BIZ.lat},${BIZ.lng}` : encodeURIComponent(BIZ.place);
$("#waze").href = `https://waze.com/ul?${BIZ.lat ? "ll" : "q"}=${WHERE}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${WHERE}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => { z = 1; imgs.forEach((im, i) => { im.style.zIndex = i === cur ? 1 : 0; im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); }); };
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- a frame with photos that change ----------
const frame = (box, onShow, enter = (im) => im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" })) => {
  let list = [], at = 0, z = 0;
  const show = async (n) => {
    const me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    onShow(c, at, list.length);
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await enter(im, box).finished;
    old.forEach((o) => o.remove());
  };
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(list, at, zoom);
  });
  let x0 = null, y0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) show(at + (dx > 0 ? 1 : -1)); });
  return (l) => { list = l; const s = $(".steps", box); if (s) s.hidden = l.length < 2; show(0); };
};
const near = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: "700px" }).observe(el);

$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- reviews ----------
if ($(".revs")) $(".revs").innerHTML = REVIEWS.map(([n, d, t]) => `<blockquote><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></blockquote>`).join("");

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 10, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b>, בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b>, עזיבה: <b>${heDate(cout)}</b>, ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("villa")) lines.push("וילה: " + f.get("villa"));
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = BIZ.key + "-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));


// ---------- the bar gets a line under it after the opening ----------
new IntersectionObserver(([e]) => $(".head").classList.toggle("solid", !e.isIntersecting), { rootMargin: "-110px 0px 0px" }).observe($(".hero"));

// runs once the part is near, and then again with every scroll
const follow = (el, fn) => near(el, () => { let due = 0; const go = () => { due = due || requestAnimationFrame(() => { due = 0; fn(); }); }; addEventListener("scroll", go, { passive: true }); addEventListener("resize", go); fn(); });

// ---------- the trampoline: jump higher and the desert opens behind the fence ----------
(() => {
  const box = $(".tramp"), cv = $("canvas", box), say = $(".say", box), c = cv.getContext("2d");
  const MAT = 0.9, GR = 7.8, VMAX = 14, D = 5;                    // meters; the jumper is five meters from the eye
  let W = 0, H = 0, F = 0, HZ = 0, z = MAT, v = 2.4, cam = 1.65, spin = 0, turn = 0, want = 0, now = 0, last = 0, run = false, seen = false, started = false, word = "";
  const hill = (seed, amp) => (x) => Math.sin(x * 2.1 + seed) * amp * 0.5 + Math.sin(x * 5.3 + seed * 2.7) * amp * 0.32 + Math.sin(x * 11.7 + seed * 5.1) * amp * 0.18;
  const near1 = hill(1.3, 1.1), far1 = hill(4.2, 1.3), moab = hill(2.4, 6);
  const Y = (h, d) => HZ + ((cam - h) * F) / d, X = (x) => W / 2 + (x * F) / D;
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; if (!W) return; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); HZ = H * 0.43; F = Math.min(H * 0.9, W * 0.98); draw(); };
  const land = (f, h, d, col) => { c.beginPath(); c.moveTo(0, H); for (let i = 0; i <= 60; i++) { const x = i / 60; c.lineTo(x * W, Y(h + f(x * Math.min(3.4, W / 330)), d)); } c.lineTo(W, H); c.fillStyle = col; c.fill(); };
  const draw = () => {
    const sky = c.createLinearGradient(0, 0, 0, HZ + 40); sky.addColorStop(0, "#6fbfd8"); sky.addColorStop(0.62, "#cfe9e6"); sky.addColorStop(1, "#fbe0b6"); c.fillStyle = sky; c.fillRect(0, 0, W, H);
    c.beginPath(); c.arc(W * 0.22, HZ * 0.42, Math.min(W, H) * 0.055, 0, 7); c.fillStyle = "#fff6da"; c.fill();
    // the far mountains, the sea, and two rows of hills
    land(moab, 15, 240, "#b98a93"); c.fillStyle = "#1f97a8"; c.fillRect(0, Y(0, 230), W, H); c.fillStyle = "rgba(255,255,255,.5)"; c.fillRect(0, Y(0, 230), W, Math.max(1, F * 0.004));
    land(far1, 3.5, 60, "#c0785a"); land(near1, 2.6, 26, "#dda169"); c.fillStyle = "#ecc48c"; c.fillRect(0, Y(0, 24), W, H);
    for (let i = 0; i < 14; i++) { const d = 11 + ((i * 7.31 + i * i * 0.7) % 11), x = ((i * 0.618 + 0.07) % 1) * W, r = F / d; c.beginPath(); c.ellipse(x, Y(0.25, d), r * 0.55, r * 0.34, 0, 0, 7); c.fillStyle = i % 3 ? "#8b9a57" : "#a7793f"; c.fill(); }
    // the bamboo fence and the lawn
    const ft = Y(2.2, 9), fb = Y(0, 9);
    if (ft < H) { c.fillStyle = "#e2bd72"; c.fillRect(0, ft, W, fb - ft); c.fillStyle = "rgba(120,78,24,.34)"; const s = Math.max(6, F / 62); for (let x = 0; x < W; x += s) c.fillRect(x, ft + ((x * 7.3) % 5), 1.6, fb - ft); c.fillStyle = "rgba(120,78,24,.45)"; c.fillRect(0, ft + (fb - ft) * 0.2, W, 3); c.fillRect(0, ft + (fb - ft) * 0.72, W, 3); }
    if (fb < H) { const g = c.createLinearGradient(0, fb, 0, fb + F * 0.7); g.addColorStop(0, "#4f8f3a"); g.addColorStop(1, "#76b24a"); c.fillStyle = g; c.fillRect(0, fb, W, H - fb); }
    // the poles, the trampoline and the cords
    const m = F / D, R = 1.75 * m, my = Y(MAT, D), ry = Math.min(R * 0.9, Math.max(5, (R * (cam - MAT)) / D)), dip = z < MAT ? (MAT - z) * m : 0;
    c.lineCap = "round"; c.lineWidth = m * 0.09; c.strokeStyle = "#44545c"; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X(s * 2.05), Y(0, D)); c.lineTo(X(s * 2.05), Y(4.6, D)); c.stroke(); }
    if (my - ry < H) {
      c.lineWidth = m * 0.07; c.strokeStyle = "#2f3d44"; for (const s of [-0.95, -0.42, 0.42, 0.95]) { c.beginPath(); c.moveTo(X(1.75 * s), my + ry * 0.4); c.lineTo(X(1.75 * s), Y(0, D) + ry * 0.5); c.stroke(); }
      c.beginPath(); c.ellipse(W / 2, my, R, ry, 0, 0, 7); c.fillStyle = "#1f6f8b"; c.fill();
      c.beginPath(); c.ellipse(W / 2, my + dip * 0.25, R * 0.84, ry * 0.82 + dip * 0.3, 0, 0, 7); c.fillStyle = "#2b2f36"; c.fill();
    }
    const fy = Y(z, D), wy = fy - m * 0.62; c.lineWidth = Math.max(1.5, m * 0.03); c.strokeStyle = "#f3b233"; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X(s * 2.05), Y(4.55, D)); c.lineTo(W / 2 + s * m * 0.13, wy); c.stroke(); }
    // the jumper
    const air = z > MAT + 0.15, up = v > 0, bend = z < MAT ? Math.min(0.2, (MAT - z) * 0.6) : 0, L = (x1, y1, x2, y2, w, col) => { c.lineWidth = w * m; c.strokeStyle = col; c.beginPath(); c.moveTo(x1 * m, y1 * m); c.lineTo(x2 * m, y2 * m); c.stroke(); };
    c.save(); c.translate(W / 2, wy + bend * m); c.rotate(spin); const k = air ? (up ? 0.06 : 0.2) : 0.1, a = air ? (up ? -0.62 : -0.3) : 0.1;
    L(-0.06, 0.08, -k - 0.02, 0.56 - bend * 2, 0.13, "#24506e"); L(0.06, 0.08, k + 0.02, 0.56 - bend * 2, 0.13, "#24506e"); L(-k - 0.02, 0.58 - bend * 2, -k - 0.08, 0.59 - bend * 2, 0.1, "#fff"); L(k + 0.02, 0.58 - bend * 2, k + 0.08, 0.59 - bend * 2, 0.1, "#fff");
    L(-0.1, -0.3, -0.4, -0.3 + a * 0.7, 0.09, "#e8b48c"); L(0.1, -0.3, 0.4, -0.3 + a * 0.7, 0.09, "#e8b48c"); L(0, -0.24, 0, 0.02, 0.3, "#ef5a3c"); L(-0.14, 0.05, 0.14, 0.05, 0.06, "#f3b233");
    c.beginPath(); c.arc(0, -0.62 * m, 0.17 * m, 0, 7); c.fillStyle = "#e8b48c"; c.fill(); c.beginPath(); c.arc(0, -0.65 * m, 0.18 * m, Math.PI, 0); c.fillStyle = "#4a2a1c"; c.fill(); c.restore();
  };
  const tell = () => { const t = !started ? "לוחצים כדי לקפוץ" : cam > 8 ? "הנה ים המלח" : cam > 5 ? "רואים את ההרים" : cam > 2.9 ? "מעל הגדר" : "לוחצים כשהרגליים למטה"; if (t !== word && (v <= 0 || cam > 2.9 || !started)) { word = t; say.textContent = t; } };
  const step = (dt) => {
    now += dt; const was = z;
    if (z < MAT) v += (90 * (MAT - z) - GR) * dt; else v -= GR * dt;
    z += v * dt;
    if (was < MAT && z >= MAT && v > 0) { const good = now - want < 0.75; v = good ? Math.min(VMAX, Math.max(v, 3.2) + 1.9) : Math.max(started ? 2.4 : 1.6, v * 0.8); if (good) want = -9; }
    if (turn > 0) { const s = Math.min(turn, dt * 9); turn -= s; spin += s; if (turn <= 0) spin = 0; }
    cam += (Math.max(1.65, z + 0.75) - cam) * Math.min(1, dt * 9); if (z < MAT + 0.4 && turn <= 0) spin = 0;
  };
  const loop = (t) => { if (!run) return; const dt = Math.min(0.034, last ? (t - last) / 1000 : 0.016); last = t; for (let i = 0; i < 4; i++) step(dt / 4); draw(); tell(); box.dataset.cam = cam.toFixed(1); box.dataset.z = z.toFixed(2); box.dataset.v = v.toFixed(2); requestAnimationFrame(loop); };
  const go = () => { const r = seen && (started || !reduce); if (r && !run) { run = true; last = 0; requestAnimationFrame(loop); } else if (!r) run = false; };
  const press = () => {
    if (!started) { started = true; go(); want = now + 0.3; return; }
    const left = z <= MAT ? 0 : (v + Math.sqrt(v * v + 2 * GR * (z - MAT))) / GR;
    if (left < 0.34) want = now; else if (z > 1.9 && turn <= 0) turn = Math.PI * 2;
  };
  box.addEventListener("pointerdown", press); box.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }, { threshold: 0.2 }).observe(box);
  new ResizeObserver(size).observe(cv); size();
})();
