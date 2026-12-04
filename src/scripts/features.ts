// Сторінка «Можливості»: каталог (фільтр, пошук, розгортання, посилання на картку) і чотири інтерактивні демонстрації.
import { ScrollTrigger, getLenis, reduced } from "./site";

type Dict = Record<string, any>;
const $ = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => root.querySelector<T>(sel)!;
const $$ = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => [...root.querySelectorAll<T>(sel)];
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

export function initFeatures() {
  const raw = document.getElementById("labs-i18n")?.textContent;
  const L: Dict = raw ? JSON.parse(raw) : {};
  initLabTabs();
  const a = document.querySelector<HTMLElement>('[data-lab="approval"]');
  const b = document.querySelector<HTMLElement>('[data-lab="offline"]');
  const c = document.querySelector<HTMLElement>('[data-lab="geo"]');
  const d = document.querySelector<HTMLElement>('[data-lab="duress"]');
  if (a) labApproval(a, L.a);
  if (b) labOffline(b, L.b);
  if (c) labGeo(c, L.c);
  if (d) labDuress(d, L.d);
  initCatalog();
}

/* ============================ Вкладки лабораторії ============================ */
function initLabTabs() {
  const tabs = $$<HTMLButtonElement>(document, "[data-lab-tab]");
  const panels = $$(document, '[role="tabpanel"][data-lab]');
  const select = (i: number) => {
    tabs.forEach((t, k) => t.setAttribute("aria-selected", String(k === i)));
    panels.forEach((p, k) => (p.hidden = k !== i));
    ScrollTrigger.refresh();
  };
  tabs.forEach((t, i) => t.addEventListener("click", () => select(i)));
  // стрілки на клавіатурі
  tabs.forEach((t, i) =>
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      tabs[n].focus();
      select(n);
    }),
  );
}

/* ============================ A. Схвалення телефона ============================ */
function labApproval(root: HTMLElement, L: Dict) {
  let admins = 1;
  let idx = 0;
  const seq = () => (admins === 2 ? [0, 1, 2, 3, 4] : [0, 1, 2, 4]);
  const next = $<HTMLButtonElement>(root, "[data-a-next]");
  const steps = $$(root, "[data-a-steps] li");
  const shows = $$(root, "[data-show]");
  const sigs = $(root, "[data-a-sigs]");
  const need = $(root, "[data-a-need]");
  const res = $(root, "[data-a-attack-res]");

  const render = () => {
    const step = seq()[idx];
    steps.forEach((li) => {
      const i = Number(li.dataset.i);
      li.hidden = !!li.dataset.two && admins === 1;
      li.classList.toggle("on", i === step);
      li.classList.toggle("done", seq().includes(i) && seq().indexOf(i) < idx);
    });
    steps.filter((li) => !li.hidden).forEach((li, k) => ($(li, ".num").textContent = String(k + 1).padStart(2, "0")));
    shows.forEach((el) => (el.hidden = !el.dataset.show!.split(",").includes(String(step))));
    sigs.textContent = step === 3 ? "1" : "0";
    need.textContent = String(admins);
    next.disabled = idx >= seq().length - 1;
  };
  next.addEventListener("click", () => {
    if (idx < seq().length - 1) idx++;
    render();
  });
  $(root, "[data-a-reset]").addEventListener("click", () => {
    idx = 0;
    render();
  });
  $$<HTMLButtonElement>(root, "[data-a-admins] button").forEach((btn) =>
    btn.addEventListener("click", () => {
      admins = Number(btn.dataset.v);
      $$(root, "[data-a-admins] button").forEach((x) => x.setAttribute("aria-pressed", String(x === btn)));
      idx = 0;
      render();
    }),
  );
  $$<HTMLButtonElement>(root, "[data-a-attack]").forEach((btn) =>
    btn.addEventListener("click", () => {
      res.textContent = L.attackRes[Number(btn.dataset.aAttack)];
      res.classList.add("bad");
    }),
  );
  render();
}

