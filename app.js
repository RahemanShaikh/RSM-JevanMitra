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
  { id: "kat-dosa",   mr: "कट डोसा",          en: "Kat Dosa",        price: 50, category: "Breakfast", emoji: "🌯", tag: "",           tagClass: "",               desc: "Crispy dosa with spicy kat — student favourite.",   prep: "~8 min",  available: true,  light: 1, filling: 2, drink: 0, popularity: 10 },
  { id: "dosa",       mr: "डोसा",             en: "Dosa",            price: 40, category: "Breakfast", emoji: "🫓", tag: "Popular",    tagClass: "tag-popular",    desc: "Classic crisp dosa, always a safe choice.",         prep: "~7 min",  available: true,  light: 2, filling: 1, drink: 0, popularity: 9 },
  { id: "dhokla",     mr: "ढोकळा",            en: "Dhokla",          price: 30, category: "Breakfast", emoji: "🍰", tag: "Light",      tagClass: "tag-quick",      desc: "Soft, spongy and light on the stomach.",            prep: "~3 min",  available: true,  light: 3, filling: 1, drink: 0, popularity: 5 },
  { id: "pohe",       mr: "पोहे",             en: "Pohe",            price: 25, category: "Breakfast", emoji: "🍚", tag: "Budget Pick", tagClass: "tag-budget",   desc: "Maharashtrian pohe — tasty and pocket-friendly.",   prep: "~4 min",  available: true,  light: 2, filling: 1, drink: 0, popularity: 9 },
  { id: "rice",       mr: "राईस",             en: "Rice",            price: 30, category: "Breakfast", emoji: "🍚", tag: "Budget Pick", tagClass: "tag-budget",   desc: "Simple, filling rice plate.",                       prep: "~5 min",  available: true,  light: 1, filling: 2, drink: 0, popularity: 4 },

  // Drinks
  { id: "coffee",     mr: "कॉफी",             en: "Coffee",          price: 10, category: "Drinks",    emoji: "☕", tag: "Budget Pick", tagClass: "tag-budget",   desc: "Hot coffee to wake up before the next lecture.",    prep: "~2 min",  available: true,  light: 2, filling: 0, drink: 3, popularity: 8 },
  { id: "coldcoffee", mr: "कोल्डकॉफी",        en: "Cold Coffee",     price: 30, category: "Drinks",    emoji: "🧋", tag: "Refreshing", tagClass: "tag-refreshing", desc: "Chilled cold coffee — break-time treat.",           prep: "~4 min",  available: true,  light: 1, filling: 1, drink: 3, popularity: 7 },
  { id: "chai",       mr: "चहा",              en: "Tea (Chai)",      price: 10, category: "Drinks",    emoji: "🍵", tag: "",           tagClass: "",               desc: "Kadak chai — the canteen classic.",                 prep: "~2 min",  available: true,  light: 2, filling: 0, drink: 3, popularity: 10 },
  { id: "water-1000", mr: "पाणी बॉटल १००० ml", en: "Water Bottle 1000 ml", price: 15, category: "Drinks", emoji: "💧", tag: "Essential", tagClass: "tag-quick",      desc: "1 litre drinking water bottle.",                    prep: "Instant", available: true,  light: 1, filling: 0, drink: 1, popularity: 3 },
  { id: "water-500",  mr: "पाणी बॉटल ५०० ml",  en: "Water Bottle 500 ml",  price: 10, category: "Drinks", emoji: "💧", tag: "Essential", tagClass: "tag-quick",      desc: "500 ml drinking water bottle.",                     prep: "Instant", available: true,  light: 1, filling: 0, drink: 1, popularity: 3 },
  { id: "lassi",      mr: "लस्सी",            en: "Lassi",           price: 27, category: "Drinks",    emoji: "🥛", tag: "Sold Out",     tagClass: "tag-soldout",    desc: "Sweet lassi — back when stock arrives.",            prep: "~3 min",  available: false, light: 1, filling: 1, drink: 3, popularity: 6 },

  // Lunch
  { id: "chapati",    mr: "चपाती - १ नाग",    en: "Chapati (1 pc)",  price: 15, category: "Lunch",     emoji: "🫓", tag: "Budget Pick", tagClass: "tag-budget",   desc: "One soft chapati — pair it with bhaji.",            prep: "~3 min",  available: true,  light: 1, filling: 1, drink: 0, popularity: 5 },
  { id: "polibhaji",  mr: "पोळीभाजी",         en: "Poli Bhaji",      price: 50, category: "Lunch",     emoji: "🍛", tag: "Popular",    tagClass: "tag-popular",    desc: "Chapati with sabzi — proper home-style lunch.",     prep: "~7 min",  available: true,  light: 1, filling: 3, drink: 0, popularity: 8 },
  { id: "full-jevan", mr: "फुल जेवण",         en: "Full Jevan",      price: 100, category: "Lunch",    emoji: "🍱", tag: "",           tagClass: "",               desc: "Complete thali — maximum filling, full value.",     prep: "~10 min", available: true,  light: 0, filling: 3, drink: 0, popularity: 10 },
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
let favorites = store.get("favorites", []);
if (!Array.isArray(favorites)) favorites = [];
favorites = favorites.filter(id => byId[id]);
let activeCategory = "All";
let activePreference = "balanced";

const isFav = id => favorites.includes(id);
const saveFavorites = () => store.set("favorites", favorites);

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
    (activeCategory === "All" || (activeCategory === "Favourites" ? isFav(item.id) : item.category === activeCategory)) &&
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
      ${!item.available ? `<span class="top-tag tag-soldout">Sold Out</span>` : item.tag ? `<span class="top-tag ${item.tagClass}">${item.tag}</span>` : ""}
      <button class="fav-toggle ${isFav(item.id) ? "is-saved" : ""}" type="button" data-fav-toggle="${item.id}" aria-pressed="${isFav(item.id)}" aria-label="${isFav(item.id) ? "Remove" : "Save"} ${item.en} ${isFav(item.id) ? "from" : "to"} daily list" title="${isFav(item.id) ? "Saved in daily list" : "Save to daily list"}">${isFav(item.id) ? "♥" : "♡"}</button>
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
      ${item.tag ? `<span class="top-tag ${item.tagClass}">${item.tag}</span>` : ""}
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

function renderFavorites() {
  const favItems = favorites.map(id => byId[id]).filter(Boolean);
  const chipCount = $("favChipCount");
  if (chipCount) {
    chipCount.textContent = favItems.length;
    chipCount.hidden = favItems.length === 0;
  }

  const favBar = $("favBar");
  const favGrid = $("favGrid");
  const favEmpty = $("favEmpty");
  if (!favGrid || !favEmpty || !favBar) return;

  favBar.hidden = favItems.length === 0;
  favEmpty.hidden = favItems.length > 0;
  const total = favItems.reduce((sum, item) => sum + item.price, 0);
  const availCount = favItems.filter(item => item.available).length;
  $("favCountLabel").textContent = `${favItems.length} saved item${favItems.length === 1 ? "" : "s"}`;
  $("favTotalLabel").textContent = `${money(total)} total`;
  const addAllBtn = $("addAllFavsButton");
  if (addAllBtn) {
    addAllBtn.disabled = availCount === 0;
    addAllBtn.textContent = availCount === favItems.length
      ? "Add All to Cart"
      : `Add Available (${availCount})`;
  }

  favGrid.innerHTML = favItems.map(item => `
    <article class="fav-card ${item.available ? "" : "is-soldout"}" data-fav-card="${item.id}">
      <div class="fav-emoji" aria-hidden="true">${item.emoji}</div>
      <div class="fav-head">
        <h3>${item.mr} <span>${item.en}${item.available ? "" : " · Sold Out"}</span></h3>
        <button class="fav-remove" type="button" data-fav-toggle="${item.id}" aria-label="Remove ${item.en} from daily list" title="Remove">×</button>
      </div>
      <div class="fav-row">
        <span class="fav-price">${money(item.price)}</span>
        ${qtyControlsHTML(item)}
      </div>
    </article>`).join("");
}

function toggleFavorite(id, triggerEl) {
  const item = byId[id];
  if (!item) return;
  const exists = isFav(id);
  if (exists) {
    favorites = favorites.filter(x => x !== id);
    toast(`Removed ${item.en} from Daily List`);
  } else {
    favorites.unshift(id);
    toast(`Saved ${item.en} to your Daily List ♥`);
  }
  saveFavorites();
  refresh(false);
  if (typeof syncPopupFavButton === "function" && popupState.itemId === id && popupState.mode !== "combo") {
    syncPopupFavButton(id);
  }
  if (window.gsap && !prefersReducedMotion() && triggerEl) {
    gsap.fromTo(triggerEl, { scale: .75 }, { scale: 1, duration: .38, ease: "back.out(2.4)" });
  }
}

function refresh(animateMenu = false) { renderMenu(animateMenu); renderCart(); renderFavorites(); }


/* Animated cart pop-up: Avelion-inspired top-right glass card with
   per-item bespoke SVG artwork and precision GSAP choreography */
const cartPopup = $("cartPopup");
const cartPopupStage = $("cartPopupStage");
const cartPopupArt = $("cartPopupArt");
const cartPopupKicker = $("cartPopupKicker");
const cartPopupTitle = $("cartPopupTitle");
const cartPopupText = $("cartPopupText");
const cartPopupPrice = $("cartPopupPrice");
const cartPopupSub = $("cartPopupSub");
const cartPopupActions = $("cartPopupActions");
const cartPopupProgress = $("cartPopupProgress");
const cartPopupFav = $("cartPopupFav");
const cartPopupClose = $("cartPopupClose");

