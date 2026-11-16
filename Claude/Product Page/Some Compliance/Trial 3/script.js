(function () {
  "use strict";

  // Product images are generated as inline SVG so the page works offline.
  function makeImage(bg, fg, shape) {
    const shapes = {
      mug: '<rect x="110" y="70" width="90" height="100" rx="10" fill="' + fg + '"/><path d="M200 95h20a20 20 0 0 1 0 40h-20" fill="none" stroke="' + fg + '" stroke-width="12"/>',
      lamp: '<path d="M120 60h80l25 70H95z" fill="' + fg + '"/><rect x="153" y="130" width="14" height="50" fill="' + fg + '"/><rect x="120" y="178" width="80" height="12" rx="4" fill="' + fg + '"/>',
      plant: '<rect x="125" y="130" width="70" height="60" rx="6" fill="' + fg + '"/><ellipse cx="140" cy="100" rx="18" ry="35" fill="#2f7a4f"/><ellipse cx="180" cy="100" rx="18" ry="35" fill="#2f7a4f"/><ellipse cx="160" cy="85" rx="16" ry="40" fill="#3c9462"/>',
      notebook: '<rect x="110" y="50" width="100" height="140" rx="6" fill="' + fg + '"/><rect x="120" y="50" width="8" height="140" fill="rgba(0,0,0,.25)"/>',
      bottle: '<rect x="140" y="45" width="40" height="20" rx="4" fill="' + fg + '"/><rect x="128" y="65" width="64" height="130" rx="16" fill="' + fg + '"/>',
      blanket: '<rect x="80" y="70" width="160" height="110" rx="8" fill="' + fg + '"/><path d="M80 100h160M80 130h160M80 160h160" stroke="rgba(255,255,255,.5)" stroke-width="6"/>',
      knife: '<path d="M80 130 L210 95 L230 110 L90 145z" fill="' + fg + '"/><rect x="40" y="128" width="50" height="20" rx="6" fill="#5a3b22" transform="rotate(-15 65 138)"/>',
      tent: '<path d="M160 50 L250 190 H70z" fill="' + fg + '"/><path d="M160 110 L190 190 H130z" fill="rgba(0,0,0,.3)"/>',
      pen: '<rect x="70" y="112" width="170" height="18" rx="9" fill="' + fg + '" transform="rotate(-20 155 121)"/>',
      candle: '<rect x="130" y="90" width="60" height="100" rx="6" fill="' + fg + '"/><path d="M160 55c10 15 10 25 0 32c-10-7-10-17 0-32z" fill="#e89a2c"/>',
      board: '<rect x="80" y="70" width="160" height="110" rx="14" fill="' + fg + '"/><circle cx="220" cy="90" r="8" fill="' + bg + '"/>',
      lantern: '<rect x="125" y="70" width="70" height="110" rx="8" fill="' + fg + '"/><rect x="138" y="85" width="44" height="80" fill="#f5d77a"/><path d="M140 70a20 20 0 0 1 40 0" fill="none" stroke="' + fg + '" stroke-width="6"/>'
    };
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="' + bg + '"/>' + shapes[shape] + '</svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const products = [
    { id: 1, name: "Stoneware Coffee Mug", category: "Kitchen", price: 18, inStock: true, img: makeImage("#efe6da", "#7a5a43", "mug"), alt: "Brown stoneware coffee mug with a curved handle" },
    { id: 2, name: "Linen Table Lamp", category: "Home", price: 64, inStock: true, img: makeImage("#e7ecef", "#3d4a55", "lamp"), alt: "Table lamp with a slate grey tapered shade and slim base" },
    { id: 3, name: "Ceramic Planter with Fern", category: "Home", price: 32, inStock: false, img: makeImage("#f1efe6", "#c9b79c", "plant"), alt: "Sand-colored ceramic planter holding a green fern" },
    { id: 4, name: "Dot Grid Notebook", category: "Stationery", price: 12, inStock: true, img: makeImage("#f3e9e9", "#8b2e3a", "notebook"), alt: "Burgundy hardcover notebook with a darker spine" },
    { id: 5, name: "Insulated Water Bottle", category: "Outdoor", price: 28, inStock: true, img: makeImage("#e3eef0", "#1f6f7a", "bottle"), alt: "Teal insulated water bottle with a screw cap" },
    { id: 6, name: "Wool Throw Blanket", category: "Home", price: 89, inStock: true, img: makeImage("#ece9f2", "#5b4b8a", "blanket"), alt: "Purple wool throw blanket with light horizontal stripes" },
    { id: 7, name: "Chef's Knife", category: "Kitchen", price: 75, inStock: true, img: makeImage("#eceeee", "#7d8a8f", "knife"), alt: "Steel chef's knife with a dark wooden handle" },
    { id: 8, name: "Two-Person Tent", category: "Outdoor", price: 99, inStock: false, img: makeImage("#e6f0e4", "#3c6b3a", "tent"), alt: "Green two-person dome tent with an open door flap" },
    { id: 9, name: "Brass Fountain Pen", category: "Stationery", price: 42, inStock: true, img: makeImage("#f4efe1", "#a07a2c", "pen"), alt: "Brass fountain pen shown at an angle" },
    { id: 10, name: "Soy Wax Candle", category: "Home", price: 22, inStock: true, img: makeImage("#f5ede4", "#e2d3bf", "candle"), alt: "Cream soy wax pillar candle with a lit flame" },
    { id: 11, name: "Acacia Cutting Board", category: "Kitchen", price: 38, inStock: true, img: makeImage("#f1e9df", "#9a6a3e", "board"), alt: "Rectangular acacia wood cutting board with a hanging hole" },
    { id: 12, name: "Camping Lantern", category: "Outdoor", price: 34, inStock: true, img: makeImage("#ece8e0", "#2d3a33", "lantern"), alt: "Dark green camping lantern glowing warm yellow" }
  ];

  const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  const $ = (id) => document.getElementById(id);

  const grid = $("product-grid");
  const status = $("results-status");
  const searchForm = $("search-form");
  const searchInput = $("search-input");
  const filterForm = $("filter-form");
  const maxPrice = $("max-price");
  const maxPriceOutput = $("max-price-output");
  const sortSelect = $("sort");
  const inStockBox = $("in-stock");

  const cartButton = $("cart-button");
  const cartCount = $("cart-count");
  const cartLabel = $("cart-label");
  const cartPanel = $("cart-panel");
  const overlay = $("overlay");
  const cartClose = $("cart-close");
  const cartItemsEl = $("cart-items");
  const cartEmpty = $("cart-empty");
  const cartTotal = $("cart-total");
  const checkoutBtn = $("checkout");
  const announcer = $("cart-announcer");

  const cart = new Map(); // id -> qty

  /* ---------- Products ---------- */
  function getFiltered() {
    const q = searchInput.value.trim().toLowerCase();
    const cats = Array.from(filterForm.querySelectorAll('input[name="category"]:checked')).map((c) => c.value);
    const max = Number(maxPrice.value);
    const onlyStock = inStockBox.checked;

    let list = products.filter((p) =>
      (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) &&
      (cats.length === 0 || cats.includes(p.category)) &&
      p.price <= max &&
      (!onlyStock || p.inStock)
    );

    switch (sortSelect.value) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name": list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return list;
  }

  function renderProducts() {
    const list = getFiltered();
    grid.innerHTML = "";

    list.forEach((p) => {
      const li = document.createElement("li");
      li.innerHTML =
        '<article class="product-card" aria-labelledby="p-name-' + p.id + '">' +
          '<img src="' + p.img + '" alt="' + p.alt + '" width="320" height="240">' +
          '<div class="product-body">' +
            '<h2 id="p-name-' + p.id + '">' + p.name + '</h2>' +
            '<p class="product-category">' + p.category + '</p>' +
            '<p class="product-price">' + fmt.format(p.price) + '</p>' +
            '<p class="stock ' + (p.inStock ? "in" : "out") + '">' + (p.inStock ? "In stock" : "Out of stock") + '</p>' +
            '<button type="button" class="primary" data-id="' + p.id + '"' + (p.inStock ? "" : " disabled") + '>' +
              (p.inStock ? "Add to cart" : "Unavailable") +
              '<span class="visually-hidden">: ' + p.name + '</span>' +
            '</button>' +
          '</div>' +
        '</article>';
      grid.appendChild(li);
    });

    status.textContent = list.length === 0
      ? "No products match your search and filters."
      : "Showing " + list.length + " of " + products.length + " products.";
  }

  searchForm.addEventListener("submit", (e) => { e.preventDefault(); renderProducts(); });
  searchInput.addEventListener("input", debounce(renderProducts, 300));
  filterForm.addEventListener("change", renderProducts);
  maxPrice.addEventListener("input", () => {
    maxPriceOutput.textContent = fmt.format(Number(maxPrice.value)).replace(".00", "");
    maxPrice.setAttribute("aria-valuetext", maxPriceOutput.textContent);
  });
  maxPrice.addEventListener("change", renderProducts);
  filterForm.addEventListener("reset", () => {
    setTimeout(() => {
      maxPriceOutput.textContent = "$100";
      maxPrice.setAttribute("aria-valuetext", "$100");
      renderProducts();
    }, 0);
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    const p = products.find((x) => x.id === Number(btn.dataset.id));
    cart.set(p.id, (cart.get(p.id) || 0) + 1);
    renderCart();
    announce(p.name + " added to cart. Cart has " + totalQty() + " " + plural(totalQty()) + ".");
  });

  /* ---------- Cart ---------- */
  function totalQty() { let n = 0; cart.forEach((q) => (n += q)); return n; }
  function plural(n) { return n === 1 ? "item" : "items"; }

  function announce(msg) {
    announcer.textContent = "";
    setTimeout(() => { announcer.textContent = msg; }, 50);
  }

  function renderCart() {
    const n = totalQty();
    cartCount.textContent = n;
    cartLabel.textContent = "Cart, " + n + " " + plural(n);

    cartItemsEl.innerHTML = "";
    let subtotal = 0;
    cart.forEach((qty, id) => {
      const p = products.find((x) => x.id === id);
      subtotal += p.price * qty;
      const li = document.createElement("li");
      li.innerHTML =
        '<img src="' + p.img + '" alt="">' +
        '<div>' +
          '<p class="cart-item-name">' + p.name + '</p>' +
          '<p class="cart-item-price">' + fmt.format(p.price) + ' each</p>' +
          '<div class="qty" role="group" aria-label="Quantity for ' + p.name + '">' +
            '<button type="button" data-act="dec" data-id="' + id + '" aria-label="Decrease quantity of ' + p.name + '">−</button>' +
            '<span aria-live="off">' + qty + '</span>' +
            '<button type="button" data-act="inc" data-id="' + id + '" aria-label="Increase quantity of ' + p.name + '">+</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="remove" data-act="remove" data-id="' + id + '" aria-label="Remove ' + p.name + ' from cart">Remove</button>';
      cartItemsEl.appendChild(li);
    });

    cartEmpty.hidden = n > 0;
    cartItemsEl.hidden = n === 0;
    cartTotal.textContent = fmt.format(subtotal);
    checkoutBtn.disabled = n === 0;
  }

  cartItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const p = products.find((x) => x.id === id);
    const act = btn.dataset.act;
    let q = cart.get(id) || 0;

    if (act === "inc") q++;
    else if (act === "dec") q--;
    else q = 0;

    if (q <= 0) {
      cart.delete(id);
      renderCart();
      announce(p.name + " removed from cart.");
      // Move focus somewhere sensible after the row disappears
      const next = cartItemsEl.querySelector("button");
      (next || cartClose).focus();
    } else {
      cart.set(id, q);
      renderCart();
      announce(p.name + " quantity " + q + ".");
      const same = cartItemsEl.querySelector('button[data-act="' + act + '"][data-id="' + id + '"]');
      if (same) same.focus();
    }
  });

  let lastFocus = null;

  function openCart() {
    lastFocus = document.activeElement;
    cartPanel.hidden = false;
    overlay.hidden = false;
    cartButton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    cartClose.focus();
  }

  function closeCart() {
    cartPanel.hidden = true;
    overlay.hidden = true;
    cartButton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    (lastFocus || cartButton).focus();
  }

  cartButton.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);

  cartPanel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeCart(); return; }
    if (e.key !== "Tab") return;
    const focusables = Array.from(cartPanel.querySelectorAll("button:not([disabled]), [href], input, select, [tabindex]:not([tabindex='-1'])"))
      .filter((el) => el.offsetParent !== null);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  checkoutBtn.addEventListener("click", () => {
    announce("Checkout is not available in this demo.");
  });

  function debounce(fn, ms) {
    let t;
    return function () { clearTimeout(t); t = setTimeout(fn, ms); };
  }

  maxPrice.setAttribute("aria-valuetext", "$100");
  renderProducts();
  renderCart();
})();
