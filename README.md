# RSM-JevanMitra

## JevanMitra — Your Smart Canteen Friend

> Skip the queue. Order smart. Eat within your budget.

JevanMitra is a smart canteen ordering web application for the students of Rajarshi Shahu Mahavidyalaya, Latur. True to its name—Jevan means meal and Mitra means friend—it helps students save time during short college breaks.

Students often waste valuable time standing in long canteen queues and deciding what to eat within a limited budget. JevanMitra addresses this problem with counter-wise digital menus, clear prices, sold-out item visibility, and simple cart-based ordering.

Its AI Budget Meal Builder recommends suitable food combinations based on student budget and preference, using only currently available items. This helps students avoid confusion at the counter and choose a filling meal within their budget.

## Key Features

- **Counter-wise menu** — Cashless 1 / Cashless 2 selector; the selected counter is always shown, and each counter keeps its own cart, so orders cannot go to the wrong counter.
- **Highlighted search and menu bar** — a clear “Find your food” panel with a large search box, category filters and sorting, so first-time users notice it immediately. Search works by English or Marathi name (for example, "pohe" or "पोहे").
- **Big, simple menu cards** — only the top tag, Marathi + English name, price and Add/quantity controls. No crowded descriptions, category chips or preparation-time labels inside the card.
- **Top tags on menu and order cards** — Bestseller, Popular, Budget Pick, Quick Bite, Filling, Refreshing, Sold Out, plus Preparing / Ready status tags on orders.
- **Correct cart with animated pop-up** — adding an item shows an animated pop-up card with the item, quantity, cart total and View Cart / Continue buttons, and the header badge pops. Add, minus and remove controls, a total-quantity badge, and the cart is saved on the device so a page reload does not clear it.
- **AI Budget Meal Builder** — enter a budget (₹30–₹150) and a preference (Balanced / Light / Filling / With a drink). It evaluates combinations of available items and suggests the best combo within budget. Sold-out items are never suggested.
- **Token and live order status** — demo checkout generates a token number and shows Order Placed → Preparing → Ready in My Orders.
- **Improvement markings** — every changed or new area is marked with a ✦ IMPROVED / ✦ NEW label. Use the "Markings" button in the header to hide them for a clean demo.

## Design

- Light, professional theme: warm off-white background, deep institutional green primary colour and a muted ochre accent. Flat colours only — no neon gradients or glow effects, and no heavy dark colours.
- All buttons, chips and tags use the same theme colours.
- Animations are built with the **GSAP** library (with ScrollTrigger): an Italian café style coffee opening animation (cup, rising steam and coffee beans), a scroll-linked animation where the cup lifts and tilts while the steam stretches as you scroll, staggered menu cards, AI combo reveal and order-status progress. Clicking the animated coffee opens related orders (Coffee, Cold Coffee, Tea and a Pohe combo) with Add buttons; clicking a related item jumps to and highlights it in the menu. Animations respect `prefers-reduced-motion`, and the app still works if the GSAP CDN is unavailable.
- **Minimal mobile view** — fresh pale-green environment, less content on screen, one large menu card per row, horizontally scrolling category chips, and large touch targets. Fully responsive for mobile and desktop.
- Animation libraries and the app script load with `defer` on both pages, font weights are kept to the minimum used, and presentation screenshots use lazy loading, so page content is not blocked while libraries download. Animations use only `transform` and `opacity`.
- Premium scrollytelling details adapted from a reference site, kept light and professional: numbered monospace section labels (01 — Counter, 02 — Today's Menu, …), a large headline arriving line by line with one accent word, pill navigation, hairline-divided stats, a thin highlights marquee strip, arrow micro-interaction on the main button, and section headings that brighten word by word on scroll. The reference site's dark palette, preloader, custom cursor and heavy canvas background were deliberately not copied.

## How to Run (Mac / Windows / Linux)

No installation, no `npm install`, no database needed.

```bash
git clone https://github.com/RahemanShaikh/RSM-JevanMitra.git
cd RSM-JevanMitra
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

To get the latest version later:

```bash
git pull
```

You can also simply open `index.html` in a browser, but running the small local server above is recommended.

## Judge Presentation

Open <http://localhost:8000/presentation.html> for the competition presentation page, in the same professional theme. It shows before screenshots captured from the live RSML canteen menu on 24 December 2026 (embedded in the page, so it works offline), the verified disadvantages and bugs of the existing website, a before-vs-after comparison, JevanMitra's advantages, the AI Budget Meal Builder explanation, and a 90-second live demo script. Use its **Print / Save PDF** button for a PDF backup.

## Tech Stack

- HTML, CSS, JavaScript (no build step)
- GSAP 3 + ScrollTrigger (CDN) for animations
- `localStorage` for cart, selected counter and demo orders

## Honest Demo Notes

- Menu items, categories and prices are referenced from the live RSML canteen website (<https://canteen.rsml.org.in/>) checked on 24 December 2026: 21 items, ₹10–₹100, with लस्सी (Lassi) sold out.
- Top tags, item descriptions and preparation times are demo merchandising data and can be edited in `app.js`.
- Checkout, payment, live inventory and the admin panel are demo features in this version. Real deployment needs integration with the college canteen system/API.
- The AI Budget Meal Builder is smart optimisation logic over the live menu data (budget, availability, preference, category balance), presented honestly — it is not a trained machine-learning model.