function syncPopupFavButton(id) {
  if (!cartPopupFav) return;
  const saved = isFav(id);
  cartPopupFav.classList.toggle("is-saved", saved);
  cartPopupFav.textContent = saved ? "♥" : "♡";
  cartPopupFav.setAttribute("aria-pressed", String(saved));
  cartPopupFav.setAttribute("aria-label", saved ? "Remove from daily list" : "Save to daily list");
  cartPopupFav.title = saved ? "Saved in daily list" : "Save to daily list";
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobileViewport = () => window.matchMedia("(max-width: 640px)").matches;

/* Keep --header-h synced so the top-right card always clears the sticky header */
function syncHeaderHeight() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  document.documentElement.style.setProperty("--header-h", `${Math.ceil(header.getBoundingClientRect().height)}px`);
}
syncHeaderHeight();
if (window.ResizeObserver) {
  const header = document.querySelector(".site-header");
  if (header) new window.ResizeObserver(syncHeaderHeight).observe(header);
}
window.addEventListener("resize", syncHeaderHeight, { passive: true });

/* Per-item theme tokens + custom SVG art */
const ITEM_THEMES = {
  chai:         { accent: "#9a5b13", soft: "#f8ecd7", ring: "rgba(154,91,19,.26)",  anim: "chai",       svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#a86f2d" stroke-width="2.6" stroke-linecap="round">
      <path d="M36 28 C31 21, 41 16, 36 8"/>
      <path d="M48 26 C43 18, 53 13, 48 5"/>
      <path d="M60 28 C55 21, 65 16, 60 8"/>
    </g>
    <g class="art-sparks" fill="#c98d35">
      <circle class="art-spark" cx="27" cy="40" r="2.2"/>
      <circle class="art-spark" cx="71" cy="36" r="1.9"/>
      <circle class="art-spark" cx="68" cy="54" r="1.5"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="80" rx="26" ry="5.5" fill="#e6cfa9" opacity=".9"/>
      <path d="M28 34 h40 l-5 39 a6 6 0 0 1 -6 5 h-18 a6 6 0 0 1 -6 -5 z" fill="rgba(255,255,255,.88)" stroke="#7c4711" stroke-width="2.6" stroke-linejoin="round"/>
      <path class="art-liquid" d="M30 42 h36 l-4.2 30.5 a4 4 0 0 1 -4 3.5 h-19.6 a4 4 0 0 1 -4 -3.5 z" fill="#b86b24"/>
      <ellipse class="art-surface" cx="48" cy="42" rx="18" ry="3.6" fill="#d99a52"/>
      <path d="M36 45 l1.8 25 M43 46 l.8 25 M53 46 l-.8 25 M60 45 l-1.8 25" stroke="#fff" stroke-width="1.3" opacity=".28" stroke-linecap="round"/>
      <path class="art-shine" d="M33 38 l2.5 32" stroke="#fff" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>
    </g>
  </svg>` },
  coffee:       { accent: "#5d3a24", soft: "#f1e8e1", ring: "rgba(93,58,36,.24)",   anim: "coffee",     svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#856149" stroke-width="2.6" stroke-linecap="round">
      <path d="M38 30 C33 22, 43 17, 38 9"/>
      <path d="M50 28 C45 19, 55 14, 50 6"/>
      <path d="M62 30 C57 22, 67 17, 62 9"/>
    </g>
    <circle class="art-drop" cx="48" cy="22" r="2.8" fill="#6b4226" opacity="0"/>
    <g class="art-body">
      <ellipse cx="48" cy="79" rx="28" ry="5.8" fill="#dfd2c7"/>
      <ellipse cx="48" cy="76" rx="22" ry="4.5" fill="#fff" stroke="#b9a89a" stroke-width="1.6"/>
      <path d="M24 38 h42 l-4 27 a10 10 0 0 1 -10 8 h-14 a10 10 0 0 1 -10 -8 z" fill="#fff" stroke="#4f3220" stroke-width="2.6"/>
      <path d="M65 44 h6 a8 8 0 0 1 0 16 h-8" fill="none" stroke="#4f3220" stroke-width="3" stroke-linecap="round"/>
      <ellipse class="art-surface" cx="45" cy="38" rx="21" ry="4.8" fill="#5d3a24"/>
      <path class="art-crema" d="M33 38 q6 -3.5 12 0 q6 3.5 12 0" fill="none" stroke="#d8b282" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse class="art-bean" cx="24" cy="76" rx="5.5" ry="3.8" transform="rotate(-24 24 76)" fill="#6b4226"/>
      <ellipse class="art-bean" cx="73" cy="74" rx="5" ry="3.4" transform="rotate(26 73 74)" fill="#7d4f2e"/>
    </g>
  </svg>` },
  coldcoffee:   { accent: "#4e6d73", soft: "#e6eff0", ring: "rgba(78,109,115,.26)", anim: "coldcoffee", svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-sparks" fill="#6ea5b0">
      <circle class="art-spark" cx="25" cy="52" r="2"/>
      <circle class="art-spark" cx="71" cy="44" r="2.2"/>
      <circle class="art-spark" cx="73" cy="64" r="1.6"/>
    </g>
    <g class="art-body">
      <path class="art-straw" d="M56 36 L65 10" stroke="#ea7c3c" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="48" cy="83" rx="20" ry="4.5" fill="#d0dfe2"/>
      <path d="M31 32 h34 l-4 46 a5 5 0 0 1 -5 4.5 h-16 a5 5 0 0 1 -5 -4.5 z" fill="rgba(255,255,255,.9)" stroke="#48646a" stroke-width="2.4"/>
      <path class="art-liquid" d="M33 44 h30 l-3.2 33 a3.5 3.5 0 0 1 -3.5 3 h-16.6 a3.5 3.5 0 0 1 -3.5 -3 z" fill="#7c5236"/>
      <path d="M30 33 c0 -7 10 -10 18 -10 s18 3 18 10 c-6 3 -30 3 -36 0 z" fill="#fdf8f1" stroke="#d5c6b3" stroke-width="1.6"/>
      <rect class="art-ice" x="37" y="48" width="9" height="9" rx="2.2" transform="rotate(-12 41 52)" fill="rgba(255,255,255,.78)"/>
      <rect class="art-ice" x="50" y="55" width="8.5" height="8.5" rx="2" transform="rotate(14 54 59)" fill="rgba(255,255,255,.72)"/>
      <path d="M38 41 l1.5 32" stroke="#fff" stroke-width="2.2" opacity=".45" stroke-linecap="round"/>
    </g>
  </svg>` },
  lassi:        { accent: "#b0894a", soft: "#f7f1e6", ring: "rgba(176,137,74,.25)", anim: "lassi",      svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#c3b497" stroke-width="2.2" stroke-linecap="round">
      <path d="M38 24 C35 19, 41 15, 38 10"/>
      <path d="M58 24 C55 19, 61 15, 58 10"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="82" rx="22" ry="4.8" fill="#e5dac7"/>
      <path d="M30 32 h36 l-5 44 a5 5 0 0 1 -5 4.5 h-16 a5 5 0 0 1 -5 -4.5 z" fill="#fcfaf5" stroke="#a68145" stroke-width="2.4"/>
      <path d="M31.5 38 h33 l-4 37 a3.5 3.5 0 0 1 -3.5 3 h-18 a3.5 3.5 0 0 1 -3.5 -3 z" fill="#f3ebd9"/>
      <path class="art-surface" d="M29 33 c0 -6 8 -9 19 -9 s19 3 19 9 c-7 3.5 -31 3.5 -38 0 z" fill="#ffffff" stroke="#dfd2b9" stroke-width="1.6"/>
      <path class="art-garnish" d="M40 31 q5 -3 9 0 M50 29 q4 -2 7 1" stroke="#cf7f1e" stroke-width="2" stroke-linecap="round" fill="none"/>
      <circle class="art-garnish" cx="46" cy="27.5" r="1.8" fill="#5e8c47"/>
    </g>
  </svg>` },
  "water-1000": { accent: "#236e8c", soft: "#e2f1f6", ring: "rgba(35,110,140,.28)", anim: "water",      svg: () => waterSvg("1L") },
  "water-500":  { accent: "#236e8c", soft: "#e2f1f6", ring: "rgba(35,110,140,.28)", anim: "water",      svg: () => waterSvg("500") },
  pohe:         { accent: "#b88914", soft: "#faf2d9", ring: "rgba(184,137,20,.26)", anim: "pohe",       svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#c3a44b" stroke-width="2.3" stroke-linecap="round">
      <path d="M36 33 C32 27, 40 22, 36 16"/>
      <path d="M50 30 C46 24, 54 19, 50 13"/>
      <path d="M63 34 C59 28, 67 23, 63 17"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="74" rx="28" ry="6" fill="#e5d9b6"/>
      <path d="M18 52 h60 c-2 16 -12 22 -30 22 s-28 -6 -30 -22 z" fill="#ffffff" stroke="#ea7c3c" stroke-width="2.5"/>
      <path d="M22 52 c2 -14 14 -18 26 -18 s24 4 26 18 z" fill="#f0c43b"/>
      <g class="art-garnishes">
        <circle class="art-garnish" cx="35" cy="46" r="2.6" fill="#8b5a2b"/>
        <circle class="art-garnish" cx="46" cy="42" r="2.4" fill="#2e7d47"/>
        <circle class="art-garnish" cx="56" cy="46" r="2.6" fill="#8b5a2b"/>
        <circle class="art-garnish" cx="40" cy="49" r="2" fill="#2e7d47"/>
        <circle class="art-garnish" cx="52" cy="40" r="2.1" fill="#d97706"/>
        <path class="art-garnish" d="M60 41 a7 7 0 0 1 11 4 l-7 3 z" fill="#e9e049" stroke="#b6a81b" stroke-width="1.4"/>
      </g>
    </g>
  </svg>` },
  idli:         { accent: "#ea7c3c", soft: "#fff2e8", ring: "rgba(234,124,60,.24)", anim: "idli",       svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#dfb99c" stroke-width="2.3" stroke-linecap="round">
      <path d="M35 35 C31 28, 39 23, 35 16"/>
      <path d="M49 32 C45 25, 53 20, 49 13"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="70" rx="34" ry="11" fill="#ffede0" stroke="#ea7c3c" stroke-width="2.2"/>
      <ellipse cx="48" cy="68" rx="28" ry="8" fill="#fffaf5"/>
      <g class="art-puff">
        <ellipse cx="38" cy="58" rx="14" ry="9" fill="#ffffff" stroke="#eadfd7" stroke-width="1.8"/>
        <ellipse cx="52" cy="52" rx="14" ry="9" fill="#ffffff" stroke="#eadfd7" stroke-width="1.8"/>
      </g>
      <g class="art-katori">
        <ellipse cx="67" cy="62" rx="10" ry="4.5" fill="#f08c42" stroke="#ea7c3c" stroke-width="1.6"/>
        <circle class="art-drop" cx="67" cy="49" r="2.2" fill="#f08c42" opacity="0"/>
      </g>
    </g>
  </svg>` },
  dosa:         { accent: "#b36f1c", soft: "#f8eee0", ring: "rgba(179,111,28,.25)", anim: "dosa",       svg: () => dosaSvg(false) },
  "kat-dosa":   { accent: "#a9382c", soft: "#f8e7e4", ring: "rgba(169,56,44,.25)",  anim: "dosa",       svg: () => dosaSvg(true) },
  uttappa:      { accent: "#b36a22", soft: "#f7ece0", ring: "rgba(179,106,34,.24)", anim: "uttappa",    svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#b3824d" stroke-width="2.2" stroke-linecap="round">
      <path d="M36 33 C32 27, 40 22, 36 16"/>
      <path d="M58 33 C54 27, 62 22, 58 16"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="68" rx="34" ry="12" fill="#e6dccd" stroke="#8f5a23" stroke-width="1.8"/>
      <ellipse cx="48" cy="60" rx="28" ry="15" fill="#deb062" stroke="#9e6421" stroke-width="2.2"/>
      <ellipse cx="48" cy="58" rx="24" ry="11.5" fill="#e8be74"/>
      <circle class="art-garnish" cx="38" cy="56" r="3" fill="#c93b2b"/>
      <circle class="art-garnish" cx="50" cy="52" r="2.8" fill="#2e7d47"/>
      <circle class="art-garnish" cx="59" cy="58" r="3" fill="#c93b2b"/>
      <circle class="art-garnish" cx="46" cy="62" r="2.6" fill="#f7eedd"/>
      <circle class="art-garnish" cx="35" cy="62" r="2.3" fill="#2e7d47"/>
      <circle class="art-garnish" cx="55" cy="51" r="2.2" fill="#f7eedd"/>
    </g>
  </svg>` },
  dhokla:       { accent: "#b89514", soft: "#faf4d9", ring: "rgba(184,149,20,.26)", anim: "dhokla",     svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#c3aa43" stroke-width="2.1" stroke-linecap="round">
      <path d="M38 30 C35 24, 41 20, 38 14"/>
      <path d="M56 30 C53 24, 59 20, 56 14"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="74" rx="31" ry="8" fill="#e6dfb8"/>
      <g class="art-puff">
        <rect x="24" y="49" width="21" height="19" rx="4" fill="#f2cf44" stroke="#b99212" stroke-width="2"/>
        <circle class="art-seed" cx="31" cy="54" r="1.4" fill="#3a2f16"/>
        <circle class="art-seed" cx="39" cy="56" r="1.4" fill="#2e7d47"/>
      </g>
      <g class="art-puff">
        <rect x="49" y="51" width="21" height="18" rx="4" fill="#f4d658" stroke="#b99212" stroke-width="2"/>
        <circle class="art-seed" cx="57" cy="56" r="1.4" fill="#3a2f16"/>
        <circle class="art-seed" cx="63" cy="60" r="1.4" fill="#2e7d47"/>
      </g>
      <g class="art-puff">
        <rect x="37" y="34" width="21" height="18" rx="4" fill="#f8df72" stroke="#b99212" stroke-width="2"/>
        <circle class="art-seed" cx="44" cy="40" r="1.4" fill="#3a2f16"/>
        <circle class="art-seed" cx="52" cy="43" r="1.5" fill="#2e7d47"/>
      </g>
    </g>
  </svg>` },
  rice:         { accent: "#945a28", soft: "#f5ede3", ring: "rgba(148,90,40,.24)",  anim: "rice",       svg: () => riceSvg(false) },
  bhatvaran:    { accent: "#a87a1c", soft: "#f7efdd", ring: "rgba(168,122,28,.26)", anim: "rice",       svg: () => riceSvg(true) },
  "full-jevan": { accent: "#8c611b", soft: "#f5eddc", ring: "rgba(140,97,27,.26)",  anim: "thali",      svg: () => thaliSvg(true) },
  "half-jevan": { accent: "#8c611b", soft: "#f5eddc", ring: "rgba(140,97,27,.26)",  anim: "thali",      svg: () => thaliSvg(false) },
  polibhaji:    { accent: "#a65c28", soft: "#f6eae0", ring: "rgba(166,92,40,.25)",  anim: "polibhaji",  svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#b87645" stroke-width="2.1" stroke-linecap="round">
      <path d="M58 34 C54 27, 62 22, 58 16"/>
      <path d="M68 37 C64 31, 71 26, 68 20"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="64" rx="34" ry="15" fill="#e6ddd0" stroke="#8a6335" stroke-width="2"/>
      <ellipse cx="38" cy="62" rx="18" ry="11" fill="#e4be82" stroke="#a67232" stroke-width="2"/>
      <path d="M26 60 q6 3 12 -1 M34 65 q6 2 11 -1" stroke="#b37a3a" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <g class="art-katori">
        <path d="M49 52 h22 c-1 12 -5 16 -11 16 s-10 -4 -11 -16 z" fill="#fff" stroke="#ea7c3c" stroke-width="2"/>
        <ellipse cx="60" cy="52" rx="11" ry="4.5" fill="#c95d24"/>
      </g>
    </g>
  </svg>` },
  chapati:      { accent: "#9e7030", soft: "#f6eee0", ring: "rgba(158,112,48,.24)", anim: "polibhaji",  svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#b48a4f" stroke-width="2.1" stroke-linecap="round">
      <path d="M40 31 C36 25, 44 20, 40 14"/>
      <path d="M56 31 C52 25, 60 20, 56 14"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="66" rx="28" ry="12" fill="#d9c6a3"/>
      <ellipse cx="48" cy="58" rx="27" ry="17" fill="#e6c48a" stroke="#a67432" stroke-width="2.4"/>
      <ellipse cx="42" cy="53" rx="5" ry="3" fill="#b87e3c" opacity=".55"/>
      <ellipse cx="56" cy="60" rx="4.5" ry="2.6" fill="#b87e3c" opacity=".5"/>
      <ellipse cx="48" cy="63" rx="3.2" ry="2" fill="#a0662a" opacity=".45"/>
    </g>
  </svg>` },
  bhajivati:    { accent: "#b04b24", soft: "#f7e8e0", ring: "rgba(176,75,36,.25)",  anim: "rice",       svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="#c06c4a" stroke-width="2.2" stroke-linecap="round">
      <path d="M38 33 C34 27, 42 22, 38 16"/>
      <path d="M52 30 C48 24, 56 19, 52 13"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="76" rx="23" ry="5" fill="#d8cfc7"/>
      <path d="M22 48 h52 c-2 19 -10 28 -26 28 s-24 -9 -26 -28 z" fill="#ffffff" stroke="#ea7c3c" stroke-width="2.4"/>
      <ellipse class="art-surface" cx="48" cy="48" rx="26" ry="7.5" fill="#c95d24"/>
      <circle class="art-garnish" cx="40" cy="47" r="2.6" fill="#2e7d47"/>
      <circle class="art-garnish" cx="55" cy="49" r="3" fill="#e6a32e"/>
      <circle class="art-garnish" cx="49" cy="45" r="2" fill="#2e7d47"/>
    </g>
  </svg>` },
  kachori:      { accent: "#b0651d", soft: "#f7ebdd", ring: "rgba(176,101,29,.26)", anim: "kachori",    svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-sparks" stroke="#d48c28" stroke-width="2.2" stroke-linecap="round">
      <path class="art-spark" d="M24 31 l-4 -5"/>
      <path class="art-spark" d="M48 23 v-6"/>
      <path class="art-spark" d="M72 31 l4 -5"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="73" rx="33" ry="8" fill="#e3d5c3"/>
      <g class="art-puff">
        <ellipse cx="38" cy="56" rx="18" ry="13.5" fill="#d98932" stroke="#965014" stroke-width="2.4"/>
        <ellipse cx="34" cy="51" rx="7" ry="3.5" fill="#f0b662" opacity=".65"/>
      </g>
      <g class="art-puff">
        <ellipse cx="59" cy="60" rx="17" ry="12.5" fill="#e0943b" stroke="#965014" stroke-width="2.4"/>
        <ellipse cx="55" cy="55" rx="6" ry="3" fill="#f3c072" opacity=".65"/>
      </g>
      <circle class="art-drop" cx="68" cy="40" r="2.8" fill="#6f281f" opacity="0"/>
    </g>
  </svg>` },
  bhel:         { accent: "#ea7c3c", soft: "#fff2e8", ring: "rgba(234,124,60,.25)", anim: "bhel",       svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-toss">
      <circle class="art-seed" cx="35" cy="28" r="2.4" fill="#d97706"/>
      <circle class="art-seed" cx="48" cy="22" r="2.6" fill="#e9c84a"/>
      <circle class="art-seed" cx="60" cy="27" r="2.3" fill="#2e7d47"/>
      <circle class="art-seed" cx="42" cy="33" r="2.1" fill="#c93b2b"/>
      <circle class="art-seed" cx="54" cy="32" r="2.1" fill="#f2deb1"/>
    </g>
    <g class="art-body">
      <path d="M27 42 h42 l-21 40 z" fill="#f6eedc" stroke="#6f5a38" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M30 42 c2 -10 11 -12 18 -12 s16 2 18 12 z" fill="#f0c869" stroke="#b68a24" stroke-width="1.6"/>
      <path d="M32 54 l32 0 M38 66 l20 0" stroke="#ea7c3c" stroke-width="1.6" stroke-dasharray="3 3" opacity=".5"/>
    </g>
  </svg>` },
  combo:        { accent: "#ea7c3c", soft: "#fff2e8", ring: "rgba(234,124,60,.28)", anim: "combo",      svg: () => `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-body">
      <circle cx="48" cy="52" r="26" fill="#ffffff" stroke="#ea7c3c" stroke-width="2.5"/>
      <circle cx="48" cy="52" r="19" fill="#fff4ea" stroke="#eab34b" stroke-width="1.8" stroke-dasharray="4 4"/>
      <path class="art-puff" d="M34 55 h20 l-2 10 h-16 z" fill="#ea7c3c"/>
      <circle class="art-katori" cx="44" cy="46" r="6" fill="#f0b65c"/>
      <circle class="art-katori" cx="58" cy="44" r="5" fill="#ea7c3c"/>
      <circle class="art-spark" cx="25" cy="30" r="3" fill="#eab34b"/>
      <circle class="art-spark" cx="72" cy="28" r="2.6" fill="#ea7c3c"/>
      <circle class="art-spark" cx="73" cy="68" r="2.4" fill="#eab34b"/>
    </g>
  </svg>` }
};

function waterSvg(label) {
  return `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-ripples" fill="none" stroke="#236e8c" stroke-width="2">
      <ellipse class="art-ripple art-ripple-1" cx="48" cy="68" rx="10" ry="3.8"/>
      <ellipse class="art-ripple art-ripple-2" cx="48" cy="68" rx="20" ry="6.8"/>
      <ellipse class="art-ripple art-ripple-3" cx="48" cy="68" rx="29" ry="9.5"/>
    </g>
    <path class="art-drop" d="M48 16 C48 16, 33 38, 33 48 a15 15 0 0 0 30 0 C63 38, 48 16, 48 16 z" fill="#3b9bbf" stroke="#1d5f78" stroke-width="2.2"/>
    <path d="M42 46 c0 -5 3 -10 5 -14" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".75" fill="none"/>
    <text x="48" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1d5f78">${label}</text>
  </svg>`;
}

function dosaSvg(spicy) {
  return `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="${spicy ? "#b35542" : "#b8823c"}" stroke-width="2.1" stroke-linecap="round">
      <path d="M40 31 C36 25, 44 20, 40 14"/>
      <path d="M56 32 C52 26, 60 21, 56 15"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="69" rx="34" ry="10.5" fill="#fff0e5" stroke="#ea7c3c" stroke-width="2"/>
      <path d="M18 62 L58 34 L72 60 L22 68 Z" fill="#edb155" stroke="#c97b1e" stroke-width="2.2" stroke-linejoin="round"/>
      <path class="art-shine" d="M32 58 L54 42" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity=".75"/>
      <ellipse class="art-katori" cx="68" cy="62" rx="8.5" ry="4.2" fill="${spicy ? "#d94f3d" : "#ffffff"}" stroke="#ea7c3c" stroke-width="1.6"/>
      ${spicy ? `<circle class="art-drop" cx="68" cy="49" r="2.2" fill="#c0392b" opacity="0"/>` : ""}
    </g>
  </svg>`;
}

function riceSvg(withDal) {
  return `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-steam" fill="none" stroke="${withDal ? "#b68b2d" : "#6c8a75"}" stroke-width="2.2" stroke-linecap="round">
      <path d="M36 33 C32 27, 40 22, 36 16"/>
      <path d="M49 30 C45 24, 53 19, 49 13"/>
      <path d="M62 34 C58 28, 66 23, 62 17"/>
    </g>
    <g class="art-body">
      <ellipse cx="48" cy="75" rx="26" ry="5.5" fill="#ffede0"/>
      <path d="M19 52 h58 c-2 16 -12 24 -29 24 s-27 -8 -29 -24 z" fill="#ffffff" stroke="#ea7c3c" stroke-width="2.4"/>
      <path d="M23 52 c2 -13 13 -16 25 -16 s23 3 25 16 z" fill="#faf9f4" stroke="#d9d7cc" stroke-width="1.5"/>
      ${withDal ? `<path class="art-surface" d="M30 48 c8 -7 28 -7 36 0 c-8 4 -28 4 -36 0 z" fill="#e6ab2e"/><circle class="art-garnish" cx="48" cy="45" r="2.4" fill="#2e7d47"/>` : `<circle class="art-garnish" cx="46" cy="43" r="2" fill="#2e7d47"/><circle class="art-garnish" cx="53" cy="46" r="1.6" fill="#2e7d47"/>`}
    </g>
  </svg>`;
}

function thaliSvg(isFull) {
  return `<svg viewBox="0 0 96 96" aria-hidden="true">
    <g class="art-plate">
      <circle cx="48" cy="50" r="35" fill="#e9dfc7" stroke="#99722c" stroke-width="2.6"/>
      <circle cx="48" cy="50" r="29" fill="#fdfaf2" stroke="#d2c19b" stroke-width="1.5"/>
      <circle class="art-katori" cx="35" cy="36" r="8.5" fill="#d97724" stroke="#8a5a18" stroke-width="1.6"/>
      <circle class="art-katori" cx="59" cy="36" r="8.5" fill="#e4a92e" stroke="#8a5a18" stroke-width="1.6"/>
      ${isFull ? `<circle class="art-katori" cx="32" cy="56" r="7.5" fill="#c95d24" stroke="#8a5a18" stroke-width="1.5"/>` : ""}
      <circle class="art-katori" cx="59" cy="58" r="9.5" fill="#e8c88c" stroke="#99722c" stroke-width="1.6"/>
      <circle class="art-katori" cx="46" cy="67" r="7" fill="#fff" stroke="#cfc6b4" stroke-width="1.5"/>
    </g>
  </svg>`;
}

function getItemTheme(id) {
  return ITEM_THEMES[id] || ITEM_THEMES.combo;
}

/* Bespoke GSAP artwork choreography per food/drink family */
let popupState = {
  itemId: null,
  mode: "preview",
  orderMeta: null,
  comboItems: null,
  hideTimer: null,
  progressTween: null,
  artTl: null,
  orbitTween: null,
  paused: false
};

function clearPopupTimelines() {
  clearTimeout(popupState.hideTimer);
  if (popupState.progressTween) { popupState.progressTween.kill(); popupState.progressTween = null; }
  if (popupState.artTl) { popupState.artTl.kill(); popupState.artTl = null; }
  if (popupState.orbitTween) { popupState.orbitTween.kill(); popupState.orbitTween = null; }
  if (window.gsap) {
    gsap.killTweensOf([cartPopup, cartPopupStage, ".cart-popup-kicker", ".cart-popup-title", ".cart-popup-text", ".cart-popup-shimmer", ".cart-popup-price-pill"]);
  }
}

function animateItemArtwork(animType) {
  if (!window.gsap || prefersReducedMotion()) return;
  const scope = cartPopupArt;
  const q = sel => scope.querySelectorAll(sel);

  // Subtle Swiss-precision orbital ring motion around the stage
  const orbitOuter = cartPopupStage.querySelector(".orbit-ring-outer");
  const orbitDot = cartPopupStage.querySelector(".orbit-dot");
  if (orbitOuter) {
    gsap.set(orbitOuter, { transformOrigin: "50% 50%" });
    popupState.orbitTween = gsap.to(orbitOuter, { rotation: 360, duration: 16, repeat: -1, ease: "none" });
  }
  if (orbitDot) {
    gsap.fromTo(orbitDot, { scale: .4, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, ease: "power3.out" });
  }

  const tl = gsap.timeline();
  popupState.artTl = tl;

  if (animType === "water") {
    tl.fromTo(q(".art-drop"), { y: -18, scale: .75, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .6, ease: "power3.out" })
      .fromTo(q(".art-ripple"), { scale: .35, opacity: 0, transformOrigin: "50% 50%" },
        { scale: 1.15, opacity: .85, duration: 1.1, stagger: .22, ease: "power2.out", repeat: -1, yoyo: false }, "-=.25")
      .to(q(".art-drop"), { y: 4, duration: 1.25, ease: "sine.inOut", repeat: -1, yoyo: true }, 0.35);
    return;
  }

  if (animType === "chai" || animType === "coffee") {
    tl.fromTo(q(".art-body"), { y: 14, scale: .88, opacity: 0, transformOrigin: "50% 85%" },
      { y: 0, scale: 1, opacity: 1, duration: .55, ease: "expo.out" })
      .fromTo(q(".art-steam path"), { y: 6, opacity: 0 },
        { y: -8, opacity: .9, duration: 1.45, stagger: .2, ease: "sine.inOut", repeat: -1, yoyo: true }, "-=.2")
      .to(q(".art-spark, .art-bean"), { y: -4, opacity: .95, duration: 1.2, stagger: .18, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.25);
    if (q(".art-crema").length) {
      tl.fromTo(q(".art-crema"), { scaleX: .85, transformOrigin: "50% 50%" }, { scaleX: 1.06, duration: 1.6, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.3);
    }
    return;
  }

  if (animType === "coldcoffee") {
    tl.fromTo(q(".art-body"), { y: 16, opacity: 0, scale: .9 }, { y: 0, opacity: 1, scale: 1, duration: .52, ease: "expo.out" })
      .fromTo(q(".art-straw"), { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: "back.out(1.7)" }, "-=.32")
      .to(q(".art-ice"), { y: -3, rotation: "+=6", duration: 1.4, stagger: .25, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.25)
      .fromTo(q(".art-spark"), { y: 6, opacity: 0 }, { y: -8, opacity: .85, duration: 1.5, stagger: .2, repeat: -1, ease: "sine.out" }, 0.2);
    return;
  }

  if (animType === "lassi") {
    tl.fromTo(q(".art-body"), { y: 14, scale: .9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .55, ease: "expo.out" })
      .fromTo(q(".art-garnish"), { scale: .4, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: .4, stagger: .08, ease: "back.out(2)" }, "-=.25")
      .to(q(".art-steam path"), { y: -5, opacity: .7, duration: 1.6, stagger: .25, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.2);
    return;
  }

  if (animType === "dosa") {
    tl.fromTo(q(".art-body"), { x: -12, y: 10, scale: .9, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: .52, ease: "expo.out" })
      .fromTo(q(".art-shine"), { x: -8, opacity: 0 }, { x: 10, opacity: .8, duration: .9, ease: "power2.out", repeat: -1, repeatDelay: 1.2 }, "-=.15")
      .to(q(".art-steam path"), { y: -6, opacity: .85, duration: 1.4, stagger: .2, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.2);
    if (q(".art-drop").length) {
      tl.fromTo(q(".art-drop"), { y: -8, opacity: 0 }, { y: 10, opacity: .9, duration: .8, repeat: -1, repeatDelay: 1.4, ease: "power2.in" }, 0.35);
    }
    return;
  }

  if (animType === "thali") {
    tl.fromTo(q(".art-plate"), { rotation: -20, scale: .8, opacity: 0, transformOrigin: "50% 50%" },
      { rotation: 0, scale: 1, opacity: 1, duration: .65, ease: "expo.out" })
      .fromTo(q(".art-katori"), { scale: 0, transformOrigin: "50% 50%" },
        { scale: 1, duration: .42, stagger: .06, ease: "back.out(2)" }, "-=.38")
      .to(q(".art-plate"), { rotation: 4, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.65);
    return;
  }

  if (animType === "bhel") {
    tl.fromTo(q(".art-body"), { y: 14, scale: .9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .5, ease: "expo.out" })
      .fromTo(q(".art-seed"), { y: 12, opacity: 0 },
        { y: -6, opacity: 1, duration: .95, stagger: .1, ease: "sine.inOut", repeat: -1, yoyo: true }, "-=.2");
    return;
  }

  if (animType === "kachori") {
    tl.fromTo(q(".art-puff"), { y: 10, scale: .82, opacity: 0, transformOrigin: "50% 50%" },
      { y: 0, scale: 1, opacity: 1, duration: .5, stagger: .09, ease: "back.out(1.7)" })
      .fromTo(q(".art-spark"), { scale: .3, opacity: 0, transformOrigin: "50% 50%" },
        { scale: 1, opacity: .9, duration: .55, stagger: .08, repeat: -1, yoyo: true, ease: "sine.inOut" }, "-=.15")
      .fromTo(q(".art-drop"), { y: -8, opacity: 0 }, { y: 8, opacity: .85, duration: .9, repeat: -1, repeatDelay: 1.5, ease: "power2.in" }, 0.4);
    return;
  }

  if (animType === "dhokla") {
    tl.fromTo(q(".art-puff"), { y: 10, scale: .86, opacity: 0, transformOrigin: "50% 50%" },
      { y: 0, scale: 1, opacity: 1, duration: .46, stagger: .09, ease: "back.out(1.6)" })
      .fromTo(q(".art-seed"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: .3, stagger: .04 }, "-=.2")
      .to(q(".art-steam path"), { y: -6, opacity: .75, duration: 1.5, stagger: .2, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.2);
    return;
  }

  // Pohe / Idli / Uttappa / Rice / Poli Bhaji / Combo smooth reveal
  tl.fromTo(q(".art-body"), { y: 12, scale: .9, opacity: 0, transformOrigin: "50% 60%" },
    { y: 0, scale: 1, opacity: 1, duration: .52, ease: "expo.out" })
    .fromTo(q(".art-puff, .art-katori, .art-garnish, .art-spark"), { scale: .4, opacity: 0, transformOrigin: "50% 50%" },
      { scale: 1, opacity: 1, duration: .4, stagger: .06, ease: "back.out(1.8)" }, "-=.28")
    .to(q(".art-steam path"), { y: -6, opacity: .85, duration: 1.45, stagger: .18, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.2);
  if (q(".art-drop").length) {
    tl.fromTo(q(".art-drop"), { y: -7, opacity: 0 }, { y: 10, opacity: .85, duration: .85, repeat: -1, repeatDelay: 1.3, ease: "power2.in" }, 0.3);
  }
}

function startPopupCountdown(durationMs = 4600) {
  clearTimeout(popupState.hideTimer);
  if (popupState.progressTween) { popupState.progressTween.kill(); popupState.progressTween = null; }
  if (!cartPopupProgress) return;
  if (window.gsap && !prefersReducedMotion()) {
    gsap.set(cartPopupProgress, { scaleX: 1 });
    popupState.progressTween = gsap.to(cartPopupProgress, {
      scaleX: 0,
      duration: durationMs / 1000,
      ease: "none",
      onComplete: hideCartPopup
    });
    if (popupState.paused) popupState.progressTween.pause();
  } else {
    cartPopupProgress.style.transform = "scaleX(1)";
    popupState.hideTimer = setTimeout(hideCartPopup, durationMs);
  }
}

function hideCartPopup() {
  clearPopupTimelines();
  if (!cartPopup || cartPopup.hidden) return;
  const mobile = isMobileViewport();
  if (window.gsap && !prefersReducedMotion()) {
    gsap.to(cartPopup, {
      x: mobile ? 0 : 30,
      y: mobile ? -22 : -10,
      opacity: 0,
      scale: .95,
      duration: .26,
      ease: "power3.in",
      onComplete: () => {
        cartPopup.hidden = true;
        gsap.set(cartPopup, { clearProps: "transform,opacity,filter" });
      }
    });
  } else {
    cartPopup.hidden = true;
  }
}

function renderPopupActions(item, mode) {
  if (mode === "combo") {
    cartPopupActions.innerHTML = `<button class="btn btn-primary btn-small" type="button" data-popup-view>View Cart</button>`;
    return;
  }
  if (mode === "order") {
    cartPopupActions.innerHTML = item.available
      ? `<button class="btn btn-primary btn-small" type="button" data-add="${item.id}">Order Again +</button>`
      : `<button class="btn btn-secondary btn-small" type="button" disabled>Sold Out</button>`;
    return;
  }
  const qty = cart()[item.id] || 0;
  if (!item.available) {
    cartPopupActions.innerHTML = `<button class="btn btn-secondary btn-small" type="button" disabled>Sold Out</button>`;
    return;
  }
  if (qty > 0) {
    cartPopupActions.innerHTML = `
      <span class="cart-popup-stepper" aria-label="Quantity for ${item.en}">
        <button class="qty-btn minus" type="button" data-dec="${item.id}" aria-label="Remove one ${item.en}">−</button>
        <span class="qty-value">${qty}</span>
        <button class="qty-btn" type="button" data-add="${item.id}" aria-label="Add one more ${item.en}">+</button>
      </span>
      <button class="btn btn-primary btn-small" type="button" data-popup-view>Cart</button>`;
    return;
  }
  cartPopupActions.innerHTML = `<button class="btn btn-primary btn-small" type="button" data-add="${item.id}">Add +</button>`;
}

function showCartPopup(item, opts = {}) {
  if (!cartPopup || !item) return;
  const mode = opts.mode || "added"; // "added" | "preview" | "order" | "combo"
  const theme = getItemTheme(mode === "combo" ? (opts.primaryId || "combo") : item.id);
  const wasHidden = cartPopup.hidden;
  const mobile = isMobileViewport();

  popupState.itemId = item.id;
  popupState.mode = mode;
  popupState.orderMeta = opts.orderMeta || null;
  popupState.comboItems = opts.comboItems || null;
  popupState.paused = false;

  clearPopupTimelines();
  syncHeaderHeight();

  // Apply item-specific luxury accent variables
  cartPopup.style.setProperty("--popup-accent", theme.accent);
  cartPopup.style.setProperty("--popup-accent-soft", theme.soft);
  cartPopup.style.setProperty("--popup-ring", theme.ring);
  cartPopup.classList.toggle("is-soldout", !item.available && mode !== "combo" && mode !== "order");

  // Populate custom SVG artwork
  cartPopupArt.innerHTML = theme.svg();

  const qty = cart()[item.id] || 0;
  const count = cartCount();
  if (mode === "combo") {
    cartPopupKicker.textContent = `Combo Added · ${selectedCounter}`;
    cartPopupTitle.textContent = opts.title || "AI Budget Meal Combo";
    cartPopupText.textContent = opts.subtitle || "";
    cartPopupPrice.textContent = money(opts.comboTotal || 0);
    cartPopupSub.textContent = `Cart ${money(cartTotal())} (${count})`;
  } else if (mode === "order") {
    const om = opts.orderMeta || {};
    cartPopupKicker.textContent = `${om.token || "Order"} · ${om.statusLabel || "Preparing"}`;
    cartPopupTitle.textContent = `${item.mr} · ${item.en}`;
    cartPopupText.textContent = `${om.counter || selectedCounter} · Qty × ${om.qty || 1} · ${item.prep}`;
    cartPopupPrice.textContent = money(item.price * (om.qty || 1));
    cartPopupSub.textContent = om.statusLabel || "Live Order";
  } else if (mode === "added") {
    cartPopupKicker.textContent = `Added · ${selectedCounter}`;
    cartPopupTitle.textContent = `${item.mr} · ${item.en}`;
    cartPopupText.textContent = [`× ${qty} in cart`, item.prep, item.tag].filter(Boolean).join(" · ");
    cartPopupPrice.textContent = money(item.price * qty);
    cartPopupSub.textContent = `Cart ${money(cartTotal())} (${count})`;
  } else {
    cartPopupKicker.textContent = item.available ? [item.tag, item.category].filter(Boolean).join(" · ") : `Sold Out · ${item.category}`;
    cartPopupTitle.textContent = `${item.mr} · ${item.en}`;
    cartPopupText.textContent = item.desc;
    cartPopupPrice.textContent = money(item.price);
    cartPopupSub.textContent = item.available ? `${item.prep} · ${selectedCounter}` : "Currently unavailable";
  }

  renderPopupActions(item, mode);
  if (cartPopupFav) {
    cartPopupFav.hidden = mode === "combo";
    if (mode !== "combo") syncPopupFavButton(item.id);
  }
  cartPopup.hidden = false;

  if (window.gsap && !prefersReducedMotion()) {
    // Avelion-style card arrival: crisp settle from top-right (or slide-down on mobile)
    if (wasHidden) {
      gsap.fromTo(cartPopup,
        { x: mobile ? 0 : 46, y: mobile ? -28 : -14, scale: .94, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: .52, ease: "expo.out" });
    } else {
      gsap.fromTo(cartPopup,
        { scale: .975, x: 0, y: -3 },
        { scale: 1, x: 0, y: 0, duration: .36, ease: "expo.out" });
    }

    // Precision glass shimmer sweep once across the card
    gsap.fromTo(".cart-popup-shimmer",
      { xPercent: -115, opacity: .9 },
      { xPercent: 125, opacity: 0, duration: .85, ease: "power2.out", delay: .08 });

    // Masked editorial text slide-up reveal
    gsap.fromTo([cartPopupKicker, cartPopupTitle, cartPopupText],
      { yPercent: 112, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: .46, stagger: .055, ease: "power3.out", delay: .04 });

    gsap.fromTo(".cart-popup-price-pill",
      { scale: .9, opacity: 0 },
      { scale: 1, opacity: 1, duration: .38, ease: "power3.out", delay: .1 });

    // Subtle header cart badge pulse when adding items
    if (mode === "added" || mode === "combo") {
      gsap.fromTo("#cartBadge", { scale: 1.55 }, { scale: 1, duration: .48, ease: "back.out(2.4)" });
    }

    animateItemArtwork(theme.anim);
  }

  startPopupCountdown(mode === "preview" ? 5600 : 4600);
}

if (cartPopup) {
  cartPopupClose.addEventListener("click", hideCartPopup);
  if (cartPopupFav) {
    cartPopupFav.addEventListener("click", () => {
      if (popupState.itemId && popupState.mode !== "combo") {
        toggleFavorite(popupState.itemId, cartPopupFav);
      }
    });
  }
  cartPopup.addEventListener("click", event => {
    if (event.target.closest("[data-popup-view]")) {
      hideCartPopup();
      setCartOpen(true);
    }
  });

  // Pause auto-dismiss while hovering/focusing so users can inspect or adjust qty
  cartPopup.addEventListener("mouseenter", () => {
    popupState.paused = true;
    if (popupState.progressTween) popupState.progressTween.pause();
  });
  cartPopup.addEventListener("mouseleave", () => {
    popupState.paused = false;
    if (popupState.progressTween) popupState.progressTween.resume();
  });

  // Mobile touch swipe-to-dismiss (swipe up or right)
  let touchStartX = 0, touchStartY = 0, swiping = false;
  cartPopup.addEventListener("touchstart", e => {
    if (e.target.closest("button")) return;
    const t = e.touches[0];
    touchStartX = t.clientX; touchStartY = t.clientY; swiping = true;
    popupState.paused = true;
    if (popupState.progressTween) popupState.progressTween.pause();
  }, { passive: true });
  cartPopup.addEventListener("touchmove", e => {
    if (!swiping) return;
    const t = e.touches[0];
    const dx = Math.max(0, t.clientX - touchStartX);
    const dy = Math.min(0, t.clientY - touchStartY);
    if (dx > 8 || dy < -8) {
      cartPopup.style.transform = `translate3d(${dx * .65}px, ${dy * .75}px, 0)`;
    }
  }, { passive: true });
  cartPopup.addEventListener("touchend", e => {
    if (!swiping) return;
    swiping = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (dx > 75 || dy < -52) {
      hideCartPopup();
    } else {
      if (window.gsap && !prefersReducedMotion()) {
        gsap.to(cartPopup, { x: 0, y: 0, duration: .28, ease: "expo.out" });
      } else {
        cartPopup.style.transform = "";
      }
      popupState.paused = false;
      if (popupState.progressTween) popupState.progressTween.resume();
    }
  }, { passive: true });
}

function changeQty(id, delta) {
  const item = byId[id];
  if (!item) return;
  if (!item.available && delta > 0) {
    showCartPopup(item, { mode: "preview" });
    return;
  }
  const next = (cart()[id] || 0) + delta;
  if (next <= 0) delete cart()[id]; else cart()[id] = next;
  saveCarts(); refresh();
  if (delta > 0) {
    showCartPopup(item, { mode: "added" });
  } else if (!cartPopup.hidden && popupState.itemId === id) {
    // Keep top-right popup synced when decrementing inside it
    if (next > 0) {
      cartPopupText.textContent = [`× ${next} in cart`, item.prep, item.tag].filter(Boolean).join(" · ");
      cartPopupPrice.textContent = money(item.price * next);
      cartPopupSub.textContent = `Cart ${money(cartTotal())} (${cartCount()})`;
      renderPopupActions(item, "added");
      startPopupCountdown(4200);
    } else {
      showCartPopup(item, { mode: "preview" });
    }
  }
}

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const dec = event.target.closest("[data-dec]");
  const remove = event.target.closest("[data-remove]");
  const favBtn = event.target.closest("[data-fav-toggle]");
  if (favBtn) { toggleFavorite(favBtn.dataset.favToggle, favBtn); return; }
  if (add) { changeQty(add.dataset.add, +1); return; }
  if (dec) { changeQty(dec.dataset.dec, -1); return; }
  if (remove) { delete cart()[remove.dataset.remove]; saveCarts(); refresh(); return; }

  // Clicking a saved daily/favourite card previews its bespoke top-right animation
  const favCard = event.target.closest(".fav-card[data-fav-card]");
  if (favCard && !event.target.closest("button")) {
    const item = byId[favCard.dataset.favCard];
    if (item) showCartPopup(item, { mode: "preview" });
    return;
  }

  // Clicking any menu card (outside its buttons) previews its bespoke top-right animation
  const card = event.target.closest(".menu-card[data-item-id]");
  if (card && !event.target.closest("button")) {
    const item = byId[card.dataset.itemId];
    if (item) showCartPopup(item, { mode: "preview" });
    return;
  }

  // Clicking an order item pill in My Orders shows its item animation + live token status
  const orderPill = event.target.closest("[data-order-item]");
  if (orderPill) {
    const item = byId[orderPill.dataset.orderItem];
    if (item) {
      showCartPopup(item, {
        mode: "order",
        orderMeta: {
          token: orderPill.dataset.orderToken,
          statusLabel: orderPill.dataset.orderStatus,
          counter: orderPill.dataset.orderCounter,
          qty: Number(orderPill.dataset.orderQty) || 1
        }
      });
    }
    return;
  }

  // Clicking an AI combo item previews its custom top-right animation
  const comboRow = event.target.closest("[data-combo-item]");
  if (comboRow) {
    const item = byId[comboRow.dataset.comboItem];
    if (item) showCartPopup(item, { mode: "preview" });
  }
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
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { setCartOpen(false); hideCartPopup(); return; }
  if (e.key === "Enter" || e.key === " ") {
    const comboRow = e.target.closest("[data-combo-item]");
    if (comboRow) {
      e.preventDefault();
      const item = byId[comboRow.dataset.comboItem];
      if (item) showCartPopup(item, { mode: "preview" });
    }
  }
});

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

/* ---------------- Daily List / Favourites actions ---------------- */
const addAllFavsBtn = $("addAllFavsButton");
if (addAllFavsBtn) {
  addAllFavsBtn.addEventListener("click", () => {
    const available = favorites.map(id => byId[id]).filter(item => item && item.available);
    if (!available.length) { toast("No available items in your Daily List right now."); return; }
    available.forEach(item => { cart()[item.id] = (cart()[item.id] || 0) + 1; });
    saveCarts(); refresh();
    const skipped = favorites.length - available.length;
    showCartPopup(available[0], {
      mode: "combo",
      primaryId: available[0].id,
      title: `Daily List (${available.length} item${available.length === 1 ? "" : "s"})`,
      subtitle: skipped > 0
        ? `Added to ${selectedCounter} · ${skipped} sold-out skipped`
        : available.map(i => i.en).join(" + "),
      comboTotal: available.reduce((sum, i) => sum + i.price, 0)
    });
  });
}
const clearFavsBtn = $("clearFavsButton");
if (clearFavsBtn) {
  clearFavsBtn.addEventListener("click", () => {
    favorites = [];
    saveFavorites(); refresh();
    toast("Daily List cleared");
  });
}
const saveUsualBtn = $("saveUsualStarter");
if (saveUsualBtn) {
  saveUsualBtn.addEventListener("click", () => {
    ["pohe", "chai"].forEach(id => { if (byId[id] && !isFav(id)) favorites.push(id); });
    saveFavorites(); refresh();
    toast("Saved Pohe + Tea (Chai) to your Daily List ♥");
  });
}

/* ---------------- AI Budget Meal Builder ----------------
   Diverse multi-option optimisation: evaluates 1–3 item combos of AVAILABLE
   items within budget, enforces dish-pairing realism, and uses diversity
   re-ranking (penalizing overlapping mains/drinks/categories) so every
   suggestion feels genuinely different. Sold-out items are never suggested. */
const SOUTH_IDS = new Set(["idli", "dosa", "kat-dosa", "uttappa"]);
const SNACK_IDS = new Set(["kachori", "bhel", "dhokla", "pohe"]);
const LUNCH_SIDE_IDS = new Set(["chapati", "bhajivati"]);
const PREF_LABELS = {
  balanced: "Balanced",
  light: "Light",
  filling: "Filling",
  drink: "With a drink",
  south: "South Indian",
  snack: "Quick Snack",
  lunch: "Desi Lunch",
  cool: "Cool & Refresh"
};

let seenComboKeys = new Set();
let currentMealOptions = [];
let activeMealOptionIdx = 0;

function comboKey(combo) {
  return combo.map(i => i.id).sort().join("+");
}

function comboTagline(combo, budget) {
  const hasDrink = combo.some(i => i.category === "Drinks");
  const hasCold = combo.some(i => i.id === "coldcoffee");
  const hasSouth = combo.some(i => SOUTH_IDS.has(i.id));
  const hasLunch = combo.some(i => i.category === "Lunch");
  const hasSnack = combo.some(i => i.category === "Snacks");
  const total = combo.reduce((s, i) => s + i.price, 0);
  if (hasCold) return "Chilled treat combo";
  if (hasLunch && combo.length >= 2) return "Complete desi plate";
  if (hasLunch) return "Filling lunch pick";
  if (hasSouth && hasDrink) return "South Indian + hot sip";
  if (hasSouth) return "Crispy South Indian";
  if (hasSnack && hasDrink) return "Evening break combo";
  if (hasSnack) return "Quick break bite";
  if (total <= budget * 0.72) return "Saves extra pocket money";
  if (hasDrink) return "Balanced meal + drink";
  return "Smart student pick";
}

function buildMealCandidates(budget, preference) {
  // Available items only; water bottles are not a meal, so they are excluded.
  const available = MENU.filter(item => item.available && !item.id.startsWith("water"));
  const prefScore = item => {
    if (preference === "light")   return item.light * 3.5 - item.filling * 2.2;
    if (preference === "filling") return item.filling * 3.8 + (item.category === "Lunch" ? 4 : 0);
    if (preference === "drink")   return item.drink * 2.4 + item.filling * 1.8;
    if (preference === "south")   return (SOUTH_IDS.has(item.id) ? 14 : -2) + item.drink * 2;
    if (preference === "snack")   return (SNACK_IDS.has(item.id) ? 13 : item.category === "Breakfast" ? 3 : -4) + item.drink * 2.2;
    if (preference === "lunch")   return (item.category === "Lunch" ? 13 : -5) + item.drink * 1.5;
    if (preference === "cool")    return (item.id === "coldcoffee" ? 18 : item.light * 2.2) + (item.category === "Snacks" ? 4 : 0);
    return item.light * 1.3 + item.filling * 1.8 + item.drink * 1.2; // balanced
  };

  const candidates = [];
  const consider = combo => {
    const total = combo.reduce((s, i) => s + i.price, 0);
    if (total > budget || total === 0) return;
    const drinks = combo.filter(i => i.category === "Drinks");
    const foods = combo.filter(i => i.category !== "Drinks");
    if (foods.length === 0) return;        // a meal needs at least one food item
    if (drinks.length > 1) return;         // never suggest two drinks together
    if (foods.filter(i => i.category === "Lunch" && i.filling >= 3).length > 1) return; // one lunch main only
    const sides = foods.filter(i => LUNCH_SIDE_IDS.has(i.id));
    if (sides.length && foods.some(i => i.category === "Breakfast" || i.category === "Snacks")) return; // sides pair with lunch
    if (sides.length && foods.length === sides.length && !combo.some(i => i.id === "chapati" && combo.some(j => j.id === "bhajivati"))) return; // avoid lone bhaji vati or lone chapati

    // Avoid pairing two heavy mains in 3-item combos
    const nonSideFoods = foods.filter(i => !LUNCH_SIDE_IDS.has(i.id));
    if (nonSideFoods.length > 1 && foods.some(i => i.category === "Lunch" && i.filling >= 3)) return;
    if (nonSideFoods.length > 2) return;

    const categories = new Set(combo.map(i => i.category)).size;
    const mainFilling = Math.max(...foods.map(i => i.filling));
    let score = combo.reduce((s, i) => s + prefScore(i) * 3.2 + i.popularity * 0.55, 0)
      + (total / budget) * 18              // use budget nicely
      + categories * 6                     // balanced plate
      + mainFilling * 4                    // proper main item
      - (combo.length === 3 ? 2 : 0);      // slight preference for clean pairs

    if (nonSideFoods.length === 2) score -= (preference === "filling" || total >= 70 ? 6 : 16);
    if (preference === "drink" && drinks.length === 0) score -= 45;
    if (preference === "cool" && !combo.some(i => i.id === "coldcoffee")) score -= 35;
    if (preference === "south" && !combo.some(i => SOUTH_IDS.has(i.id))) score -= 40;
    if (preference === "snack" && !combo.some(i => SNACK_IDS.has(i.id))) score -= 35;
    if (preference === "lunch" && !combo.some(i => i.category === "Lunch")) score -= 45;
    if (preference === "filling" && mainFilling < 3 && total >= 50) score -= 18;
    if (preference === "light" && mainFilling >= 3) score -= 16;

    // Gentle nudge to pair chapati + bhajivati as a classic mini-lunch
    if (combo.some(i => i.id === "chapati") && combo.some(i => i.id === "bhajivati")) score += 12;

    candidates.push({
      key: comboKey(combo),
      combo,
      total,
      score,
      reason: comboTagline(combo, budget)
    });
  };

  for (let i = 0; i < available.length; i++) {
    consider([available[i]]);
    for (let j = i + 1; j < available.length; j++) {
      consider([available[i], available[j]]);
      // Allow realistic 3-item combos (e.g. main + side + drink, or lunch + chapati + chai)
      if (budget >= 55) {
        for (let k = j + 1; k < available.length; k++) {
          consider([available[i], available[j], available[k]]);
        }
      }
    }
  }
  return candidates.sort((a, b) => b.score - a.score);
}

function buildMealOptions(budget, preference, count = 4, avoidSeen = false) {
  let pool = buildMealCandidates(budget, preference);
  if (!pool.length) return [];

  // Prefer unseen combos on shuffle; reset history if we've explored most options
  if (avoidSeen) {
    const unseen = pool.filter(c => !seenComboKeys.has(c.key));
    if (unseen.length >= Math.min(2, count)) {
      pool = unseen;
    } else {
      seenComboKeys.clear();
    }
  }

  const picked = [];
  const usedIds = new Map();
  const usedMains = new Set();
  const usedCats = new Map();

  while (picked.length < count && pool.length > 0) {
    let bestIdx = 0;
    let bestAdj = -Infinity;

    for (let i = 0; i < Math.min(pool.length, 60); i++) {
      const cand = pool[i];
      const foodIds = cand.combo.filter(it => it.category !== "Drinks").map(it => it.id);
      const cats = new Set(cand.combo.filter(it => it.category !== "Drinks").map(it => it.category));

      // Strong diversity penalties so suggestions don't repeat the same dish or drink
      let penalty = 0;
      cand.combo.forEach(it => {
        const times = usedIds.get(it.id) || 0;
        penalty += times * (it.category === "Drinks" ? 18 : 26);
      });
      foodIds.forEach(fid => { if (usedMains.has(fid)) penalty += 22; });
      cats.forEach(cat => { penalty += (usedCats.get(cat) || 0) * 8; });

      // Light jitter when shuffling so repeated presses feel fresh
      const jitter = avoidSeen ? Math.random() * 4 : 0;
      const adj = cand.score - penalty + jitter;
      if (adj > bestAdj) { bestAdj = adj; bestIdx = i; }
    }

    const chosen = pool.splice(bestIdx, 1)[0];
    picked.push(chosen);
    seenComboKeys.add(chosen.key);
    chosen.combo.forEach(it => usedIds.set(it.id, (usedIds.get(it.id) || 0) + 1));
    chosen.combo.filter(it => it.category !== "Drinks").forEach(it => {
      usedMains.add(it.id);
      usedCats.set(it.category, (usedCats.get(it.category) || 0) + 1);
    });
  }
  return picked;
}

function buildBestMeal(budget, preference) {
  return buildMealOptions(budget, preference, 1)[0] || null;
}

let lastCombo = null;
function renderActiveMealOption() {
  const budget = Number($("budgetRange").value);
  const result = currentMealOptions[activeMealOptionIdx];
  if (!result) return;
  lastCombo = result;

  const prefLabel = PREF_LABELS[activePreference] || "Balanced";
  $("aiResult").innerHTML = `
    <span class="top-tag tag-ai">AI Pick ${activeMealOptionIdx + 1}/${currentMealOptions.length} • ${prefLabel}</span>
    <div class="ai-option-tabs" role="tablist" aria-label="Meal suggestions">
      ${currentMealOptions.map((opt, idx) => `
        <button class="ai-option-tab ${idx === activeMealOptionIdx ? "is-active" : ""}" type="button" role="tab" aria-selected="${idx === activeMealOptionIdx}" data-meal-tab="${idx}">
          Idea ${idx + 1} <span>${money(opt.total)}</span>
        </button>`).join("")}
    </div>
    <span class="ai-reason">${result.reason}</span>
    ${result.combo.map(item => `
      <div class="combo-item" data-combo-item="${item.id}" role="button" tabindex="0" title="Tap to preview ${item.en}">
        <span>${item.emoji} ${item.mr} <small>${item.en} • ${item.category}${item.tag ? " • " + item.tag.replace(/^[^\w₹]+/, "") : ""}</small></span>
        <strong>${money(item.price)}</strong>
      </div>`).join("")}
    <div class="combo-total"><span>Total</span><span>${money(result.total)}</span></div>
    <p class="combo-remaining">✓ Within your ${money(budget)} budget — ${money(budget - result.total)} remaining. Sold-out items excluded.</p>
    <div class="ai-result-actions">
      <button class="btn btn-primary" type="button" id="addComboButton">Add Idea ${activeMealOptionIdx + 1} • ${money(result.total)}</button>
      <button class="btn btn-secondary" type="button" id="shuffleMealButton" title="Get a fresh set of different meal ideas">↻ More Ideas</button>
    </div>`;

  $("addComboButton").addEventListener("click", () => {
    result.combo.forEach(item => { cart()[item.id] = (cart()[item.id] || 0) + 1; });
    saveCarts(); refresh();
    const names = result.combo.map(i => i.en).join(" + ");
    showCartPopup(result.combo[0], {
      mode: "combo",
      primaryId: result.combo[0].id,
      title: names,
      subtitle: `${result.combo.length} items added · ${selectedCounter}`,
      comboTotal: result.total
    });
  });

  $("shuffleMealButton").addEventListener("click", () => renderMeal(true));

  $("aiResult").querySelectorAll("[data-meal-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeMealOptionIdx = Number(btn.dataset.mealTab);
      renderActiveMealOption();
    });
  });

  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.fromTo("#aiResult .combo-item, #aiResult .combo-total",
      { x: -18, opacity: 0 }, { x: 0, opacity: 1, duration: .38, stagger: .06, ease: "power3.out" });
  }
}

function renderMeal(shuffle = false) {
  const budget = Number($("budgetRange").value);
  $("budgetValue").textContent = money(budget);
  const options = buildMealOptions(budget, activePreference, 4, shuffle);
  currentMealOptions = options;
  activeMealOptionIdx = 0;

  if (!options.length) {
    lastCombo = null;
    $("aiResult").innerHTML = `<div class="ai-placeholder"><div class="empty-emoji">AI</div>
      <h3>No combo fits ${money(budget)}</h3><p>Try increasing the budget a little or switching mood.</p></div>`;
    return;
  }
  renderActiveMealOption();
}

$("budgetRange").addEventListener("input", () => {
  $("budgetValue").textContent = money($("budgetRange").value);
});
$("preferenceChips").addEventListener("click", event => {
  const chip = event.target.closest("[data-preference]");
  if (!chip) return;
  activePreference = chip.dataset.preference;
  seenComboKeys.clear();
  document.querySelectorAll("#preferenceChips .filter-chip").forEach(c => c.classList.toggle("is-active", c === chip));
  if (currentMealOptions.length) renderMeal(false);
});
$("buildMealButton").addEventListener("click", () => renderMeal(currentMealOptions.length > 0));

/* ---------------- Orders & demo checkout ---------------- */
const ORDER_PREP_MS = 20000;
const ORDER_READY_DISPLAY_MS = 4000; // remove ready order 4s after it becomes Ready
const removingOrderTokens = new Set();
let lastOrdersSignature = "";

function orderStatus(order) {
  const ageMs = Date.now() - order.placedAt;
  if (ageMs < ORDER_PREP_MS) return { label: "Preparing", tagClass: "tag-preparing", step: 1 };
  return { label: "Ready to Collect", tagClass: "tag-ready", step: 2 };
}

function pruneExpiredOrders() {
  const now = Date.now();
  const kept = orders.filter(order => (now - order.placedAt) < (ORDER_PREP_MS + ORDER_READY_DISPLAY_MS));
  if (kept.length !== orders.length) {
    orders = kept;
    store.set("orders", orders);
  }
}

function removeOrderByToken(token) {
  if (removingOrderTokens.has(token)) return;
  const idx = orders.findIndex(o => o.token === token);
  if (idx === -1) return;
  removingOrderTokens.add(token);

  const finalize = () => {
    removingOrderTokens.delete(token);
    orders = orders.filter(o => o.token !== token);
    store.set("orders", orders);
    lastOrdersSignature = "";
    renderOrders();
  };

  const card = document.querySelector(`.order-card[data-order-token="${token}"]`);
  if (card && window.gsap && !prefersReducedMotion()) {
    gsap.to(card, {
      opacity: 0,
      y: -14,
      scale: .96,
      duration: .38,
      ease: "power2.in",
      onComplete: finalize
    });
  } else {
    finalize();
  }
}

function renderOrders() {
  const signature = orders.map(o => `${o.token}:${orderStatus(o).step}`).join("|");
  $("ordersEmpty").hidden = orders.length > 0;
  $("ordersList").innerHTML = orders.map(order => {
    const status = orderStatus(order);
    const time = new Date(order.placedAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
    const steps = ["Order Placed", "Preparing", "Ready"];
    return `<article class="order-card" data-order-token="${order.token}">
      <span class="top-tag ${status.tagClass}">${status.label}</span>
      <span class="top-tag tag-counter">${order.counter}</span>
      <div class="order-head">
        <h3>Token <span>${order.token}</span></h3>
        <span class="order-meta">${time} • Total <strong>${money(order.total)}</strong></span>
      </div>
      <div class="order-items">${order.items.map(i => {
        const itemId = i.id || (MENU.find(m => m.en === i.en) || {}).id || "";
        return `<button class="order-item-pill" type="button" data-order-item="${itemId}" data-order-token="${order.token}" data-order-status="${status.label}" data-order-counter="${order.counter}" data-order-qty="${i.qty}">${i.emoji} ${i.en} × ${i.qty}</button>`;
      }).join("")}</div>
      <div class="status-track" aria-label="Order status: ${status.label}">
        ${steps.map((label, index) => `
          ${index > 0 ? `<span class="status-line"><i data-progress="${index <= status.step ? 100 : 0}"></i></span>` : ""}
          <span class="status-step ${index <= status.step ? "done" : ""}">
            <span class="dot">${index < status.step || status.step === 2 ? "✓" : index + 1}</span>${label}
          </span>`).join("")}
      </div>
    </article>`;
  }).join("");

  lastOrdersSignature = signature;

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
    items: entries.map(([id, qty]) => ({ id, en: byId[id].en, emoji: byId[id].emoji, qty }))
  });
  store.set("orders", orders);
  carts[selectedCounter] = {};
  saveCarts(); refresh(); renderOrders(); setCartOpen(false);
  toast(`🎉 Order placed at ${selectedCounter}! Your token is ${token}`);
  document.getElementById("orders").scrollIntoView({ behavior: "smooth" });
});

/* Refresh "Preparing → Ready" and auto-remove Ready orders after 4 seconds */
setInterval(() => {
  if (!orders.length) return;
  const now = Date.now();
  const expired = orders.filter(o => (now - o.placedAt) >= (ORDER_PREP_MS + ORDER_READY_DISPLAY_MS));
  if (expired.length) {
    expired.forEach(o => removeOrderByToken(o.token));
    return;
  }
  const signature = orders.map(o => `${o.token}:${orderStatus(o).step}`).join("|");
  if (signature !== lastOrdersSignature) renderOrders();
}, 1000);

/* ---------------- Theme switcher (default: Mango Light) ---------------- */
const VALID_THEMES = ["mango", "sky", "lavender", "green", "coffee"];
const THEME_NAMES = {
  mango: "Mango Light",
  sky: "Fresh Sky",
  lavender: "Lavender Café",
  green: "Classic Green",
  coffee: "Warm Coffee"
};
const themeButton = $("themeButton");
const themeMenu = $("themeMenu");

function applyTheme(name, announce = false) {
  const chosen = VALID_THEMES.includes(name) ? name : "mango";
  document.documentElement.dataset.theme = chosen;
  store.set("theme", chosen);
  document.querySelectorAll("[data-theme-choice]").forEach(btn => {
    const active = btn.dataset.themeChoice === chosen;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });
  if (announce) toast(`Theme switched to ${THEME_NAMES[chosen]}`);
}

function setThemeMenuOpen(open) {
  if (!themeMenu || !themeButton) return;
  themeMenu.hidden = !open;
  themeButton.setAttribute("aria-expanded", String(open));
  if (open && window.gsap && !prefersReducedMotion()) {
    gsap.fromTo(themeMenu, { y: -8, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .22, ease: "power2.out" });
  }
}

if (themeButton && themeMenu) {
  themeButton.addEventListener("click", event => {
    event.stopPropagation();
    setThemeMenuOpen(themeMenu.hidden);
  });
  themeMenu.addEventListener("click", event => {
    const choice = event.target.closest("[data-theme-choice]");
    if (!choice) return;
    applyTheme(choice.dataset.themeChoice, true);
    setThemeMenuOpen(false);
  });
  document.addEventListener("click", event => {
    if (!themeMenu.hidden && !event.target.closest(".theme-picker")) {
      setThemeMenuOpen(false);
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setThemeMenuOpen(false);
  });
}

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
  showCartPopup(item, { mode: "preview" });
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

  // Opening: animate outer stage cleanly without conflicting with ScrollTrigger
  // tweens on inner coffee SVG layers.
  gsap.from(".hero-copy > *", { y: 16, opacity: 0, duration: .55, stagger: .06, ease: "power2.out", clearProps: "transform" });
  const coffeeIntro = gsap.timeline({ defaults: { ease: "power2.out" } });
  coffeeIntro
    .from(".coffee-stage", { y: 24, opacity: 0, duration: .6, clearProps: "transform" })
    .from(".float-card", { y: 12, opacity: 0, duration: .45, stagger: .08, clearProps: "transform" }, "-=.3");

  // Scroll-linked coffee animation: begins immediately as you scroll past the header
  // on both desktop and mobile, with clear parallax depth and zero tween conflicts.
  const getHeaderOffset = () => {
    const header = document.querySelector(".site-header");
    return header ? Math.ceil(header.getBoundingClientRect().height) : 70;
  };
  const coffeeScrollTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".hero",
      start: () => `top ${getHeaderOffset()}px`,
      end: "bottom 10%",
      scrub: 0.55,
      invalidateOnRefresh: true
    }
  });
  coffeeScrollTl
    .fromTo(".coffee-cup",   { y: 0, rotate: 0, scale: 1 }, { y: -38, rotate: 7, scale: 1.05, transformOrigin: "50% 85%", ease: "none", immediateRender: false }, 0)
    .fromTo(".steam-group",  { y: 0, scaleY: 1, opacity: 1 }, { y: -46, scaleY: 1.25, opacity: .25, transformOrigin: "50% 100%", ease: "none", immediateRender: false }, 0)
    .fromTo(".bean-1",       { x: 0, y: 0, rotate: -28 }, { x: -16, y: -30, rotate: -62, transformOrigin: "50% 50%", ease: "none", immediateRender: false }, 0)
    .fromTo(".bean-2",       { x: 0, y: 0, rotate: 24 },  { x: 18,  y: -42, rotate: 64,  transformOrigin: "50% 50%", ease: "none", immediateRender: false }, 0)
    .fromTo(".bean-3",       { x: 0, y: 0, rotate: -18 }, { x: 10,  y: -22, rotate: 26,  transformOrigin: "50% 50%", ease: "none", immediateRender: false }, 0)
    .fromTo(".coffee-arch",  { y: 0, opacity: 1 }, { y: 24, opacity: .5, ease: "none", immediateRender: false }, 0)
    .fromTo(".coffee-caption", { y: 0, opacity: 1 }, { y: 14, opacity: .45, ease: "none", immediateRender: false }, 0);

  window.addEventListener("load", () => {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }, { once: true });

  document.querySelectorAll(".section").forEach(section => {
    gsap.from(section.querySelectorAll(".section-head, .counter-card, .improve-card, .ai-panel"), {
      y: 18, opacity: 0, duration: .5, stagger: .06, ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 82%" }
    });
  });
}

/* ---------------- Init ---------------- */
applyTheme(store.get("theme", "mango"), false);
selectCounter(selectedCounter, false);
pruneExpiredOrders();
renderOrders();
initAnimations();
