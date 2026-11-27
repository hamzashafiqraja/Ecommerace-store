// ================================
// 1. DUMMY DATA
// ================================
const CATEGORIES = [
  { slug: "smartphones", name: "Smartphones", icon: "📱" },
  { slug: "laptops", name: "Laptops", icon: "💻" },
  { slug: "headphones", name: "Headphones", icon: "🎧" },
  { slug: "watches", name: "Watches", icon: "⌚" },
  { slug: "shoes", name: "Shoes", icon: "👟" },
  { slug: "mens-clothing", name: "Men's Clothing", icon: "👔" },
  { slug: "womens-clothing", name: "Women's Clothing", icon: "👗" },
  { slug: "home-accessories", name: "Home Accessories", icon: "🏠" }
];

const PRODUCTS = [
  // Smartphones
  { id: 1, name: "Nova X12 Pro 256GB", brand: "Nova", category: "smartphones", price: 999, discount: 10, rating: 4.8, reviews: 2140, emoji: "📱", desc: "6.7-inch OLED display, triple camera system and all-day battery life." },
  { id: 2, name: "Apex Ultra 5G", brand: "Apex", category: "smartphones", price: 1199, discount: 15, rating: 4.7, reviews: 1830, emoji: "📱", desc: "Flagship 5G phone with a 120Hz display and a pro-grade zoom camera." },
  { id: 3, name: "Lumen Mini 128GB", brand: "Lumen", category: "smartphones", price: 599, discount: 20, rating: 4.5, reviews: 960, emoji: "📱", desc: "Compact 6.1-inch phone that fits in one hand, with a clean, fast interface." },
  { id: 4, name: "Zenith Fold 2", brand: "Zenith", category: "smartphones", price: 1499, discount: 5, rating: 4.6, reviews: 540, emoji: "📱", desc: "Foldable display that opens into a tablet-sized screen for multitasking." },

  // Laptops
  { id: 5, name: "Nova Book Air 14\"", brand: "Nova", category: "laptops", price: 1099, discount: 12, rating: 4.8, reviews: 1620, emoji: "💻", desc: "Thin and light 14-inch laptop with a 12-hour battery and silent fanless design." },
  { id: 6, name: "Apex Forge 16 Gaming", brand: "Apex", category: "laptops", price: 1849, discount: 18, rating: 4.7, reviews: 870, emoji: "💻", desc: "High-refresh 16-inch gaming laptop with RTX graphics and RGB keyboard." },
  { id: 7, name: "Lumen Slim 13 Ultrabook", brand: "Lumen", category: "laptops", price: 899, discount: 8, rating: 4.5, reviews: 720, emoji: "💻", desc: "Lightweight ultrabook built for students and remote workers." },
  { id: 8, name: "Zenith Studio Creator 15", brand: "Zenith", category: "laptops", price: 1599, discount: 22, rating: 4.6, reviews: 430, emoji: "💻", desc: "Color-accurate display and powerful processor for photo and video editing." },

  // Headphones
  { id: 9, name: "Nova Pods Pro ANC", brand: "Nova", category: "headphones", price: 249, discount: 25, rating: 4.7, reviews: 3100, emoji: "🎧", desc: "True wireless earbuds with active noise cancellation and a charging case." },
  { id: 10, name: "Apex Over-Ear Wireless", brand: "Apex", category: "headphones", price: 329, discount: 15, rating: 4.6, reviews: 1270, emoji: "🎧", desc: "Over-ear headphones with 40-hour battery life and plush memory foam cups." },
  { id: 11, name: "Lumen Sport Earbuds", brand: "Lumen", category: "headphones", price: 79, discount: 30, rating: 4.3, reviews: 2480, emoji: "🎧", desc: "Sweat-resistant earbuds with secure fit hooks for running and the gym." },
  { id: 12, name: "Zenith Studio Headset", brand: "Zenith", category: "headphones", price: 399, discount: 10, rating: 4.8, reviews: 990, emoji: "🎧", desc: "Studio-grade sound with noise cancellation and a detachable boom mic." },

  // Watches
  { id: 13, name: "Nova Smart Watch Series 9", brand: "Nova", category: "watches", price: 399, discount: 10, rating: 4.6, reviews: 1950, emoji: "⌚", desc: "Health tracking, GPS, always-on display and water resistance up to 50m." },
  { id: 14, name: "Apex Classic Chronograph", brand: "Apex", category: "watches", price: 219, discount: 35, rating: 4.5, reviews: 640, emoji: "⌚", desc: "Timeless stainless steel chronograph with a sapphire crystal face." },
  { id: 15, name: "Lumen Fitness Band", brand: "Lumen", category: "watches", price: 59, discount: 40, rating: 4.2, reviews: 3300, emoji: "⌚", desc: "Slim fitness band tracking steps, sleep and heart rate for 14 days." },
  { id: 16, name: "Zenith Diver Automatic", brand: "Zenith", category: "watches", price: 540, discount: 12, rating: 4.8, reviews: 410, emoji: "⌚", desc: "Automatic diver watch with a rotating bezel and 200m water resistance." },

  // Shoes
  { id: 17, name: "Apex Runner Pro Sneakers", brand: "Apex", category: "shoes", price: 129, discount: 20, rating: 4.6, reviews: 1480, emoji: "👟", desc: "Responsive cushioning and breathable mesh for long runs and daily training." },
  { id: 18, name: "Nova Air Classic White", brand: "Nova", category: "shoes", price: 99, discount: 15, rating: 4.5, reviews: 2210, emoji: "👟", desc: "Everyday low-top sneakers with a leather-look upper and comfy insole." },
  { id: 19, name: "Lumen Leather Oxford", brand: "Lumen", category: "shoes", price: 159, discount: 25, rating: 4.4, reviews: 520, emoji: "👞", desc: "Handcrafted leather Oxford shoes ideal for the office and formal events." },
  { id: 20, name: "Zenith Trail Hiking Boots", brand: "Zenith", category: "shoes", price: 189, discount: 18, rating: 4.7, reviews: 760, emoji: "🥾", desc: "Waterproof hiking boots with grippy outsoles for rocky mountain trails." },

  // Men's clothing
  { id: 21, name: "Classic Oxford Shirt", brand: "Urban Thread", category: "mens-clothing", price: 59, discount: 15, rating: 4.4, reviews: 880, emoji: "👔", desc: "100% cotton button-down shirt with a tailored fit for work or weekends." },
  { id: 22, name: "Slim Fit Chino Trousers", brand: "Urban Thread", category: "mens-clothing", price: 69, discount: 20, rating: 4.3, reviews: 640, emoji: "👖", desc: "Stretch cotton chinos with a slim tapered leg and a comfortable waistband." },
  { id: 23, name: "Essential Denim Jacket", brand: "Urban Thread", category: "mens-clothing", price: 109, discount: 30, rating: 4.6, reviews: 1120, emoji: "🧥", desc: "Classic washed denim jacket that layers easily over tees and hoodies." },
  { id: 24, name: "Merino Crew Neck Sweater", brand: "Urban Thread", category: "mens-clothing", price: 79, discount: 10, rating: 4.7, reviews: 530, emoji: "🧶", desc: "Soft merino wool sweater that keeps you warm without the bulk." },

  // Women's clothing
  { id: 25, name: "Floral Midi Summer Dress", brand: "Bloom & Co", category: "womens-clothing", price: 89, discount: 25, rating: 4.6, reviews: 1340, emoji: "👗", desc: "Lightweight floral midi dress with a flattering wrap waist and flowy hem." },
  { id: 26, name: "Silk Blouse Ivory", brand: "Bloom & Co", category: "womens-clothing", price: 75, discount: 20, rating: 4.5, reviews: 690, emoji: "👚", desc: "Soft satin-finish blouse that transitions smoothly from office to dinner." },
  { id: 27, name: "High-Rise Wide-Leg Jeans", brand: "Bloom & Co", category: "womens-clothing", price: 85, discount: 15, rating: 4.4, reviews: 980, emoji: "👖", desc: "Relaxed wide-leg denim with a high waist and a vintage-inspired wash." },
  { id: 28, name: "Cashmere Blend Cardigan", brand: "Bloom & Co", category: "womens-clothing", price: 120, discount: 35, rating: 4.8, reviews: 470, emoji: "🧥", desc: "Cozy cashmere-blend cardigan with mother-of-pearl buttons and soft drape." },

  // Home accessories
  { id: 29, name: "Ceramic Table Lamp", brand: "Hearth Home", category: "home-accessories", price: 49, discount: 20, rating: 4.5, reviews: 310, emoji: "🪔", desc: "Hand-glazed ceramic base with a linen shade for warm, cozy lighting." },
  { id: 30, name: "Aroma Essential Oil Diffuser", brand: "Hearth Home", category: "home-accessories", price: 39, discount: 30, rating: 4.6, reviews: 2050, emoji: "🌿", desc: "Ultrasonic diffuser with mood lighting and an auto shut-off timer." },
  { id: 31, name: "Modern Throw Pillow Set", brand: "Hearth Home", category: "home-accessories", price: 35, discount: 15, rating: 4.3, reviews: 780, emoji: "🛋️", desc: "Set of two velvet throw pillows in neutral tones to refresh your sofa." },
  { id: 32, name: "Stainless Steel Coffee Maker", brand: "Hearth Home", category: "home-accessories", price: 129, discount: 25, rating: 4.7, reviews: 1620, emoji: "☕", desc: "12-cup programmable coffee maker with a keep-warm plate and auto brew." }
];

