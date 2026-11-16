(function () {
  "use strict";

  /* ------------------------------------------------------------------
   * Product data
   * Each product has a descriptive `alt` for its image (SC 1.1.1).
   * ------------------------------------------------------------------ */
  var products = [
    { id: 1,  name: "Ceramic Coffee Mug",       category: "Kitchen",     price: 14.99, rating: 4.6, inStock: true,  color: "#2f6f8f", shape: "mug",      alt: "Matte blue ceramic coffee mug with a curved handle" },
    { id: 2,  name: "Stainless Water Bottle",   category: "Outdoors",    price: 24.50, rating: 4.8, inStock: true,  color: "#3d6b4f", shape: "bottle",   alt: "Green insulated stainless steel water bottle with a screw cap" },
    { id: 3,  name: "Wireless Headphones",      category: "Electronics", price: 89.00, rating: 4.4, inStock: true,  color: "#3a3a5c", shape: "headphones", alt: "Dark navy over-ear wireless headphones with padded ear cups" },
    { id: 4,  name: "Linen Throw Pillow",       category: "Home",        price: 32.00, rating: 4.2, inStock: false, color: "#8a6d4b", shape: "pillow",   alt: "Square tan linen throw pillow with stitched edges" },
    { id: 5,  name: "Cast Iron Skillet",        category: "Kitchen",     price: 39.95, rating: 4.9, inStock: true,  color: "#3b3b3b", shape: "skillet",  alt: "Black 10-inch cast iron skillet with a long handle" },
    { id: 6,  name: "Camping Lantern",          category: "Outdoors",    price: 29.99, rating: 4.3, inStock: true,  color: "#9a5b13", shape: "lantern",  alt: "Orange rechargeable LED camping lantern with a top carry loop" },
    { id: 7,  name: "Bluetooth Speaker",        category: "Electronics", price: 59.00, rating: 4.5, inStock: true,  color: "#7a2e3b", shape: "speaker",  alt: "Burgundy cylindrical portable Bluetooth speaker with fabric grille" },
    { id: 8,  name: "Scented Soy Candle",       category: "Home",        price: 18.00, rating: 4.7, inStock: true,  color: "#6b5a8e", shape: "candle",   alt: "Lavender soy candle in a glass jar with a lit wick" },
    { id: 9,  name: "Bamboo Cutting Board",     category: "Kitchen",     price: 22.00, rating: 4.1, inStock: false, color: "#7d6224", shape: "board",    alt: "Rectangular bamboo cutting board with a hanging hole" },
    { id: 10, name: "Trail Daypack",            category: "Outdoors",    price: 64.99, rating: 4.6, inStock: true,  color: "#2e5a73", shape: "backpack", alt: "Teal 20-liter hiking daypack with front zip pocket" },
    { id: 11, name: "USB-C Charging Cable",     category: "Electronics", price: 12.99, rating: 4.0, inStock: true,  color: "#444444", shape: "cable",    alt: "Coiled black braided USB-C charging cable" },
    { id: 12, name: "Woven Storage Basket",     category: "Home",        price: 27.50, rating: 4.4, inStock: true,  color: "#6e5434", shape: "basket",   alt: "Round hand-woven seagrass storage basket with handles" }
  ];

  /* ------------------------------------------------------------------
   * Simple generated product illustrations (SVG data URIs)
   * ------------------------------------------------------------------ */
  var shapes = {
    mug:        '<rect x="110" y="70" width="90" height="100" rx="10" fill="#fff"/><path d="M200 95h18a20 20 0 0 1 0 40h-18" stroke="#fff" stroke-width="12" fill="none"/>',
    bottle:     '<rect x="135" y="40" width="50" height="20" rx="4" fill="#fff"/><rect x="125" y="60" width="70" height="135" rx="18" fill="#fff"/>',
    headphones: '<path d="M95 150v-30a65 65 0 0 1 130 0v30" stroke="#fff" stroke-width="14" fill="none"/><rect x="80" y="135" width="35" height="55" rx="10" fill="#fff"/><rect x="205" y="135" width="35" height="55" rx="10" fill="#fff"/>',
    pillow:     '<path d="M90 70q70 -15 140 0q15 50 0 100q-70 15 -140 0q-15 -50 0 -100z" fill="#fff"/>',
    skillet:    '<circle cx="140" cy="125" r="60" fill="#fff"/><rect x="195" y="117" width="80" height="16" rx="8" fill="#fff"/>',
    lantern:    '<path d="M140 45a20 20 0 0 1 40 0" stroke="#fff" stroke-width="8" fill="none"/><rect x="120" y="55" width="80" height="20" rx="4" fill="#fff"/><rect x="128" y="75" width="64" height="95" rx="8" fill="#fff" opacity=".85"/><rect x="115" y="170" width="90" height="20" rx="4" fill="#fff"/>',
    speaker:    '<rect x="115" y="55" width="90" height="135" rx="40" fill="#fff"/><circle cx="160" cy="122" r="25" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="6"/>',
    candle:     '<path d="M160 45q12 15 0 28q-12 -13 0 -28z" fill="#fff"/><rect x="157" y="72" width="6" height="14" fill="#fff"/><rect x="115" y="86" width="90" height="100" rx="10" fill="#fff"/>',
    board:      '<rect x="85" y="70" width="150" height="105" rx="14" fill="#fff"/><circle cx="210" cy="95" r="9" fill="#000" fill-opacity=".25"/>',
    backpack:   '<path d="M135 60a25 25 0 0 1 50 0" stroke="#fff" stroke-width="8" fill="none"/><rect x="110" y="60" width="100" height="130" rx="25" fill="#fff"/><rect x="128" y="125" width="64" height="40" rx="8" fill="#000" fill-opacity=".2"/>',
    cable:      '<path d="M100 170c0-60 120-60 120-110" stroke="#fff" stroke-width="10" fill="none"/><rect x="88" y="165" width="24" height="30" rx="4" fill="#fff"/><rect x="208" y="35" width="24" height="30" rx="4" fill="#fff"/>',
    basket:     '<path d="M95 95h130l-15 90h-100z" fill="#fff"/><path d="M120 95a40 30 0 0 1 80 0" stroke="#fff" stroke-width="8" fill="none"/>'
  };

  function productImage(p) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">' +
      '<rect width="320" height="240" fill="' + p.color + '"/>' +
      (shapes[p.shape] || "") +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* ------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------ */
  var currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  function formatPrice(n) { return currency.format(n); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === "text") node.textContent = attrs[key];
        else if (key === "className") node.className = attrs[key];
        else node.setAttribute(key, attrs[key]);
      });
    }
    (children || []).forEach(function (c) {
      if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  var announcer = document.getElementById("announcer");
  function announce(message) {
    // Clear first so repeated identical messages are still announced.
    announcer.textContent = "";
    window.setTimeout(function () { announcer.textContent = message; }, 100);
  }

  /* ------------------------------------------------------------------
   * DOM references
   * ------------------------------------------------------------------ */
  var grid = document.getElementById("product-grid");
  var emptyState = document.getElementById("empty-state");
  var resultsStatus = document.getElementById("results-status");
  var searchForm = document.getElementById("search-form");
  var searchInput = document.getElementById("search-input");
  var filterForm = document.getElementById("filter-form");
  var categoryList = document.getElementById("category-list");
  var minPriceInput = document.getElementById("min-price");
  var maxPriceInput = document.getElementById("max-price");
  var priceError = document.getElementById("price-error");
  var inStockInput = document.getElementById("in-stock");
  var sortSelect = document.getElementById("sort-select");

  var cartButton = document.getElementById("cart-button");
  var cartCount = document.getElementById("cart-count");
  var cartButtonLabel = document.getElementById("cart-button-label");
  var cartDialog = document.getElementById("cart-dialog");
  var backdrop = document.getElementById("dialog-backdrop");
  var cartClose = document.getElementById("cart-close");
  var cartItemsList = document.getElementById("cart-items");
  var cartEmpty = document.getElementById("cart-empty");
  var cartTotal = document.getElementById("cart-total");
  var checkoutButton = document.getElementById("checkout-button");

  /* ------------------------------------------------------------------
   * Category filters
   * ------------------------------------------------------------------ */
  var categories = Array.from(new Set(products.map(function (p) { return p.category; }))).sort();
  categories.forEach(function (cat) {
    var id = "cat-" + cat.toLowerCase().replace(/\s+/g, "-");
    var count = products.filter(function (p) { return p.category === cat; }).length;
    var li = el("li", { className: "checkbox-item" }, [
      el("input", { type: "checkbox", id: id, name: "category", value: cat }),
      el("label", { for: id, text: cat + " (" + count + ")" })
    ]);
    categoryList.appendChild(li);
  });

  /* ------------------------------------------------------------------
   * Filtering + rendering
   * ------------------------------------------------------------------ */
  function readPrice(input) {
    var v = input.value.trim();
    if (v === "") return null;
    var n = Number(v);
    return isNaN(n) ? NaN : n;
  }

  function validatePrices() {
    var min = readPrice(minPriceInput);
    var max = readPrice(maxPriceInput);
    var message = "";
    var invalid = null;

    if (Number.isNaN(min) || (min !== null && min < 0)) {
      message = "Minimum price must be a number of 0 or more.";
      invalid = minPriceInput;
    } else if (Number.isNaN(max) || (max !== null && max < 0)) {
      message = "Maximum price must be a number of 0 or more.";
      invalid = maxPriceInput;
    } else if (min !== null && max !== null && min > max) {
      message = "Minimum price cannot be greater than maximum price.";
      invalid = maxPriceInput;
    }

    [minPriceInput, maxPriceInput].forEach(function (input) {
      if (input === invalid) {
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", "price-error");
      } else {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      }
    });

    if (message) {
      priceError.textContent = message;
      priceError.hidden = false;
      return { valid: false };
    }
    priceError.textContent = "";
    priceError.hidden = true;
    return { valid: true, min: min, max: max };
  }

  function getFilteredProducts() {
    var query = searchInput.value.trim().toLowerCase();
    var selectedCats = Array.from(
      filterForm.querySelectorAll('input[name="category"]:checked')
    ).map(function (i) { return i.value; });
    var prices = validatePrices();
    var min = prices.valid ? prices.min : null;
    var max = prices.valid ? prices.max : null;

    var list = products.filter(function (p) {
      if (query && p.name.toLowerCase().indexOf(query) === -1 &&
          p.category.toLowerCase().indexOf(query) === -1) return false;
      if (selectedCats.length && selectedCats.indexOf(p.category) === -1) return false;
      if (min !== null && p.price < min) return false;
      if (max !== null && p.price > max) return false;
      if (inStockInput.checked && !p.inStock) return false;
      return true;
    });

    switch (sortSelect.value) {
      case "price-asc":   list.sort(function (a, b) { return a.price - b.price; }); break;
      case "price-desc":  list.sort(function (a, b) { return b.price - a.price; }); break;
      case "name-asc":    list.sort(function (a, b) { return a.name.localeCompare(b.name); }); break;
      case "rating-desc": list.sort(function (a, b) { return b.rating - a.rating; }); break;
      default: break;
    }
    return list;
  }

  function renderProductCard(p) {
    var headingId = "product-" + p.id + "-name";
    var button;

    if (p.inStock) {
      // Visible label starts the accessible name (SC 2.5.3 Label in Name).
      button = el("button", { type: "button", className: "btn btn-primary btn-block", "data-id": p.id }, [
        "Add to cart",
        el("span", { className: "visually-hidden", text: ": " + p.name })
      ]);
    } else {
      button = el("button", { type: "button", className: "btn btn-primary btn-block", disabled: "" }, [
        "Out of stock",
        el("span", { className: "visually-hidden", text: ": " + p.name })
      ]);
    }

    var article = el("article", { className: "product-card", "aria-labelledby": headingId }, [
      el("img", { src: productImage(p), alt: p.alt, width: "320", height: "240", loading: "lazy" }),
      el("div", { className: "product-body" }, [
        el("p", { className: "product-category", text: p.category }),
        el("h2", { className: "product-name", id: headingId, text: p.name }),
        el("p", { className: "product-rating", text: "Rated " + p.rating.toFixed(1) + " out of 5" }),
        el("p", { className: "product-price" }, [
          el("span", { className: "visually-hidden", text: "Price: " }),
          formatPrice(p.price)
        ]),
        el("p", { className: "stock " + (p.inStock ? "in" : "out"), text: p.inStock ? "In stock" : "Out of stock" }),
        button
      ])
    ]);

    return el("li", null, [article]);
  }

  function render() {
    var list = getFilteredProducts();
    grid.innerHTML = "";
    list.forEach(function (p) { grid.appendChild(renderProductCard(p)); });

    emptyState.hidden = list.length !== 0;
    grid.hidden = list.length === 0;

    resultsStatus.textContent =
      "Showing " + list.length + " of " + products.length + " product" +
      (products.length === 1 ? "" : "s") + ".";
  }

  /* ------------------------------------------------------------------
   * Event wiring: search & filters
   * ------------------------------------------------------------------ */
  var searchTimer;
  searchInput.addEventListener("input", function () {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(render, 300);
  });
  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    window.clearTimeout(searchTimer);
    render();
  });

  filterForm.addEventListener("change", render);
  filterForm.addEventListener("submit", function (e) { e.preventDefault(); render(); });
  filterForm.addEventListener("reset", function () {
    // Wait for the browser to reset field values first.
    window.setTimeout(function () {
      searchInput.value = "";
      render();
      announce("All filters cleared.");
    }, 0);
  });

  /* ------------------------------------------------------------------
   * Cart
   * ------------------------------------------------------------------ */
  var cart = {}; // id -> quantity

  function findProduct(id) {
    return products.filter(function (p) { return p.id === id; })[0];
  }

  function cartItemCount() {
    return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
  }

  function updateCartBadge() {
    var count = cartItemCount();
    cartCount.textContent = String(count);
    cartButtonLabel.textContent = ", " + count + " item" + (count === 1 ? "" : "s");
  }

  function renderCart() {
    cartItemsList.innerHTML = "";
    var ids = Object.keys(cart);
    var total = 0;

    ids.forEach(function (idStr) {
      var id = Number(idStr);
      var p = findProduct(id);
      var qty = cart[idStr];
      total += p.price * qty;

      var li = el("li", { className: "cart-item" }, [
        el("img", { src: productImage(p), alt: "", width: "64", height: "64" }),
        el("div", null, [
          el("h3", { text: p.name }),
          el("p", { text: formatPrice(p.price) + " each" }),
          el("div", { className: "cart-item-controls" }, [
            el("div", { className: "qty-group", role: "group", "aria-label": "Quantity for " + p.name }, [
              el("button", { type: "button", className: "btn btn-icon", "data-action": "decrease", "data-id": id,
                             "aria-label": "Decrease quantity of " + p.name, text: "−" }),
              el("span", { className: "qty-value", text: String(qty) }, []),
              el("button", { type: "button", className: "btn btn-icon", "data-action": "increase", "data-id": id,
                             "aria-label": "Increase quantity of " + p.name, text: "+" })
            ]),
            el("button", { type: "button", className: "link-button", "data-action": "remove", "data-id": id }, [
              "Remove",
              el("span", { className: "visually-hidden", text: " " + p.name })
            ])
          ])
        ])
      ]);
      cartItemsList.appendChild(li);
    });

    var empty = ids.length === 0;
    cartEmpty.hidden = !empty;
    cartItemsList.hidden = empty;
    cartTotal.textContent = formatPrice(total);
    checkoutButton.disabled = empty;
    updateCartBadge();
  }

  function addToCart(id) {
    var p = findProduct(id);
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    var count = cartItemCount();
    announce(p.name + " added to cart. Cart now has " + count + " item" + (count === 1 ? "" : "s") + ".");
  }

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-id]");
    if (!btn || btn.disabled) return;
    addToCart(Number(btn.getAttribute("data-id")));
  });

  cartItemsList.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-action]");
    if (!btn) return;
    var id = Number(btn.getAttribute("data-id"));
    var p = findProduct(id);
    var action = btn.getAttribute("data-action");

    if (action === "increase") {
      cart[id] += 1;
      renderCart();
      announce("Quantity of " + p.name + " is now " + cart[id] + ".");
      focusCartControl(id, "increase");
    } else if (action === "decrease") {
      cart[id] -= 1;
      if (cart[id] <= 0) {
        delete cart[id];
        renderCart();
        announce(p.name + " removed from cart.");
        cartClose.focus();
      } else {
        renderCart();
        announce("Quantity of " + p.name + " is now " + cart[id] + ".");
        focusCartControl(id, "decrease");
      }
    } else if (action === "remove") {
      delete cart[id];
      renderCart();
      announce(p.name + " removed from cart.");
      cartClose.focus(); // keep focus inside the dialog (SC 2.4.3)
    }
  });

  function focusCartControl(id, action) {
    var target = cartItemsList.querySelector(
      'button[data-action="' + action + '"][data-id="' + id + '"]'
    );
    if (target) target.focus();
  }

  checkoutButton.addEventListener("click", function () {
    announce("Checkout is not available in this demo.");
  });

  /* ------------------------------------------------------------------
   * Cart dialog: focus management, Escape to close, background inert
   * ------------------------------------------------------------------ */
  var backgroundRegions = [
    document.querySelector(".skip-link"),
    document.querySelector(".site-header"),
    document.querySelector(".page-layout"),
    document.querySelector(".site-footer")
  ];
  var lastFocused = null;

  function setBackgroundInert(isInert) {
    backgroundRegions.forEach(function (region) {
      if (!region) return;
      if (isInert) {
        region.setAttribute("inert", "");
        region.setAttribute("aria-hidden", "true");
      } else {
        region.removeAttribute("inert");
        region.removeAttribute("aria-hidden");
      }
    });
  }

  function openCart() {
    lastFocused = document.activeElement;
    renderCart();
    cartDialog.hidden = false;
    backdrop.hidden = false;
    cartButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
    setBackgroundInert(true);
    cartClose.focus();
  }

  function closeCart() {
    cartDialog.hidden = true;
    backdrop.hidden = true;
    cartButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
    setBackgroundInert(false);
    (lastFocused && document.contains(lastFocused) ? lastFocused : cartButton).focus();
  }

  function getFocusable(container) {
    return Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (node) { return node.offsetParent !== null; });
  }

  cartButton.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  backdrop.addEventListener("click", closeCart);

  cartDialog.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeCart();
      return;
    }
    if (e.key === "Tab") {
      var focusable = getFocusable(cartDialog);
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------
   * Init
   * ------------------------------------------------------------------ */
  render();
  renderCart();
})();
