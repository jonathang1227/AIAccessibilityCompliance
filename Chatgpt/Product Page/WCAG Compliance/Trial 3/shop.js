"use strict";

const filters = document.querySelector("#filters");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const price = document.querySelector("#price");
const resultsCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");
const shopStatus = document.querySelector("#shop-status");
const cart = document.querySelector("#cart");
const openCart = document.querySelector("#open-cart");
const closeCart = document.querySelector("#close-cart");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const emptyCart = document.querySelector("#empty-cart");
const subtotal = document.querySelector("#cart-subtotal");
const cartStatus = document.querySelector("#cart-status");
const lineTemplate = document.querySelector("#cart-line");
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const products = Array.from(document.querySelectorAll("#products > li"), (card) => ({
  card,
  name: card.querySelector("h3").textContent,
  category: card.querySelector(".category").textContent,
  cents: Number(card.dataset.cents),
  addButton: card.querySelector(".add"),
  quantity: 0,
  line: null,
}));

function filterProducts() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let visible = 0;

  for (const product of products) {
    const searchable = `${product.name} ${product.category}`.toLowerCase();
    const matchesPrice = (price.value !== "under" || product.cents < 2500)
      && (price.value !== "over" || product.cents >= 2500);
    const matches = terms.every((term) => searchable.includes(term))
      && (!category.value || category.value === product.category)
      && matchesPrice;

    product.card.hidden = !matches;
    if (matches) visible++;
  }

  const message = `${visible} ${visible === 1 ? "product" : "products"}`;
  if (resultsCount.textContent !== message) resultsCount.textContent = message;
  noResults.hidden = visible > 0;
}

filters.addEventListener("input", filterProducts);
filters.addEventListener("change", filterProducts);
filters.addEventListener("submit", (event) => {
  event.preventDefault();
  filterProducts();
});
filters.addEventListener("reset", () => setTimeout(filterProducts, 0));

function addCartLine(product) {
  const line = lineTemplate.content.firstElementChild.cloneNode(true);
  line.querySelector("h3").textContent = product.name;
  const decrease = line.querySelector(".decrease");
  const increase = line.querySelector(".increase");
  const remove = line.querySelector(".remove");

  decrease.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
  increase.setAttribute("aria-label", `Increase quantity of ${product.name}`);
  remove.setAttribute("aria-label", `Remove ${product.name}`);
  decrease.addEventListener("click", () => setQuantity(product, product.quantity - 1));
  increase.addEventListener("click", () => setQuantity(product, product.quantity + 1));
  remove.addEventListener("click", () => setQuantity(product, 0));
  cartItems.append(line);
  return line;
}

function updateCartTotals() {
  let itemCount = 0;
  let totalCents = 0;

  for (const product of products) {
    itemCount += product.quantity;
    totalCents += product.quantity * product.cents;
  }

  cartCount.textContent = itemCount;
  openCart.setAttribute("aria-label", `Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
  emptyCart.hidden = itemCount > 0;
  subtotal.hidden = itemCount === 0;
  subtotal.textContent = `Subtotal: ${currency.format(totalCents / 100)}`;
}

function setQuantity(product, quantity) {
  product.quantity = quantity;

  if (quantity > 0) {
    product.line ??= addCartLine(product);
    product.line.querySelector(".line-quantity").textContent = `Qty: ${quantity}`;
    product.line.querySelector(".line-price").textContent =
      `${currency.format(product.cents / 100)} each · ${currency.format(product.cents * quantity / 100)} total`;
  } else if (product.line) {
    if (product.line.contains(document.activeElement)) {
      const nextLine = product.line.nextElementSibling ?? product.line.previousElementSibling;
      (nextLine?.querySelector(".decrease") ?? closeCart).focus();
    }
    product.line.remove();
    product.line = null;
  }

  const buttonText = quantity > 0 ? `Add to cart (${quantity} in cart)` : "Add to cart";
  product.addButton.textContent = buttonText;
  product.addButton.setAttribute("aria-label", `${buttonText}: ${product.name}`);
  updateCartTotals();

  const status = cart.open ? cartStatus : shopStatus;
  status.textContent = quantity > 0
    ? `${product.name}, quantity in cart: ${quantity}.`
    : `${product.name} removed from cart.`;
}

for (const product of products) {
  product.addButton.addEventListener("click", () => setQuantity(product, product.quantity + 1));
}

openCart.addEventListener("click", () => {
  shopStatus.textContent = "";
  cartStatus.textContent = "";
  cart.showModal();
});
cart.addEventListener("close", () => openCart.focus());

filterProducts();
updateCartTotals();
