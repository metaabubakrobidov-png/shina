
"use strict";

// ========================================
// TIREX — MAIN JAVASCRIPT
// ========================================

const $ = id => document.getElementById(id);

const products = [
  {
    id: 1, brand: "Michelin", name: "Michelin Pilot Sport 5",
    size: "225/45 R17", price: 1450000, oldPrice: 1650000,
    season: "summer", rating: 4.9, discount: 12,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 2, brand: "Pirelli", name: "Pirelli P Zero",
    size: "245/40 R18", price: 1890000, oldPrice: 2100000,
    season: "summer", rating: 4.8, discount: 10,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 3, brand: "Bridgestone", name: "Bridgestone Turanza",
    size: "205/55 R16", price: 1250000, oldPrice: 0,
    season: "summer", rating: 4.7, discount: 0,
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 4, brand: "Continental", name: "Continental WinterContact",
    size: "215/60 R17", price: 1750000, oldPrice: 1950000,
    season: "winter", rating: 4.9, discount: 10,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 5, brand: "Goodyear", name: "Goodyear UltraGrip",
    size: "195/65 R15", price: 1150000, oldPrice: 0,
    season: "winter", rating: 4.6, discount: 0,
    image: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 6, brand: "Hankook", name: "Hankook Ventus Prime",
    size: "225/50 R17", price: 1380000, oldPrice: 1550000,
    season: "summer", rating: 4.8, discount: 11,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 7, brand: "Michelin", name: "Michelin CrossClimate 2",
    size: "215/55 R17", price: 1680000, oldPrice: 0,
    season: "allseason", rating: 4.9, discount: 0,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 8, brand: "Pirelli", name: "Pirelli Scorpion Verde",
    size: "235/60 R18", price: 1950000, oldPrice: 2250000,
    season: "summer", rating: 4.8, discount: 13,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 9, brand: "Bridgestone", name: "Bridgestone Blizzak",
    size: "205/60 R16", price: 1320000, oldPrice: 0,
    season: "winter", rating: 4.7, discount: 0,
    image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 10, brand: "Continental", name: "Continental EcoContact",
    size: "185/65 R15", price: 1090000, oldPrice: 1250000,
    season: "summer", rating: 4.6, discount: 13,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 11, brand: "Goodyear", name: "Goodyear Vector 4Seasons",
    size: "225/55 R17", price: 1590000, oldPrice: 0,
    season: "allseason", rating: 4.8, discount: 0,
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 12, brand: "Hankook", name: "Hankook Winter i*cept",
    size: "195/60 R15", price: 1180000, oldPrice: 1350000,
    season: "winter", rating: 4.7, discount: 12,
    image: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=600&auto=format&fit=crop&q=80"
  }
];

const STORAGE = {
  cart: "tirex_cart",
  favorites: "tirex_favorites",
  theme: "tirex_theme"
};

let cart = loadStorage(STORAGE.cart, []);
let favorites = loadStorage(STORAGE.favorites, []);
let currentCategory = "all";
let toastTimer;

// ========================================
// STORAGE
// ========================================

function loadStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function saveCart() {
  localStorage.setItem(STORAGE.cart, JSON.stringify(cart));
}

function money(value) {
  return new Intl.NumberFormat("uz-UZ").format(value) + " so'm";
}

// ========================================
// PRODUCT RENDER
// ========================================