// ================================
// 2. STATE & HELPERS
// ================================
let cart = loadData("shopora_cart", []);            // [{ id, qty }]
let wishlist = loadData("shopora_wishlist", []);    // [id, id, ...]
const state = { category: "all", search: "", sort: "default" };
let modalProductId = null;

const $ = (selector) => document.querySelector(selector);
const money = (n) => "$" + n.toFixed(2);
const finalPrice = (p) => Math.round(p.price * (100 - p.discount)) / 100;
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const categoryName = (slug) => CATEGORIES.find((c) => c.slug === slug).name;
const stars = (r) => {
  const full = Math.round(r);
  return "★".repeat(full) + "☆".repeat(5 - full) + ` ${r}`;
};

function loadData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveData() {
  localStorage.setItem("shopora_cart", JSON.stringify(cart));
  localStorage.setItem("shopora_wishlist", JSON.stringify(wishlist));
}

// Image helpers: real photos from images/ folder, with a colorful fallback
function fallbackImage(p) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#ec4899"/>
    </linearGradient></defs>
    <rect width="400" height="400" fill="url(#g)"/>
    <text x="200" y="235" font-size="150" text-anchor="middle">${p.emoji}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function handleImgError(img, id) {
  img.onerror = null;
  img.src = fallbackImage(findProduct(id));
}

