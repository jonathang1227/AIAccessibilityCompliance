const products = [
  { id: 1, name: "Wireless Headphones", price: 129.99, category: "Electronics", rating: 4.6, image: "https://picsum.photos/seed/headphones/400/300" },
  { id: 2, name: "Smart Watch", price: 199.99, category: "Electronics", rating: 4.3, image: "https://picsum.photos/seed/smartwatch/400/300" },
  { id: 3, name: "Bluetooth Speaker", price: 59.99, category: "Electronics", rating: 4.1, image: "https://picsum.photos/seed/speaker/400/300" },
  { id: 4, name: "Mechanical Keyboard", price: 89.99, category: "Electronics", rating: 4.7, image: "https://picsum.photos/seed/keyboard/400/300" },
  { id: 5, name: "Classic Denim Jacket", price: 74.5, category: "Clothing", rating: 4.4, image: "https://picsum.photos/seed/jacket/400/300" },
  { id: 6, name: "Cotton T-Shirt", price: 19.99, category: "Clothing", rating: 3.9, image: "https://picsum.photos/seed/tshirt/400/300" },
  { id: 7, name: "Running Sneakers", price: 109.0, category: "Clothing", rating: 4.5, image: "https://picsum.photos/seed/sneakers/400/300" },
  { id: 8, name: "Wool Beanie", price: 15.0, category: "Clothing", rating: 4.0, image: "https://picsum.photos/seed/beanie/400/300" },
  { id: 9, name: "Ceramic Coffee Mug", price: 12.99, category: "Home", rating: 4.8, image: "https://picsum.photos/seed/mug/400/300" },
  { id: 10, name: "Scented Candle Set", price: 24.99, category: "Home", rating: 4.2, image: "https://picsum.photos/seed/candle/400/300" },
  { id: 11, name: "Throw Blanket", price: 39.99, category: "Home", rating: 4.6, image: "https://picsum.photos/seed/blanket/400/300" },
  { id: 12, name: "Desk Lamp", price: 34.99, category: "Home", rating: 3.7, image: "https://picsum.photos/seed/lamp/400/300" },
  { id: 13, name: "Yoga Mat", price: 29.99, category: "Sports", rating: 4.4, image: "https://picsum.photos/seed/yogamat/400/300" },
  { id: 14, name: "Adjustable Dumbbells", price: 249.99, category: "Sports", rating: 4.7, image: "https://picsum.photos/seed/dumbbells/400/300" },
  { id: 15, name: "Water Bottle", price: 18.5, category: "Sports", rating: 4.3, image: "https://picsum.photos/seed/bottle/400/300" },
  { id: 16, name: "Hardcover Notebook", price: 14.99, category: "Books", rating: 4.5, image: "https://picsum.photos/seed/notebook/400/300" },
  { id: 17, name: "Mystery Novel", price: 16.99, category: "Books", rating: 4.1, image: "https://picsum.photos/seed/novel/400/300" },
  { id: 18, name: "Cookbook Collection", price: 42.0, category: "Books", rating: 4.6, image: "https://picsum.photos/seed/cookbook/400/300" },
  { id: 19, name: "4K Action Camera", price: 349.99, category: "Electronics", rating: 4.2, image: "https://picsum.photos/seed/camera/400/300" },
  { id: 20, name: "Leather Backpack", price: 149.0, category: "Clothing", rating: 4.5, image: "https://picsum.photos/seed/backpack/400/300" }
];

let cart = JSON.parse(localStorage.getItem("cart") || "[]");

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const ratingFilter = document.getElementById("ratingFilter");
const sortSelect = document.getElementById("sortSelect");
const resetBtn = document.getElementById("resetFilters");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const cartCount = document.getElementById("cartCount");
const cartIcon = document.getElementById("cartIcon");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");

// Build category checkboxes
const categories = [...new Set(products.map(p => p.category))];
categories.forEach(cat => {
  const label = document.createElement("label");
  label.innerHTML = `<input type="checkbox" value="${cat}"> ${cat}`;
  categoryFilters.appendChild(label);
});

function getSelectedCategories() {
  return [...categoryFilters.querySelectorAll("input:checked")].map(i => i.value);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - (half ? 1 : 0));
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCats = getSelectedCategories();
  const maxPrice = Number(priceRange.value);
  const minRating = Number(ratingFilter.value);

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) &&
    (selectedCats.length === 0 || selectedCats.includes(p.category)) &&
    p.price <= maxPrice &&
    p.rating >= minRating
  );

  switch (sortSelect.value) {
    case "price-asc": filtered.sort((a, b) => a.price - b.price); break;
    case "price-desc": filtered.sort((a, b) => b.price - a.price); break;
    case "rating": filtered.sort((a, b) => b.rating - a.rating); break;
    case "name": filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <img src="${p.image}">
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">${renderStars(p.rating)}<span>${p.rating}</span></div>
        <div class="product-price">$${p.price.toFixed(2)}</div>
        <button class="add-btn" data-id="${p.id}">Add to Cart</button>
      </div>
    </div>
  `).join("");

  resultCount.textContent = `Showing ${filtered.length} of ${products.length} products`;
  noResults.style.display = filtered.length ? "none" : "block";
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="cart-empty">Your cart is empty.</div>`;
  } else {
    cartItems.innerHTML = cart.map(item => {
      const p = products.find(pr => pr.id === item.id);
      return `
        <div class="cart-item">
          <img src="${p.image}">
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">$${(p.price * item.qty).toFixed(2)}</div>
            <div class="qty-controls">
              <button data-action="dec" data-id="${p.id}">-</button>
              <span>${item.qty}</span>
              <button data-action="inc" data-id="${p.id}">+</button>
            </div>
          </div>
          <span class="remove-item" data-action="remove" data-id="${p.id}">Remove</span>
        </div>
      `;
    }).join("");
  }

  const total = cart.reduce((sum, item) => {
    const p = products.find(pr => pr.id === item.id);
    return sum + p.price * item.qty;
  }, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartUI();

  cartCount.classList.remove("bump");
  void cartCount.offsetWidth;
  cartCount.classList.add("bump");

  const product = products.find(p => p.id === id);
  showToast(`${product.name} added to cart`);
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2000);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

// Events
searchInput.addEventListener("input", renderProducts);
categoryFilters.addEventListener("change", renderProducts);
priceRange.addEventListener("input", () => {
  priceValue.textContent = priceRange.value;
  renderProducts();
});
ratingFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  categoryFilters.querySelectorAll("input").forEach(i => (i.checked = false));
  priceRange.value = 500;
  priceValue.textContent = 500;
  ratingFilter.value = "0";
  sortSelect.value = "featured";
  renderProducts();
});

grid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
  btn.textContent = "Added!";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = "Add to Cart";
    btn.classList.remove("added");
  }, 1000);
});

cartItems.addEventListener("click", e => {
  const action = e.target.dataset.action;
  const id = Number(e.target.dataset.id);
  if (!action) return;

  const item = cart.find(i => i.id === id);
  if (action === "inc") item.qty++;
  if (action === "dec") item.qty--;
  if (action === "remove" || item.qty <= 0) cart = cart.filter(i => i.id !== id);

  saveCart();
  updateCartUI();
});

cartIcon.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }
  showToast("Thanks for your order!");
  cart = [];
  saveCart();
  updateCartUI();
  closeCartDrawer();
});

renderProducts();
updateCartUI();
