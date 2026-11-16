const products = [
  { id: 1,  name: "Wireless Headphones", category: "Electronics", price: 129.99, rating: 4.6, inStock: true,  img: "https://picsum.photos/seed/headphones/400/300" },
  { id: 2,  name: "Smart Watch",         category: "Electronics", price: 199.00, rating: 4.3, inStock: true,  img: "https://picsum.photos/seed/watch/400/300" },
  { id: 3,  name: "Bluetooth Speaker",   category: "Electronics", price: 59.99,  rating: 4.1, inStock: false, img: "https://picsum.photos/seed/speaker/400/300" },
  { id: 4,  name: "Denim Jacket",        category: "Clothing",    price: 79.50,  rating: 4.4, inStock: true,  img: "https://picsum.photos/seed/jacket/400/300" },
  { id: 5,  name: "Running Sneakers",    category: "Clothing",    price: 110.00, rating: 4.7, inStock: true,  img: "https://picsum.photos/seed/sneakers/400/300" },
  { id: 6,  name: "Cotton T-Shirt",      category: "Clothing",    price: 19.99,  rating: 3.9, inStock: true,  img: "https://picsum.photos/seed/tshirt/400/300" },
  { id: 7,  name: "Ceramic Coffee Mug",  category: "Home",        price: 14.99,  rating: 4.5, inStock: true,  img: "https://picsum.photos/seed/mug/400/300" },
  { id: 8,  name: "Table Lamp",          category: "Home",        price: 45.00,  rating: 4.0, inStock: true,  img: "https://picsum.photos/seed/lamp/400/300" },
  { id: 9,  name: "Throw Blanket",       category: "Home",        price: 39.99,  rating: 4.8, inStock: false, img: "https://picsum.photos/seed/blanket/400/300" },
  { id: 10, name: "Leather Backpack",    category: "Accessories", price: 149.00, rating: 4.6, inStock: true,  img: "https://picsum.photos/seed/backpack/400/300" },
  { id: 11, name: "Sunglasses",          category: "Accessories", price: 89.00,  rating: 4.2, inStock: true,  img: "https://picsum.photos/seed/sunglasses/400/300" },
  { id: 12, name: "Canvas Tote Bag",     category: "Accessories", price: 24.00,  rating: 3.7, inStock: true,  img: "https://picsum.photos/seed/tote/400/300" },
  { id: 13, name: "Yoga Mat",            category: "Sports",      price: 35.00,  rating: 4.4, inStock: true,  img: "https://picsum.photos/seed/yoga/400/300" },
  { id: 14, name: "Dumbbell Set",        category: "Sports",      price: 249.99, rating: 4.5, inStock: true,  img: "https://picsum.photos/seed/dumbbell/400/300" },
  { id: 15, name: "Water Bottle",        category: "Sports",      price: 22.50,  rating: 4.1, inStock: true,  img: "https://picsum.photos/seed/bottle/400/300" },
  { id: 16, name: "4K Monitor",          category: "Electronics", price: 429.00, rating: 4.7, inStock: true,  img: "https://picsum.photos/seed/monitor/400/300" }
];

let cart = JSON.parse(localStorage.getItem("cart") || "[]");

// Elements
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("search");
const categoryFilters = document.getElementById("categoryFilters");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const ratingFilter = document.getElementById("ratingFilter");
const sortBy = document.getElementById("sortBy");
const inStockOnly = document.getElementById("inStockOnly");
const clearFilters = document.getElementById("clearFilters");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const cartCount = document.getElementById("cartCount");
const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

// Build category checkboxes
const categories = [...new Set(products.map(p => p.category))];
categories.forEach(cat => {
  const label = document.createElement("label");
  label.className = "checkbox";
  label.innerHTML = `<input type="checkbox" value="${cat}"> ${cat}`;
  categoryFilters.appendChild(label);
});

function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function getFiltered() {
  const term = searchInput.value.trim().toLowerCase();
  const selectedCats = [...categoryFilters.querySelectorAll("input:checked")].map(i => i.value);
  const maxPrice = Number(priceRange.value);
  const minRating = Number(ratingFilter.value);

  let list = products.filter(p =>
    (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)) &&
    (selectedCats.length === 0 || selectedCats.includes(p.category)) &&
    p.price <= maxPrice &&
    p.rating >= minRating &&
    (!inStockOnly.checked || p.inStock)
  );

  switch (sortBy.value) {
    case "price-asc":  list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "rating":     list.sort((a, b) => b.rating - a.rating); break;
    case "name":       list.sort((a, b) => a.name.localeCompare(b.name)); break;
  }
  return list;
}

function renderProducts() {
  const list = getFiltered();
  grid.innerHTML = "";

  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}">
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">${stars(p.rating)} <span>(${p.rating})</span></div>
        ${p.inStock ? "" : `<div class="out-of-stock">Out of stock</div>`}
        <div class="product-bottom">
          <div class="product-price">$${p.price.toFixed(2)}</div>
          <button class="add-btn" data-id="${p.id}" ${p.inStock ? "" : "disabled"}>Add to Cart</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  resultCount.textContent = `Showing ${list.length} of ${products.length} products`;
  emptyState.style.display = list.length ? "none" : "block";
}

// Cart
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

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCount.textContent = count;

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="empty-cart">Your cart is empty.</div>`;
    cartTotal.textContent = "$0.00";
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map(i => {
    const p = products.find(pr => pr.id === i.id);
    total += p.price * i.qty;
    return `
      <div class="cart-item">
        <img src="${p.img}">
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">$${p.price.toFixed(2)}</div>
          <div class="qty">
            <button data-action="dec" data-id="${p.id}">−</button>
            <span>${i.qty}</span>
            <button data-action="inc" data-id="${p.id}">+</button>
            <span class="remove" data-action="remove" data-id="${p.id}">Remove</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");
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
priceRange.addEventListener("input", () => {
  priceValue.textContent = priceRange.value;
  renderProducts();
});
ratingFilter.addEventListener("change", renderProducts);
sortBy.addEventListener("change", renderProducts);
inStockOnly.addEventListener("change", renderProducts);

clearFilters.addEventListener("click", () => {
  searchInput.value = "";
  categoryFilters.querySelectorAll("input").forEach(i => (i.checked = false));
  priceRange.value = 500;
  priceValue.textContent = 500;
  ratingFilter.value = "0";
  sortBy.value = "featured";
  inStockOnly.checked = false;
  renderProducts();
});

grid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) addToCart(Number(btn.dataset.id));
});

cartItems.addEventListener("click", e => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const id = Number(el.dataset.id);
  if (el.dataset.action === "inc") changeQty(id, 1);
  if (el.dataset.action === "dec") changeQty(id, -1);
  if (el.dataset.action === "remove") removeItem(id);
});

cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);

document.querySelector(".checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }
  showToast("Proceeding to checkout...");
});

// Init
renderProducts();
renderCart();
