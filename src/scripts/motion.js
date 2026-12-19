// Cam yüzeyler, düğmeler ve çanta için hareketler. Hareket azaltılırsa geçişler atlanır.
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () =>
  matchMedia("(hover: hover) and (pointer: fine)").matches;

const GLOW =
  ".bagButton,.buy,.filters button,.display,.under,.glass,.store-cta-link,.premium-point,.store-faq-item summary,#market";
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
      void bag.offsetWidth; // restart the catch animation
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

export function initMotion() {
  const root = document.documentElement;
  root.classList.add("motion-ready");

  // Işık imleci takip eder. Her karede en fazla bir güncelleme yapılır.
  let frame = 0;
  let pending = null;
  document.addEventListener(
    "pointermove",
    (event) => {
      if (!finePointer()) return;
      pending = event;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const e = pending;
        const target =
          e.target instanceof Element ? e.target.closest(GLOW) : null;
        if (target) {
          const r = target.getBoundingClientRect();
          target.style.setProperty(
            "--mx",
            ((e.clientX - r.left) / r.width) * 100 + "%",
          );
          target.style.setProperty(
            "--my",
            ((e.clientY - r.top) / r.height) * 100 + "%",
          );
        }
        const magnet =
          !reduced() && e.target instanceof Element
            ? e.target.closest(MAGNETIC)
            : null;
        document.querySelectorAll(".is-magnet").forEach((n) => {
          if (n !== magnet) {
            n.classList.remove("is-magnet");
            n.style.removeProperty("--pull-x");
            n.style.removeProperty("--pull-y");
          }
        });
        if (magnet) {
          const r = magnet.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          magnet.classList.add("is-magnet");
          magnet.style.setProperty("--pull-x", (dx * 5).toFixed(2) + "px");
          magnet.style.setProperty("--pull-y", (dy * 4).toFixed(2) + "px");
        }
      });
    },
    { passive: true },
  );

  // Basılma hissi.
  const press = (on) => (event) => {
    const target =
      event.target instanceof Element
        ? event.target.closest("button, a, summary")
        : null;
    if (!target) return;
    if (on) target.classList.add("is-pressed");
    else
      document
        .querySelectorAll(".is-pressed")
        .forEach((n) => n.classList.remove("is-pressed"));
  };
  document.addEventListener("pointerdown", press(true), { passive: true });
  ["pointerup", "pointercancel", "dragend"].forEach((t) =>
    document.addEventListener(t, press(false), { passive: true }),
  );

  // Kaydırınca üst çubuğu koyulaştır.
  const header = document.querySelector(".nav");
  const onScroll = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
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
