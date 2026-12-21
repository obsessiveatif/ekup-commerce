import { choice, saveChoice, KEY, regionAllowed } from "./privacy.js";
import { flyToBag, filterShelf } from "./motion.js";
import { products } from "./products.js";
import {
  commerce,
  company,
  features,
  isDemoCheckout,
} from "../config/store.config.js";
import {
  CART_STORAGE_KEY,
  readStoredLines,
  saveLines,
  normalize,
} from "./cart-store.js";
import {
  loadRemoteProducts,
  sendContact,
  startCheckout,
  subscribe,
  loadRecentOrders,
} from "./commerce-adapter.js";
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const money = (n) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
  });
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
const text = (s, t) => ($(s).textContent = t);
const node = (tag, content, cls) => {
  const el = document.createElement(tag);
  el.textContent = content;
  if (cls) el.className = cls;
  return el;
};
const find = (id) => products.find((p) => p.id === id);
const cart = $("#cart-dialog"),
  product = $("#product");
let lines = readStoredLines(),
  selected,
  flight = 0,
  toastTimer;
function notice(msg) {
  const n = $("#toast");
  n.hidden = false;
  n.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (n.hidden = true), 3400);
}
window
  .matchMedia("(max-width: 900px)")
  .addEventListener("change", () => menu(false));
