const products = [
  { name: "Stoneware Mug", category: "Kitchen", price: 18, photo: "0% 0%", description: "Cream speckled ceramic mug" },
  { name: "Arc Desk Lamp", category: "Home", price: 68, photo: "50% 0%", description: "Black desk lamp with an angled shade" },
  { name: "Canvas Weekender", category: "Bags", price: 82, photo: "100% 0%", description: "Olive canvas bag with handles and a shoulder strap" },
  { name: "Walnut Catchall", category: "Home", price: 36, photo: "0% 50%", description: "Rectangular walnut tray" },
  { name: "Woven Throw", category: "Home", price: 54, photo: "50% 50%", description: "Folded rust-orange blanket with fringe" },
  { name: "Ribbed Tumbler", category: "Kitchen", price: 14, photo: "100% 50%", description: "Clear drinking glass with vertical ribs" },
  { name: "Linen Notebook", category: "Stationery", price: 22, photo: "0% 100%", description: "Cream clothbound notebook" },
  { name: "Amber Candle", category: "Home", price: 28, photo: "50% 100%", description: "Lit candle in an amber glass jar" },
  { name: "Daily Tote", category: "Bags", price: 26, photo: "100% 100%", description: "Ivory canvas tote bag" },
];

const formatPrice = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const priceFilters = {
  all: () => true,
  "under-25": price => price < 25,
  "25-to-50": price => price >= 25 && price <= 50,
  "over-50": price => price > 50,
};
const search = document.querySelector("#search");
const grid = document.querySelector("#products");
const results = document.querySelector("#results");
const noResults = document.querySelector("#no-results");
const filters = document.querySelector(".filters");
const cart = new Map();
const cartDialog = document.querySelector("#cart");
const cartCount = document.querySelector("#cart-count");
const cartStatus = document.querySelector("#cart-status");
const cartItems = document.querySelector("#cart-items");
const emptyCart = document.querySelector("#empty-cart");
const subtotal = document.querySelector("#subtotal");
const cartTotal = document.querySelector("#cart-total");

function renderProducts() {
  const query = search.value.trim().toLowerCase();
  const category = filters.querySelector('[name="category"]:checked').value;
  const priceMatches = priceFilters[filters.querySelector('[name="price"]:checked').value];
  const shown = products.filter(product =>
    (category === "all" || product.category === category) &&
    priceMatches(product.price) &&
    `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query)
  );
  grid.innerHTML = shown.map(product => `
    <article class="product">
      <div class="product-photo" role="img" aria-label="${product.description}" style="background-position: ${product.photo}"></div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="price">${formatPrice.format(product.price)}</p>
      </div>
      <button type="button" class="add-button" data-product="${products.indexOf(product)}" aria-label="Add ${product.name} to cart">
        Add to cart <span aria-hidden="true">+</span>
      </button>
    </article>
  `).join("");
  results.textContent = `${shown.length} ${shown.length === 1 ? "product" : "products"}`;
  noResults.hidden = shown.length > 0;
}

function renderCart() {
  let totalQuantity = 0;
  let totalPrice = 0;
  cartItems.innerHTML = Array.from(cart, ([id, quantity]) => {
    const product = products[id];
    const lineTotal = product.price * quantity;
    totalQuantity += quantity;
    totalPrice += lineTotal;
    return `
      <li class="cart-row">
        <div>
          <p>${product.name} · Qty ${quantity}</p>
          <button type="button" class="remove" data-product="${id}" aria-label="Remove one ${product.name}">Remove one</button>
        </div>
        <strong>${formatPrice.format(lineTotal)}</strong>
      </li>
    `;
  }).join("");
  cartCount.textContent = totalQuantity;
  emptyCart.hidden = cart.size > 0;
  subtotal.hidden = cart.size === 0;
  cartTotal.textContent = formatPrice.format(totalPrice);
}

search.addEventListener("input", renderProducts);
filters.addEventListener("change", renderProducts);
document.querySelector("#reset-filters").addEventListener("click", () => {
  for (const input of filters.querySelectorAll('[value="all"]')) input.checked = true;
  renderProducts();
});

grid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  const id = Number(button.dataset.product);
  cart.set(id, (cart.get(id) ?? 0) + 1);
  renderCart();
  cartStatus.textContent = `${products[id].name} added. Cart items: ${cartCount.textContent}.`;
});

document.querySelector("#open-cart").addEventListener("click", () => cartDialog.showModal());
cartItems.addEventListener("click", event => {
  const button = event.target.closest(".remove");
  if (!button) return;
  const id = Number(button.dataset.product);
  const quantity = cart.get(id);
  if (quantity === 1) cart.delete(id);
  else cart.set(id, quantity - 1);
  renderCart();
  const nextFocus = cartItems.querySelector(`[data-product="${id}"]`) ??
    cartItems.querySelector(".remove") ?? cartDialog.querySelector(".close-cart");
  nextFocus.focus();
});

renderProducts();
