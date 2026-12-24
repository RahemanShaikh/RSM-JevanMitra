/* JevanMitra — RSML Smart Canteen (competition demo)
   Menu items, categories and prices are referenced from the live
   https://canteen.rsml.org.in/ menu checked on 24 Dec 2026.
   Top tags, descriptions and prep times are demo merchandising data —
   edit them freely in MENU below. */

"use strict";

/* ---------------- Menu data ----------------
   tag: shown on TOP of each menu card.
   filling/light/drink scores (0-3) power the AI Budget Meal Builder. */
const MENU = [
  // Breakfast
  { id: "idli",       mr: "इडली",            en: "Idli",            price: 35, category: "Breakfast", emoji: "🍥", tag: "Popular",    tagClass: "tag-popular",    desc: "Soft steamed idli with chutney — light and quick.", prep: "~5 min",  available: true,  light: 3, filling: 1, drink: 0, popularity: 8 },
  { id: "uttappa",    mr: "उत्तप्पा",         en: "Uttappa",         price: 45, category: "Breakfast", emoji: "🥞", tag: "Filling",      tagClass: "tag-filling",    desc: "Thick, fluffy uttappa that keeps you full.",        prep: "~8 min",  available: true,  light: 1, filling: 2, drink: 0, popularity: 6 },
  { id: "kat-dosa",   mr: "कट डोसा",          en: "Kat Dosa",        price: 50, category: "Breakfast", emoji: "🌯", tag: "Bestseller", tagClass: "tag-bestseller", desc: "Crispy dosa with spicy kat — student favourite.",   prep: "~8 min",  available: true,  light: 1, filling: 2, drink: 0, popularity: 10 },
  { id: "dosa",       mr: "डोसा",             en: "Dosa",            price: 40, category: "Breakfast", emoji: "🫓", tag: "Popular",    tagClass: "tag-popular",    desc: "Classic crisp dosa, always a safe choice.",         prep: "~7 min",  available: true,  light: 2, filling: 1, drink: 0, popularity: 9 },
  { id: "dhokla",     mr: "ढोकळा",            en: "Dhokla",          price: 30, category: "Breakfast", emoji: "🍰", tag: "Light",      tagClass: "tag-quick",      desc: "Soft, spongy and light on the stomach.",            prep: "~3 min",  available: true,  light: 3, filling: 1, drink: 0, popularity: 5 },
  { id: "pohe",       mr: "पोहे",             en: "Pohe",            price: 25, category: "Breakfast", emoji: "🍚", tag: "Budget Pick", tagClass: "tag-budget",   desc: "Maharashtrian pohe — tasty and pocket-friendly.",   prep: "~4 min",  available: true,  light: 2, filling: 1, drink: 0, popularity: 9 },
  { id: "rice",       mr: "राईस",             en: "Rice",            price: 30, category: "Breakfast", emoji: "🍚", tag: "Budget Pick", tagClass: "tag-budget",   desc: "Simple, filling rice plate.",                       prep: "~5 min",  available: true,  light: 1, filling: 2, drink: 0, popularity: 4 },

  // Drinks
  { id: "coffee",     mr: "कॉफी",             en: "Coffee",          price: 10, category: "Drinks",    emoji: "☕", tag: "Budget Pick", tagClass: "tag-budget",   desc: "Hot coffee to wake up before the next lecture.",    prep: "~2 min",  available: true,  light: 2, filling: 0, drink: 3, popularity: 8 },
  { id: "coldcoffee", mr: "कोल्डकॉफी",        en: "Cold Coffee",     price: 30, category: "Drinks",    emoji: "🧋", tag: "Refreshing", tagClass: "tag-refreshing", desc: "Chilled cold coffee — break-time treat.",           prep: "~4 min",  available: true,  light: 1, filling: 1, drink: 3, popularity: 7 },
  { id: "chai",       mr: "चहा",              en: "Tea (Chai)",      price: 10, category: "Drinks",    emoji: "🍵", tag: "Bestseller", tagClass: "tag-bestseller", desc: "Kadak chai — the canteen classic.",                 prep: "~2 min",  available: true,  light: 2, filling: 0, drink: 3, popularity: 10 },
  { id: "water-1000", mr: "पाणी बॉटल १००० ml", en: "Water Bottle 1000 ml", price: 15, category: "Drinks", emoji: "💧", tag: "Essential", tagClass: "tag-quick",      desc: "1 litre drinking water bottle.",                    prep: "Instant", available: true,  light: 1, filling: 0, drink: 1, popularity: 3 },
  { id: "water-500",  mr: "पाणी बॉटल ५०० ml",  en: "Water Bottle 500 ml",  price: 10, category: "Drinks", emoji: "💧", tag: "Essential", tagClass: "tag-quick",      desc: "500 ml drinking water bottle.",                     prep: "Instant", available: true,  light: 1, filling: 0, drink: 1, popularity: 3 },
  { id: "lassi",      mr: "लस्सी",            en: "Lassi",           price: 27, category: "Drinks",    emoji: "🥛", tag: "Sold Out",     tagClass: "tag-soldout",    desc: "Sweet lassi — back when stock arrives.",            prep: "~3 min",  available: false, light: 1, filling: 1, drink: 3, popularity: 6 },

  // Lunch
  { id: "chapati",    mr: "चपाती - १ नाग",    en: "Chapati (1 pc)",  price: 15, category: "Lunch",     emoji: "🫓", tag: "Budget Pick", tagClass: "tag-budget",   desc: "One soft chapati — pair it with bhaji.",            prep: "~3 min",  available: true,  light: 1, filling: 1, drink: 0, popularity: 5 },
  { id: "polibhaji",  mr: "पोळीभाजी",         en: "Poli Bhaji",      price: 50, category: "Lunch",     emoji: "🍛", tag: "Popular",    tagClass: "tag-popular",    desc: "Chapati with sabzi — proper home-style lunch.",     prep: "~7 min",  available: true,  light: 1, filling: 3, drink: 0, popularity: 8 },
  { id: "full-jevan", mr: "फुल जेवण",         en: "Full Jevan",      price: 100, category: "Lunch",    emoji: "🍱", tag: "Bestseller", tagClass: "tag-bestseller", desc: "Complete thali — maximum filling, full value.",     prep: "~10 min", available: true,  light: 0, filling: 3, drink: 0, popularity: 10 },
  { id: "bhajivati",  mr: "भाजीवाटी",         en: "Bhaji Vati",      price: 15, category: "Lunch",     emoji: "🥣", tag: "Budget Pick", tagClass: "tag-budget",   desc: "A bowl of sabzi to complete your plate.",           prep: "~3 min",  available: true,  light: 2, filling: 1, drink: 0, popularity: 4 },
  { id: "bhatvaran",  mr: "भातवरण",           en: "Bhat Varan",      price: 40, category: "Lunch",     emoji: "🍚", tag: "Light",      tagClass: "tag-quick",      desc: "Rice with varan — light, comforting lunch.",        prep: "~6 min",  available: true,  light: 2, filling: 2, drink: 0, popularity: 6 },
  { id: "half-jevan", mr: "हाफ जेवण",         en: "Half Jevan",      price: 70, category: "Lunch",     emoji: "🍽️", tag: "Filling",      tagClass: "tag-filling",    desc: "Half thali — filling without overspending.",        prep: "~8 min",  available: true,  light: 0, filling: 3, drink: 0, popularity: 7 },

  // Snacks
  { id: "kachori",    mr: "कचोरी २ नग",       en: "Kachori (2 pc)",  price: 30, category: "Snacks",    emoji: "🥟", tag: "Quick Bite", tagClass: "tag-quick",      desc: "Crisp, spiced kachori — two pieces.",               prep: "~3 min",  available: true,  light: 1, filling: 2, drink: 0, popularity: 7 },
  { id: "bhel",       mr: "भेळ",              en: "Bhel",            price: 35, category: "Snacks",    emoji: "🥗", tag: "Quick Bite", tagClass: "tag-quick",      desc: "Tangy, crunchy bhel for a fast break snack.",       prep: "~4 min",  available: true,  light: 2, filling: 1, drink: 0, popularity: 7 }
];

