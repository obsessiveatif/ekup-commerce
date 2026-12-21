// Cam yüzeyler, düğmeler ve çanta için hareketler. Hareket azaltılırsa geçişler atlanır.
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => motion.matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

const GLOW =
  ".bagButton,.buy,.filters button,.display,.under,.glass,.store-cta-link,.lens,.product-media,.options button";
const MAGNETIC = ".bagButton,.buy,.store-cta-link,.glass-pill";
function visibleBag() {
  return [...document.querySelectorAll(".nav [data-cart-open]")].find(
    (n) => n.getClientRects().length,
  );
}

// Paketin başlangıç noktasından çanta simgesine uçuşu bitince işlem tamamlanır.
export function flyToBag(trigger, imageSrc, anchor) {
  const bag = visibleBag();
  if (!trigger || !bag || reduced()) {
    bag?.classList.remove("bag-catch");
    confirmButton(trigger);
    return Promise.resolve();
  }
  const holder = trigger.closest(".vessel, dialog, article") || trigger;
  const source = holder.querySelector("img") || trigger;
  const from = anchor || source.getBoundingClientRect();
  const to = bag.getBoundingClientRect();
  const size = Math.min(140, Math.max(70, from.height * 0.55));
  const ghost = document.createElement("img");
  ghost.src = imageSrc;
  ghost.alt = "";
  ghost.className = "bag-flight";
  ghost.style.width = size * 0.78 + "px";
  ghost.style.height = size + "px";
  document.body.append(ghost);

  const x0 = from.left + from.width / 2 - (size * 0.78) / 2;
  const y0 = from.top + from.height / 2 - size / 2;
  const x1 = to.left + to.width / 2 - (size * 0.78) / 2;
  const y1 = to.top + to.height / 2 - size / 2;
  const peak = Math.min(y0, y1) - Math.max(60, Math.abs(x1 - x0) * 0.18);
  const midX = x0 + (x1 - x0) * 0.55;

  trigger.classList.add("is-sending");
  const flight = ghost.animate(
    [
      {
        transform: `translate(${x0}px, ${y0}px) scale(.9) rotate(0deg)`,
        opacity: 0,
      },
      {
        transform: `translate(${x0}px, ${y0 - 26}px) scale(1.04) rotate(-4deg)`,
        opacity: 1,
        offset: 0.18,
      },
      {
        transform: `translate(${midX}px, ${peak}px) scale(.62) rotate(9deg)`,
        opacity: 1,
        offset: 0.62,
      },
      {
        transform: `translate(${x1}px, ${y1 - 10}px) scale(.26) rotate(-2deg)`,
        opacity: 1,
        offset: 0.9,
      },
      {
        transform: `translate(${x1}px, ${y1 + 4}px) scale(.12) rotate(0deg)`,
        opacity: 0,
      },
    ],
    { duration: 790, easing: "cubic-bezier(.45,.05,.25,1)", fill: "forwards" },
  );
  return new Promise((resolve) => {
    const land = () => {
      ghost.remove();
      trigger.classList.remove("is-sending");
      bag.classList.remove("bag-catch");
      void bag.offsetWidth; // Hızlı ikinci dokunuşta yakalama hareketini tekrarla.
      bag.classList.add("bag-catch");
      setTimeout(() => bag.classList.remove("bag-catch"), 900);
      confirmButton(trigger);
      setTimeout(resolve, 130);
    };
    flight.finished.then(land, land);
  });
}

// Düğmenin geçici eklendi durumu.
function confirmButton(button) {
  if (!button?.matches?.(".buy")) return;
  button.classList.add("is-added");
  setTimeout(() => button.classList.remove("is-added"), 1600);
}

// Çevresel ışık ve yansımalar sadece görünür bölümde çalışır.
function ambience() {
  const root = document.documentElement;
  const toggle = document.querySelector("#ambience");
  const blocks = document.querySelectorAll("[data-ambient]");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      entry.target.classList.toggle("lit", entry.isIntersecting);
  });
  blocks.forEach((el) => observer.observe(el));
  function sync() {
    const off =
      document.hidden ||
      !!document.querySelector("dialog[open],.menu-open") ||
      root.classList.contains("quiet") ||
      reduced();
    if (root.classList.contains("resting") === off) return;
    root.classList.toggle("resting", off);
    document.dispatchEvent(new Event("ekup:ambience"));
  }
  if (toggle)
    toggle.addEventListener("click", () => {
      const quiet = root.classList.toggle("quiet");
      toggle.title = quiet
        ? "Resume decorative motion"
        : "Pause decorative motion";
      toggle.setAttribute("aria-label", toggle.title);
      sync();
    });
  const changes = new MutationObserver(sync);
  document
    .querySelectorAll("dialog")
    .forEach((el) =>
      changes.observe(el, { attributes: true, attributeFilter: ["open"] }),
    );
  changes.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  sync();
}

// Seçili düğmenin gerçek boyutunu kullan. Yazı tipi, ekran veya görünürlük değişebilir.
function trackSelectors() {
  for (const bar of document.querySelectorAll(".filters")) {
    const position = () => {
      const chosen = bar.querySelector('[aria-pressed="true"]');
      if (!chosen?.offsetWidth) return;
      bar.style.setProperty("--left", chosen.offsetLeft + "px");
      bar.style.setProperty("--top", chosen.offsetTop + "px");
      bar.style.setProperty("--wide", chosen.offsetWidth + "px");
      bar.style.setProperty("--high", chosen.offsetHeight + "px");
      bar.classList.add("tracked");
    };
    const layout = new ResizeObserver(position);
    layout.observe(bar);
    bar.querySelectorAll("button").forEach((n) => layout.observe(n));
    new MutationObserver(position).observe(bar, {
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-pressed"],
    });
    position();
  }
}

