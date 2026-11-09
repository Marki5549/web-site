// Спільна поведінка всіх сторінок: плавна прокрутка, поява елементів, ефекти.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
export const reduced = () => document.documentElement.classList.contains("reduced");
const finePointer = () => matchMedia("(pointer: fine)").matches;

let lenis: Lenis | null = null;

export function initSite() {
  initSmoothScroll();
  initHeader();
  initMobileMenu();
  initSplit();
  initScrub();
  initReveal();
  initScramble();
  initCounters();
  initParallax();
  if (finePointer() && !reduced()) {
    initCursor();
    initMagnetic();
  }
  initSpotlight();
  // Шрифти можуть змінити висоту блоків — перерахувати тригери після завантаження.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/* ---------- Плавна прокрутка ---------- */
function initSmoothScroll() {
  if (reduced()) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  // Якорі всередині сторінки — плавно, з урахуванням шапки.
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis?.scrollTo(el as HTMLElement, { offset: -80 });
    });
  });
}
export const getLenis = () => lenis;

/* ---------- Шапка: фон після прокрутки, ховається при русі вниз ---------- */
function initHeader() {
  const hdr = document.querySelector<HTMLElement>("[data-hdr]");
  if (!hdr) return;
  let last = 0;
  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle("is-scrolled", y > 24);
    const menuOpen = document.querySelector("[data-burger]")?.getAttribute("aria-expanded") === "true";
    hdr.classList.toggle("is-hidden", !menuOpen && y > 400 && y > last + 4);
    if (y < last - 4) hdr.classList.remove("is-hidden");
    last = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Мобільне меню ---------- */
function initMobileMenu() {
  const btn = document.querySelector<HTMLButtonElement>("[data-burger]");
  const nav = document.querySelector<HTMLElement>("[data-mnav]");
  if (!btn || !nav) return;
  const set = (open: boolean) => {
    btn.setAttribute("aria-expanded", String(open));
    nav.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    open ? lenis?.stop() : lenis?.start();
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && set(false));
}

/* ---------- Заголовки: поява по словах ---------- */
function splitWords(el: Element) {
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const parts = (child.textContent || "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) return frag.append(document.createTextNode(" "));
          const outer = document.createElement("span");
          outer.className = "w";
          const inner = document.createElement("span");
          inner.textContent = p;
          outer.append(inner);
          frag.append(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && (child as Element).tagName !== "BR") {
        walk(child);
      }
    });
  };
  walk(el);
}
function initSplit() {
  const els = document.querySelectorAll<HTMLElement>("[data-split]");
  els.forEach((el) => {
    el.setAttribute("aria-label", el.textContent?.trim() || "");
    splitWords(el);
    el.querySelectorAll(".w").forEach((w) => w.setAttribute("aria-hidden", "true"));
    if (reduced()) return;
    const words = el.querySelectorAll(".w > span");
    gsap.set(words, { yPercent: 115, rotate: 3 });
    ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () =>
        gsap.to(words, {
          yPercent: 0,
          rotate: 0,
          duration: 1.25,
          ease: "expo.out",
          stagger: 0.045,
          delay: Number(el.dataset.delay || 0),
        }),
    });
  });
}

/* ---------- Абзац, що проявляється словами в такт прокрутці ---------- */
function initScrub() {
  document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
    el.classList.add("scrub");
    splitWords(el);
    if (reduced()) return;
    gsap.to(el.querySelectorAll(".w > span"), {
      opacity: 1,
      stagger: 0.08,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
    });
  });
}

/* ---------- Поява блоків ---------- */
function initReveal() {
  const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  if (reduced()) {
    gsap.set(els, { opacity: 1, y: 0 });
    return;
  }
  ScrollTrigger.batch(els, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.09, overwrite: true }),
  });
}

/* ---------- «Шифрування» тексту: випадкові символи складаються в слово ---------- */
const GLYPHS = "ABCDEF0123456789#$%&*+=/<>abcdef░▒▓";
export function scrambleTo(el: HTMLElement, text: string, duration = 1.1) {
  const len = text.length;
  const obj = { p: 0 };
  return gsap.to(obj, {
    p: 1,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      const done = Math.floor(obj.p * len);
      let out = text.slice(0, done);
      for (let i = done; i < len; i++) out += text[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = out;
    },
    onComplete: () => {
      el.textContent = text;
    },
  });
}
export function randomCipher(len: number) {
  let s = "";
  for (let i = 0; i < len; i++) s += "0123456789abcdef"[(Math.random() * 16) | 0];
  return s;
}
function initScramble() {
  document.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
    const final = el.textContent || "";
    if (reduced()) return;
    ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => scrambleTo(el, final, 1.4) });
  });
  // Безперервний «шифротекст» — рядки, що постійно змінюються.
  document.querySelectorAll<HTMLElement>("[data-cipher]").forEach((el) => {
    const len = Number(el.dataset.cipher) || 24;
    el.textContent = randomCipher(len);
    if (reduced()) return;
    let visible = false;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(el);
    setInterval(() => visible && (el.textContent = randomCipher(len)), 110 + Math.random() * 80);
  });
}

/* ---------- Лічильники ---------- */
function initCounters() {
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const end = Number(el.dataset.count);
    if (reduced()) return (el.textContent = String(end));
    const obj = { v: 0 };
    el.textContent = "0";
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(obj, { v: end, duration: 1.8, ease: "expo.out", onUpdate: () => (el.textContent = String(Math.round(obj.v))) }),
    });
  });
}

/* ---------- Паралакс ---------- */
function initParallax() {
  if (reduced()) return;
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax) || 80;
    gsap.fromTo(
      el,
      { y: -amount / 2 },
      { y: amount / 2, ease: "none", scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
}

/* ---------- Курсор ---------- */
function initCursor() {
  const c = document.querySelector<HTMLElement>("[data-cursor]");
  if (!c) return;
  const xTo = gsap.quickTo(c, "x", { duration: 0.45, ease: "power3" });
  const yTo = gsap.quickTo(c, "y", { duration: 0.45, ease: "power3" });
  addEventListener("pointermove", (e) => {
    c.classList.add("is-on");
    xTo(e.clientX);
    yTo(e.clientY);
  });
  document.addEventListener("pointerleave", () => c.classList.remove("is-on"));
  document.addEventListener("pointerover", (e) => {
    const t = (e.target as Element).closest("a, button, [data-hover], summary, input, select, textarea, label");
    c.classList.toggle("is-hover", !!t);
  });
}

/* ---------- «Магнітні» кнопки ---------- */
function initMagnetic() {
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.28);
      yTo((e.clientY - r.top - r.height / 2) * 0.38);
    });
    el.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}

/* ---------- Світло за курсором на картках ---------- */
function initSpotlight() {
  document.querySelectorAll<HTMLElement>(".card").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}
