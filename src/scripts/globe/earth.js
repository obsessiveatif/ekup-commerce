// Harita, kamera ve altın rota aynı Natural Earth çokgenlerini ve izdüşümü kullanır.
const rad = Math.PI / 180,
  target = { longitude: 35, latitude: 39 };
const ease = (x) => ((x = Math.min(1, Math.max(0, x))), x * x * (3 - 2 * x));
export function itinerary(origin) {
  const offset = ((target.longitude - origin.longitude + 540) % 360) - 180;
  const rise = Math.min(16, Math.abs(offset) * 0.16);
  return (t) => ({
    longitude: origin.longitude + offset * t,
    latitude:
      origin.latitude +
      (target.latitude - origin.latitude) * t +
      Math.sin(t * Math.PI) * rise * (1 - Math.abs(origin.latitude) / 90),
  });
}

const W = 3072,
  H = W / 2;
function mapTexture(geography, turkey) {
  const atlas = document.createElement("canvas");
  atlas.width = W;
  atlas.height = H;
  const c = atlas.getContext("2d", { willReadFrequently: true });
  c.fillStyle = "#803224";
  c.fillRect(0, 0, W, H);
  function land(feature, color) {
    const { type, coordinates } = feature.geometry;
    const polygons =
      type === "Polygon"
        ? [coordinates]
        : type === "MultiPolygon"
          ? coordinates
          : [];
    c.fillStyle = color;
    for (const p of polygons) {
      c.beginPath();
      for (const ring of p) {
        ring.forEach(([lon, lat], i) => {
          const x = ((lon + 180) / 360) * W,
            y = ((90 - lat) / 180) * H;
          if (!i) c.moveTo(x, y);
          else c.lineTo(x, y);
        });
        c.closePath();
      }
      c.fill("evenodd");
    }
  }
  geography.features.forEach((f) => land(f, "#edc694"));
  land(turkey, "#de692a");
  c.strokeStyle = "#fff6dd4a";
  c.lineWidth = 1.45;
  for (let j = 0; j < W; j += W / 24) {
    c.beginPath();
    c.moveTo(j, 0);
    c.lineTo(j, H);
    if (j < H) {
      c.moveTo(0, j);
      c.lineTo(W, j);
    }
    c.stroke();
  }
  return new Uint32Array(c.getImageData(0, 0, W, H).data.buffer);
}

function projection(canvas, tex, route) {
  const n =
    (canvas.width =
    canvas.height =
      Math.min(
        690,
        Math.max(
          360,
          Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.65)),
        ),
      ));
  const ctx = canvas.getContext("2d"),
    r = n / 2;
  const pixels = ctx.createImageData(n, n),
    out = new Uint32Array(pixels.data.buffer);
  const z = new Float32Array(n * n),
    latitudes = new Uint16Array(65537);
  for (let i = 0; i < latitudes.length; i++)
    latitudes[i] = Math.min(
      H - 1,
      (0.5 - Math.asin(i / 32768 - 1) / Math.PI) * H,
    );
  for (let i = 0; i < n * n; i++) {
    const x = ((i % n) + 0.5 - r) / r,
      y = (Math.floor(i / n) + 0.5 - r) / r;
    z[i] = Math.sqrt(Math.max(0, 1 - x * x - y * y));
  }
  const light = ctx.createRadialGradient(
    n * 0.29,
    n * 0.22,
    0,
    n * 0.34,
    n * 0.3,
    n * 0.69,
  );
  [
    [0, "#fff8de66"],
    [0.42, "#ffba5009"],
    [0.78, "#330e0990"],
    [0.91, "#270707c5"],
    [1, "#c5694d88"],
  ].forEach(([v, c]) => light.addColorStop(v, c));
  return (progress, t) => {
    const center = route(progress),
      lat = center.latitude * rad,
      cl = Math.cos(lat),
      sl = Math.sin(lat);
    const lon = center.longitude * rad;
    const x0 = W * (1.5 + lon / (2 * Math.PI));
    for (let j = 0; j < n; j++) {
      const y = (r - j - 0.5) / r;
      const m = Math.ceil(r * Math.sqrt(1 - y * y));
      for (
        let i = Math.max(0, Math.floor(r - m));
        i < Math.min(n, r + m);
        i++
      ) {
        const k = j * n + i,
          f = z[k];
        if (!f) continue;
        const x = (i + 0.5 - r) / r;
        const u =
          Math.floor(
            x0 + Math.atan2(x, f * cl - y * sl) * (W / (2 * Math.PI)),
          ) % W;
        const v = latitudes[Math.round((y * cl + f * sl) * 32768 + 32768)];
        out[k] = tex[v * W + u];
      }
    }
    ctx.putImageData(pixels, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.arc(r, r, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, n, n);
    function point(p) {
      const d = p.longitude * rad - lon,
        b = p.latitude * rad;
      const f = Math.cos(d) * Math.cos(b);
      return [
        r * (1 + Math.sin(d) * Math.cos(b)),
        r * (1 - Math.sin(b) * cl + f * sl),
        f * cl + Math.sin(b) * sl,
      ];
    }
    ctx.lineWidth = Math.max(1, n * 0.004);
    ctx.strokeStyle = "#ffe5a5";
    ctx.shadowBlur = 5;
    ctx.shadowColor = "#571108";
    ctx.beginPath();
    let live = false;
    for (let i = 0; i <= 110; i++) {
      const [x, y, z] = point(route((progress * i) / 110));
      if (z <= 0) {
        live = false;
        continue;
      }
      if (live) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      live = true;
    }
    ctx.stroke();
    const [sx, sy, sz] = point(route(0));
    ctx.fillStyle = "#fff2cc";
    if (sz > 0) {
      ctx.beginPath();
      ctx.arc(sx, sy, n * 0.008, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(r, r, n * 0.013, 0, Math.PI * 2);
    ctx.fill();
    const pulse = (t * 2.95) % 1;
    ctx.globalAlpha = 1 - pulse;
    ctx.beginPath();
    ctx.arc(r, r, n * (0.022 + pulse * 0.06), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  };
}

export function playGeographicIntro(
  canvas,
  onComplete = () => {},
  origin = target,
) {
  const controller = new AbortController();
  let frame = 0,
    closed = false,
    resolve;
  const finished = new Promise((done) => (resolve = done));
  const stop = (status) => {
    if (closed) return;
    closed = true;
    controller.abort();
    cancelAnimationFrame(frame);
    clearTimeout(limit);
    resolve(status);
    if (status !== "cancelled") onComplete(status);
  };
  const limit = setTimeout(() => stop("unavailable"), 5200);
  async function start() {
    const maps = await Promise.all(
      ["world-land.json", "turkey-boundary.json"].map(async (file) => {
        const res = await fetch("/assets/" + file, {
          signal: controller.signal,
          cache: "force-cache",
        });
        if (!res.ok) throw Error("Map unavailable");
        return res.json();
      }),
    );
    if (closed) return;
    const draw = projection(canvas, mapTexture(...maps), itinerary(origin));
    const begin = performance.now();
    function render(now) {
      if (closed) return;
      const t = Math.min(1, (now - begin) / 2980);
      draw(ease((t - 0.12) / 0.7), t);
      if (!canvas.classList.contains("ready")) canvas.classList.add("ready");
      if (t < 1) frame = requestAnimationFrame(render);
      else stop("completed");
    }
    render(begin);
  }
  start().catch(() => stop("unavailable"));
  return { finished, dispose: () => stop("cancelled") };
}