// Kalan ürünler yeni konumlarına kayar, yeniden görünenler hafifçe yükselir.
export function filterShelf(value) {
  const cards = [...document.querySelectorAll(".shelf article")];
  const start = cards.map((card) =>
    card.hidden ? null : card.getBoundingClientRect(),
  );
  cards.forEach((card) => {
    card.getAnimations().forEach((anim) => anim.cancel());
    card.classList.remove("reveal", "is-revealed");
    card.hidden = value !== "all" && card.dataset.category !== value;
  });
  if (reduced()) return;
  let delay = 0;
  const end = cards.map((card) => card.getBoundingClientRect());
  cards.forEach((card, i) => {
    if (card.hidden) return;
    const a = start[i],
      b = end[i];
    const from = a
      ? { translate: a.left - b.left + "px " + (a.top - b.top) + "px" }
      : { opacity: 0, translate: "0 16px", scale: 0.96 };
    card.animate([from, { opacity: 1, translate: "0 0", scale: 1 }], {
      duration: 500,
      easing: "cubic-bezier(.2,.78,.2,1)",
      fill: "backwards",
      delay: a ? 0 : (delay += 45),
    });
  });
}

export function initMotion() {
  ambience();
  trackSelectors();
  const root = document.documentElement;
  root.classList.add("motion-ready");

  // Işık imleci takip eder. Her karede en fazla bir güncelleme yapılır.
  const beam = document.querySelector(".sunlight");
  let frame = 0;
  let pending = null,
    lastTarget = null,
    lastMagnet = null;
  document.addEventListener(
    "pointermove",
    (event) => {
      if (!finePointer.matches || reduced()) return;
      pending = event;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const e = pending;
        if (
          beam &&
          !root.classList.contains("resting") &&
          e.target instanceof Element &&
          e.target.closest(".stage[data-scene='0']:not(.playing)")
        ) {
          beam.style.setProperty("--beam-x", e.clientX + "px");
          beam.style.setProperty("--beam-y", e.clientY + scrollY + "px");
        }
        const target =
          e.target instanceof Element ? e.target.closest(GLOW) : null;
        if (lastTarget !== target) {
          lastTarget?.style.removeProperty("--tilt");
          lastTarget = target;
        }
        if (target) {
          const r = target.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const u = (e.clientX - r.left) / r.width,
            v = (e.clientY - r.top) / r.height;
          target.style.setProperty("--mx", (100 * u).toFixed(2) + "%");
          target.style.setProperty("--my", (100 * v).toFixed(2) + "%");
          if (target.matches(".display"))
            target.style.setProperty("--tilt", (12 * u - 6).toFixed(2) + "deg");
        }
        const magnet =
          e.target instanceof Element ? e.target.closest(MAGNETIC) : null;
        if (magnet !== lastMagnet) {
          lastMagnet?.style.removeProperty("--pull-x");
          lastMagnet?.style.removeProperty("--pull-y");
          lastMagnet = magnet;
        }
        if (magnet) {
          const r = magnet.getBoundingClientRect();
          magnet.style.setProperty(
            "--pull-x",
            (((e.clientX - r.left) / r.width - 0.5) * 5).toFixed(2) + "px",
          );
          magnet.style.setProperty(
            "--pull-y",
            (((e.clientY - r.top) / r.height - 0.5) * 4).toFixed(2) + "px",
          );
        }
      });
    },
    { passive: true },
  );

  // Basılma hissi.
  let pressed;
  const release = () => {
    pressed?.classList.remove("is-pressed");
    pressed = null;
  };
  document.addEventListener(
    "pointerdown",
    (e) => {
      release();
      if (e.button !== 0 || !e.isPrimary) return;
      pressed = e.target.closest("button,a,summary");
      pressed?.classList.add("is-pressed");
    },
    { passive: true },
  );
  ["pointerup", "pointercancel", "dragend", "blur"].forEach((t) =>
    window.addEventListener(t, release, { passive: true }),
  );

  // Filmden ayrıldığında üst çubuğu açık zemine geçir.
  const header = document.querySelector(".nav");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
    document.body.classList.toggle("past", scrollY > innerHeight * 0.85);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // Bölümleri görünür olduklarında bir kez hareketlendir.
  if (reduced() || typeof IntersectionObserver === "undefined") return;
  const groups = [
    [".range > h2, .range > h1, .range > .filters", 0],
    [".shelf article", 1],
    [".lesson > *", 1],
    [".store-cta-card", 0],
    [".faq > div:first-child", 0],
    [".store-faq-item", 1],
    [".premium-point", 1],
    [".lens, #premium-title", 0],
    [".paper > *", 0],
    ["#about article", 0],
    ["footer > *", 1],
  ];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        setTimeout(
          () => entry.target.classList.remove("reveal", "is-revealed"),
          1500,
        );
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.04 },
  );
  for (const [selector, stagger] of groups) {
    document.querySelectorAll(selector).forEach((node, i) => {
      if (node.closest("dialog") || node.matches("[hidden]")) return;
      node.classList.add("reveal");
      if (stagger)
        node.style.setProperty("--reveal-delay", Math.min(i, 6) * 90 + "ms");
      observer.observe(node);
    });
  }
}
