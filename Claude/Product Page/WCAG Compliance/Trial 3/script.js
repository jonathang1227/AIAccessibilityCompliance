/* =========================================================
   Evergreen Goods – Product Store Page logic
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Product image generator ----------
     Self-contained SVG illustrations so the page works offline.
     Each <img> receives meaningful alt text (WCAG 1.1.1). */
  function productImage(bg, fg, shape) {
    var shapes = {
      mug: '<rect x="110" y="70" width="120" height="140" rx="12" fill="' + fg + '"/><path d="M230 100 h30 a25 25 0 0 1 0 60 h-30" fill="none" stroke="' + fg + '" stroke-width="16"/>',
      shirt: '<path d="M120 60 L160 50 Q200 80 240 50 L280 60 L320 110 L280 130 L280 240 L120 240 L120 130 L80 110 Z" fill="' + fg + '"/>',
      bottle: '<rect x="175" y="40" width="50" height="30" rx="6" fill="' + fg + '"/><rect x="150" y="70" width="100" height="180" rx="24" fill="' + fg + '"/>',
      lamp: '<path d="M140 60 H260 L290 150 H110 Z" fill="' + fg + '"/><rect x="192" y="150" width="16" height="80" fill="' + fg + '"/><rect x="140" y="230" width="120" height="16" rx="6" fill="' + fg + '"/>',
      backpack: '<rect x="120" y="70" width="160" height="180" rx="30" fill="' + fg + '"/><path d="M160 70 a40 40 0 0 1 80 0" fill="none" stroke="' + fg + '" stroke-width="14"/><rect x="150" y="160" width="100" height="60" rx="10" fill="' + bg + '" opacity="0.5"/>',
      plant: '<path d="M150 170 H250 L235 250 H165 Z" fill="' + fg + '"/><path d="M200 170 C150 120 140 80 170 60 C200 90 200 130 200 170 C200 130 210 90 240 70 C260 110 240 150 200 170" fill="' + fg + '"/>',
      headphones: '<path d="M110 180 V150 a90 90 0 0 1 180 0 V180" fill="none" stroke="' + fg + '" stroke-width="16"/><rect x="95" y="170" width="45" height="70" rx="12" fill="' + fg + '"/><rect x="260" y="170" width="45" height="70" rx="12" fill="' + fg + '"/>',
      notebook: '<rect x="130" y="50" width="140" height="200" rx="8" fill="' + fg + '"/><rect x="145" y="50" width="10" height="200" fill="' + bg + '" opacity="0.5"/>',
      candle: '<rect x="160" y="110" width="80" height="140" rx="8" fill="' + fg + '"/><path d="M200 60 C215 80 215 95 200 105 C185 95 185 80 200 60 Z" fill="' + fg + '"/>',
      shoe: '<path d="M80 200 L100 130 L170 140 L220 180 L310 195 Q330 200 325 230 H80 Z" fill="' + fg + '"/>',
      watch: '<rect x="175" y="40" width="50" height="220" rx="12" fill="' + fg + '" opacity="0.7"/><circle cx="200" cy="150" r="60" fill="' + fg + '"/><circle cx="200" cy="150" r="45" fill="' + bg + '"/><path d="M200 150 V120 M200 150 H222" stroke="' + fg + '" stroke-width="6" stroke-linecap="round"/>',
      blanket: '<rect x="90" y="80" width="220" height="150" rx="16" fill="' + fg + '"/><path d="M90 120 H310 M90 160 H310 M90 200 H310" stroke="' + bg + '" stroke-width="8" opacity="0.6"/>'
    };
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
      '<rect width="400" height="300" fill="' + bg + '"/>' +
      (shapes[shape] || "") +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* ---------- Product data ---------- */
  var products = [
    { id: 1,  name: "Stoneware Coffee Mug",     category: "Kitchen",     price: 18.00,  inStock: true,  shape: "mug",        bg: "#e8efe6", fg: "#2f5d3a", alt: "Dark green stoneware coffee mug with a curved handle" },
    { id: 2,  name: "Organic Cotton T-Shirt",   category: "Apparel",     price: 29.00,  inStock: true,  shape: "shirt",      bg: "#e6ecf3", fg: "#2b4a75", alt: "Navy blue short-sleeve crew-neck t-shirt" },
    { id: 3,  name: "Insulated Water Bottle",   category: "Outdoors",    price: 34.50,  inStock: true,  shape: "bottle",     bg: "#f3ece4", fg: "#8a4b14", alt: "Copper-colored insulated water bottle with screw cap" },
    { id: 4,  name: "Ceramic Table Lamp",       category: "Home Decor",  price: 79.99,  inStock: false, shape: "lamp",       bg: "#f4f0e3", fg: "#6b5a1e", alt: "Table lamp with a tapered ochre shade and slim stand" },
    { id: 5,  name: "Canvas Daypack",           category: "Outdoors",    price: 64.00,  inStock: true,  shape: "backpack",   bg: "#e9eee4", fg: "#4b5e2a", alt: "Olive canvas backpack with top handle and front pocket" },
    { id: 6,  name: "Potted Snake Plant",       category: "Home Decor",  price: 42.00,  inStock: true,  shape: "plant",      bg: "#e4f0ea", fg: "#1f6145", alt: "Snake plant with upright leaves in a green pot" },
    { id: 7,  name: "Wireless Headphones",      category: "Electronics", price: 129.00, inStock: true,  shape: "headphones", bg: "#e7e7ee", fg: "#2e2e4f", alt: "Over-ear wireless headphones in dark charcoal" },
    { id: 8,  name: "Linen Notebook",           category: "Stationery",  price: 14.25,  inStock: true,  shape: "notebook",   bg: "#f2e8ea", fg: "#7a2e3e", alt: "Burgundy linen-bound notebook with a lighter spine" },
    { id: 9,  name: "Soy Wax Candle",           category: "Home Decor",  price: 22.00,  inStock: false, shape: "candle",     bg: "#f5efe6", fg: "#7a5230", alt: "Tall brown soy wax pillar candle with a lit flame" },
    { id: 10, name: "Trail Running Shoes",      category: "Apparel",     price: 112.00, inStock: true,  shape: "shoe",       bg: "#ece6f0", fg: "#4d2f68", alt: "Purple low-top trail running shoe, side view" },
    { id: 11, name: "Minimalist Watch",         category: "Electronics", price: 149.00, inStock: true,  shape: "watch",      bg: "#e6eef0", fg: "#21505c", alt: "Teal round-faced analog watch with matching strap" },
    { id: 12, name: "Wool Throw Blanket",       category: "Home Decor",  price: 89.00,  inStock: true,  shape: "blanket",    bg: "#f3e9e4", fg: "#7d3b22", alt: "Rust-colored striped wool throw blanket, folded" }
  ];

  products.forEach(function (p) {
    p.image = productImage(p.bg, p.fg, p.shape);
  });

  /* ---------- State ---------- */
  var cart = {}; // id -> quantity
  var lastFocusedBeforeDialog = null;

  /* ---------- Element references ---------- */
  var grid = document.getElementById("product-grid");
  var status = document.getElementById("results-status");
  var searchForm = document.getElementById("search-form");
  var searchInput = document.getElementById("search-input");
  var filterForm = document.getElementById("filter-form");
  var categoryList = document.getElementById("category-list");
  var minPrice = document.getElementById("min-price");
  var maxPrice = document.getElementById("max-price");
  var priceError = document.getElementById("price-error");
  var inStock = document.getElementById("in-stock");
  var sortSelect = document.getElementById("sort-select");
  var productHeading = document.getElementById("product-heading");

  var cartButton = document.getElementById("cart-button");
  var cartCount = document.getElementById("cart-count");
  var cartButtonLabel = document.getElementById("cart-button-label");
  var cartDialog = document.getElementById("cart-dialog");
  var backdrop = document.getElementById("dialog-backdrop");
  var cartClose = document.getElementById("cart-close");
  var cartItemsEl = document.getElementById("cart-items");
  var cartEmpty = document.getElementById("cart-empty");
  var cartTotal = document.getElementById("cart-total");
  var checkoutButton = document.getElementById("checkout-button");
  var announcer = document.getElementById("cart-announcer");
  var dialogAnnouncer = document.getElementById("dialog-announcer");

  var currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

  /* ---------- Helpers ---------- */
  function announce(message) {
    // Use the in-dialog region while the modal is open, since content
    // outside an aria-modal dialog may be hidden from assistive tech.
    var region = cartDialog.hidden ? announcer : dialogAnnouncer;
    // Clear then set so repeated identical messages are still announced.
    announcer.textContent = "";
    dialogAnnouncer.textContent = "";
    window.setTimeout(function () {
      region.textContent = message;
    }, 50);
  }

  function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) return products[i];
    }
    return null;
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments;
      window.clearTimeout(t);
      t = window.setTimeout(function () { fn.apply(null, args); }, wait);
    };
  }

  /* ---------- Build category filters ---------- */
  function buildCategories() {
    var categories = [];
    products.forEach(function (p) {
      if (categories.indexOf(p.category) === -1) categories.push(p.category);
    });
    categories.sort();

    categories.forEach(function (cat, index) {
      var id = "cat-" + index;
      var count = products.filter(function (p) { return p.category === cat; }).length;
      var li = document.createElement("li");
      li.className = "checkbox";
      li.innerHTML =
        '<input type="checkbox" id="' + id + '" name="category" value="' + cat + '">' +
        '<label for="' + id + '">' + cat + ' <span class="visually-hidden">(' + count + ' products)</span><span aria-hidden="true">(' + count + ')</span></label>';
      categoryList.appendChild(li);
    });
  }

  /* ---------- Filtering ---------- */
  function getSelectedCategories() {
    var boxes = categoryList.querySelectorAll('input[name="category"]:checked');
    return Array.prototype.map.call(boxes, function (b) { return b.value; });
  }

  function validatePrices() {
    var min = minPrice.value === "" ? null : Number(minPrice.value);
    var max = maxPrice.value === "" ? null : Number(maxPrice.value);
    var message = "";

    minPrice.removeAttribute("aria-invalid");
    maxPrice.removeAttribute("aria-invalid");

    if (min !== null && (isNaN(min) || min < 0)) {
      message = "Minimum price must be 0 or greater.";
      minPrice.setAttribute("aria-invalid", "true");
    } else if (max !== null && (isNaN(max) || max < 0)) {
      message = "Maximum price must be 0 or greater.";
      maxPrice.setAttribute("aria-invalid", "true");
    } else if (min !== null && max !== null && min > max) {
      message = "Minimum price cannot be greater than maximum price.";
      minPrice.setAttribute("aria-invalid", "true");
      maxPrice.setAttribute("aria-invalid", "true");
    }

    // WCAG 3.3.1 Error Identification
    if (message) {
      priceError.textContent = message;
      priceError.hidden = false;
      return null;
    }
    priceError.textContent = "";
    priceError.hidden = true;
    return { min: min, max: max };
  }

  function getFilteredProducts() {
    var query = searchInput.value.trim().toLowerCase();
    var cats = getSelectedCategories();
    var prices = validatePrices() || { min: null, max: null };
    var onlyInStock = inStock.checked;

    var list = products.filter(function (p) {
      if (query && (p.name + " " + p.category).toLowerCase().indexOf(query) === -1) return false;
      if (cats.length && cats.indexOf(p.category) === -1) return false;
      if (prices.min !== null && p.price < prices.min) return false;
      if (prices.max !== null && p.price > prices.max) return false;
      if (onlyInStock && !p.inStock) return false;
      return true;
    });

    switch (sortSelect.value) {
      case "price-asc":  list.sort(function (a, b) { return a.price - b.price; }); break;
      case "price-desc": list.sort(function (a, b) { return b.price - a.price; }); break;
      case "name-asc":   list.sort(function (a, b) { return a.name.localeCompare(b.name); }); break;
      default:           list.sort(function (a, b) { return a.id - b.id; });
    }
    return list;
  }

  /* ---------- Render products ---------- */
  function renderProducts() {
    var list = getFilteredProducts();
    grid.innerHTML = "";

    if (!list.length) {
      var li = document.createElement("li");
      li.className = "no-results";
      li.innerHTML = "<p><strong>No products match your search or filters.</strong></p><p>Try a different search term or clear your filters.</p>";
      grid.appendChild(li);
    }

    list.forEach(function (p) {
      var li = document.createElement("li");
      var headingId = "product-name-" + p.id;
      var qty = cart[p.id] || 0;

      li.innerHTML =
        '<article class="product-card" aria-labelledby="' + headingId + '">' +
          '<img src="' + p.image + '" alt="' + p.alt + '" width="400" height="300">' +
          '<div class="product-info">' +
            '<p class="product-category">' + p.category + '</p>' +
            '<h3 class="product-name" id="' + headingId + '">' + p.name + '</h3>' +
            '<p class="product-price"><span class="visually-hidden">Price: </span>' + currency.format(p.price) + '</p>' +
            '<p class="product-stock' + (p.inStock ? "" : " out") + '">' + (p.inStock ? "In stock" : "Out of stock") + '</p>' +
            '<button type="button" class="btn btn-primary add-to-cart" data-id="' + p.id + '"' +
              (p.inStock ? "" : " disabled") + '>' +
              (p.inStock ? "Add to cart" : "Unavailable") +
              '<span class="visually-hidden">: ' + p.name + '</span>' +
              (qty ? ' <span class="in-cart-note">(' + qty + ' in cart)</span>' : "") +
            '</button>' +
          '</div>' +
        '</article>';
      grid.appendChild(li);
    });

    var total = products.length;
    status.textContent = list.length === total
      ? "Showing all " + total + " products."
      : "Showing " + list.length + " of " + total + " products.";
  }

  /* ---------- Cart ---------- */
  function cartItemCount() {
    var n = 0;
    Object.keys(cart).forEach(function (id) { n += cart[id]; });
    return n;
  }

  function updateCartBadge() {
    var count = cartItemCount();
    cartCount.textContent = count;
    cartButtonLabel.textContent = "Shopping cart, " + count + (count === 1 ? " item" : " items");
  }

  function renderCart() {
    cartItemsEl.innerHTML = "";
    var ids = Object.keys(cart);
    var total = 0;

    cartEmpty.hidden = ids.length > 0;
    checkoutButton.disabled = ids.length === 0;

    ids.forEach(function (idStr) {
      var p = findProduct(Number(idStr));
      var qty = cart[idStr];
      total += p.price * qty;

      var li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML =
        '<img src="' + p.image + '" alt="" width="64" height="64">' +
        '<div>' +
          '<p class="cart-item-name">' + p.name + '</p>' +
          '<p class="cart-item-price">' + currency.format(p.price) + ' each</p>' +
          '<div class="cart-item-controls" role="group" aria-label="Quantity for ' + p.name + '">' +
            '<button type="button" class="btn qty-btn" data-action="decrease" data-id="' + p.id + '" aria-label="Decrease quantity of ' + p.name + '">&minus;</button>' +
            '<span class="qty-value"><span class="visually-hidden">Quantity: </span>' + qty + '</span>' +
            '<button type="button" class="btn qty-btn" data-action="increase" data-id="' + p.id + '" aria-label="Increase quantity of ' + p.name + '">+</button>' +
            '<button type="button" class="btn remove-btn" data-action="remove" data-id="' + p.id + '">Remove<span class="visually-hidden"> ' + p.name + ' from cart</span></button>' +
          '</div>' +
        '</div>';
      cartItemsEl.appendChild(li);
    });

    cartTotal.textContent = currency.format(total);
    updateCartBadge();
  }

  function addToCart(id) {
    var p = findProduct(id);
    if (!p || !p.inStock) return;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();

    // Update only the button label so focus remains on the button (WCAG 3.2.2 / 2.4.3)
    var btn = grid.querySelector('.add-to-cart[data-id="' + id + '"]');
    if (btn) {
      btn.innerHTML = 'Add to cart<span class="visually-hidden">: ' + p.name + '</span> <span class="in-cart-note">(' + cart[id] + ' in cart)</span>';
    }

    var count = cartItemCount();
    announce(p.name + " added to cart. Cart now has " + count + (count === 1 ? " item." : " items."));
  }

  function changeQuantity(id, action) {
    var p = findProduct(id);
    if (!p || !cart[id]) return;

    if (action === "increase") {
      cart[id] += 1;
      announce(p.name + " quantity increased to " + cart[id] + ".");
    } else if (action === "decrease") {
      cart[id] -= 1;
      if (cart[id] <= 0) {
        delete cart[id];
        announce(p.name + " removed from cart.");
      } else {
        announce(p.name + " quantity decreased to " + cart[id] + ".");
      }
    } else if (action === "remove") {
      delete cart[id];
      announce(p.name + " removed from cart.");
    }

    renderCart();
    renderProducts();

    // Restore a sensible focus position after DOM re-render (WCAG 2.4.3 Focus Order)
    var sameBtn = cartItemsEl.querySelector('[data-action="' + action + '"][data-id="' + id + '"]');
    if (sameBtn) {
      sameBtn.focus();
    } else {
      var firstControl = cartItemsEl.querySelector("button");
      (firstControl || cartClose).focus();
    }
  }

  /* ---------- Dialog handling ---------- */
  function getFocusable(container) {
    return Array.prototype.filter.call(
      container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (el) { return !el.disabled && !el.hidden && el.offsetParent !== null; }
    );
  }

  function openCart() {
    lastFocusedBeforeDialog = document.activeElement;
    renderCart();
    cartDialog.hidden = false;
    backdrop.hidden = false;
    cartButton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    cartClose.focus();
    document.addEventListener("keydown", handleDialogKeydown);
  }

  function closeCart() {
    cartDialog.hidden = true;
    backdrop.hidden = true;
    cartButton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", handleDialogKeydown);
    (lastFocusedBeforeDialog && document.contains(lastFocusedBeforeDialog) ? lastFocusedBeforeDialog : cartButton).focus();
  }

  function handleDialogKeydown(e) {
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
  }

  /* ---------- Event listeners ---------- */
  var debouncedRender = debounce(renderProducts, 300);

  searchInput.addEventListener("input", debouncedRender);

  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    renderProducts();
    productHeading.focus(); // move user to results on explicit submit
  });

  filterForm.addEventListener("change", renderProducts);
  minPrice.addEventListener("input", debouncedRender);
  maxPrice.addEventListener("input", debouncedRender);

  filterForm.addEventListener("submit", function (e) { e.preventDefault(); });

  filterForm.addEventListener("reset", function () {
    // Wait for the browser to reset field values, then re-render.
    window.setTimeout(function () {
      searchInput.value = "";
      renderProducts();
      announce("All filters cleared.");
    }, 0);
  });

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".add-to-cart");
    if (btn && !btn.disabled) {
      addToCart(Number(btn.getAttribute("data-id")));
    }
  });

  cartItemsEl.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (btn) {
      changeQuantity(Number(btn.getAttribute("data-id")), btn.getAttribute("data-action"));
    }
  });

  cartButton.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  backdrop.addEventListener("click", closeCart);

  checkoutButton.addEventListener("click", function () {
    announce("Checkout is not available in this demo.");
  });

  /* ---------- Init ---------- */
  buildCategories();
  renderProducts();
  renderCart();
})();