/* ============================ B. Телефон без зв'язку ============================ */
function labOffline(root: HTMLElement, L: Dict) {
  const lockEl = $<HTMLInputElement>(root, "[data-b-lock]");
  const wipeEl = $<HTMLInputElement>(root, "[data-b-wipe]");
  const actEl = $<HTMLSelectElement>(root, "[data-b-action]");
  const pinEl = $<HTMLInputElement>(root, "[data-b-pin]");
  const rstEl = $<HTMLInputElement>(root, "[data-b-restart]");
  const tEl = $<HTMLInputElement>(root, "[data-b-t]");
  const axis = $(root, "[data-b-axis]");
  const state = $(root, "[data-b-state]");
  const bad = $(root, "[data-b-bad]");
  const ml = $(root, "[data-b-ml]");
  const mw = $(root, "[data-b-mw]");
  const fmt = (h: number) => (h < 48 ? `${h} ${L.hours}` : `${Math.floor(h / 24)} ${L.days} ${h % 24} ${L.hours}`);

  const update = () => {
    let lock = Number(lockEl.value);
    const wipeD = Number(wipeEl.value);
    const wipeH = wipeD * 24;
    const t = Number(tEl.value);
    const action = Number(actEl.value);
    let invalid = false;
    if (lock >= wipeH) {
      lock = Math.max(1, wipeH - 1);
      lockEl.value = String(lock);
      invalid = true;
    }
    bad.hidden = !invalid;
    $(root, "[data-b-lock-o]").textContent = String(lock);
    $(root, "[data-b-wipe-o]").textContent = String(wipeD);
    $(root, "[data-b-t-o]").textContent = fmt(t);

    const lp = (lock / 720) * 100;
    const wp = (wipeH / 720) * 100;
    axis.style.setProperty("--l", `${lp}%`);
    axis.style.setProperty("--w", `${wp}%`);
    axis.style.setProperty("--t", `${Math.min(99.6, (t / 720) * 100)}%`);
    ml.style.left = `${lp}%`;
    mw.style.left = `${wp}%`;
    const close = wp - lp < 16;
    ml.style.transform = close ? "translateX(-100%)" : "translateX(-50%)";
    mw.style.transform = close ? "translateX(0)" : "translateX(-50%)";

    const pin = pinEl.checked;
    const restarted = rstEl.checked;
    const locked = pin && (t >= lock || restarted);
    let title: string, desc: string, cls: string;
    const extra: string[] = [];
    if (t >= wipeH) {
      title = [L.a0T, L.a1T, L.a2T][action];
      desc = [L.a0D, L.a1D, L.a2D][action];
      cls = action === 0 ? "warn" : "bad";
      if (locked) extra.push(L.lockD);
    } else if (locked) {
      title = L.lockT;
      desc = restarted && t < lock ? L.restartD : L.lockD;
      cls = "warn";
    } else if (!pin && (t >= lock || restarted)) {
      title = L.noPinT;
      desc = L.noPinD;
      cls = "ok";
    } else {
      title = L.okT;
      desc = L.okD;
      cls = "ok";
    }
    if (action === 2 && t >= wipeH - 24 && t < wipeH) extra.push(L.warnD);
    state.innerHTML = `<p class="state__t ${cls}">${esc(title)}</p><p>${esc(desc)}</p>${extra.map((x) => `<p>${esc(x)}</p>`).join("")}`;
  };
  [lockEl, wipeEl, actEl, pinEl, rstEl, tEl].forEach((el) => el.addEventListener("input", update));
  update();
}