document.addEventListener("focusin", (e) => {
  if (
    document.body.classList.contains("menu-open") &&
    !e.target.closest(".nav")
  )
    menu(false);
});
function menu(open) {
  document.body.classList.toggle("menu-open", open);
  $("#toggle").setAttribute("aria-expanded", String(open));
  if (open) document.dispatchEvent(new Event("ekup:pause"));
}
function show(d) {
  menu(false);
  document.dispatchEvent(new Event("ekup:pause"));
  if (!d.open) {
    d.showModal();
    d.scrollTop = 0;
  }
}
// Dışarıya veya kapatma düğmesine dokunulduğunda panel geldiği yöne geri çekilir.
// Escape ve hareket azaltma seçimi tarayıcının doğrudan kapatmasını kullanır.
function dismiss(dialog) {
  if (!dialog.open || dialog.hasAttribute("data-closing")) return;
  if (reduced.matches) {
    dialog.close();
    return;
  }
  dialog.setAttribute("data-closing", "");
  const exit = dialog.animate(
    [
      { opacity: 1, translate: "0 0" },
      { opacity: 0, translate: dialog === cart ? "40px 0" : "0 16px" },
    ],
    { duration: 185, easing: "ease-in" },
  );
  const finish = () => {
    if (dialog.open && dialog.hasAttribute("data-closing")) dialog.close();
    dialog.removeAttribute("data-closing");
  };
  exit.finished.then(finish, finish);
}
function info(title, paragraphs) {
  text("#info-title", title);
  $("#info-body").replaceChildren(...paragraphs.map((p) => node("p", p)));
  show($("#info"));
}
const media = $(".product-media");
media.addEventListener("click", (e) => {
  const open = media.getAttribute("aria-pressed") !== "true";
  const r = media.getBoundingClientRect();
  const aim = open && e.detail && !e.target.closest("span");
  media.style.setProperty(
    "--mx",
    aim ? (100 * (e.clientX - r.left)) / r.width + "%" : "50%",
  );
  media.style.setProperty(
    "--my",
    aim ? (100 * (e.clientY - r.top)) / r.height + "%" : "50%",
  );
  media.setAttribute("aria-pressed", String(open));
});
function details(p) {
  if (!p) return;
  const change = selected?.id !== p.id;
  selected = p;
  media.setAttribute("aria-pressed", "false");
  media.dataset.coffee = p.id;
  if (change && !reduced.matches)
    $("#package").animate(
      [
        { opacity: 0, transform: "translateY(14px) rotate(-4deg) scale(.9)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 530, easing: "cubic-bezier(.2,.76,.22,1)" },
    );
  $("#package").src = p.image;
  $("#package").alt = p.name + " " + p.format;
  text("#category", p.category);
  text("#notes", p.notes);
  text("#product-name", p.name);
  text("#description", p.description);
  text(
    "#weight",
    p.ritual === "filter" ? p.weight : p.format + " · " + p.weight,
  );
  $("#formats").hidden = p.ritual !== "filter";
  all("#formats button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.product === p.id)),
  );
  $("#add").dataset.add = p.id;
  text("#add span:last-child", money(p.price));
  show(product);
}
function roll(el, value) {
  const old = el.textContent;
  el.textContent = value;
  if (
    !old ||
    old === String(value) ||
    reduced.matches ||
    !el.getClientRects().length
  )
    return;
  el.getAnimations().forEach((a) => a.cancel());
  el.animate(
    [
      { opacity: 0.3, translate: "0 .45em" },
      { opacity: 1, translate: "0 -.05em" },
      { translate: "0 0" },
    ],
    { duration: 310, easing: "ease-out" },
  );
}
function redraw(persist = true) {
  lines = normalize(lines);
  if (persist) saveLines(lines);
  const count = lines.reduce((s, l) => s + l.quantity, 0);
  $("#count").hidden = !count;
  roll($("#count"), count);
  $("#empty").hidden = !!count;
  $("#totals").hidden = $("#pocket").hidden = !count;
  roll(
    $("#amount"),
    money(
      lines.reduce(
        (s, l) => s + Math.round(l.product.price * 100) * l.quantity,
        0,
      ) / 100,
    ),
  );
  text("#cart-status", "");
  // Miktar değiştiğinde odaklı düğmeyi ve çantanın açık halini koru.
  text("#items-label", count + (count === 1 ? " item" : " items"));
  const rows = all("#lines .line");
  if (
    rows.length === lines.length &&
    rows.every((row, i) => row.dataset.line === lines[i].id)
  ) {
    rows.forEach((row, i) => {
      const { quantity, product: p } = lines[i];
      roll(row.querySelector(".qty span"), quantity);
      roll(row.querySelector("strong"), money(quantity * p.price));
      row.querySelector('[data-change="1"]').disabled =
        quantity >= commerce.maxQuantity;
    });
    if (!count) expand(false);
    return;
  }
  const previous = new Map(
    rows.map((r) => [r.dataset.line, r.getBoundingClientRect().top]),
  );
  $("#lines").replaceChildren(
    ...lines.map(({ product: p, id, quantity }) => {
      const r = node("article", "", "line");
      r.dataset.line = id;
      const img = new Image();
      img.src = p.image;
      img.alt = "";
      const group = node("div", "");
      const name = node("button", p.name);
      name.dataset.product = id;
      const qty = node("div", "", "qty");
      for (const [label, change] of [
        ["−", -1],
        [String(quantity), 0],
        ["+", 1],
      ]) {
        const b = node(change ? "button" : "span", label);
        if (change) {
          b.setAttribute(
            "aria-label",
            (change < 0 ? "Decrease " : "Increase ") + p.name + " " + p.format,
          );
          b.dataset.change = change;
          b.dataset.id = id;
          b.disabled = change > 0 && quantity >= commerce.maxQuantity;
        }
        qty.append(b);
      }
      const remove = node("button", "Remove", "remove");
      remove.dataset.remove = id;
      remove.setAttribute("aria-label", "Remove " + p.name + " " + p.format);
      qty.append(remove);
      group.append(name, node("small", p.format), qty);
      r.append(img, group, node("strong", money(quantity * p.price)));
      return r;
    }),
  );
  const items = $("#bag-items");
  items.replaceChildren(
    ...lines.map(({ product: p, id }, i) => {
      const b = node("button", "");
      b.dataset.product = id;
      b.setAttribute("aria-label", "View " + p.name + " " + p.format);
      const pic = node("img", "");
      pic.src = p.image;
      pic.alt = "";
      b.append(pic);
      b.style.setProperty("--shift", String(i - (lines.length - 1) / 2));
      b.style.setProperty("--gap", lines.length === 4 ? "77%" : "93%");
      return b;
    }),
  );
  expand(!!count && $(".tote").classList.contains("expanded"));
  if (!reduced.matches && cart.open)
    for (const row of all("#lines .line")) {
      const y = previous.get(row.dataset.line);
      if (y != null)
        row.animate(
          [
            { translate: "0 " + (y - row.getBoundingClientRect().top) + "px" },
            { translate: "0 0" },
          ],
          { duration: 380, easing: "cubic-bezier(.2,.76,.22,1)" },
        );
    }
}
function expand(open) {
  $(".tote").classList.toggle("expanded", open);
  $("#bag-items").inert = !open;
  $("#lift").setAttribute("aria-expanded", String(open));
  $("#lift").setAttribute(
    "aria-label",
    open ? "Close shopping bag" : "Open bag to see coffees",
  );
  $("#view-bag").setAttribute("aria-expanded", String(open));
  text("#view-bag", open ? "Close bag view" : "View coffees");
}
$("#lift").onclick = $("#view-bag").onclick = (event) => {
  const open = !$(".tote").classList.contains("expanded");
  expand(open);
  if (open && event.detail === 0)
    $("#bag-items button")?.focus({ preventScroll: true });
};
$("#clear-bag").onclick = () => {
  if (pending) return;
  lines = [];
  redraw();
  cart.querySelector(".close").focus({ preventScroll: true });
};
cart.addEventListener("close", () => expand(false));
function add(id, b) {
  const p = find(id);
  if (!p || pending) return;
  const limit =
    lines.find((l) => l.id === id)?.quantity >= commerce.maxQuantity;
  const pic =
    b.closest("article,dialog,.vessel")?.querySelector("img") ||
    $('.vessel[data-product="' + id + '"] img') ||
    b;
  const from = pic.getBoundingClientRect();
  if (product.open) product.close();
  if (!limit) {
    lines.push({ id, quantity: 1 });
    redraw();
  }
  const open = () => {
    show(cart);
    if (limit)
      text(
        "#cart-status",
        "Up to " + commerce.maxQuantity + " of each coffee.",
      );
  };
  const current = ++flight;
  if (reduced.matches || limit || cart.open) {
    open();
    return;
  }
  flyToBag(b, p.image, from).then(() => {
    if (current === flight && !document.querySelector("dialog[open]")) open();
  });
}
function change(id, d) {
  const l = lines.find((x) => x.id === id);
  if (!l) return;
  l.quantity += d;
  redraw();
  const b = all("[data-change]").find(
    (b) => b.dataset.id === id && +b.dataset.change === d && !b.disabled,
  );
  (
    b ||
    cart.querySelector(".qty button:not(:disabled)") ||
    cart.querySelector(".close")
  ).focus({ preventScroll: true });
}
let pending = false,
  catalogReady = !commerce.endpoints.products;
async function checkout() {
  if (pending || !lines.length || !cart.open) return;
  if (!catalogReady && !isDemoCheckout()) {
    text(
      "#cart-status",
      "Cannot verify current prices. Please reload and try again.",
    );
    return;
  }
  const button = $("#checkout");
  pending = button.disabled = true;
  cart.querySelector("#lines").inert = true;
  const snapshot = lines.map(({ id, quantity }) => ({ id, quantity }));
  try {
    const result = await startCheckout(snapshot);
    if (!cart.open) return;
    if (result.mode === "demo") {
      info("Bag review", [
        ...lines.map(
          (l) =>
            l.quantity +
            " × " +
            l.product.name +
            " · " +
            l.product.format +
            " — " +
            money(l.product.price * l.quantity),
        ),
        "Subtotal " + $("#amount").textContent,
        "This is a store preview. No order has been placed or payment taken.",
      ]);
    } else if (
      JSON.stringify(snapshot) ===
      JSON.stringify(lines.map(({ id, quantity }) => ({ id, quantity })))
    )
      location.assign(result.url);
    else text("#cart-status", "Your bag changed. Review it before continuing.");
  } catch {
    text("#cart-status", "Checkout is unavailable. Your bag is saved.");
  } finally {
    button.disabled = pending = false;
    cart.querySelector("#lines").inert = false;
  }
}
$("#checkout").onclick = checkout;
$("#toggle").onclick = () =>
  menu(!document.body.classList.contains("menu-open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
    menu(false);
    $("#toggle").focus();
  }
});
document.addEventListener("click", (e) => {
  if (
    !e.target.closest("#toggle") &&
    document.body.classList.contains("menu-open")
  )
    menu(false);
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("close" in d) dismiss(b.closest("dialog"));
  if ("cartOpen" in d) {
    ++flight;
    show(cart);
  }
  if (d.product) {
    if (!product.open) b.focus({ preventScroll: true });
    details(find(d.product));
  }
  if (d.add) add(d.add, b);
  if (d.change) change(d.id, +d.change);
  if (d.remove) change(d.remove, -commerce.maxQuantity);
  if (d.filter && b.getAttribute("aria-pressed") !== "true") {
    all("[data-filter]").forEach((x) =>
      x.setAttribute("aria-pressed", String(x === b)),
    );
    filterShelf(d.filter);
  }
  if (d.method) {
    all("[data-method]").forEach((x) => {
      x.setAttribute("aria-pressed", String(x === b));
      $("#" + x.dataset.method).hidden = x !== b;
    });
  }
});
all("dialog").forEach(
  (d) =>
    (d.onclick = (e) => {
      if (e.target === d) {
        const r = d.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          dismiss(d);
      }
    }),
);
addEventListener("storage", (e) => {
  if (e.key === CART_STORAGE_KEY || e.key === null) {
    lines = readStoredLines();
    redraw(false);
  }
});
redraw(false);
if (commerce.endpoints.products)
  loadRemoteProducts().then((list) => {
    if (
      !Array.isArray(list) ||
      !products.every((p) =>
        list.some(
          (r) => r?.id === p.id && Number.isFinite(r.price) && r.price > 0,
        ),
      )
    )
      return;
    for (const p of products)
      p.price = list.find(
        (r) => r?.id === p.id && Number.isFinite(r.price) && r.price > 0,
      ).price;
    all("[data-price]").forEach(
      (el) => (el.textContent = money(find(el.dataset.price).price)),
    );
    catalogReady = true;
    redraw(false);
    if (product.open) details(selected);
  });
all("form").forEach(
  (form) =>
    (form.onsubmit = async (e) => {
      e.preventDefault();
      const values = Object.fromEntries(
        [...new FormData(form)].map(([k, v]) => [k, v.trim()]),
      );
      const status = form.querySelector("[role=status]"),
        button = form.querySelector("button");
      if (
        values.company ||
        Object.entries(values).some(([k, v]) => k !== "company" && !v)
      ) {
        status.textContent = "Please complete each field.";
        return;
      }
      button.disabled = true;
      try {
        const result =
          form.id === "contact"
            ? await sendContact(values)
            : await subscribe(values.email);
        if (result.demo && form.id === "contact") {
          status.textContent =
            "Send the draft in your email app, or write to " +
            company.supportEmail +
            ".";
          location.href =
            "mailto:" +
            company.supportEmail +
            "?subject=EK%C3%9CP%20Coffee&body=" +
            encodeURIComponent(
              values.message + "\n\n" + values.name + "\n" + values.email,
            );
        } else if (result.sent) {
          form.reset();
          status.textContent =
            form.id === "contact" ? "Message sent." : "You’re subscribed.";
        } else status.textContent = "Sign-up unavailable.";
      } catch {
        status.textContent = "Could not send. Please try again.";
      } finally {
        button.disabled = false;
      }
    }),
);
const preferences = $("#privacy-settings");
function updatePrivacy() {
  const active = choice();
  $("#choices").hidden = active !== null;
  const signal = navigator.globalPrivacyControl === true;
  all('[data-region="yes"]').forEach((b) => (b.disabled = signal));
  text(
    "#region-state",
    signal
      ? "Global Privacy Control is on. Only essentials are used."
      : regionAllowed()
        ? "Approximate region is allowed."
        : "Only essentials are used.",
  );
}
updatePrivacy();
all("[data-settings]").forEach(
  (b) =>
    (b.onclick = () => {
      updatePrivacy();
      show(preferences);
    }),
);
all("[data-region]").forEach(
  (b) =>
    (b.onclick = () => {
      const ok = saveChoice(b.dataset.region === "yes");
      updatePrivacy();
      if (preferences.open) preferences.close();
      notice(
        ok
          ? "Privacy choices saved."
          : "Storage unavailable. Only essentials are used.",
      );
    }),
);
$("#erase-local").onclick = () => {
  if (pending) return;
  try {
    for (const key of [
      KEY,
      CART_STORAGE_KEY,
      "ekup-demo-cart-v1",
      "ekup-notice",
    ])
      localStorage.removeItem(key);
  } catch {}
  lines = [];
  redraw(false);
  updatePrivacy();
  text("#region-state", "Bag cleared. Only essentials are used.");
};
window.addEventListener("storage", (e) => {
  if (!e.key || e.key === KEY) updatePrivacy();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    lines = readStoredLines();
    redraw(false);
    updatePrivacy();
  }
});
if (features.activityNotice && commerce.endpoints.recentOrders) {
  let pointer = 0;
  const seen = new Set();
  const check = async () => {
    if (
      document.hidden ||
      document.querySelector("dialog[open]") ||
      location.pathname !== "/" ||
      scrollY < innerHeight * 0.72
    )
      return;
    const events = await loadRecentOrders();
    const event = events.find(
      (e) =>
        find(e?.productId) &&
        e.status === "ordered" &&
        !seen.has(e.productId + e.status + e.at) &&
        Date.now() - Date.parse(e.at) >= 0 &&
        Date.now() - Date.parse(e.at) < 172800000,
    );
    if (!event || document.hidden || document.querySelector("dialog[open]"))
      return;
    seen.add(event.productId + event.status + event.at);
    const product = find(event.productId);
    notice(
      product.name +
        " · " +
        product.format.split(" ·")[0] +
        " — recently ordered.",
    );
  };
  const schedule = () => {
    pointer = setTimeout(async () => {
      await check();
      schedule();
    }, 90000);
  };
  schedule();
  window.addEventListener("pagehide", () => clearTimeout(pointer));
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) schedule();
  });
}
