// 18.12: промо-фільм на сторінці (src/components/PromoFilm.astro).
// Режими: «заставка» — тиха петля 8 с, вантажиться лише коли блок близько до екрана (не при економії трафіку
// і не з «менше руху»); «фільм» — повна версія зі звуком у тій самій рамці. Світіння навколо — зменшені кадри
// відео на canvas 48×27, які CSS розмиває (оновлюємо ~8 разів на секунду і лише коли відео грає й видиме).

export function initFilm(): void {
  const root = document.querySelector<HTMLElement>("[data-film]");
  if (!root) return;
  const stage = root.querySelector<HTMLElement>("[data-film-stage]")!;
  const video = root.querySelector<HTMLVideoElement>("[data-film-video]")!;
  const glow = root.querySelector<HTMLCanvasElement>("[data-film-glow]")!;
  const playBtn = root.querySelector<HTMLButtonElement>("[data-film-play]")!;
  const cta = root.querySelector<HTMLElement>("[data-film-cta]")!;
  const bar = root.querySelector<HTMLElement>("[data-film-bar]")!;
  const fill = root.querySelector<HTMLElement>("[data-film-fill]")!;
  const timeEl = root.querySelector<HTMLElement>("[data-film-time]")!;
  const chapEl = root.querySelector<HTMLElement>("[data-film-chap]")!;
  const chapterBtns = [...root.querySelectorAll<HTMLButtonElement>("[data-film-seek]")];
  const chapters = chapterBtns.map((b) => ({ t: Number(b.dataset.filmSeek), title: b.querySelector("b")?.textContent ?? "" }));
  const duration = Number(root.dataset.duration) || 0;
  const ctx = glow.getContext("2d", { willReadFrequently: true });

  const narrow = matchMedia("(max-width: 700px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const lite = reduced || !!conn?.saveData;

  let mode: "teaser" | "film" = "teaser";
  let visible = false;
  let idleTimer = 0;
  let glowTimer = 0;
  let pendingSeek: number | null = null;

  const src = (kind: "loop" | "full") => {
    const tall = narrow.matches;
    if (kind === "loop") return tall ? root.dataset.tallLoop! : root.dataset.wideLoop!;
    return tall ? root.dataset.tall! : root.dataset.wide!;
  };
  const poster = () => (narrow.matches ? root.dataset.tallPoster! : root.dataset.widePoster!);
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  video.poster = poster();

  // ---------- світіння ----------
  // Світлий кадр (у фільмі є білі слайди) дав би сірий туман на всю сторінку — тому чим світліший кадр,
  // тим слабше світіння (середня яскравість зменшеного кадру, 48×27 пікселів — дешево).
  let glowAlpha = 0.6;
  function drawGlow() {
    if (!ctx || video.readyState < 2) return;
    try {
      ctx.drawImage(video, 0, 0, glow.width, glow.height);
      const px = ctx.getImageData(0, 0, glow.width, glow.height).data;
      let sum = 0;
      for (let i = 0; i < px.length; i += 4) sum += 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2];
      const lum = sum / (px.length / 4) / 255;
      const target = Math.min(0.75, Math.max(0.08, 0.8 - lum * 1.4));
      glowAlpha += (target - glowAlpha) * 0.35;
      glow.style.opacity = glowAlpha.toFixed(3);
    } catch { /* кадр ще не готовий */ }
  }
  function startGlow() {
    stopGlow();
    drawGlow();
    glowTimer = window.setInterval(drawGlow, 120);
  }
  function stopGlow() { window.clearInterval(glowTimer); glowTimer = 0; }
  // Перший кадр світіння — з постера, ще до відео.
  const img = new Image();
  img.onload = () => { try { ctx?.drawImage(img, 0, 0, glow.width, glow.height); } catch { /* */ } };
  img.src = poster();

  // ---------- заставка ----------
  function startTeaser() {
    mode = "teaser";
    root.classList.remove("is-playing", "is-paused", "is-idle");
    video.muted = true;
    video.loop = true;
    video.controls = false;
    if (lite) { video.removeAttribute("src"); video.load(); video.poster = poster(); return; }
    if (!video.src.endsWith(src("loop"))) { video.src = src("loop"); }
    if (visible) video.play().catch(() => {});
  }

  // ---------- фільм ----------
  function startFilm(at = 0) {
    mode = "film";
    root.classList.add("is-playing");
    root.classList.remove("is-paused");
    video.loop = false;
    video.muted = false;
    root.classList.toggle("is-muted", false);
    const full = src("full");
    if (!video.src.endsWith(full)) {
      video.src = full;
      pendingSeek = at;
    } else {
      video.currentTime = at;
    }
    video.play().then(() => startGlow()).catch(() => {
      // Браузер не дав грати зі звуком — граємо без звуку, кнопка звуку поруч.
      video.muted = true;
      root.classList.add("is-muted");
      video.play().catch(() => {});
    });
    // Плеєр — у центр екрана.
    const r = stage.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) {
      scrollTo({ top: scrollY + r.top - Math.max(0, (innerHeight - r.height) / 2), behavior: reduced ? "auto" : "smooth" });
    }
    poke();
  }

  video.addEventListener("loadedmetadata", () => {
    if (pendingSeek !== null && mode === "film") { video.currentTime = pendingSeek; pendingSeek = null; }
  });
  video.addEventListener("play", () => { root.classList.remove("is-paused"); if (visible) startGlow(); });
  video.addEventListener("pause", () => { if (mode === "film") root.classList.add("is-paused"); stopGlow(); });
  video.addEventListener("ended", () => {
    if (mode !== "film") return;
    cta.textContent = cta.dataset.again ?? cta.textContent;
    exitFullscreen();
    startTeaser();
  });
  video.addEventListener("timeupdate", () => {
    if (mode !== "film") return;
    const d = video.duration || duration;
    const t = video.currentTime;
    fill.style.width = `${(t / d) * 100}%`;
    timeEl.textContent = `${fmt(t)} / ${fmt(d)}`;
    bar.setAttribute("aria-valuenow", String(Math.floor(t)));
    let idx = 0;
    chapters.forEach((c, i) => { if (t >= c.t) idx = i; });
    chapEl.textContent = chapters[idx]?.title ?? "";
    chapterBtns.forEach((b, i) => b.parentElement?.classList.toggle("is-on", i === idx));
  });

  // ---------- керування ----------
  // Посилання на розділ: #film-51 (так їх вказує VideoObject → Clip) — перше натискання стартує звідти.
  const deep = location.hash.match(/^#film-(\d+)/);
  let startAt = deep ? Number(deep[1]) : 0;
  if (deep) cta.textContent = `${cta.textContent} · ${fmt(startAt)}`;
  playBtn.addEventListener("click", () => { startFilm(startAt); startAt = 0; });
  root.querySelector("[data-film-toggle]")!.addEventListener("click", () => { video.paused ? video.play() : video.pause(); });
  root.querySelector("[data-film-mute]")!.addEventListener("click", () => {
    video.muted = !video.muted;
    root.classList.toggle("is-muted", video.muted);
  });
  root.querySelector("[data-film-close]")!.addEventListener("click", () => { exitFullscreen(); startTeaser(); });
  root.querySelector("[data-film-full]")!.addEventListener("click", () => {
    const v = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (document.fullscreenElement) { exitFullscreen(); return; }
    if (stage.requestFullscreen) stage.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
    else v.webkitEnterFullscreen?.(); // iPhone: системний повноекранний плеєр
  });
  function exitFullscreen() { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }

  function seekFromPointer(e: PointerEvent) {
    const r = bar.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    video.currentTime = k * (video.duration || duration);
  }
  bar.addEventListener("pointerdown", (e) => {
    seekFromPointer(e);
    bar.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => seekFromPointer(ev);
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", () => bar.removeEventListener("pointermove", move), { once: true });
  });
  bar.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { video.currentTime = Math.min(video.duration || duration, video.currentTime + 5); e.preventDefault(); }
    if (e.key === "ArrowLeft") { video.currentTime = Math.max(0, video.currentTime - 5); e.preventDefault(); }
  });

  chapterBtns.forEach((b) => b.addEventListener("click", () => {
    const t = Number(b.dataset.filmSeek);
    if (mode === "film") { video.currentTime = t; video.play().catch(() => {}); poke(); }
    else startFilm(t);
  }));

  // Елементи керування ховаються, коли миша не рухається (лише під час відтворення).
  function poke() {
    root.classList.remove("is-idle");
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => { if (mode === "film" && !video.paused) root.classList.add("is-idle"); }, 2600);
  }
  stage.addEventListener("pointermove", poke);
  stage.addEventListener("click", (e) => {
    if (mode !== "film") return;
    if ((e.target as HTMLElement).closest("[data-film-ui]")) return;
    video.paused ? video.play() : video.pause();
    poke();
  });

  document.addEventListener("keydown", (e) => {
    if (mode !== "film") return;
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "Escape" && !document.fullscreenElement) { startTeaser(); }
    if (e.key === " " && stage.contains(document.activeElement)) { e.preventDefault(); video.paused ? video.play() : video.pause(); }
  });

  // ---------- видимість: вантажимо й граємо лише поруч з екраном ----------
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (mode === "teaser") {
      if (visible) startTeaser();
      else { video.pause(); stopGlow(); }
    } else if (!visible && !video.paused) {
      video.pause(); // фільм пішов з екрана — пауза, звук не грає в нікуди
    }
  }, { rootMargin: "200px 0px" }).observe(stage);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (mode === "teaser") video.pause(); stopGlow(); }
    else if (visible && mode === "teaser") startTeaser();
  });

  // Інша орієнтація екрана — інша версія фільму (16:9 ↔ 9:16).
  narrow.addEventListener("change", () => {
    video.poster = poster();
    if (mode === "teaser") { video.removeAttribute("src"); startTeaser(); }
    else { const t = video.currentTime; video.src = src("full"); pendingSeek = t; video.play().catch(() => {}); }
  });
}