/* ============================ C. Незвичні переміщення ============================ */
function labGeo(root: HTMLElement, L: Dict) {
  const PLACES = [
    { c: "Lviv", r: "Lviv", cc: "UA" },
    { c: "Kyiv", r: "Kyiv City", cc: "UA" },
    { c: "London", r: "England", cc: "GB" },
    { c: "Frankfurt", r: "Hesse", cc: "DE" },
  ];
  let mode = 1;
  let revoked = false;
  let hist: (typeof PLACES)[number][] = [];
  const log = $(root, "[data-c-log]");
  const histEl = $(root, "[data-c-hist]");
  const badge = $(root, "[data-c-badge]");
  const restore = $<HTMLButtonElement>(root, "[data-c-restore]");
  const consent = $<HTMLInputElement>(root, "[data-c-consent]");

  const add = (text: string, cls = "") => {
    log.querySelector(".evlog__empty")?.remove();
    const li = document.createElement("li");
    li.textContent = text;
    if (cls) li.className = cls;
    log.prepend(li);
  };
  const paint = () => {
    histEl.textContent = hist.length ? hist.map((p) => `${p.c}, ${p.cc}`).join(" → ") : L.histEmpty;
    badge.textContent = revoked ? L.revoked : L.active;
    badge.className = `chip ${revoked ? "chip--bad" : "chip--ok"}`;
    restore.hidden = !revoked;
  };
  const visit = (i: number) => {
    const p = PLACES[i];
    const label = L.places[i];
    if (revoked) return add(L.revokedMsg, "warn");
    if (mode === 0) return add(`${label}: ${L.off}`);
    if (!consent.checked) return add(`${label}: ${L.noConsent}`, "warn");
    const prev = hist[hist.length - 1];
    hist.push(p);
    if (!prev) add(`${L.first}: ${p.c}, ${p.cc}`, "ok");
    else if (prev.cc !== p.cc) {
      if (mode === 1) add(`${L.country}: ${prev.c}, ${prev.cc} → ${p.c}, ${p.cc}`, "warn");
      else {
        add(`${L.blocked} (${prev.c}, ${prev.cc} → ${p.c}, ${p.cc})`, "bad");
        revoked = true;
        hist = [];
      }
    } else if (prev.r !== p.r) add(`${L.city}: ${prev.c} → ${p.c}`, "warn");
    else add(L.same);
    paint();
  };
  $$<HTMLButtonElement>(root, "[data-c-places] button").forEach((btn) => btn.addEventListener("click", () => visit(Number(btn.dataset.p))));
  $$<HTMLButtonElement>(root, "[data-c-mode] button").forEach((btn) =>
    btn.addEventListener("click", () => {
      mode = Number(btn.dataset.v);
      $$(root, "[data-c-mode] button").forEach((x) => x.setAttribute("aria-pressed", String(x === btn)));
      if (mode === 0) hist = []; // вимкнення політики видаляє історію
      paint();
    }),
  );
  restore.addEventListener("click", () => {
    revoked = false;
    hist = [];
    add(L.restoredMsg, "ok");
    paint();
  });
  $(root, "[data-c-clear]").addEventListener("click", () => {
    log.innerHTML = `<li class="evlog__empty">${esc(L.empty)}</li>`;
  });
  paint();
}

