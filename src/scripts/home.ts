// Поведінка головної сторінки: 3D-сцена, «Шлях одного речення», демонстрація «Тривоги».
import { gsap, ScrollTrigger, reduced, scrambleTo, randomCipher } from "./site";

export function initHomePage() {
  initHero();
  initJourney();
  initEmergency();
}

function initHero() {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-hero-canvas]");
  if (!canvas) return;
  const q = (k: string) => document.querySelector<HTMLElement>(`[data-l="${k}"]`)!;
  const stage = canvas.parentElement!;
  // Режим економії трафіку: 3D-сцену не вантажимо, лишається статичний фон.
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) {
    stage.classList.add("no-webgl");
    return;
  }
  // Three.js — окремий файл, і запускаємо його лише після завантаження сторінки, коли браузер вільний:
  // перший показ тексту (LCP) не чекає на 3D. Сцена й так з'являється плавно (полотно проявляється за 1,4 с).
  const start = () =>
    import("./hero-scene").then(({ initHeroScene }) => {
      initHeroScene(canvas, { a: q("a"), s: q("s"), b: q("b") }, { reduced: reduced() });
      // Підписи «Пристрій A / Сервер / Пристрій B» показуємо лише коли сцена справді працює (інакше вони в куті).
      if (!stage.classList.contains("no-webgl")) stage.classList.add("is-live");
    });
  const idle = (cb: () => void) =>
    "requestIdleCallback" in window ? requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 200);
  if (document.readyState === "complete") idle(start);
  else addEventListener("load", () => idle(start), { once: true });
}

export function initJourney() {
  const section = document.querySelector<HTMLElement>("[data-journey]");
  const pin = document.querySelector<HTMLElement>("[data-journey-pin]");
  const jv = document.querySelector<HTMLElement>("[data-jv]");
  if (!section || !pin || !jv) return;
  const steps = [...section.querySelectorAll<HTMLElement>("[data-jstep]")];
  const bar = section.querySelector<HTMLElement>("[data-journey-bar]")!;
  const a = jv.querySelector<HTMLElement>("[data-bubble-a]")!;
  const b = jv.querySelector<HTMLElement>("[data-bubble-b]")!;
  const plain = a.textContent || "";
  const cipher = randomCipher(Math.max(24, plain.length + 6));
  let current = -1;

  const go = (i: number) => {
    if (i === current) return;
    const prev = current;
    current = i;
    jv.dataset.step = String(i);
    steps.forEach((s, k) => s.classList.toggle("is-on", k === i));
    if (reduced()) {
      a.textContent = i >= 1 ? cipher : plain;
      return;
    }
    if (i >= 1 && prev < 1) scrambleTo(a, cipher, 0.9);
    if (i < 1 && prev >= 1) scrambleTo(a, plain, 0.7);
    if (i === 3) {
      b.textContent = cipher.slice(0, plain.length);
      scrambleTo(b, plain, 1.1);
    }
  };

  if (reduced()) {
    steps.forEach((s) => s.classList.add("is-on"));
    jv.dataset.step = "3";
    return;
  }
  go(0);
  ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: "+=320%",
    pin,
    scrub: true,
    anticipatePin: 1,
    onUpdate: (self) => {
      gsap.set(bar, { scaleX: self.progress });
      go(Math.min(3, Math.floor(self.progress * 4.0001)));
    },
  });
}

function initEmergency() {
  const box = document.querySelector<HTMLElement>("[data-emergency] .emv");
  if (!box) return;
  const devs = [...box.querySelectorAll<HTMLElement>(".emv__dev")];
  const btn = box.querySelector<HTMLElement>("[data-em-btn]")!;
  const act = box.querySelector<HTMLElement>("[data-em-active]")!;
  const rev = box.querySelector<HTMLElement>("[data-em-revoked]")!;
  const total = devs.length;
  let tl: gsap.core.Timeline | null = null;

  const reset = () => {
    tl?.kill();
    devs.forEach((d) => d.classList.remove("is-off"));
    btn.classList.remove("is-fired");
    act.textContent = String(total);
    rev.textContent = "0";
  };
  const run = () => {
    reset();
    if (reduced()) {
      devs.forEach((d) => d.classList.add("is-off"));
      btn.classList.add("is-fired");
      act.textContent = "0";
      rev.textContent = String(total);
      return;
    }
    let n = 0;
    tl = gsap.timeline({ delay: 0.5 });
    tl.add(() => btn.classList.add("is-fired"));
    // Хвиля від центру сітки.
    const order = devs
      .map((d, i) => ({ d, dist: Math.hypot((i % 8) - 3.5, Math.floor(i / 8) - 1.5) + Math.random() * 0.6 }))
      .sort((x, y) => x.dist - y.dist);
    order.forEach(({ d }, i) => {
      tl!.add(() => {
        d.classList.add("is-off");
        n++;
        act.textContent = String(total - n);
        rev.textContent = String(n);
      }, 0.35 + i * 0.045);
    });
  };

  ScrollTrigger.create({ trigger: box, start: "top 70%", onEnter: run, onEnterBack: undefined });
  box.querySelector("[data-em-replay]")?.addEventListener("click", run);
}
