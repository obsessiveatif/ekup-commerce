// Filmden etkileşimli cama geçerken aynı yansımaları koruyan 1672 × 941 referans koordinatları.
const packs = [
  [334, 358, 264, 359],
  [805, 113, 222, 316],
  [1135, 304, 250, 355],
];
const tau = Math.PI * 2;
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);

export function makeOrbit(stage, motion) {
  const layer = stage.querySelector(".finale");
  const plates = layer.querySelectorAll(".plate");
  const items = [...layer.querySelectorAll(".jewel")];
  const control = stage.querySelector(".skip-motion");
  const pointer = matchMedia("(hover:hover) and (pointer:fine)");
  const art = new Image();
  art.src = "/assets/film/amber.png";
  items.forEach((el, i) => {
    const [x, y, w, h] = packs[i];
    Object.assign(el.style, { width: w + "px", height: h + "px" });
    el.querySelector(".facet").style.backgroundPosition =
      -x + "px " + -y + "px";
  });
  let angle = 0,
    turn = 0,
    paused = motion.matches,
    visible = true,
    running = false;
  let start = 0,
    last = 0,
    frame = 0,
    drag = null,
    swiped = false,
    width = 0,
    height = 0;
  function position(t) {
    const w = width,
      h = height,
      mobile = w <= 760 || w / h <= 1.12;
    const initial = mobile ? w / 1460 : Math.max(w / 1672, h / 941);
    const cx = mobile ? 0.5 * w : 0.665 * w,
      cy = mobile ? 0.608 * h : 0.614 * h;
    const scale = mix(
      initial,
      mobile
        ? Math.min(w / 805, h / 765)
        : Math.min(Math.max((1.18 * w) / 1672, h / 850), w / 1110, h / 660),
      t,
    );
    const left = mix((w - initial * 1672) / 2, cx - 864 * scale, t);
    const top = mix(
      (mobile ? 0.49 : 0.5) * h - (initial * 941) / 2,
      cy - 595 * scale,
      t,
    );
    if (t < 1 || layer.dataset.geometry !== w + "x" + h) {
      const matrix =
        "translate3d(" + left + "px," + top + "px,0) scale(" + scale + ")";
      for (const el of plates)
        if (el.style.transform !== matrix) el.style.transform = matrix;
      layer.style.setProperty("--dusk", t);
      layer.dataset.geometry = t === 1 ? w + "x" + h : "";
    }
    items.forEach((item, i) => {
      const [x, y, bw, bh] = packs[i];
      const theta = angle + ((i - 1) * tau) / 3;
      const depth = -Math.cos(theta);
      const X = cx + Math.sin(theta) * w * (mobile ? 0.343 : 0.231);
      const Y =
        (mobile ? 0.562 : 0.504) * h + depth * (mobile ? 0.143 : 0.2) * h;
      const s = mix(
        initial,
        Math.min(
          ((mobile ? 0.228 : 0.135) * w) / bw,
          ((mobile ? 0.18 : 0.314) * h) / bh,
        ) *
          (1 + 0.115 * depth),
        t,
      );
      const px = mix((w - 1672 * initial) / 2 + (x + bw / 2) * initial, X, t);
      const py = mix(
        (mobile ? 0.49 : 0.5) * h -
          (941 * initial) / 2 +
          (y + bh / 2) * initial,
        Y,
        t,
      );
      // Camın dar ışık çizgisi paketin açı değişimini izler.
      item.style.setProperty(
        "--glint",
        (Math.sin(theta) * 105 * t).toFixed(1) + "%",
      );
      item.style.transform =
        "translate3d(" +
        px +
        "px," +
        py +
        "px,0) translate(-50%,-50%) perspective(1000px) rotateY(" +
        -Math.sin(theta) * 7 * t +
        "deg) scale(" +
        s +
        ")";
      item.style.zIndex = 100 + Math.round(85 * depth);
    });
  }
  function schedule() {
    if (!frame && visible && running && !document.hidden)
      frame = requestAnimationFrame(update);
  }
  // İşaretçi paketteyken ya da pencere açıkken gereksiz kare hesaplama.
  function canRotate() {
    return (
      !paused &&
      !drag &&
      !(pointer.matches && layer.querySelector(".vessel:hover")) &&
      !layer.querySelector(":focus-visible") &&
      !document.querySelector("dialog[open],.menu-open")
    );
  }
  layer.addEventListener("pointerout", schedule);
  layer.addEventListener("focusout", schedule);
  document.addEventListener("ekup:ambience", schedule);
  document.addEventListener("close", schedule, true);
  function update(now) {
    frame = 0;
    const dt = Math.max(0, Math.min(50, now - last));
    last = now;
    const t = motion.matches
      ? 1
      : ease(Math.min(1, Math.max(0, (now - start - 160) / 1800)));
    if (turn) {
      const d =
        motion.matches || Math.abs(turn) < 0.001
          ? turn
          : turn * (1 - Math.exp(-dt / 182));
      angle += d;
      turn -= d;
    } else if (canRotate()) {
      angle += dt * 0.0002 * t;
    }
    position(t);
    if (turn || t < 1 || canRotate()) schedule();
  }
  function size() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    schedule();
  }
  new ResizeObserver(size).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  }).observe(stage);
  document.addEventListener("visibilitychange", schedule);
  function reflect() {
    control.setAttribute(
      "aria-label",
      paused ? "Play rotation" : "Pause rotation",
    );
    control.classList.toggle("stopped", paused);
  }
  control.onclick = () => {
    paused = !paused;
    reflect();
    schedule();
  };
  stage.querySelectorAll("[data-turn]").forEach(
    (b) =>
      (b.onclick = () => {
        turn += (+b.dataset.turn * tau) / 3;
        schedule();
      }),
  );
  layer.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    swiped = false;
    turn = 0;
    drag = {
      id: e.pointerId,
      angle,
      x: e.clientX,
      lastX: e.clientX,
      time: e.timeStamp,
      velocity: 0,
    };
  });
  layer.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!swiped && Math.abs(dx) < 7) return;
    if (!swiped) layer.setPointerCapture(e.pointerId);
    swiped = true;
    const elapsed = Math.max(8, e.timeStamp - drag.time);
    const speed = (((e.clientX - drag.lastX) / width) * 4.8) / elapsed;
    drag.velocity = drag.velocity * 0.55 + speed * 0.45;
    drag.lastX = e.clientX;
    drag.time = e.timeStamp;
    angle = drag.angle + (dx / width) * 4.8;
    schedule();
  });
  const release = (e) => {
    if (e.pointerId !== drag?.id) return;
    if (
      swiped &&
      !paused &&
      !motion.matches &&
      e.type === "pointerup" &&
      e.timeStamp - drag.time < 90
    )
      turn = Math.max(-0.38, Math.min(0.38, drag.velocity * 65));
    drag = null;
    schedule();
  };
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  layer.addEventListener(
    "click",
    (e) => {
      if (swiped && e.detail) {
        e.preventDefault();
        e.stopPropagation();
        swiped = false;
      }
    },
    true,
  );
  return (active) => {
    cancelAnimationFrame(frame);
    frame = 0;
    running = active;
    if (!running) return;
    start = last = performance.now();
    angle = 0;
    turn = 0;
    layer.dataset.geometry = "";
    paused = motion.matches;
    reflect();
    size();
    position(motion.matches ? 1 : 0);
  };
}