/* ============================ D. PIN видалення ============================ */
function labDuress(root: HTMLElement, L: Dict) {
  const MAIN = "4829";
  const DURESS = "7316";
  let entered = "";
  let wrong = 0;
  const phone = $(root, "[data-d-phone]");
  const dots = $$(root, "[data-d-dots] i");
  const msg = $(root, "[data-d-msg]");
  const person = $(root, "[data-d-person]");
  const server = $(root, "[data-d-server]");
  const what = $(root, "[data-d-what]");

  const paintDots = () => dots.forEach((d, i) => d.classList.toggle("on", i < entered.length));
  const set = (state: "locked" | "open" | "wiped", kind: "main" | "face" | "duress" | "idle") => {
    phone.dataset.state = state;
    const t = {
      idle: [L.idle[0], L.idle[1], L.idle[2]],
      main: [L.okP, L.okS, L.okW],
      face: [L.okP, L.okS, L.faceW],
      duress: [L.wipeP, L.wipeS, L.wipeW],
    }[kind];
    person.textContent = t[0];
    server.textContent = t[1];
    what.textContent = t[2];
  };
  const evaluate = () => {
    if (entered === DURESS) set("wiped", "duress");
    else if (entered === MAIN) set("open", "main");
    else {
      wrong++;
      msg.textContent = `${L.wrong}${wrong >= 5 ? " · 30 s" : ""}`;
      const row = $(root, "[data-d-dots]");
      row.classList.remove("shake");
      void row.offsetWidth;
      row.classList.add("shake");
    }
    entered = "";
    paintDots();
  };
  $$<HTMLButtonElement>(root, "[data-k]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (phone.dataset.state !== "locked") return;
      const k = btn.dataset.k!;
      msg.textContent = "";
      if (k === "back") entered = entered.slice(0, -1);
      else if (k === "face") return set("open", "face");
      else if (entered.length < 4) entered += k;
      paintDots();
      if (entered.length === 4) setTimeout(evaluate, reduced() ? 0 : 160);
    }),
  );
  $(root, "[data-d-reset]").addEventListener("click", () => {
    entered = "";
    wrong = 0;
    msg.textContent = "";
    paintDots();
    set("locked", "idle");
  });
}

/* ============================ Каталог ============================ */
function initCatalog() {
  const tools = document.querySelector<HTMLElement>("[data-tools]");
  if (!tools) return;
  const cards = $$(document, ".fc");
  const groups = $$(document, ".grp");
  const chips = $$<HTMLButtonElement>(tools, "[data-cat]");
  const input = $<HTMLInputElement>(tools, "[data-q]");
  const count = $(tools, "[data-shown-count]");
  const none = $(document, "[data-none]");
  const total = Number(tools.dataset.total);
  let cat = "all";
  let q = "";

  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const okCat = cat === "all" || c.dataset.cat === cat || (cat === "new" && c.dataset.new === "1");
      const okQ = !q || c.dataset.text!.includes(q);
      c.hidden = !(okCat && okQ);
      if (!c.hidden) shown++;
    });
    groups.forEach((g) => {
      const vis = g.querySelectorAll(".fc:not([hidden])").length;
      g.hidden = vis === 0;
      $(g, "[data-grp-n]").textContent = String(vis);
    });
    count.textContent = `${tools.dataset.shown} ${shown} ${tools.dataset.of} ${total}`;
    none.hidden = shown > 0;
    ScrollTrigger.refresh();
  };
  const setCat = (c: string) => {
    cat = c;
    chips.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.cat === c)));
  };
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      setCat(chip.dataset.cat!);
      apply();
    }),
  );
  input.addEventListener("input", () => {
    q = input.value.trim().toLowerCase();
    apply();
  });
  $(document, "[data-reset]").addEventListener("click", () => {
    input.value = "";
    q = "";
    setCat("all");
    apply();
  });

  const toggle = (card: HTMLElement, open?: boolean) => {
    const btn = card.querySelector<HTMLButtonElement>(".fc__btn[aria-expanded]");
    const det = card.querySelector<HTMLElement>(".fc__d");
    if (!btn || !det) return;
    const want = open ?? btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(want));
    det.hidden = !want;
    $(btn, "[data-more]").hidden = want;
    $(btn, "[data-less]").hidden = !want;
    ScrollTrigger.refresh();
  };
  cards.forEach((card) => card.querySelector(".fc__btn[aria-expanded]")?.addEventListener("click", () => toggle(card)));

  const openFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const card = document.getElementById(id);
    if (!card || !card.classList.contains("fc")) return;
    if (card.hidden) {
      input.value = "";
      q = "";
      setCat("all");
      apply();
    }
    toggle(card, true);
    card.classList.add("is-target");
    setTimeout(() => card.classList.remove("is-target"), 3000);
    setTimeout(() => {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(card, { offset: -170 });
      else card.scrollIntoView({ block: "center" });
    }, 120);
  };
  apply();
  addEventListener("hashchange", openFromHash);
  openFromHash();
}