function thumb(p) {
  return `<img src="images/product-${p.id}.jpg" alt="${p.name}" onerror="handleImgError(this, ${p.id})">`;
}

// ================================
// 3. RENDERING
// ================================
function productCard(p) {
  const inWish = wishlist.includes(p.id);
  return `
    <article class="product-card">
      <div class="img-wrap" data-action="details" data-id="${p.id}">
        <span class="tag">-${p.discount}%</span>
        <button class="wish-btn ${inWish ? "active" : ""}" data-action="wish" data-id="${p.id}" aria-label="Toggle wishlist">${inWish ? "♥" : "♡"}</button>
        <img src="images/product-${p.id}.jpg" alt="${p.name}" onerror="handleImgError(this, ${p.id})">
      </div>
      <div class="card-body">
        <span class="cat-label">${categoryName(p.category)}</span>
        <h3 class="card-title" data-action="details" data-id="${p.id}">${p.name}</h3>
        <div class="rating">${stars(p.rating)} <small>(${p.reviews})</small></div>
        <div class="price-row">
          <span class="price">${money(finalPrice(p))}</span>
          <span class="old-price">${money(p.price)}</span>
        </div>
        <button class="btn btn-primary btn-block" data-action="add-cart" data-id="${p.id}">Add to Cart</button>
      </div>
    </article>`;
}

