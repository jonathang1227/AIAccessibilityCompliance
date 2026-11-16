(function () {
  "use strict";

  /* ---------- Product data ---------- */
  const products = [
    { id: 1,  name: "Organic Cotton T-Shirt",   category: "Clothing",    price: 22.00,  inStock: true,  color: "#3d6b8f", desc: "Soft, breathable everyday tee.",        alt: "Navy blue crew-neck cotton t-shirt laid flat" },
    { id: 2,  name: "Wool Knit Beanie",         category: "Clothing",    price: 18.50,  inStock: true,  color: "#8f3d3d", desc: "Warm ribbed beanie for cold days.",     alt: "Deep red ribbed wool beanie" },
    { id: 3,  name: "Waterproof Rain Jacket",   category: "Outdoors",    price: 89.99,  inStock: true,  color: "#d8a21a", desc: "Lightweight shell with sealed seams.", alt: "Yellow hooded rain jacket on a hanger" },
    { id: 4,  name: "Ceramic Coffee Mug",       category: "Home",        price: 14.00,  inStock: true,  color: "#6b7a6f", desc: "12 oz handmade stoneware mug.",        alt: "Sage green ceramic mug with a curved handle" },
    { id: 5,  name: "Linen Throw Pillow",       category: "Home",        price: 34.00,  inStock: false, color: "#b9a68a", desc: "Stone-washed linen cover with insert.", alt: "Beige square linen throw pillow" },
    { id: 6,  name: "Wireless Earbuds",         category: "Electronics", price: 79.00,  inStock: true,  color: "#2b2b2b", desc: "Up to 24 hours of battery life.",      alt: "Pair of black wireless earbuds beside a charging case" },
    { id: 7,  name: "Bluetooth Speaker",        category: "Electronics", price: 129.00, inStock: true,  color: "#1f5c3a", desc: "Water-resistant portable speaker.",    alt: "Dark green cylindrical portable speaker" },
    { id: 8,  name: "Insulated Water Bottle",   category: "Outdoors",    price: 27.50,  inStock: true,  color: "#3d8f7f", desc: "Keeps drinks cold for 24 hours.",      alt: "Teal stainless steel water bottle with a loop cap" },
    { id: 9,  name: "Camping Hammock",          category: "Outdoors",    price: 54.00,  inStock: false, color: "#5c4a8f", desc: "Holds up to 400 lbs, packs small.",    alt: "Purple nylon hammock hung between two trees" },
    { id: 10, name: "Scented Soy Candle",       category: "Home",        price: 19.00,  inStock: true,  color: "#c46f3a", desc: "Cedar and orange, 40-hour burn.",      alt: "Amber glass jar candle with a wooden lid" },
    { id: 11, name: "USB-C Charging Cable",     category: "Electronics", price: 12.99,  inStock: true,  color: "#4a4f4c", desc: "Braided 6 ft fast-charging cable.",    alt: "Coiled gray braided USB-C cable" },
    { id: 12, name: "Denim Jacket",             category: "Clothing",    price: 112.00, inStock: true,  color: "#2f4f7a", desc: "Classic fit, rigid selvedge denim.",   alt: "Medium-wash blue denim jacket with button front" }
  ];

  /* Simple generated illustration so the page works offline.
     The SVG is decorative inside the data URI; the <img> carries the alt text. */
  function productImage(p) {
    const initials = p.name.split(" ").map(w => w[0]).slice(0, 2).join("");
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">` +
      `<rect width="400" height="300" fill="${p.color}"/>` +
      `<circle cx="200" cy="150" r="90" fill="rgba(255,255,255,0.18)"/>` +
      `<text x="200" y="175" text-anchor="middle" font-family="Arial, sans-serif" font-size="72" font-weight="700" fill="#ffffff">${initials}</text>` +
      `</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

  /* ---------- Elements ---------- */
  const grid          = document.getElementById("product-grid");
  const statusEl      = document.getElementById("results-status");
  const searchForm    = document.getElementById("search-form");
  const searchInput   = document.getElementById("search-input");
  const filterForm    = document.getElementById("filter-form");
  const sortSelect    = document.getElementById("sort-select");
  const announcer     = document.getElementById("announcer");
  const cartButton    = document.getElementById("cart-button");
  const cartCount     = document.getElementById("cart-count");
  const cartCountLbl  = document.getElementById("cart-count-label");
  const cartDialog    = document.getElementById("cart-dialog");
  const cartClose     = document.getElementById("cart-close");
  const cartBody      = document.getElementById("cart-body");
  const cartTotal     = document.getElementById("cart-total");
  const checkoutBtn   = document.getElementById("checkout-button");

  /* ---------- State ---------- */
  const cart = new Map(); // id -> quantity

  /* ---------- Helpers ---------- */
  function announce(message) {
    // Clear first so repeated identical messages are still announced.
    announcer.textContent = "";
    window.setTimeout(() => { announcer.textContent = message; }, 50);
  }

  function getFilters() {
    const data = new FormData(filterForm);
    const [min, max] = (data.get("price") || "all") === "all"
      ? [0, Infinity]
      : data.get("price").split("-").map(Number);
    return {
      query: searchInput.value.trim().toLowerCase(),
      categories: data.getAll("category"),
      min, max,
      inStock: data.get("inStock") !== null,
      sort: sortSelect.value
    };
  }

  function filterProducts() {
    const f = getFilters();
    let list = products.filter(p => {
      if (f.query && !(`${p.name} ${p.desc} ${p.category}`.toLowerCase().includes(f.query))) return false;
      if (f.categories.length && !f.categories.includes(p.category)) return false;
      if (p.price < f.min || p.price >= f.max) return false;
      if (f.inStock && !p.inStock) return false;
      return true;
    });

    switch (f.sort) {
      case "price-asc":  list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name-asc":   list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return list;
  }

  /* ---------- Rendering ---------- */
  function renderProducts() {
    const list = filterProducts();
    grid.innerHTML = "";

    if (list.length === 0) {
      const li = document.createElement("li");
      li.className = "empty-state";
      li.innerHTML = "<p><strong>No products match your search or filters.</strong></p><p>Try a different search term or clear the filters.</p>";
      grid.appendChild(li);
    }

    list.forEach(p => {
      const li = document.createElement("li");
      const headingId = `product-${p.id}-name`;
      li.innerHTML = `
        <article class="product-card" aria-labelledby="${headingId}">
          <img src="${productImage(p)}" alt="${p.alt}" width="400" height="300" loading="lazy">
          <div class="product-info">
            <h3 id="${headingId}">${p.name}</h3>
            <p class="product-category">${p.category}</p>
            <p class="product-desc">${p.desc}</p>
            <p class="product-price"><span class="visually-hidden">Price: </span>${currency.format(p.price)}</p>
            <p class="stock-status ${p.inStock ? "in" : "out"}">${p.inStock ? "In stock" : "Out of stock"}</p>
            <button type="button" class="btn btn-primary add-to-cart" data-id="${p.id}"
                    aria-describedby="${headingId}" ${p.inStock ? "" : "disabled"}>
              ${p.inStock ? "Add to cart" : "Unavailable"}
            </button>
          </div>
        </article>`;
      grid.appendChild(li);
    });

    const total = products.length;
    statusEl.textContent = list.length === total
      ? `Showing all ${total} products.`
      : `Showing ${list.length} of ${total} products.`;
  }

  function cartItemCount() {
    let n = 0;
    cart.forEach(q => { n += q; });
    return n;
  }

  function cartSubtotal() {
    let sum = 0;
    cart.forEach((q, id) => { sum += products.find(p => p.id === id).price * q; });
    return sum;
  }

  function updateCartBadge() {
    const n = cartItemCount();
    cartCount.textContent = n;
    cartCountLbl.textContent = n === 1 ? "item" : "items";
  }

  function renderCart() {
    cartBody.innerHTML = "";
    if (cart.size === 0) {
      cartBody.innerHTML = "<p>Your cart is empty.</p>";
      checkoutBtn.disabled = true;
    } else {
      const ul = document.createElement("ul");
      ul.className = "cart-list";
      ul.setAttribute("aria-label", "Items in cart");
      cart.forEach((qty, id) => {
        const p = products.find(x => x.id === id);
        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
          <img src="${productImage(p)}" alt="" width="64" height="64">
          <div>
            <h3>${p.name}</h3>
            <p>${currency.format(p.price)} each</p>
            <div class="qty-controls">
              <button type="button" class="icon-button qty-dec" data-id="${id}" aria-label="Decrease quantity of ${p.name}">&minus;</button>
              <span class="qty-value"><span class="visually-hidden">Quantity: </span>${qty}</span>
              <button type="button" class="icon-button qty-inc" data-id="${id}" aria-label="Increase quantity of ${p.name}">+</button>
              <button type="button" class="remove-button" data-id="${id}">Remove<span class="visually-hidden"> ${p.name}</span></button>
            </div>
          </div>`;
        ul.appendChild(li);
      });
      cartBody.appendChild(ul);
      checkoutBtn.disabled = false;
    }
    cartTotal.textContent = currency.format(cartSubtotal());
  }

  /* ---------- Cart actions ---------- */
  function addToCart(id) {
    const p = products.find(x => x.id === id);
    cart.set(id, (cart.get(id) || 0) + 1);
    updateCartBadge();
    renderCart();
    const n = cartItemCount();
    announce(`${p.name} added to cart. Cart now has ${n} ${n === 1 ? "item" : "items"}.`);
  }

  function changeQty(id, delta) {
    const p = products.find(x => x.id === id);
    const next = (cart.get(id) || 0) + delta;
    if (next <= 0) {
      removeFromCart(id);
      return;
    }
    cart.set(id, next);
    updateCartBadge();
    renderCart();
    // Keep focus on the same control after re-render.
    const selector = delta > 0 ? `.qty-inc[data-id="${id}"]` : `.qty-dec[data-id="${id}"]`;
    const btn = cartBody.querySelector(selector);
    if (btn) btn.focus();
    announce(`${p.name} quantity ${next}.`);
  }

  function removeFromCart(id) {
    const p = products.find(x => x.id === id);
    cart.delete(id);
    updateCartBadge();
    renderCart();
    // Move focus to a sensible place after the item disappears.
    const firstControl = cartBody.querySelector("button") || cartClose;
    firstControl.focus();
    announce(`${p.name} removed from cart.`);
  }

  /* ---------- Cart dialog ---------- */
  function openCart() {
    renderCart();
    cartDialog.showModal();
    cartButton.setAttribute("aria-expanded", "true");
    cartClose.focus();
  }

  function closeCart() {
    cartDialog.close();
  }

  cartDialog.addEventListener("close", () => {
    cartButton.setAttribute("aria-expanded", "false");
    cartButton.focus();
  });

  // Close when clicking the backdrop.
  cartDialog.addEventListener("click", (e) => {
    if (e.target === cartDialog) {
      const r = cartDialog.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) closeCart();
    }
  });

  /* ---------- Events ---------- */
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-to-cart");
    if (btn && !btn.disabled) addToCart(Number(btn.dataset.id));
  });

  cartBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (btn.classList.contains("qty-inc")) changeQty(id, 1);
    else if (btn.classList.contains("qty-dec")) changeQty(id, -1);
    else if (btn.classList.contains("remove-button")) removeFromCart(id);
  });

  cartButton.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);

  checkoutBtn.addEventListener("click", () => {
    announce("Checkout is not available in this demo.");
  });

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    renderProducts();
  });

  // Debounced live search while typing.
  let searchTimer;
  searchInput.addEventListener("input", () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(renderProducts, 300);
  });

  filterForm.addEventListener("change", renderProducts);
  filterForm.addEventListener("reset", () => {
    // Wait for the browser to reset values before re-rendering.
    window.setTimeout(() => {
      renderProducts();
      announce("All filters cleared.");
    }, 0);
  });

  /* ---------- Init ---------- */
  updateCartBadge();
  renderProducts();
})();
