import { makeOrbit } from "./orbit.js";
import { scenes } from "./film-copy.js";

export function startFilm() {
  const stage = document.querySelector(".stage");
  if (!stage) return;
  const one = (s) => stage.querySelector(s);
  const film = one("#film"),
    still = one("#still"),
    next = one("#next"),
    finale = one(".finale"),
    actions = one(".pick"),
    toggle = one(".spin-controls");
  const labels = [...stage.querySelectorAll("[data-stop]")];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const last = scenes.length - 1;
  const screen = one(".screen");
  const cropStops = [
    [0, 88],
    [1.4, 88],
    [4.2, 50],
    [5.35, 50],
    [6.9, 26],
    [8.83, 30],
    [10.2, 72],
    [12.1, 50],
    [30, 50],
  ];
  function frameShot(seconds) {
    const index = cropStops.findIndex(([t]) => t > seconds);
    const [a, x] = cropStops[Math.max(0, index - 1)],
      [b, y] = cropStops[index] || [31, 50];
    const u = index < 0 ? 1 : Math.max(0, Math.min(1, (seconds - a) / (b - a)));
    screen.style.setProperty(
      "--tracking",
      x + (y - x) * u * u * (3 - 2 * u) + "%",
    );
    const landing = Math.min(1, Math.max(0, (seconds - 27.3) / 2.55));
    screen.style.setProperty("--land", landing * landing * (3 - 2 * landing));
    screen.style.setProperty(
      "--wide",
      Math.max(0, Math.min(1, (seconds - 15.9) / 1.8)),
    );
  }
  let at = 0,
    target = 0,
    playing = false,
    suspended = false,
    failed = false,
    timer = 0,
    monitor = 0,
    lastWheel = 0,
    lastStop = 0,
    wheelSum = 0;
  const frames = scenes.map((s, i) => {
    const img = new Image();
    img.src = "/assets/film/" + i + ".webp";
    return img;
  });
  const orbit = makeOrbit(stage, motion);
  function stopTimers() {
    clearTimeout(timer);
    cancelAnimationFrame(monitor);
  }
  function hold(i) {
    const arrived = playing && !failed;
    stopTimers();
    film.pause();
    film.playbackRate = 1;
    playing = false;
    suspended = false;
    target = at = i;
    lastStop = performance.now();
    stage.dataset.scene = i;
    frameShot(scenes[i].frame / 24);
    stage.classList.remove("playing", "suspended");
    const scene = scenes[i];
    one("#chapter").textContent = scene.name;
    one("h1 span").textContent = scene.title;
    one("h1 em").textContent = scene.em;
    const body = one(".caption p");
    const accent = i === last ? "Yours." : i === 1 ? "BLESSED DNA" : "";
    body.textContent = scene.note;
    if (accent) {
      const [before, after] = scene.note.split(accent);
      const mark = document.createElement("i");
      mark.textContent = accent;
      body.replaceChildren(before, mark, after);
    }
    one("#nextText").textContent =
      i === last ? "Shop the collection" : i ? "Continue" : "Scroll to begin";
    labels.forEach((b, j) => {
      if (i === j) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
      b.style.setProperty("--progress", j <= i ? "100%" : "0%");
    });
    still.src = frames[i].src;
    still.alt = [
      "Ripe coffee cherries on the branch",
      "Two pale seeds inside a coffee cherry",
      "A copper roaster releasing coffee into a cooling tray",
      "Roasted beans tumbling into the grinder",
      "",
    ][i];
    still.hidden = false;
    one(".film-status").textContent = "";
    const finish = i === last;
    actions.hidden = finale.hidden = !finish;
    toggle.hidden = !finish;
    orbit(finish);
    if (finish && one(".film-row").contains(document.activeElement))
      one(".vessel").focus({ preventScroll: true });
    if (!motion.matches && arrived) {
      const surface = finish ? finale : still;
      surface.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: finish ? 270 : 130,
        easing: "ease-out",
      });
    }
    reveal(finish ? 940 : arrived ? 190 : 0);
  }
  function reveal(delay) {
    if (!motion.matches) {
      for (const [i, el] of [
        ...stage.querySelectorAll(
          "#chapter,.caption h1 span,.caption h1 em,.caption p,.caption .to-coffees",
        ),
      ].entries()) {
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [
            { opacity: 0, transform: "translateY(18px)", filter: "blur(4px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          ],
          {
            duration: 790,
            delay: delay + i * 92,
            easing: "cubic-bezier(.2,.74,.23,1)",
            fill: "backwards",
          },
        );
      }
    }
  }
  frameShot(0);
  const welcome = document.querySelector("#welcome");
  if (welcome)
    welcome.addEventListener(
      "close",
      () => {
        if (!playing && at === 0) reveal(30);
      },
      { once: true },
    );
  function error() {
    failed = true;
    if (playing) {
      hold(target);
      one(".film-status").textContent = "Still frames";
    }
  }
  function tick() {
    if (!playing || suspended) return;
    if (film.currentTime >= (scenes[target].frame - 0.3) / 24 || film.ended) {
      hold(target);
      return;
    }
    // Durakta yavaşlarken Safari’nin her karede yeniden hız ayarlamasını önle.
    const remaining = scenes[target].frame / 24 - film.currentTime;
    const elapsed = film.currentTime - scenes[at].frame / 24;
    const ramp = Math.max(0, Math.min(1, remaining / 0.57, elapsed / 0.32));
    const rate =
      Math.round(12 * (0.5 + 0.5 * ramp * ramp * (3 - 2 * ramp))) / 12;
    if (film.playbackRate !== rate) film.playbackRate = rate;
    frameShot(film.currentTime);
    const start = scenes[at].frame;
    labels[target].style.setProperty(
      "--progress",
      Math.max(
        0,
        (100 * (film.currentTime * 24 - start)) /
          (scenes[target].frame - start),
      ) + "%",
    );
    monitor = requestAnimationFrame(tick);
  }
  function resume() {
    stage.classList.remove("suspended");
    suspended = false;
    const t = target;
    one("#nextText").textContent = "Pause";
    timer = setTimeout(error, 9000);
    film
      .play()
      .then(() => {
        if (!playing || target !== t || suspended) return;
        clearTimeout(timer);
        still.hidden = true;
        timer = setTimeout(error, 31000);
        tick();
      })
      .catch((e) => {
        if (playing && t === target && !suspended && e.name !== "AbortError")
          error();
      });
  }
  function pause() {
    suspended = true;
    stage.classList.add("suspended");
    film.pause();
    stopTimers();
    one("#nextText").textContent = "Resume";
  }
  function go(i) {
    if (i < 0 || (at === last && i <= last)) return;
    if (scrollY > 2 && i <= last)
      window.scrollTo({ top: 0, behavior: "instant" });
    if (i > last) {
      document
        .querySelector("#collection")
        .scrollIntoView({ behavior: motion.matches ? "instant" : "smooth" });
      return;
    }
    if (playing || i !== at + 1 || motion.matches || failed) {
      hold(i);
      return;
    }
    target = i;
    film.playbackRate = 0.5;
    playing = true;
    stage.classList.add("playing");
    if (Math.abs(film.currentTime - scenes[at].frame / 24) > 0.07)
      film.currentTime = scenes[at].frame / 24;
    resume();
  }
  film.addEventListener("error", error);
  film.addEventListener("ended", () => {
    if (playing) hold(target);
  });
  next.onclick = () =>
    playing ? (suspended ? resume() : pause()) : go(at + 1);
  labels.forEach((b, i) => (b.onclick = () => go(i)));
  const available = () =>
    scrollY < 3 &&
    !document.querySelector("dialog[open],.menu-open") &&
    innerHeight > 430;
  function gesture(dir) {
    if (at === last) return;
    if (playing) {
      if (suspended) resume();
      return;
    }
    go(at + dir);
  }
  window.addEventListener(
    "wheel",
    (e) => {
      if (
        !available() ||
        e.defaultPrevented ||
        e.ctrlKey ||
        motion.matches ||
        Math.abs(e.deltaY) < Math.abs(e.deltaX) ||
        !e.deltaY
      )
        return;
      const now = performance.now(),
        gap = now - lastWheel;
      lastWheel = now;
      if (at === last) {
        if (now - lastStop < 380) e.preventDefault();
        return;
      }
      if (at === 0 && e.deltaY < 0 && !playing) return;
      e.preventDefault();
      if (gap > 170) wheelSum = 0;
      if ((playing && !suspended) || !Number.isFinite(wheelSum)) return;
      wheelSum += e.deltaY * (e.deltaMode ? 30 : 1);
      if (Math.abs(wheelSum) >= 18) {
        const dir = Math.sign(wheelSum);
        wheelSum = NaN;
        gesture(dir);
      }
    },
    { passive: false },
  );
  let touch = null;
  stage.addEventListener("touchcancel", () => {
    touch = null;
  });
  stage.addEventListener(
    "touchstart",
    (e) => {
      touch =
        available() && e.touches.length === 1 && !motion.matches
          ? e.touches[0]
          : null;
    },
    { passive: true },
  );
  stage.addEventListener(
    "touchmove",
    (e) => {
      if (!touch || e.touches.length !== 1 || !available()) return;
      const dy = touch.clientY - e.touches[0].clientY;
      if (
        Math.abs(dy) < Math.abs(touch.clientX - e.touches[0].clientX) ||
        (at === last && dy > 0)
      )
        return;
      if (e.cancelable) e.preventDefault();
    },
    { passive: false },
  );
  stage.addEventListener("touchend", (e) => {
    if (!touch || !available()) return;
    const dy = touch.clientY - e.changedTouches[0].clientY;
    if (
      Math.abs(dy) > 36 &&
      Math.abs(dy) > Math.abs(touch.clientX - e.changedTouches[0].clientX) &&
      !(at === last && dy > 0)
    )
      gesture(Math.sign(dy));
    touch = null;
  });
  window.addEventListener("keydown", (e) => {
    if (
      !available() ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.target.closest("input,textarea,select") ||
      e.defaultPrevented
    )
      return;
    if (e.key === " " && !e.target.closest("button,a")) {
      e.preventDefault();
      if (!e.repeat) next.click();
      return;
    }
    const dir = ["ArrowDown", "PageDown"].includes(e.key)
      ? 1
      : ["ArrowUp", "PageUp"].includes(e.key)
        ? -1
        : 0;
    if (!dir || at === last) return;
    e.preventDefault();
    if (!e.repeat) gesture(dir);
  });
  const interrupt = () => {
    if (playing && !suspended) pause();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) interrupt();
  });
  document.addEventListener("ekup:pause", interrupt);
  window.addEventListener(
    "scroll",
    () => {
      if (scrollY > 50) interrupt();
    },
    { passive: true },
  );
  motion.addEventListener("change", () => hold(target));
  stage.querySelectorAll("a").forEach((a) => (a.onclick = interrupt));
  // Final bağlantısı mağazadaki ürün seçimini doğrudan açar.
  function cupLink() {
    if (location.hash !== "#cup") return false;
    if (at !== last) hold(last);
    window.scrollTo({ top: 0, behavior: "instant" });
    return true;
  }
  window.addEventListener("hashchange", cupLink);
  if (
    !cupLink() &&
    !location.hash &&
    !motion.matches &&
    !navigator.connection?.saveData
  )
    film.preload = "auto";
}