const byId = Object.fromEntries(MENU.map(item => [item.id, item]));
const money = n => "₹" + n;

/* ---------------- State (saved on device) ---------------- */
const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem("jevanmitra:" + key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem("jevanmitra:" + key, JSON.stringify(value)); } catch {} }
};

let selectedCounter = store.get("counter", "Cashless 1");
let carts = store.get("carts", { "Cashless 1": {}, "Cashless 2": {} }); // separate cart per counter
let orders = store.get("orders", []);
let activeCategory = "All";
let activePreference = "balanced";

const cart = () => carts[selectedCounter] || (carts[selectedCounter] = {});
const cartCount = () => Object.values(cart()).reduce((sum, qty) => sum + qty, 0);
const cartTotal = () => Object.entries(cart()).reduce((sum, [id, qty]) => sum + byId[id].price * qty, 0);

/* ---------------- Elements ---------------- */
const $ = id => document.getElementById(id);
const menuGrid = $("menuGrid"), menuEmpty = $("menuEmpty"), menuResultInfo = $("menuResultInfo");
const searchInput = $("searchInput"), sortSelect = $("sortSelect");
const cartBadge = $("cartBadge"), cartDrawer = $("cartDrawer"), cartOverlay = $("cartOverlay");
const toastEl = $("toast");