function renderGrid(el, list, emptyMsg) {
  el.innerHTML = list.length ? list.map(productCard).join("") : `<p class="empty">${emptyMsg}</p>`;
}

const sorters = {
  "price-asc": (a, b) => finalPrice(a) - finalPrice(b),
  "price-desc": (a, b) => finalPrice(b) - finalPrice(a),
  "rating": (a, b) => b.rating - a.rating,
  "discount": (a, b) => b.discount - a.discount
};

function getFiltered() {
  const list = PRODUCTS.filter((p) => {
    const matchCat = state.category === "all" || p.category === state.category;
    const text = (p.name + " " + p.brand + " " + categoryName(p.category)).toLowerCase();
    return matchCat && text.includes(state.search);
  });
  return sorters[state.sort] ? [...list].sort(sorters[state.sort]) : list;
}

function renderAll() {
  const filtered = getFiltered();
  renderGrid($("#featuredGrid"), PRODUCTS.filter((p) => p.rating >= 4.7).slice(0, 8), "No featured products.");
  renderGrid($("#dealsGrid"), PRODUCTS.filter((p) => p.discount >= 20).slice(0, 8), "No deals right now.");
  renderGrid($("#productGrid"), filtered, "No products match your search.");
  $("#resultCount").textContent = `${filtered.length} products`;

  renderCart();
  renderWishlist();
  updateBadges();

  // Keep the details popup in sync if it's open
  if (modalProductId !== null && $("#productModal").classList.contains("open")) {
    fillDetails(modalProductId);
  }
}

function updateBadges() {
  const count = cartTotals().count;
  $("#cartCount").textContent = count;
  $("#cartCount").classList.toggle("hide", count === 0);
  $("#wishlistCount").textContent = wishlist.length;
  $("#wishlistCount").classList.toggle("hide", wishlist.length === 0);
}

function renderCategoryUI() {
  $("#categoryFilter").innerHTML =
    `<option value="all">All categories</option>` +
    CATEGORIES.map((c) => `<option value="${c.slug}">${c.name}</option>`).join("");

  $("#categoryGrid").innerHTML = CATEGORIES.map((c) => `
    <div class="cat-card" data-cat="${c.slug}">
      <span class="cat-icon">${c.icon}</span>
      <h3>${c.name}</h3>
      <p>${PRODUCTS.filter((p) => p.category === c.slug).length} items</p>
    </div>`).join("");
}

function setCategory(slug) {
  state.category = slug;
  $("#categoryFilter").value = slug;
  document.querySelectorAll(".nav-link").forEach((a) => {
    a.classList.toggle("active", a.dataset.cat === slug);
  });
  renderAll();
}

// ================================
// 4. CART
// ================================
function addToCart(id) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.qty = Math.min(item.qty + 1, 10);
  } else {
    cart.push({ id, qty: 1 });
  }
  afterCartChange();
  toast(`✅ ${findProduct(id).name} added to cart`);

  // Little bounce on the cart icon
  const btn = $("#cartBtn");
  btn.classList.remove("bump");
  void btn.offsetWidth; // restart animation
  btn.classList.add("bump");
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty = Math.min(Math.max(item.qty + delta, 1), 10);
  afterCartChange();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  afterCartChange();
  toast("🗑️ Item removed from cart");
}

function afterCartChange() {
  saveData();
  renderAll();
}

function cartTotals() {
  let subtotal = 0;
  let original = 0;
  let count = 0;
  cart.forEach((i) => {
    const p = findProduct(i.id);
    subtotal += finalPrice(p) * i.qty;
    original += p.price * i.qty;
    count += i.qty;
  });
  const shipping = cart.length === 0 || subtotal >= 50 ? 0 : 5.99;
  return {
    subtotal,
    savings: original - subtotal,
    shipping,
    total: subtotal + shipping,
    count
  };
}

