const products = [
  { id: 1,  name: "Wireless Headphones", category: "Electronics", price: 129.99, rating: 4.6, inStock: true,  image: "https://picsum.photos/seed/headphones/400/300" },
  { id: 2,  name: "Smart Watch",         category: "Electronics", price: 199.99, rating: 4.3, inStock: true,  image: "https://picsum.photos/seed/watch/400/300" },
  { id: 3,  name: "Bluetooth Speaker",   category: "Electronics", price: 59.99,  rating: 4.1, inStock: false, image: "https://picsum.photos/seed/speaker/400/300" },
  { id: 4,  name: "Running Shoes",       category: "Clothing",    price: 89.99,  rating: 4.7, inStock: true,  image: "https://picsum.photos/seed/shoes/400/300" },
  { id: 5,  name: "Denim Jacket",        category: "Clothing",    price: 74.50,  rating: 4.2, inStock: true,  image: "https://picsum.photos/seed/jacket/400/300" },
  { id: 6,  name: "Cotton T-Shirt",      category: "Clothing",    price: 19.99,  rating: 3.9, inStock: true,  image: "https://picsum.photos/seed/tshirt/400/300" },
  { id: 7,  name: "Ceramic Coffee Mug",  category: "Home",        price: 14.99,  rating: 4.5, inStock: true,  image: "https://picsum.photos/seed/mug/400/300" },
  { id: 8,  name: "Desk Lamp",           category: "Home",        price: 39.99,  rating: 4.0, inStock: true,  image: "https://picsum.photos/seed/lamp/400/300" },
  { id: 9,  name: "Throw Pillow Set",    category: "Home",        price: 34.00,  rating: 3.7, inStock: false, image: "https://picsum.photos/seed/pillow/400/300" },
  { id: 10, name: "Yoga Mat",            category: "Sports",      price: 29.99,  rating: 4.4, inStock: true,  image: "https://picsum.photos/seed/yoga/400/300" },
  { id: 11, name: "Dumbbell Pair",       category: "Sports",      price: 49.99,  rating: 4.8, inStock: true,  image: "https://picsum.photos/seed/dumbbell/400/300" },
  { id: 12, name: "Water Bottle",        category: "Sports",      price: 12.99,  rating: 4.2, inStock: true,  image: "https://picsum.photos/seed/bottle/400/300" },
  { id: 13, name: "Leather Backpack",    category: "Accessories", price: 149.00, rating: 4.6, inStock: true,  image: "https://picsum.photos/seed/backpack/400/300" },
  { id: 14, name: "Sunglasses",          category: "Accessories", price: 45.00,  rating: 3.8, inStock: true,  image: "https://picsum.photos/seed/sunglasses/400/300" },
  { id: 15, name: "Mechanical Keyboard", category: "Electronics", price: 109.99, rating: 4.9, inStock: true,  image: "https://picsum.photos/seed/keyboard/400/300" },
  { id: 16, name: "Wool Beanie",         category: "Accessories", price: 16.99,  rating: 4.0, inStock: true,  image: "https://picsum.photos/seed/beanie/400/300" }
];

let cart = JSON.parse(localStorage.getItem("cart") || "[]");

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("search");
const categoryFilters = document.getElementById("categoryFilters");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const ratingFilter = document.getElementById("ratingFilter");
const sortSelect = document.getElementById("sortSelect");
const inStockOnly = document.getElementById("inStockOnly");
const resultCount = document.getElementById("resultCount");
const cartCount = document.getElementById("cartCount");
const cartIcon = document.getElementById("cartIcon");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

// Build category checkboxes
const categories = [...new Set(products.map(p => p.category))];
categories.forEach(cat => {
  const label = document.createElement("label");
  label.className = "checkbox";
  label.innerHTML = `<input type="checkbox" value="${cat}" class="cat-check"> ${cat}`;
  categoryFilters.appendChild(label);
});

function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full) + ` <span style="color:#888">(${rating})</span>`;
}

function getFilteredProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const selectedCats = [...document.querySelectorAll(".cat-check:checked")].map(c => c.value);
  const maxPrice = parseFloat(priceRange.value);
  const minRating = parseFloat(ratingFilter.value);

  let list = products.filter(p =>
    (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)) &&
    (selectedCats.length === 0 || selectedCats.includes(p.category)) &&
    p.price <= maxPrice &&
    p.rating >= minRating &&
    (!inStockOnly.checked || p.inStock)
  );

  switch (sortSelect.value) {
    case "price-asc":  list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "name":       list.sort((a, b) => a.name.localeCompare(b.name)); break;
    case "rating":     list.sort((a, b) => b.rating - a.rating); break;
  }
  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  resultCount.textContent = `Showing ${list.length} of ${products.length} products`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results">No products match your search.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <img src="${p.image}">
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <span class="product-name">${p.name}</span>
        <span class="product-rating">${stars(p.rating)}</span>
        <span class="product-price">$${p.price.toFixed(2)}</span>
        ${p.inStock ? "" : `<span class="out-of-stock">Out of stock</span>`}
        <button class="add-btn" data-id="${p.id}" ${p.inStock ? "" : "disabled"}>Add to Cart</button>
      </div>
    </div>
  `).join("");
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
  const product = products.find(p => p.id === id);
  showToast(`${product.name} added to cart`);
  cartCount.classList.remove("bump");
  void cartCount.offsetWidth;
  cartCount.classList.add("bump");
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCount.textContent = totalQty;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
    cartTotal.textContent = "$0.00";
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map(i => {
    const p = products.find(pr => pr.id === i.id);
    total += p.price * i.qty;
    return `
      <div class="cart-item">
        <img src="${p.image}">
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">$${p.price.toFixed(2)}</div>
          <div class="qty-controls">
            <button data-action="dec" data-id="${p.id}">-</button>
            <span>${i.qty}</span>
            <button data-action="inc" data-id="${p.id}">+</button>
            <span class="remove-item" data-action="remove" data-id="${p.id}">Remove</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

// Events
searchInput.addEventListener("input", renderProducts);
categoryFilters.addEventListener("change", renderProducts);
ratingFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);
inStockOnly.addEventListener("change", renderProducts);
priceRange.addEventListener("input", () => {
  priceValue.textContent = priceRange.value;
  renderProducts();
});

document.getElementById("clearFilters").addEventListener("click", () => {
  searchInput.value = "";
  document.querySelectorAll(".cat-check").forEach(c => (c.checked = false));
  priceRange.value = 500;
  priceValue.textContent = 500;
  ratingFilter.value = "0";
  sortSelect.value = "featured";
  inStockOnly.checked = false;
  renderProducts();
});

grid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) addToCart(parseInt(btn.dataset.id));
});

cartItems.addEventListener("click", e => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const id = parseInt(el.dataset.id);
  if (el.dataset.action === "inc") changeQty(id, 1);
  if (el.dataset.action === "dec") changeQty(id, -1);
  if (el.dataset.action === "remove") removeFromCart(id);
});

cartIcon.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

document.querySelector(".checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return showToast("Your cart is empty");
  showToast("Checkout is not available in this demo");
});

renderProducts();
renderCart();