let toastTimer;
function toast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  if (window.gsap) gsap.fromTo(toastEl, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: "power2.out" });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
}

/* ---------------- Menu rendering ---------------- */
function visibleItems() {
  const query = searchInput.value.trim().toLowerCase();
  let items = MENU.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    (!query || item.en.toLowerCase().includes(query) || item.mr.includes(query) || item.category.toLowerCase().includes(query))
  );
  const sorters = {
    "popular":    (a, b) => b.popularity - a.popularity,
    "price-low":  (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
    "name":       (a, b) => a.en.localeCompare(b.en)
  };
  return items.sort(sorters[sortSelect.value] || sorters.popular);
}

function qtyControlsHTML(item) {
  const qty = cart()[item.id] || 0;
  if (!item.available) return `<button class="btn btn-secondary add-btn" type="button" disabled>Sold Out</button>`;
  if (qty === 0) return `<button class="btn btn-primary add-btn" type="button" data-add="${item.id}">Add +</button>`;
  return `<span class="qty-controls" aria-label="Quantity for ${item.en}">
      <button class="qty-btn minus" type="button" data-dec="${item.id}" aria-label="Remove one ${item.en}">−</button>
      <span class="qty-value">${qty}</span>
      <button class="qty-btn" type="button" data-add="${item.id}" aria-label="Add one more ${item.en}">+</button>
    </span>`;
}

function renderMenu(animate = true) {
  const items = visibleItems();
  menuResultInfo.textContent = items.length
    ? `Showing ${items.length} of ${MENU.length} items • ${selectedCounter}`
    : "";
  menuEmpty.hidden = items.length > 0;
  menuGrid.innerHTML = items.map(item => `
    <article class="menu-card ${item.available ? "" : "is-soldout"}" data-item-id="${item.id}">
      <span class="top-tag ${item.tagClass}">${item.available ? item.tag : "Sold Out"}</span>
      <div class="item-emoji" aria-hidden="true">${item.emoji}</div>
      <h3>${item.mr} <span>(${item.en})</span></h3>
      <div class="item-row">
        <span class="price">${money(item.price)}</span>
        ${qtyControlsHTML(item)}
      </div>
    </article>`).join("");

  if (animate && window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.fromTo(".menu-card",
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: .38, stagger: .03, ease: "power2.out", overwrite: true, clearProps: "transform" });
  }
}