function renderCart() {
  const list = $("#cartItems");
  const t = cartTotals();

  if (!cart.length) {
    list.innerHTML = `
      <div class="empty-state">
        <span>🛒</span>
        <p>Your cart is empty.</p>
        <button class="btn btn-outline" data-action="close">Continue shopping</button>
      </div>`;
  } else {
    list.innerHTML = cart.map((i) => {
      const p = findProduct(i.id);
      return `
        <div class="cart-item">
          ${thumb(p)}
          <div class="ci-info">
            <h4>${p.name}</h4>
            <p class="muted">${money(finalPrice(p))} each</p>
            <div class="qty">
              <button data-action="dec" data-id="${p.id}" aria-label="Decrease">−</button>
              <span>${i.qty}</span>
              <button data-action="inc" data-id="${p.id}" aria-label="Increase">+</button>
            </div>
          </div>
          <div class="ci-right">
            <strong>${money(finalPrice(p) * i.qty)}</strong>
            <button class="link-btn" data-action="remove" data-id="${p.id}">Remove</button>
          </div>
        </div>`;
    }).join("");
  }

  $("#cartSubtotal").textContent = money(t.subtotal);
  $("#cartSavings").textContent = money(t.savings);
  $("#cartShipping").textContent = t.shipping === 0 ? "Free" : money(t.shipping);
  $("#cartTotal").textContent = money(t.total);
}

// ================================
// 5. WISHLIST
// ================================
function toggleWishlist(id) {
  const p = findProduct(id);
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((x) => x !== id);
    toast(`Removed ${p.name} from wishlist`);
  } else {
    wishlist.push(id);
    toast(`❤️ Saved ${p.name} to wishlist`);
  }
  saveData();
  renderAll();
}

function renderWishlist() {
  const box = $("#wishlistItems");
  if (!wishlist.length) {
    box.innerHTML = `<div class="empty-state"><span>♡</span><p>Your wishlist is empty.</p></div>`;
    return;
  }
  box.innerHTML = wishlist.map((id) => {
    const p = findProduct(id);
    return `
      <div class="cart-item">
        ${thumb(p)}
        <div class="ci-info">
          <h4>${p.name}</h4>
          <p class="price">${money(finalPrice(p))}</p>
          <button class="btn btn-primary btn-small" data-action="add-cart" data-id="${p.id}">Add to cart</button>
        </div>
        <div class="ci-right">
          <button class="link-btn" data-action="wish" data-id="${p.id}">Remove</button>
        </div>
      </div>`;
  }).join("");
}

// ================================
// 6. PRODUCT DETAILS POPUP
// ================================
function fillDetails(id) {
  const p = findProduct(id);
  const inWish = wishlist.includes(id);
  $("#detailBody").innerHTML = `
    <div class="detail-grid">
      <div class="detail-img">
        <img src="images/product-${p.id}.jpg" alt="${p.name}" onerror="handleImgError(this, ${p.id})">
        <span class="tag">-${p.discount}% OFF</span>
      </div>
      <div class="detail-info">
        <span class="cat-label">${categoryName(p.category)} · ${p.brand}</span>
        <h2>${p.name}</h2>
        <div class="rating">${stars(p.rating)} <small class="muted">(${p.reviews} reviews)</small></div>
        <div class="price-row big">
          <span class="price">${money(finalPrice(p))}</span>
          <span class="old-price">${money(p.price)}</span>
        </div>
        <p>${p.desc}</p>
        <p class="muted">✔ In stock · ✔ Free returns within 30 days · 🚚 Ships in 1–2 days</p>
        <div class="detail-actions">
          <button class="btn btn-primary" data-action="add-cart" data-id="${p.id}">Add to Cart</button>
          <button class="btn btn-outline" data-action="wish" data-id="${p.id}">${inWish ? "♥ Saved" : "♡ Wishlist"}</button>
        </div>
      </div>
    </div>`;
}

function openDetails(id) {
  modalProductId = id;
  fillDetails(id);
  openPanel("#productModal");
}

// ================================
// 7. CHECKOUT & ORDER
// ================================
function openCheckout() {
  if (!cart.length) {
    toast("Your cart is empty. Add something first!");
    return;
  }
  const t = cartTotals();
  const rows = cart.map((i) => {
    const p = findProduct(i.id);
    return `<div class="sum-row"><span>${p.name} × ${i.qty}</span><span>${money(finalPrice(p) * i.qty)}</span></div>`;
  }).join("");

  $("#checkoutSummary").innerHTML = rows +
    `<div class="sum-row"><span>Shipping</span><span>${t.shipping === 0 ? "Free" : money(t.shipping)}</span></div>` +
    `<div class="sum-row total"><span>Total</span><span>${money(t.total)}</span></div>`;

  openPanel("#checkoutModal");
}

