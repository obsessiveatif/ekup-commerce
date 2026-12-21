// Bakır deseni yalnızca kart görünür alana geldiğinde yükle.
let activeCleanup = null;

function initDithering(card, motion) {
  const host = card.querySelector("[data-store-dither]");
  if (!host) return () => {};

  let shader = null;
  let loading = false;
  let failed = false;
  let hovered = false;
  let visible = false;
  let suspended = false;
  let disposed = false;

  async function load() {
    if (shader || loading || failed || disposed) return;
    loading = true;
    try {
      const { mountCTADithering } = await import("./cta-dithering.js");
      if (disposed) return;
      shader = mountCTADithering(host);
      host.parentElement.dataset.ready = "true";
      card.dataset.shader = "ready";
      sync();
    } catch {
      failed = true;
      host.replaceChildren();
      card.dataset.shader = "unavailable";
    } finally {
      loading = false;
    }
  }

  function sync() {
    if (disposed) return;
    const inView = visible && !document.hidden && !suspended;
    const speed =
      inView &&
      !motion.matches &&
      !document.documentElement.classList.contains("resting")
        ? hovered
          ? 0.6
          : 0.2
        : 0;
    card.dataset.inView = String(inView);
    card.dataset.shaderSpeed = String(speed);
    shader?.setSpeed(speed);
    if (inView && !shader) load();
  }

  function pointerEnter() {
    hovered = true;
    sync();
  }
  function pointerLeave() {
    hovered = false;
    sync();
  }
  function pageHide() {
    suspended = true;
    sync();
  }
  function pageShow() {
    suspended = false;
    sync();
  }

  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          sync();
        })
      : null;
  if (observer) observer.observe(card);
  else visible = true;
  card.addEventListener("pointerenter", pointerEnter);
  card.addEventListener("pointerleave", pointerLeave);
  document.addEventListener("visibilitychange", sync);
  document.addEventListener("ekup:ambience", sync);
  window.addEventListener("pagehide", pageHide);
  window.addEventListener("pageshow", pageShow);
  motion.addEventListener("change", sync);
  sync();

  return () => {
    disposed = true;
    observer?.disconnect();
    shader?.dispose();
    card.removeEventListener("pointerenter", pointerEnter);
    card.removeEventListener("pointerleave", pointerLeave);
    document.removeEventListener("visibilitychange", sync);
    document.removeEventListener("ekup:ambience", sync);
    window.removeEventListener("pagehide", pageHide);
    window.removeEventListener("pageshow", pageShow);
    motion.removeEventListener("change", sync);
  };
}

function initFAQ(section) {
  const items = [...section.querySelectorAll(".store-faq-item")];
  const summaries = items.map((item) => item.querySelector("summary"));
  let inView = false;

  function syncVisibility() {
    section.dataset.inView = String(inView && !document.hidden);
  }

  function toggle(event) {
    const opened = event.target;
    if (!opened.open || !items.includes(opened)) return;
    // Aynı ismi taşıyan soru gruplarını desteklemeyen tarayıcılar için.
    items.forEach((item) => {
      if (item !== opened) item.open = false;
    });
  }

  function keydown(event) {
    const current = summaries.indexOf(event.target);
    if (current < 0) return;
    let next;
    if (event.key === "ArrowDown") next = (current + 1) % summaries.length;
    else if (event.key === "ArrowUp")
      next = (current + summaries.length - 1) % summaries.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = summaries.length - 1;
    else return;
    event.preventDefault();
    summaries[next]?.focus();
  }

  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          syncVisibility();
        })
      : null;
  if (observer) observer.observe(section);
  else inView = true;
  items.forEach((item) => item.addEventListener("toggle", toggle));
  section.addEventListener("keydown", keydown);
  document.addEventListener("visibilitychange", syncVisibility);
  syncVisibility();

  return () => {
    observer?.disconnect();
    items.forEach((item) => item.removeEventListener("toggle", toggle));
    section.removeEventListener("keydown", keydown);
    document.removeEventListener("visibilitychange", syncVisibility);
  };
}

export function initStoreSections() {
  activeCleanup?.();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cleanups = [
    ...[...document.querySelectorAll("[data-store-cta]")].map((card) =>
      initDithering(card, motion),
    ),
    ...[...document.querySelectorAll("[data-store-faq]")].map(initFAQ),
  ];
  let disposed = false;
  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    cleanups.forEach((dispose) => dispose());
    document.removeEventListener("astro:before-swap", cleanup);
    if (activeCleanup === cleanup) activeCleanup = null;
  };
  activeCleanup = cleanup;
  document.addEventListener("astro:before-swap", cleanup, { once: true });
  return cleanup;
}