/* ---------------- Cart ---------------- */
function saveCarts() { store.set("carts", carts); }

function renderCart() {
  const entries = Object.entries(cart());
  const count = cartCount();
  cartBadge.hidden = count === 0;
  cartBadge.textContent = count; // total quantity (fixed from old distinct-item badge)
  $("cartCounterLabel").textContent = selectedCounter + " • Open";

  $("cartEmpty").hidden = entries.length > 0;
  $("cartFoot").hidden = entries.length === 0;
  $("cartTotal").textContent = money(cartTotal());

  $("cartItems").innerHTML = entries.map(([id, qty]) => {
    const item = byId[id];
    return `<div class="cart-item">
      <span class="top-tag ${item.tagClass}">${item.tag}</span>
      <div class="cart-item-row">
        <h3>${item.emoji} ${item.mr} <span>(${item.en})</span></h3>
        <span class="line-total">${money(item.price * qty)}</span>
      </div>
      <div class="cart-item-row" style="margin-top:.6rem">
        <span class="qty-controls">
          <button class="qty-btn minus" type="button" data-dec="${id}" aria-label="Remove one ${item.en}">−</button>
          <span class="qty-value">${qty}</span>
          <button class="qty-btn" type="button" data-add="${id}" aria-label="Add one more ${item.en}">+</button>
        </span>
        <span style="color:var(--muted);font-weight:600">${money(item.price)} each</span>
        <button class="remove-btn" type="button" data-remove="${id}">Remove</button>
      </div>
    </div>`;
  }).join("");
}

function refresh(animateMenu = false) { renderMenu(animateMenu); renderCart(); }


/* Animated cart pop-up: one reusable card, updated on every add */
const cartPopup = $("cartPopup");
let cartPopupTimer;
function hideCartPopup() {
  clearTimeout(cartPopupTimer);
  if (!cartPopup || cartPopup.hidden) return;
  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.to(cartPopup, { y: 24, opacity: 0, scale: .97, duration: .28, ease: "power2.in",
      onComplete: () => { cartPopup.hidden = true; gsap.set(cartPopup, { clearProps: "all" }); } });
  } else {
    cartPopup.hidden = true;
  }
}
function showCartPopup(item, qty) {
  if (!cartPopup) return;
  $("cartPopupTitle").textContent = `Added to cart · ${selectedCounter}`;
  $("cartPopupText").textContent =
    `${item.mr} (${item.en}) × ${qty} · Cart total ${money(cartTotal())} · ${cartCount()} item${cartCount() === 1 ? "" : "s"}`;
  cartPopup.hidden = false;
  clearTimeout(cartPopupTimer);
  cartPopupTimer = setTimeout(hideCartPopup, 3800);
  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.fromTo(cartPopup, { y: 34, opacity: 0, scale: .95 },
      { y: 0, opacity: 1, scale: 1, duration: .45, ease: "back.out(1.6)", overwrite: true });
    gsap.fromTo(".cart-popup-check", { scale: .4, rotate: -18 },
      { scale: 1, rotate: 0, duration: .5, delay: .08, ease: "back.out(2.2)" });
    gsap.fromTo("#cartBadge", { scale: 1.55 }, { scale: 1, duration: .45, ease: "back.out(2.5)" });
  }
}
if (cartPopup) {
  $("cartPopupContinue").addEventListener("click", hideCartPopup);
  $("cartPopupView").addEventListener("click", () => { hideCartPopup(); setCartOpen(true); });
}

function changeQty(id, delta) {
  const item = byId[id];
  if (!item.available && delta > 0) { toast(`${item.en} is sold out right now.`); return; }
  const next = (cart()[id] || 0) + delta;
  if (next <= 0) delete cart()[id]; else cart()[id] = next;
  saveCarts(); refresh();
  if (delta > 0) showCartPopup(item, next);
}

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const dec = event.target.closest("[data-dec]");
  const remove = event.target.closest("[data-remove]");
  if (add) changeQty(add.dataset.add, +1);
  if (dec) changeQty(dec.dataset.dec, -1);
  if (remove) { delete cart()[remove.dataset.remove]; saveCarts(); refresh(); }
});