$("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const t = cartTotals();
  const orderId = "SH-" + Math.floor(100000 + Math.random() * 900000);

  const delivery = new Date();
  delivery.setDate(delivery.getDate() + 5);

  $("#orderId").textContent = orderId;
  $("#orderMsg").textContent =
    `Thanks, ${form.fullName.value.trim()}! Your order of ${t.count} item(s) totaling ${money(t.total)} has been placed.`;
  $("#orderDelivery").textContent =
    "Estimated delivery: " + delivery.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  cart = [];
  saveData();
  form.reset();
  renderAll();
  openPanel("#orderModal");
});

// ================================
// 8. PANELS, OVERLAY & TOASTS
// ================================
function openPanel(selector) {
  closeAll();
  $(selector).classList.add("open");
  $("#overlay").classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeAll() {
  document.querySelectorAll(".drawer, .modal, .overlay").forEach((el) => el.classList.remove("open"));
  document.body.classList.remove("no-scroll");
}

function toast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  $("#toastContainer").appendChild(el);
  setTimeout(() => {
    el.classList.add("hide");
    setTimeout(() => el.remove(), 300);
  }, 2500);
}

// ================================
// 9. THEME TOGGLE
// ================================
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeToggle").textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("shopora_theme", theme);
}

$("#themeToggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ================================
// 10. EVENT LISTENERS
// ================================

// One click handler for all dynamic buttons (cards, cart, wishlist, modals)
document.addEventListener("click", (e) => {
  const actionEl = e.target.closest("[data-action]");
  if (actionEl) {
    const id = Number(actionEl.dataset.id);
    switch (actionEl.dataset.action) {
      case "details": openDetails(id); break;
      case "add-cart": addToCart(id); break;
      case "wish": toggleWishlist(id); break;
      case "inc": changeQty(id, 1); break;
      case "dec": changeQty(id, -1); break;
      case "remove": removeFromCart(id); break;
      case "checkout": openCheckout(); break;
      case "close": closeAll(); break;
    }
    return;
  }

  // Category links, category cards, promo banners, "View all" buttons
  const catEl = e.target.closest("[data-cat]");
  if (catEl) {
    setCategory(catEl.dataset.cat);
    $("#catNav").classList.remove("open");
    $("#products").scrollIntoView({ behavior: "smooth" });
    return;
  }

  // Footer links that don't lead to a real page
  if (e.target.closest(".dummy-link")) {
    e.preventDefault();
    toast("🚧 This page is a demo and not available in Shopora.");
  }
});

// Header icons
$("#cartBtn").addEventListener("click", () => {
  renderCart();
  openPanel("#cartDrawer");
});
$("#wishlistBtn").addEventListener("click", () => {
  renderWishlist();
  openPanel("#wishlistDrawer");
});
$("#menuBtn").addEventListener("click", () => {
  $("#catNav").classList.toggle("open");
});

// Overlay & Escape key close popups
$("#overlay").addEventListener("click", closeAll);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAll();
});

// Search
$("#searchInput").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  renderAll();
});
$("#searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") $("#products").scrollIntoView({ behavior: "smooth" });
});
$("#searchBtn").addEventListener("click", () => {
  $("#products").scrollIntoView({ behavior: "smooth" });
  toast(`🔍 Showing results for "${$("#searchInput").value.trim() || "all products"}"`);
});

// Filters & sorting
$("#categoryFilter").addEventListener("change", (e) => setCategory(e.target.value));
$("#sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderAll();
});

// Newsletter
$("#newsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  toast("🎉 Thanks for subscribing to Shopora deals!");
  e.target.reset();
});

// ================================
// 11. INIT
// ================================
function init() {
  renderCategoryUI();
  applyTheme(localStorage.getItem("shopora_theme") || "light");
  renderAll();
}

init();