(function () {
  "use strict";

  /* ---------------------------------------------------------
     Product data
     --------------------------------------------------------- */
  const products = [
    { id: 1,  name: "Ceramic Coffee Mug",       category: "Kitchen",     price: 14.99, originalPrice: null,  inStock: true,  color: "#c7663a", shape: "mug",    alt: "Terracotta-orange ceramic coffee mug with a curved handle" },
    { id: 2,  name: "Bamboo Cutting Board",     category: "Kitchen",     price: 29.0,  originalPrice: 36.0,  inStock: true,  color: "#b98b4e", shape: "board",  alt: "Rectangular light-brown bamboo cutting board with a hanging hole" },
    { id: 3,  name: "Wireless Headphones",      category: "Electronics", price: 89.99, originalPrice: null,  inStock: true,  color: "#2f3b4c", shape: "phones", alt: "Dark navy over-ear wireless headphones" },
    { id: 4,  name: "Portable Bluetooth Speaker", category: "Electronics", price: 49.5, originalPrice: 59.99, inStock: false, color: "#1f6f78", shape: "speaker", alt: "Teal cylindrical portable speaker with a round grille" },
    { id: 5,  name: "Cotton Crew T-Shirt",      category: "Clothing",    price: 19.0,  originalPrice: null,  inStock: true,  color: "#3c6e47", shape: "shirt",  alt: "Forest-green short-sleeve cotton crew-neck t-shirt" },
    { id: 6,  name: "Wool Knit Beanie",         category: "Clothing",    price: 24.0,  originalPrice: null,  inStock: true,  color: "#8c2f39", shape: "beanie", alt: "Burgundy knit wool beanie with a folded cuff" },
    { id: 7,  name: "Hardcover Notebook",       category: "Stationery",  price: 12.5,  originalPrice: null,  inStock: true,  color: "#3a4f8c", shape: "book",   alt: "Royal-blue hardcover notebook with an elastic closure band" },
    { id: 8,  name: "Fountain Pen Set",         category: "Stationery",  price: 42.0,  originalPrice: 50.0,  inStock: true,  color: "#222222", shape: "pen",    alt: "Black fountain pen with a silver nib, shown diagonally" },
    { id: 9,  name: "Smart Fitness Watch",      category: "Electronics", price: 129.0, originalPrice: null,  inStock: true,  color: "#4b4f58", shape: "watch",  alt: "Graphite smart fitness watch with a square face and strap" },
    { id: 10, name: "Stainless Steel Water Bottle", category: "Kitchen", price: 22.0,  originalPrice: null,  inStock: false, color: "#6c7a89", shape: "bottle", alt: "Brushed steel insulated water bottle with a screw cap" },
    { id: 11, name: "Canvas Tote Bag",          category: "Clothing",    price: 16.0,  originalPrice: null,  inStock: true,  color: "#a68a64", shape: "tote",   alt: "Natural tan canvas tote bag with two shoulder straps" },
    { id: 12, name: "Desk Organizer Tray",      category: "Stationery",  price: 27.5,  originalPrice: null,  inStock: true,  color: "#5d4037", shape: "tray",   alt: "Walnut-brown wooden desk organizer tray with three compartments" }
  ];

  /* ---------------------------------------------------------
     Simple illustrative product images (SVG data URIs)
     --------------------------------------------------------- */
  const shapes = {
    mug:     c => `<rect x="70" y="60" width="110" height="120" rx="12" fill="${c}"/><path d="M180 85h20a25 25 0 0 1 0 50h-20" stroke="${c}" stroke-width="14" fill="none"/>`,
    board:   c => `<rect x="50" y="60" width="200" height="120" rx="14" fill="${c}"/><circle cx="225" cy="85" r="9" fill="#f5f6f7"/>`,
    phones:  c => `<path d="M90 140v-30a60 60 0 0 1 120 0v30" stroke="${c}" stroke-width="14" fill="none"/><rect x="72" y="130" width="40" height="60" rx="12" fill="${c}"/><rect x="188" y="130" width="40" height="60" rx="12" fill="${c}"/>`,
    speaker: c => `<rect x="95" y="45" width="110" height="150" rx="40" fill="${c}"/><circle cx="150" cy="120" r="32" fill="#f5f6f7" opacity=".5"/>`,
    shirt:   c => `<path d="M110 50l-50 30 20 35 20-10v95h100v-95l20 10 20-35-50-30a30 30 0 0 1-80 0z" fill="${c}"/>`,
    beanie:  c => `<path d="M80 160a70 80 0 0 1 140 0z" fill="${c}"/><rect x="72" y="150" width="156" height="35" rx="8" fill="${c}" opacity=".85"/>`,
    book:    c => `<rect x="90" y="40" width="120" height="160" rx="6" fill="${c}"/><rect x="180" y="40" width="10" height="160" fill="#f5f6f7" opacity=".6"/>`,
    pen:     c => `<g transform="rotate(-35 150 120)"><rect x="140" y="40" width="20" height="130" rx="8" fill="${c}"/><path d="M140 170h20l-10 30z" fill="#b0b4ba"/></g>`,
    watch:   c => `<rect x="125" y="30" width="50" height="180" rx="10" fill="${c}" opacity=".7"/><rect x="105" y="80" width="90" height="80" rx="16" fill="${c}"/><rect x="117" y="92" width="66" height="56" rx="8" fill="#1b1d1f"/>`,
    bottle:  c => `<rect x="125" y="35" width="50" height="25" rx="5" fill="#2f3b4c"/><rect x="110" y="60" width="80" height="145" rx="22" fill="${c}"/>`,
    tote:    c => `<path d="M115 90a35 35 0 0 1 70 0" stroke="${c}" stroke-width="10" fill="none"/><path d="M80 90h140l-12 110H92z" fill="${c}"/>`,
    tray:    c => `<rect x="50" y="90" width="200" height="80" rx="8" fill="${c}"/><rect x="60" y="100" width="55" height="60" fill="#f5f6f7" opacity=".3"/><rect x="122" y="100" width="55" height="60" fill="#f5f6f7" opacity=".3"/><rect x="184" y="100" width="56" height="60" fill="#f5f6f7" opacity=".3"/>`
  };

  function imageFor(product) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 225"><rect width="300" height="225" fill="#eef0f2"/>${shapes[product.shape](product.color)}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* ---------------------------------------------------------
     State & DOM references
     --------------------------------------------------------- */
  const cart = new Map(); // id -> quantity
  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

  const el = {
    grid: document.getElementById("product-grid"),
    count: document.getElementById("results-count"),
    noResults: document.getElementById("no-results"),
    noResultsClear: document.getElementById("no-results-clear"),
    searchForm: document.getElementById("search-form"),
    search: document.getElementById("search-input"),
    filterForm: document.getElementById("filter-form"),
    categoryList: document.getElementById("category-list"),
    min: document.getElementById("price-min"),
    max: document.getElementById("price-max"),
    priceError: document.getElementById("price-error"),
    inStock: document.getElementById("in-stock"),
    sort: document.getElementById("sort-select"),
    live: document.getElementById("live-status"),
    cartLive: document.getElementById("cart-live-status"),
    cartButton: document.getElementById("cart-button"),
    cartCount: document.getElementById("cart-count"),
    cartCountLabel: document.getElementById("cart-count-label"),
    dialog: document.getElementById("cart-dialog"),
    cartClose: document.getElementById("cart-close"),
    cartItems: document.getElementById("cart-items"),
    cartEmpty: document.getElementById("cart-empty"),
    subtotal: document.getElementById("cart-subtotal"),
    checkout: document.getElementById("checkout-button")
  };

  /* ---------------------------------------------------------
     Live region announcements (WCAG 4.1.3 Status Messages)
     --------------------------------------------------------- */
  let announceTimer;
  function announce(message) {
    clearTimeout(announceTimer);
    // Use the region inside the dialog when it is open, since the rest of the page is inert.
    const region = el.dialog.open ? el.cartLive : el.live;
    el.live.textContent = "";
    el.cartLive.textContent = "";
    // Small delay ensures repeated identical messages are still read.
    announceTimer = setTimeout(() => { region.textContent = message; }, 100);
  }

  /* ---------------------------------------------------------
     Category filters
     --------------------------------------------------------- */
  const categories = [...new Set(products.map(p => p.category))].sort();
  categories.forEach(cat => {
    const id = "cat-" + cat.toLowerCase();
    const li = document.createElement("li");
    li.className = "checkbox";
    li.innerHTML = `<input type="checkbox" id="${id}" name="category" value="${cat}">
                    <label for="${id}">${cat} <span class="cat-count">(${products.filter(p => p.category === cat).length})</span></label>`;
    el.categoryList.appendChild(li);
  });

  /* ---------------------------------------------------------
     Filtering, sorting, rendering
     --------------------------------------------------------- */
  function getFilters() {
    const selectedCats = [...el.filterForm.querySelectorAll('input[name="category"]:checked')].map(i => i.value);
    const min = el.min.value === "" ? null : Number(el.min.value);
    const max = el.max.value === "" ? null : Number(el.max.value);
    return {
      query: el.search.value.trim().toLowerCase(),
      categories: selectedCats,
      min, max,
      inStock: el.inStock.checked,
      sort: el.sort.value
    };
  }

  function validatePrice(f) {
    let message = "";
    if ((f.min !== null && f.min < 0) || (f.max !== null && f.max < 0)) {
      message = "Prices cannot be negative.";
    } else if (f.min !== null && f.max !== null && f.min > f.max) {
      message = "Maximum price must be greater than or equal to minimum price.";
    }
    const invalid = message !== "";
    el.priceError.textContent = message;
    el.priceError.hidden = !invalid;
    el.max.setAttribute("aria-invalid", String(invalid));
    el.min.setAttribute("aria-invalid", String(invalid));
    return !invalid;
  }

  function filterProducts(f) {
    let list = products.filter(p => {
      if (f.query && !(p.name.toLowerCase().includes(f.query) || p.category.toLowerCase().includes(f.query))) return false;
      if (f.categories.length && !f.categories.includes(p.category)) return false;
      if (f.min !== null && p.price < f.min) return false;
      if (f.max !== null && p.price > f.max) return false;
      if (f.inStock && !p.inStock) return false;
      return true;
    });

    switch (f.sort) {
      case "price-asc":  list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name-asc":   list.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }
    return list;
  }

  function productCard(p) {
    const li = document.createElement("li");
    const onSale = p.originalPrice && p.originalPrice > p.price;
    const priceHtml = onSale
      ? `<span class="visually-hidden">Sale price:</span> ${currency.format(p.price)}
         <span class="original"><span class="visually-hidden">Original price:</span> ${currency.format(p.originalPrice)}</span>
         <span class="sale-tag" aria-hidden="true">Sale</span>`
      : `<span class="visually-hidden">Price:</span> ${currency.format(p.price)}`;

    // Stock status uses an icon AND text, never color alone (WCAG 1.4.1).
    const stockHtml = p.inStock
      ? `<p class="stock stock-in"><svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16"><path d="M6 11.2 2.8 8l-1.1 1.1L6 13.4l8.3-8.3-1.1-1.1z" fill="currentColor"/></svg>In stock</p>`
      : `<p class="stock stock-out"><svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16"><path d="M4.2 3.1 3.1 4.2 6.9 8l-3.8 3.8 1.1 1.1L8 9.1l3.8 3.8 1.1-1.1L9.1 8l3.8-3.8-1.1-1.1L8 6.9z" fill="currentColor"/></svg>Out of stock</p>`;

    const button = p.inStock
      ? `<button type="button" class="btn btn-primary add-to-cart" data-id="${p.id}">Add to cart<span class="visually-hidden">: ${p.name}</span></button>`
      : `<button type="button" class="btn btn-primary" disabled>Unavailable<span class="visually-hidden">: ${p.name} is out of stock</span></button>`;

    li.innerHTML = `
      <article class="product-card" aria-labelledby="product-${p.id}-name">
        <img class="product-image" src="${imageFor(p)}" alt="${p.alt}" width="300" height="225">
        <div class="product-body">
          <p class="product-category">${p.category}</p>
          <h3 class="product-name" id="product-${p.id}-name">${p.name}</h3>
          <p class="product-price">${priceHtml}</p>
          ${stockHtml}
          ${button}
        </div>
      </article>`;
    return li;
  }

  function render({ announceResults = true } = {}) {
    const f = getFilters();
    if (!validatePrice(f)) return;

    const list = filterProducts(f);
    el.grid.replaceChildren(...list.map(productCard));

    const total = products.length;
    const text = list.length === total
      ? `Showing all ${total} products`
      : `Showing ${list.length} of ${total} products`;
    el.count.textContent = text;
    el.noResults.hidden = list.length !== 0;

    if (announceResults) {
      announce(list.length === 0 ? "No products match your search and filters." : text + ".");
    }
  }

  /* ---------------------------------------------------------
     Search & filter events
     --------------------------------------------------------- */
  let searchTimer;
  el.search.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(render, 400); // debounce to avoid chatty announcements
  });

  el.searchForm.addEventListener("submit", e => {
    e.preventDefault();
    clearTimeout(searchTimer);
    render();
  });

  el.filterForm.addEventListener("change", () => render());
  el.filterForm.addEventListener("submit", e => e.preventDefault());
  el.sort.addEventListener("change", () => render());

  let priceTimer;
  [el.min, el.max].forEach(input => {
    input.addEventListener("input", () => {
      clearTimeout(priceTimer);
      priceTimer = setTimeout(render, 500);
    });
  });

  function clearAllFilters() {
    el.filterForm.querySelectorAll("input[type=checkbox]").forEach(i => { i.checked = false; });
    el.min.value = "";
    el.max.value = "";
    el.search.value = "";
    el.sort.value = "featured";
    render({ announceResults: false });
    announce("All filters cleared. " + el.count.textContent + ".");
  }

  el.filterForm.addEventListener("reset", e => {
    e.preventDefault();
    clearAllFilters();
  });

  el.noResultsClear.addEventListener("click", () => {
    clearAllFilters();
    el.search.focus();
  });

  /* ---------------------------------------------------------
     Cart
     --------------------------------------------------------- */
  function cartQuantity() {
    let n = 0;
    cart.forEach(q => { n += q; });
    return n;
  }

  function updateCartBadge() {
    const n = cartQuantity();
    el.cartCount.textContent = n;
    el.cartCountLabel.textContent = n === 1 ? "item" : "items";
  }

  function renderCart() {
    el.cartItems.replaceChildren();
    let subtotal = 0;

    cart.forEach((qty, id) => {
      const p = products.find(x => x.id === id);
      subtotal += p.price * qty;
      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `
        <img src="${imageFor(p)}" alt="" width="64" height="64">
        <div>
          <h3>${p.name}</h3>
          <p>${currency.format(p.price)} each</p>
          <div class="qty-controls" role="group" aria-label="Quantity for ${p.name}">
            <button type="button" class="icon-button" data-action="decrease" data-id="${p.id}">
              <span aria-hidden="true">&minus;</span><span class="visually-hidden">Decrease quantity of ${p.name}</span>
            </button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="icon-button" data-action="increase" data-id="${p.id}">
              <span aria-hidden="true">+</span><span class="visually-hidden">Increase quantity of ${p.name}</span>
            </button>
            <button type="button" class="link-button remove-button" data-action="remove" data-id="${p.id}">
              Remove<span class="visually-hidden"> ${p.name}</span>
            </button>
          </div>
        </div>`;
      el.cartItems.appendChild(li);
    });

    const empty = cart.size === 0;
    el.cartEmpty.hidden = !empty;
    el.cartItems.hidden = empty;
    el.checkout.disabled = empty;
    el.subtotal.textContent = currency.format(subtotal);
    updateCartBadge();
  }

  function addToCart(id) {
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    const p = products.find(x => x.id === id);
    const n = cartQuantity();
    announce(`${p.name} added to cart. Cart now has ${n} ${n === 1 ? "item" : "items"}.`);
  }

  el.grid.addEventListener("click", e => {
    const btn = e.target.closest(".add-to-cart");
    if (btn) addToCart(Number(btn.dataset.id));
  });

  el.cartItems.addEventListener("click", e => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const p = products.find(x => x.id === id);
    const action = btn.dataset.action;
    let qty = cart.get(id) || 0;

    if (action === "increase") qty += 1;
    if (action === "decrease") qty -= 1;
    if (action === "remove") qty = 0;

    if (qty <= 0) {
      cart.delete(id);
      renderCart();
      announce(`${p.name} removed from cart.`);
      // Move focus somewhere sensible so it isn't lost (WCAG 2.4.3).
      const next = el.cartItems.querySelector("button");
      (next || el.cartClose).focus();
    } else {
      cart.set(id, qty);
      renderCart();
      announce(`${p.name} quantity ${qty}.`);
      const same = el.cartItems.querySelector(`button[data-action="${action}"][data-id="${id}"]`);
      if (same) same.focus();
    }
  });

  /* Cart dialog: native <dialog> gives focus containment and Escape-to-close */
  function openCart() {
    renderCart();
    el.dialog.showModal();
    el.cartButton.setAttribute("aria-expanded", "true");
    el.cartClose.focus();
  }

  function closeCart() {
    el.dialog.close();
  }

  el.cartButton.setAttribute("aria-expanded", "false");
  el.cartButton.addEventListener("click", openCart);
  el.cartClose.addEventListener("click", closeCart);

  el.dialog.addEventListener("close", () => {
    el.cartButton.setAttribute("aria-expanded", "false");
    el.cartButton.focus(); // return focus to the trigger
  });

  // Close when clicking the backdrop
  el.dialog.addEventListener("click", e => {
    if (e.target === el.dialog) closeCart();
  });

  el.checkout.addEventListener("click", () => {
    announce("Checkout is not available in this demo.");
  });

  /* ---------------------------------------------------------
     Initial render
     --------------------------------------------------------- */
  renderCart();
  render({ announceResults: false });
})();