/* Cart drawer open/close */
function setCartOpen(open) {
  cartDrawer.classList.toggle("is-open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
  cartOverlay.hidden = !open;
  if (open && window.gsap) {
    gsap.fromTo(".cart-item", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: .4, stagger: .06, ease: "power3.out" });
  }
}
$("cartButton").addEventListener("click", () => setCartOpen(true));
$("closeCart").addEventListener("click", () => setCartOpen(false));
cartOverlay.addEventListener("click", () => setCartOpen(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") { setCartOpen(false); hideCartPopup(); } });

/* ---------------- Counter selector ---------------- */
function selectCounter(name, announce = true) {
  selectedCounter = name;
  store.set("counter", name);
  document.querySelectorAll(".counter-card").forEach(card => {
    const selected = card.dataset.counter === name;
    card.classList.toggle("is-selected", selected);
    card.setAttribute("aria-checked", String(selected));
    card.querySelector(".counter-check").textContent = selected ? "✓ Selected" : "Tap to select";
  });
  $("menuCounterName").textContent = name;
  const coffeeLabel = $("coffeeCounterLabel");
  if (coffeeLabel) coffeeLabel.textContent = name;
  refresh();
  if (announce) toast(`Ordering from ${name}`);
}
document.querySelectorAll(".counter-card").forEach(card =>
  card.addEventListener("click", () => selectCounter(card.dataset.counter)));

/* ---------------- Search / filters / sort ---------------- */
searchInput.addEventListener("input", () => renderMenu());
sortSelect.addEventListener("change", () => renderMenu());
$("categoryChips").addEventListener("click", event => {
  const chip = event.target.closest("[data-category]");
  if (!chip) return;
  activeCategory = chip.dataset.category;
  document.querySelectorAll("#categoryChips .filter-chip").forEach(c => c.classList.toggle("is-active", c === chip));
  renderMenu();
});
$("clearFilters").addEventListener("click", () => {
  searchInput.value = ""; activeCategory = "All";
  document.querySelectorAll("#categoryChips .filter-chip").forEach(c => c.classList.toggle("is-active", c.dataset.category === "All"));
  renderMenu();
});

/* ---------------- AI Budget Meal Builder ----------------
   Smart optimisation: tries every 1–2 item combo of AVAILABLE items
   within budget and scores it on preference, budget use, category
   balance and popularity. Sold-out items can never be suggested. */
function buildBestMeal(budget, preference) {
  // Available items only; water bottles are not a meal, so they are excluded.
  const available = MENU.filter(item => item.available && !item.id.startsWith("water"));
  const prefScore = item =>
    preference === "light"   ? item.light * 3 - item.filling * 2 :
    preference === "filling" ? item.filling * 3 :
    preference === "drink"   ? item.drink * 2 + item.filling * 2 :
                               item.light + item.filling * 2 + item.drink; // balanced

  let best = null;
  const consider = combo => {
    const total = combo.reduce((s, i) => s + i.price, 0);
    if (total > budget || total === 0) return;
    const drinks = combo.filter(i => i.category === "Drinks");
    const foods = combo.filter(i => i.category !== "Drinks");
    if (foods.length === 0) return;        // a meal needs at least one food item
    if (drinks.length > 1) return;         // never suggest two drinks together
    if (foods.filter(i => i.category === "Lunch" && i.filling >= 3).length > 1) return; // one lunch main only
    const sides = foods.filter(i => i.id === "chapati" || i.id === "bhajivati");
    if (sides.length && foods.some(i => i.category === "Breakfast" || i.category === "Snacks")) return; // sides pair with lunch, not breakfast
    const categories = new Set(combo.map(i => i.category)).size;
    const mainFilling = Math.max(...foods.map(i => i.filling));
    let score = combo.reduce((s, i) => s + prefScore(i) * 4 + i.popularity, 0)
      + (total / budget) * 20              // use the budget well
      + categories * 5                     // balanced plate
      + mainFilling * 6                    // a proper main item
      - combo.length * 4;                  // prefer a clean combo over many small items
    if (foods.length === 2 && sides.length === 0) score -= 16; // two full dishes is rarely one student's meal
    if (preference === "drink" && drinks.length === 0) score -= 40;
    if (preference === "filling" && mainFilling < 3) score -= 18;
    if (preference === "light" && mainFilling >= 3) score -= 14;
    if (!best || score > best.score) best = { combo, total, score };
  };

  // One main item, optionally paired with one more item (drink or side).
  for (let i = 0; i < available.length; i++) {
    consider([available[i]]);
    for (let j = i + 1; j < available.length; j++) {
      consider([available[i], available[j]]);
    }
  }
  return best;
}

let lastCombo = null;
function renderMeal() {
  const budget = Number($("budgetRange").value);
  $("budgetValue").textContent = money(budget);
  const result = buildBestMeal(budget, activePreference);
  lastCombo = result;

  if (!result) {
    $("aiResult").innerHTML = `<div class="ai-placeholder"><div class="empty-emoji">😕</div>
      <h3>No combo fits ${money(budget)}</h3><p>Try increasing the budget a little.</p></div>`;
    return;
  }

  const prefLabel = { balanced: "Balanced", light: "Light", filling: "Filling", drink: "With a drink" }[activePreference];
  $("aiResult").innerHTML = `
    <span class="top-tag tag-ai">AI Pick • ${prefLabel}</span>
    <div style="height:1.4rem"></div>
    ${result.combo.map(item => `
      <div class="combo-item">
        <span>${item.emoji} ${item.mr} <small>${item.en} • ${item.category} • ${item.tag.replace(/^[^\w₹]+/, "")}</small></span>
        <strong>${money(item.price)}</strong>
      </div>`).join("")}
    <div class="combo-total"><span>Total</span><span>${money(result.total)}</span></div>
    <p class="combo-remaining">✓ Within your ${money(budget)} budget — ${money(budget - result.total)} remaining. Sold-out items excluded automatically.</p>
    <button class="btn btn-primary btn-block" type="button" id="addComboButton">Add This Combo to Cart • ${selectedCounter}</button>`;

  $("addComboButton").addEventListener("click", () => {
    result.combo.forEach(item => { cart()[item.id] = (cart()[item.id] || 0) + 1; });
    saveCarts(); refresh();
    toast(`Combo added to ${selectedCounter} cart • ${money(result.total)}`);
    setCartOpen(true);
  });

  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.fromTo("#aiResult .combo-item, #aiResult .combo-total",
      { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: .45, stagger: .09, ease: "power3.out" });
  }
}

$("budgetRange").addEventListener("input", () => { $("budgetValue").textContent = money($("budgetRange").value); });
$("preferenceChips").addEventListener("click", event => {
  const chip = event.target.closest("[data-preference]");
  if (!chip) return;
  activePreference = chip.dataset.preference;
  document.querySelectorAll("#preferenceChips .filter-chip").forEach(c => c.classList.toggle("is-active", c === chip));
});
$("buildMealButton").addEventListener("click", renderMeal);

/* ---------------- Orders & demo checkout ---------------- */
function orderStatus(order) {
  const ageSeconds = (Date.now() - order.placedAt) / 1000;
  if (ageSeconds < 20) return { label: "Preparing", tagClass: "tag-preparing", step: 1 };
  return { label: "Ready to Collect", tagClass: "tag-ready", step: 2 };
}

function renderOrders() {
  $("ordersEmpty").hidden = orders.length > 0;
  $("ordersList").innerHTML = orders.map(order => {
    const status = orderStatus(order);
    const time = new Date(order.placedAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
    const steps = ["Order Placed", "Preparing", "Ready"];
    return `<article class="order-card">
      <span class="top-tag ${status.tagClass}">${status.label}</span>
      <span class="top-tag tag-counter">${order.counter}</span>
      <div class="order-head">
        <h3>Token <span>${order.token}</span></h3>
        <span class="order-meta">${time} • Total <strong>${money(order.total)}</strong></span>
      </div>
      <p class="order-items">${order.items.map(i => `${i.emoji} ${i.en} × ${i.qty}`).join(" &nbsp;•&nbsp; ")}</p>
      <div class="status-track" aria-label="Order status: ${status.label}">
        ${steps.map((label, index) => `
          ${index > 0 ? `<span class="status-line"><i data-progress="${index <= status.step ? 100 : 0}"></i></span>` : ""}
          <span class="status-step ${index <= status.step ? "done" : ""}">
            <span class="dot">${index < status.step || status.step === 2 ? "✓" : index + 1}</span>${label}
          </span>`).join("")}
      </div>
    </article>`;
  }).join("");

  if (window.gsap) {
    document.querySelectorAll(".status-line i").forEach(bar =>
      gsap.to(bar, { width: bar.dataset.progress + "%", duration: .8, ease: "power2.out" }));
  }
}

$("checkoutButton").addEventListener("click", () => {
  const entries = Object.entries(cart());
  if (!entries.length) return;
  const token = "JM-" + Math.floor(1000 + Math.random() * 9000);
  orders.unshift({
    token,
    counter: selectedCounter,
    total: cartTotal(),
    placedAt: Date.now(),
    items: entries.map(([id, qty]) => ({ en: byId[id].en, emoji: byId[id].emoji, qty }))
  });
  store.set("orders", orders);
  carts[selectedCounter] = {};
  saveCarts(); refresh(); renderOrders(); setCartOpen(false);
  toast(`🎉 Order placed at ${selectedCounter}! Your token is ${token}`);
  document.getElementById("orders").scrollIntoView({ behavior: "smooth" });
});

/* Refresh "Preparing → Ready" status while the page is open */
setInterval(() => { if (orders.length) renderOrders(); }, 5000);

/* ---------------- Improvement markings toggle ---------------- */
$("markingToggle").addEventListener("click", () => {
  const off = document.body.classList.toggle("markings-off");
  $("markingToggle").textContent = off ? "Markings: OFF" : "Markings: ON";
  $("markingToggle").setAttribute("aria-pressed", String(!off));
});


/* ---------------- Coffee opening animation ----------------
   Clicking the animated coffee opens its related orders. Clicking a
   related item name jumps to that item in the menu and highlights it. */
function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll("#categoryChips .filter-chip").forEach(c =>
    c.classList.toggle("is-active", c.dataset.category === category));
}
function showRelatedItem(id) {
  const item = byId[id];
  if (!item) return;
  setCategory(item.category);
  searchInput.value = item.en;
  renderMenu(false);
  document.getElementById("menu").scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    const card = document.querySelector(`[data-item-id="${id}"]`);
    if (!card) return;
    card.classList.add("is-highlighted");
    if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(card, { scale: .98 }, { scale: 1, duration: .45, ease: "power2.out", clearProps: "transform" });
    }
    window.setTimeout(() => card.classList.remove("is-highlighted"), 2600);
  }, 450);
}
const coffeeStage = $("coffeeStage");
const coffeeOrders = $("coffeeOrders");
if (coffeeStage && coffeeOrders) {
  coffeeStage.addEventListener("click", () => {
    const opening = coffeeOrders.hidden;
    coffeeOrders.hidden = !opening;
    coffeeStage.classList.toggle("is-open", opening);
    coffeeStage.setAttribute("aria-expanded", String(opening));
    if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(".coffee-cup", { rotate: 0, y: 0 },
        { rotate: opening ? -2.5 : 0, y: opening ? -6 : 0, duration: .55, ease: "power2.out", transformOrigin: "50% 85%" });
      if (opening) {
        gsap.fromTo("#coffeeOrders .related-row, #coffeeOrders .related-note",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: .42, stagger: .07, ease: "power2.out", clearProps: "transform" });
      }
    }
    if (opening) window.setTimeout(() => coffeeOrders.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
  });
  coffeeOrders.addEventListener("click", event => {
    const related = event.target.closest("[data-related]");
    if (related) showRelatedItem(related.dataset.related);
  });
  $("viewDrinksButton").addEventListener("click", () => {
    setCategory("Drinks");
    searchInput.value = "";
    renderMenu(false);
    document.getElementById("menu").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ---------------- GSAP animations ---------------- */
function initAnimations() {
  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(window.ScrollTrigger);

  // Opening: Italian café style coffee entrance, then calm section reveals.
  gsap.from(".hero-copy > *:not(h1)", { y: 16, opacity: 0, duration: .55, stagger: .06, ease: "power2.out" });
  // Headline arrives line by line, brightening into place.
  gsap.fromTo(".hero-line", { y: 26, opacity: .18 },
    { y: 0, opacity: 1, duration: .8, stagger: .13, ease: "power2.out" });
  const coffeeIntro = gsap.timeline({ defaults: { ease: "power2.out" } });
  coffeeIntro
    .from(".coffee-stage", { y: 26, opacity: 0, duration: .6 })
    .from(".coffee-arch", { scaleY: .55, opacity: 0, duration: .7, transformOrigin: "50% 100%" }, "-=.35")
    .from(".coffee-cup", { y: 42, opacity: 0, rotate: -3, duration: .75, transformOrigin: "50% 85%" }, "-=.45")
    .from(".steam", { strokeDashoffset: 90, opacity: 0, duration: .8, stagger: .14 }, "-=.35")
    .from(".bean", { y: 16, opacity: 0, scale: .6, duration: .45, stagger: .09, transformOrigin: "50% 50%" }, "-=.55")
    .from(".coffee-caption", { y: 12, opacity: 0, duration: .45 }, "-=.3")
    .from(".float-card", { y: 12, opacity: 0, duration: .45, stagger: .08 }, "-=.25");

  // Scrolling animation: as the hero scrolls away, the cup lifts and tilts,
  // the steam stretches upward and the beans drift at different speeds.
  gsap.timeline({
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
  })
    .to(".coffee-cup", { y: -26, rotate: 3, transformOrigin: "50% 85%", ease: "none" }, 0)
    .to(".steam-group", { y: -34, opacity: .35, ease: "none" }, 0)
    .to(".bean-1", { y: -18, x: -8, rotate: -24, ease: "none" }, 0)
    .to(".bean-2", { y: -30, x: 10, rotate: 28, ease: "none" }, 0)
    .to(".bean-3", { y: -12, x: 6, rotate: 18, ease: "none" }, 0)
    .to(".coffee-arch", { y: 18, opacity: .55, ease: "none" }, 0)
    .to(".coffee-caption", { y: 10, opacity: .45, ease: "none" }, 0);


  // Section headings brighten word by word as they scroll into view.
  document.querySelectorAll("[data-reveal]").forEach(heading => {
    if (heading.querySelector("[id]")) return; // keep live counter name element intact
    const words = heading.textContent.trim().split(/\s+/);
    heading.innerHTML = words.map(w => `<span class="reveal-word">${w}</span>`).join(" ");
    gsap.fromTo(heading.querySelectorAll(".reveal-word"),
      { opacity: .22, y: 8 },
      { opacity: 1, y: 0, duration: .5, stagger: .07, ease: "power2.out",
        scrollTrigger: { trigger: heading, start: "top 86%" } });
  });

  document.querySelectorAll(".section").forEach(section => {
    gsap.from(section.querySelectorAll(".section-head, .counter-card, .improve-card, .ai-panel"), {
      y: 18, opacity: 0, duration: .5, stagger: .06, ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 82%" }
    });
  });
}

/* ---------------- Init ---------------- */
selectCounter(selectedCounter, false);
renderOrders();
initAnimations();