function renderProducts() {
  const grid = $("productGrid");
  const search = $("searchInput").value.toLowerCase().trim();
  const brand = $("brandFilter").value;
  const season = $("seasonFilter").value;
  const sort = $("sortFilter").value;

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search) ||
      product.size.toLowerCase().includes(search);

    const matchesBrand = brand === "all" || product.brand === brand;
    const matchesSeason = season === "all" || product.season === season;
    const matchesCategory =
      currentCategory === "all" ||
      product.season === currentCategory;

    return matchesSearch && matchesBrand &&
      matchesSeason && matchesCategory;
  });

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);

  $("productTotal").textContent =
    filtered.length + " TA MAHSULOT";

  $("emptyState").hidden = filtered.length !== 0;

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        ${product.discount ? `<span class="discount-badge">-${product.discount}%</span>` : ""}
        <button class="heart-btn ${favorites.includes(product.id) ? "active" : ""}"
          data-favorite="${product.id}" aria-label="Sevimlilarga qo'shish">
          ${favorites.includes(product.id) ? "♥" : "♡"}
        </button>
        <img src="${product.image}" alt="${product.name}" loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/600x400/222/fff?text=TIREX+TIRE'">
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand.toUpperCase()}</span>
        <h3>${product.name}</h3>
        <p class="product-size">📏 ${product.size} · ${seasonName(product.season)}</p>
        <div class="product-rating">★★★★★ <span style="color:var(--muted)">(${product.rating})</span></div>
        <div class="product-price">
          <strong>${money(product.price)}</strong>
          ${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ""}
        </div>
        <button class="add-cart" data-add="${product.id}">
          + SAVATGA QO‘SHISH
        </button>
      </div>
    </article>
  `).join("");
}

function seasonName(season) {
  const names = {
    summer: "Yozgi",
    winter: "Qishki",
    allseason: "Universal"
  };
  return names[season];
}

// ========================================
// PRODUCT FILTERS
// ========================================

$("searchInput").addEventListener("input", renderProducts);
$("brandFilter").addEventListener("change", renderProducts);
$("seasonFilter").addEventListener("change", renderProducts);
$("sortFilter").addEventListener("change", renderProducts);

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active")
      ?.classList.remove("active");

    button.classList.add("active");
    currentCategory = button.dataset.category;
    $("seasonFilter").value = "all";

    renderProducts();
  });
});

// ========================================
// ADD TO CART
// ========================================

function addToCart(id) {
  const item = cart.find(item => item.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveCart();
  updateCart();
  showToast("✓ Mahsulot savatga qo‘shildi!");
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  saveCart();
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCart();
  showToast("Mahsulot savatdan o‘chirildi");
}

// ========================================
// CART RENDER
// ========================================

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  $("cartCount").textContent = count;
  $("drawerCount").textContent = `(${count})`;

  let total = 0;

  $("cartItems").innerHTML = cart.length
    ? cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return "";

        total += product.price * item.quantity;

        return `
          <div class="cart-item">
            <img src="${product.image}" alt="${product.name}">
            <div class="cart-item-info">
              <h4>${product.name}</h4>
              <p>${money(product.price)}</p>
              <div class="quantity">
                <button data-minus="${product.id}">−</button>
                <span>${item.quantity}</span>
                <button data-plus="${product.id}">+</button>
              </div>
            </div>
            <button class="remove-item" data-remove="${product.id}">✕</button>
          </div>
        `;
      }).join("")
    : `<div class="cart-empty">🛒<br><br>Savatingiz hozircha bo‘sh.<br>Mahsulotlarni tanlang!</div>`;

  $("cartTotal").textContent = money(total);
  $("checkoutButton").disabled = count === 0;
  $("checkoutButton").style.opacity = count === 0 ? ".5" : "1";
}

// ========================================
// CART EVENTS
// ========================================

$("productGrid").addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const favorite = event.target.closest("[data-favorite]");

  if (add) addToCart(Number(add.dataset.add));

  if (favorite) {
    const id = Number(favorite.dataset.favorite);

    favorites = favorites.includes(id)
      ? favorites.filter(x => x !== id)
      : [...favorites, id];

    localStorage.setItem(STORAGE.favorites, JSON.stringify(favorites));
    renderProducts();
  }
});

$("cartItems").addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (plus) changeQuantity(Number(plus.dataset.plus), 1);
  if (minus) changeQuantity(Number(minus.dataset.minus), -1);
  if (remove) removeFromCart(Number(remove.dataset.remove));
});

// ========================================
// CART DRAWER
// ========================================

function openCart() {
  $("cartDrawer").classList.add("open");
  $("overlay").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("overlay").classList.remove("show");
  document.body.style.overflow = "";
}

$("cartButton").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("overlay").addEventListener("click", closeCart);

// ========================================
// CHECKOUT
// ========================================

$("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return;

  closeCart();
  $("checkoutModal").classList.add("show");
  $("orderSuccess").hidden = true;
  $("checkoutForm").hidden = false;
});

$("closeCheckout").addEventListener("click", () => {
  $("checkoutModal").classList.remove("show");
});

$("checkoutModal").addEventListener("click", event => {
  if (event.target === $("checkoutModal")) {
    $("checkoutModal").classList.remove("show");
  }
});

$("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) return;

  const form = new FormData(event.currentTarget);
  const name = form.get("name").trim();
  const phone = form.get("phone").trim();
  const address = form.get("address").trim();

  const order = {
    id: "TRX-" + Date.now().toString().slice(-8),
    customer: name,
    phone,
    address,
    items: cart.map(item => {
      const p = products.find(x => x.id === item.id);
      return {
        name: p.name,
        quantity: item.quantity,
        price: p.price
      };
    }),
    total: cart.reduce((sum, item) => {
      const p = products.find(x => x.id === item.id);
      return sum + p.price * item.quantity;
    }, 0),
    date: new Date().toISOString()
  };

  // Demo buyurtma tarixini brauzerda saqlash
  const orders = loadStorage("tirex_orders", []);
  orders.push(order);
  localStorage.setItem("tirex_orders", JSON.stringify(orders));

  $("checkoutForm").hidden = true;
  $("orderSuccess").hidden = false;

  $("orderSuccess").textContent =
    `✓ Rahmat, ${name}! Buyurtmangiz ${order.id} raqami bilan qabul qilindi. Jami: ${money(order.total)}. Buyurtma demo rejimida saqlandi. Haqiqiy operatorga yuborish uchun server yoki Telegram bot ulash kerak.`;

  cart = [];
  saveCart();
  updateCart();
  event.currentTarget.reset();
  showToast("Buyurtma muvaffaqiyatli rasmiylashtirildi!");
});

// ========================================
// THEME
// ========================================

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  $("themeToggle").textContent = theme === "dark" ? "☾" : "☀";
  localStorage.setItem(STORAGE.theme, theme);
}

const savedTheme = localStorage.getItem(STORAGE.theme) || "light";
setTheme(savedTheme);

$("themeToggle").addEventListener("click", () => {
  const next = document.body.classList.contains("dark")
    ? "light"
    : "dark";

  setTheme(next);
});

// ========================================
// MOBILE MENU
// ========================================

$("menuToggle").addEventListener("click", () => {
  $("nav").classList.toggle("show");
  $("menuToggle").textContent =
    $("nav").classList.contains("show") ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    $("nav").classList.remove("show");
    $("menuToggle").textContent = "☰";
  });
});

// ========================================
// LANGUAGE SYSTEM
// ========================================

const translations = {
  uz: {
    home: "Bosh sahifa",
    catalog: "Katalog",
    brands: "Brendlar",
    about: "Biz haqimizda",
    contact: "Aloqa",
    cart: "Savat",
    heroText: "Avtomobilingiz uchun eng sifatli shinalar. Dunyoning mashhur brendlari va hamyonbop narxlar bir joyda.",
    shopNow: "Xarid qilish ↗",
    more: "Batafsil",
    delivery: "Tez yetkazib berish",
    warranty: "Rasmiy kafolat",
    payment: "Qulay to‘lov",
    support: "24/7 yordam",
    catalogTitle: "BIZNING SHINALAR",
    catalogText: "Har qanday yo‘l va avtomobil uchun tanlov."
  },
  ru: {
    home: "Главная",
    catalog: "Каталог",
    brands: "Бренды",
    about: "О нас",
    contact: "Контакты",
    cart: "Корзина",
    heroText: "Качественные шины для вашего автомобиля. Популярные мировые бренды и доступные цены в одном месте.",
    shopNow: "К покупкам ↗",
    more: "Подробнее",
    delivery: "Быстрая доставка",
    warranty: "Официальная гарантия",
    payment: "Удобная оплата",
    support: "Поддержка 24/7",
    catalogTitle: "НАШИ ШИНЫ",
    catalogText: "Выбор для любого автомобиля и дороги."
  },
  en: {
    home: "Home",
    catalog: "Catalog",
    brands: "Brands",
    about: "About us",
    contact: "Contact",
    cart: "Cart",
    heroText: "High-quality tires for your vehicle. Famous global brands and affordable prices in one place.",
    shopNow: "Shop now ↗",
    more: "Learn more",
    delivery: "Fast delivery",
    warranty: "Official warranty",
    payment: "Easy payment",
    support: "24/7 Support",
    catalogTitle: "OUR TIRES",
    catalogText: "The right choice for every road and vehicle."
  }
};

function changeLanguage(lang) {
  const dictionary = translations[lang];
  if (!dictionary) return;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  const placeholders = {
    uz: "Shina yoki brendni qidiring...",
    ru: "Поиск шин или бренда...",
    en: "Search tires or brands..."
  };

  $("searchInput").placeholder = placeholders[lang];
  document.documentElement.lang = lang;
  localStorage.setItem("tirex_language", lang);
}

const savedLanguage = localStorage.getItem("tirex_language") || "uz";
$("language").value = savedLanguage;
changeLanguage(savedLanguage);

$("language").addEventListener("change", event => {
  changeLanguage(event.target.value);
});

// ========================================
// TOAST
// ========================================

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ========================================
// KEYBOARD
// ========================================

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    $("checkoutModal").classList.remove("show");
    $("nav").classList.remove("show");
  }
});

// ========================================
// INITIALIZATION
// ========================================

renderProducts();
updateCart();

console.log("TIREX — Website successfully initialized!");
