(function () {
  'use strict';

  // ---------- Product data ----------
  // Images are generated SVGs so the page works offline. Each has descriptive alt text.
  function makeImage(bg, fg, shape) {
    const shapes = {
      shirt: '<path d="M110 60l30-20h40l30 20 30 30-25 20-15-12v102H120V98l-15 12-25-20z" fill="' + fg + '"/>',
      mug: '<rect x="110" y="70" width="80" height="100" rx="8" fill="' + fg + '"/><path d="M190 90h20a20 20 0 0 1 0 40h-20" stroke="' + fg + '" stroke-width="10" fill="none"/>',
      headphones: '<path d="M100 150v-30a60 60 0 0 1 120 0v30" stroke="' + fg + '" stroke-width="12" fill="none"/><rect x="88" y="135" width="30" height="50" rx="8" fill="' + fg + '"/><rect x="202" y="135" width="30" height="50" rx="8" fill="' + fg + '"/>',
      tent: '<path d="M160 50l80 130H80z" fill="' + fg + '"/><path d="M160 110l25 70h-50z" fill="' + bg + '"/>',
      lamp: '<path d="M125 60h70l20 60h-110z" fill="' + fg + '"/><rect x="155" y="120" width="10" height="50" fill="' + fg + '"/><rect x="125" y="170" width="70" height="12" rx="4" fill="' + fg + '"/>',
      bottle: '<rect x="140" y="45" width="40" height="20" rx="4" fill="' + fg + '"/><rect x="125" y="65" width="70" height="125" rx="16" fill="' + fg + '"/>',
      watch: '<rect x="145" y="40" width="30" height="150" rx="6" fill="' + fg + '"/><circle cx="160" cy="115" r="38" fill="' + fg + '"/><circle cx="160" cy="115" r="28" fill="' + bg + '"/>',
      hoodie: '<path d="M115 70q45-40 90 0l35 35-22 22-13-12v95H115v-95l-13 12-22-22z" fill="' + fg + '"/>',
      pillow: '<rect x="90" y="70" width="140" height="100" rx="24" fill="' + fg + '"/>',
      speaker: '<rect x="120" y="45" width="80" height="140" rx="12" fill="' + fg + '"/><circle cx="160" cy="135" r="28" fill="' + bg + '"/><circle cx="160" cy="80" r="12" fill="' + bg + '"/>',
      backpack: '<rect x="110" y="65" width="100" height="125" rx="20" fill="' + fg + '"/><path d="M135 65v-15a25 25 0 0 1 50 0v15" stroke="' + fg + '" stroke-width="10" fill="none"/><rect x="130" y="125" width="60" height="40" rx="6" fill="' + bg + '"/>',
      socks: '<path d="M130 40h40v100l30 20a20 20 0 0 1-20 35l-50-25z" fill="' + fg + '"/>'
    };
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">' +
      '<rect width="320" height="240" fill="' + bg + '"/>' + shapes[shape] + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const products = [
    { id: 1,  name: 'Classic Cotton T-Shirt', category: 'Apparel',     price: 19.99,  inStock: true,  img: makeImage('#dce9f7', '#0b5cad', 'shirt'),      alt: 'Navy blue short-sleeve cotton t-shirt' },
    { id: 2,  name: 'Ceramic Coffee Mug',     category: 'Home',        price: 14.50,  inStock: true,  img: makeImage('#f7ead9', '#8a4b0f', 'mug'),        alt: 'Brown ceramic coffee mug with handle' },
    { id: 3,  name: 'Wireless Headphones',    category: 'Electronics', price: 89.00,  inStock: true,  img: makeImage('#e4e4e4', '#222222', 'headphones'), alt: 'Black over-ear wireless headphones' },
    { id: 4,  name: 'Two-Person Tent',        category: 'Outdoors',    price: 149.00, inStock: false, img: makeImage('#e0f0e3', '#1e6b2f', 'tent'),       alt: 'Green two-person camping tent' },
    { id: 5,  name: 'Desk Lamp',              category: 'Home',        price: 34.95,  inStock: true,  img: makeImage('#fdf5d6', '#6b5a00', 'lamp'),       alt: 'Olive desk lamp with cone shade' },
    { id: 6,  name: 'Insulated Water Bottle', category: 'Outdoors',    price: 24.00,  inStock: true,  img: makeImage('#d8f1f3', '#0f6670', 'bottle'),     alt: 'Teal stainless steel insulated water bottle' },
    { id: 7,  name: 'Smart Watch',            category: 'Electronics', price: 199.99, inStock: true,  img: makeImage('#ece3f5', '#5b2a86', 'watch'),      alt: 'Purple smart watch with round face' },
    { id: 8,  name: 'Fleece Hoodie',          category: 'Apparel',     price: 54.00,  inStock: true,  img: makeImage('#f8dcdc', '#a4161a', 'hoodie'),     alt: 'Red fleece hooded sweatshirt' },
    { id: 9,  name: 'Throw Pillow',           category: 'Home',        price: 22.00,  inStock: false, img: makeImage('#f3e6f0', '#8c2a6e', 'pillow'),     alt: 'Magenta square throw pillow' },
    { id: 10, name: 'Bluetooth Speaker',      category: 'Electronics', price: 45.00,  inStock: true,  img: makeImage('#e1e8f0', '#2f3e4e', 'speaker'),    alt: 'Slate gray portable Bluetooth speaker' },
    { id: 11, name: 'Hiking Backpack',        category: 'Outdoors',    price: 79.50,  inStock: true,  img: makeImage('#efe7dc', '#5c4326', 'backpack'),   alt: 'Brown hiking backpack with front pocket' },
    { id: 12, name: 'Wool Socks (3 Pack)',    category: 'Apparel',     price: 16.00,  inStock: true,  img: makeImage('#e6e6f7', '#2f2f8a', 'socks'),      alt: 'Indigo wool crew socks' }
  ];

  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  // ---------- Elements ----------
  const grid = document.getElementById('product-grid');
  const status = document.getElementById('results-status');
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  const filterForm = document.getElementById('filter-form');
  const sortSelect = document.getElementById('sort-select');
  const announcer = document.getElementById('announcer');

  const cartButton = document.getElementById('cart-button');
  const cartCount = document.getElementById('cart-count');
  const cartCountLabel = document.getElementById('cart-count-label');
  const cartDialog = document.getElementById('cart-dialog');
  const overlay = document.getElementById('overlay');
  const closeCart = document.getElementById('close-cart');
  const cartItemsEl = document.getElementById('cart-items');
  const cartEmpty = document.getElementById('cart-empty');
  const cartTotal = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');

  const backgroundRegions = [
    document.querySelector('.site-header'),
    document.querySelector('.layout'),
    document.querySelector('.site-footer'),
    document.querySelector('.skip-link')
  ];

  const cart = new Map(); // id -> quantity

  // ---------- Helpers ----------
  function announce(message) {
    // Clear first so repeated identical messages are still read.
    announcer.textContent = '';
    window.setTimeout(function () { announcer.textContent = message; }, 50);
  }

  function getFilters() {
    const data = new FormData(filterForm);
    const [min, max] = (data.get('price') || 'all') === 'all'
      ? [0, Infinity]
      : data.get('price').split('-').map(Number);
    return {
      query: searchInput.value.trim().toLowerCase(),
      categories: data.getAll('category'),
      min: min,
      max: max,
      inStockOnly: data.get('instock') !== null
    };
  }

  function sortProducts(list) {
    const sorted = list.slice();
    switch (sortSelect.value) {
      case 'price-asc':  sorted.sort(function (a, b) { return a.price - b.price; }); break;
      case 'price-desc': sorted.sort(function (a, b) { return b.price - a.price; }); break;
      case 'name':       sorted.sort(function (a, b) { return a.name.localeCompare(b.name); }); break;
      default: break;
    }
    return sorted;
  }

  // ---------- Rendering ----------
  function renderProducts() {
    const f = getFilters();
    const visible = sortProducts(products.filter(function (p) {
      if (f.query && !(p.name.toLowerCase().includes(f.query) || p.category.toLowerCase().includes(f.query))) return false;
      if (f.categories.length && !f.categories.includes(p.category)) return false;
      if (p.price < f.min || p.price >= f.max) return false;
      if (f.inStockOnly && !p.inStock) return false;
      return true;
    }));

    grid.innerHTML = '';

    if (visible.length === 0) {
      const li = document.createElement('li');
      li.className = 'no-results';
      li.textContent = 'No products match your search and filters. Try clearing some filters.';
      grid.appendChild(li);
    }

    visible.forEach(function (p) {
      const li = document.createElement('li');
      li.className = 'product-card';
      const headingId = 'product-' + p.id + '-name';
      li.innerHTML =
        '<article aria-labelledby="' + headingId + '" style="display:contents">' +
          '<img src="' + p.img + '" alt="' + p.alt + '" width="320" height="240">' +
          '<div class="product-body">' +
            '<h3 id="' + headingId + '">' + p.name + '</h3>' +
            '<p class="product-category">' + p.category + '</p>' +
            '<p class="product-price"><span class="visually-hidden">Price: </span>' + currency.format(p.price) + '</p>' +
            '<p class="stock ' + (p.inStock ? 'in' : 'out') + '">' + (p.inStock ? 'In stock' : 'Out of stock') + '</p>' +
            '<button type="button" class="btn btn-primary" data-id="' + p.id + '"' + (p.inStock ? '' : ' disabled') + '>' +
              (p.inStock ? 'Add to cart' : 'Unavailable') +
              '<span class="visually-hidden">: ' + p.name + '</span>' +
            '</button>' +
          '</div>' +
        '</article>';
      grid.appendChild(li);
    });

    status.textContent = visible.length === 1
      ? 'Showing 1 product'
      : 'Showing ' + visible.length + ' products';
  }

  function cartQuantity() {
    let n = 0;
    cart.forEach(function (q) { n += q; });
    return n;
  }

  function renderCart() {
    const count = cartQuantity();
    cartCount.textContent = String(count);
    cartCountLabel.textContent = count === 1 ? 'item' : 'items';

    cartItemsEl.innerHTML = '';
    let total = 0;

    cart.forEach(function (qty, id) {
      const p = products.find(function (x) { return x.id === id; });
      total += p.price * qty;

      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML =
        '<img src="' + p.img + '" alt="">' +
        '<div>' +
          '<h3>' + p.name + '</h3>' +
          '<p>' + currency.format(p.price) + ' each</p>' +
          '<div class="qty" role="group" aria-label="Quantity for ' + p.name + '">' +
            '<button type="button" class="icon-btn" data-action="dec" data-id="' + id + '" aria-label="Decrease quantity of ' + p.name + '">&minus;</button>' +
            '<output aria-live="polite" aria-label="Quantity">' + qty + '</output>' +
            '<button type="button" class="icon-btn" data-action="inc" data-id="' + id + '" aria-label="Increase quantity of ' + p.name + '">+</button>' +
            '<button type="button" class="remove-btn" data-action="remove" data-id="' + id + '">Remove<span class="visually-hidden"> ' + p.name + '</span></button>' +
          '</div>' +
        '</div>';
      cartItemsEl.appendChild(li);
    });

    const empty = cart.size === 0;
    cartEmpty.hidden = !empty;
    cartItemsEl.hidden = empty;
    checkoutBtn.disabled = empty;
    cartTotal.textContent = currency.format(total);
  }

  // ---------- Cart actions ----------
  function addToCart(id) {
    const p = products.find(function (x) { return x.id === id; });
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    announce(p.name + ' added to cart. Cart has ' + cartQuantity() + ' ' + (cartQuantity() === 1 ? 'item' : 'items') + '.');
  }

  function changeQty(id, delta) {
    const p = products.find(function (x) { return x.id === id; });
    const next = (cart.get(id) || 0) + delta;
    if (next <= 0) {
      removeFromCart(id);
      return;
    }
    cart.set(id, next);
    renderCart();
    const btn = cartItemsEl.querySelector('[data-action="' + (delta > 0 ? 'inc' : 'dec') + '"][data-id="' + id + '"]');
    if (btn) btn.focus();
    announce(p.name + ' quantity ' + next + '.');
  }

  function removeFromCart(id) {
    const p = products.find(function (x) { return x.id === id; });
    cart.delete(id);
    renderCart();
    // Keep focus inside the dialog after the item is removed.
    const firstControl = cartItemsEl.querySelector('button');
    (firstControl || closeCart).focus();
    announce(p.name + ' removed from cart.');
  }

  // ---------- Dialog ----------
  let lastFocused = null;

  function getFocusable() {
    return Array.prototype.filter.call(
      cartDialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (el) { return !el.disabled && !el.closest('[hidden]'); }
    );
  }

  function openCart() {
    lastFocused = document.activeElement;
    overlay.hidden = false;
    cartDialog.hidden = false;
    cartButton.setAttribute('aria-expanded', 'true');
    backgroundRegions.forEach(function (el) { if (el) el.setAttribute('inert', ''); });
    document.body.style.overflow = 'hidden';
    closeCart.focus();
  }

  function closeCartDialog() {
    overlay.hidden = true;
    cartDialog.hidden = true;
    cartButton.setAttribute('aria-expanded', 'false');
    backgroundRegions.forEach(function (el) { if (el) el.removeAttribute('inert'); });
    document.body.style.overflow = '';
    (lastFocused && document.contains(lastFocused) ? lastFocused : cartButton).focus();
  }

  cartDialog.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeCartDialog();
      return;
    }
    if (e.key === 'Tab') {
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ---------- Events ----------
  grid.addEventListener('click', function (e) {
    const btn = e.target.closest('button[data-id]');
    if (btn) addToCart(Number(btn.dataset.id));
  });

  cartItemsEl.addEventListener('click', function (e) {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (btn.dataset.action === 'inc') changeQty(id, 1);
    else if (btn.dataset.action === 'dec') changeQty(id, -1);
    else if (btn.dataset.action === 'remove') removeFromCart(id);
  });

  cartButton.addEventListener('click', openCart);
  closeCart.addEventListener('click', closeCartDialog);
  overlay.addEventListener('click', closeCartDialog);

  checkoutBtn.addEventListener('click', function () {
    announce('Checkout is not available in this demo.');
  });

  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    renderProducts();
  });
  // Live filtering while typing (results count is announced via the status region).
  searchInput.addEventListener('input', renderProducts);

  filterForm.addEventListener('change', renderProducts);
  filterForm.addEventListener('reset', function () {
    // Wait for the browser to reset the controls before re-rendering.
    window.setTimeout(function () {
      renderProducts();
      announce('Filters cleared.');
    }, 0);
  });

  sortSelect.addEventListener('change', renderProducts);

  // ---------- Init ----------
  renderProducts();
  renderCart();
})();
