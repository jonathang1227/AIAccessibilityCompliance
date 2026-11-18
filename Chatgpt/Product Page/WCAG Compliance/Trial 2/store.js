"use strict";

const products = [
  {
    id: "mug",
    name: "Stoneware Mug",
    category: "Home",
    price: 1800,
    alt: "Ivory mug with brown speckles and a rounded handle"
  },
  {
    id: "tote",
    name: "Canvas Market Tote",
    category: "On the go",
    price: 2800,
    alt: "Olive green canvas tote with two long handles"
  },
  {
    id: "candle",
    name: "Amber Glass Candle",
    category: "Home",
    price: 2400,
    alt: "Lit candle in a round amber glass jar"
  },
  {
    id: "notebook",
    name: "Clothbound Notebook",
    category: "Stationery",
    price: 1600,
    alt: "Closed notebook with a rust brown cloth cover"
  },
  {
    id: "bottle",
    name: "Steel Water Bottle",
    category: "On the go",
    price: 3400,
    alt: "Matte forest green bottle with a matching cap"
  },
  {
    id: "throw",
    name: "Linen Throw",
    category: "Home",
    price: 5800,
    alt: "Folded oatmeal-colored linen throw with fringed edges"
  }
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const formatPrice = (cents) => money.format(cents / 100);

const filterForm = document.querySelector(".filters");
const search = document.getElementById("search");
const category = document.getElementById("category");
const price = document.getElementById("price");
const resultCount = document.getElementById("result-count");
const productList = document.getElementById("products");
const productTemplate = document.getElementById("product-card");

const cart = new Map();
const dialog = document.getElementById("cart");
const openCart = document.getElementById("open-cart");
const closeCart = document.getElementById("close-cart");
const cartCount = document.getElementById("cart-count");
const cartUnit = openCart.querySelector(".sr-only");
const cartItems = document.getElementById("cart-items");
const cartRowTemplate = document.getElementById("cart-row");
const emptyCart = document.getElementById("empty-cart");
const cartSummary = document.getElementById("cart-summary");
const subtotal = document.getElementById("subtotal");
const cartFeedback = document.getElementById("cart-feedback");
const dialogFeedback = document.getElementById("cart-dialog-feedback");

function createProductCard(product) {
  const card = productTemplate.content.firstElementChild.cloneNode(true);
  const image = document.createElement("img");
  image.src = "images/" + product.id + ".jpg";
  image.alt = product.alt;
  image.width = 512;
  image.height = 512;
  card.prepend(image);
  card.querySelector("h2").textContent = product.name;
  card.querySelector(".product-category").textContent = product.category;
  card.querySelector(".product-price").textContent = formatPrice(product.price);
  const addButton = card.querySelector("button");
  addButton.querySelector(".sr-only").textContent = ": " + product.name;
  addButton.addEventListener("click", () => updateCart(product, 1));
  return card;
}

const cards = products.map(createProductCard);
productList.append(...cards);

function filterProducts() {
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  let visibleCount = 0;

  products.forEach((product, index) => {
    const searchableText = (product.name + " " + product.category + " " + product.alt).toLowerCase();
    const matchesSearch = terms.every((term) => searchableText.includes(term));
    const matchesCategory = !category.value || product.category === category.value;
    const priceBand = product.price < 2500 ? "under" : "over";
    const matchesPrice = !price.value || price.value === priceBand;
    const visible = matchesSearch && matchesCategory && matchesPrice;
    cards[index].hidden = !visible;
    if (visible) visibleCount++;
  });

  productList.hidden = visibleCount === 0;
  if (visibleCount === 0) {
    resultCount.textContent = "No products match your search and filters.";
  } else {
    resultCount.textContent = visibleCount + (visibleCount === 1 ? " product" : " products");
  }
}

function createCartEntry(product) {
  const row = cartRowTemplate.content.firstElementChild.cloneNode(true);
  row.querySelector("h3").textContent = product.name;
  const increase = row.querySelector(".increase");
  increase.setAttribute("aria-label", "Increase quantity of " + product.name);
  increase.addEventListener("click", () => updateCart(product, 1));
  const decrease = row.querySelector(".decrease");
  decrease.addEventListener("click", () => updateCart(product, -1));
  cartItems.append(row);
  return { product, row, decrease, quantity: 0 };
}

function updateCart(product, change) {
  const entry = cart.get(product.id) || createCartEntry(product);
  entry.quantity += change;
  const quantity = entry.quantity;

  if (quantity === 0) {
    const nearbyRow = entry.row.nextElementSibling || entry.row.previousElementSibling;
    const nextFocus = nearbyRow ? nearbyRow.querySelector(".decrease") : closeCart;
    if (entry.row.contains(document.activeElement)) nextFocus.focus();
    entry.row.remove();
    cart.delete(product.id);
  } else {
    cart.set(product.id, entry);
    entry.decrease.setAttribute("aria-label", (quantity === 1 ? "Remove " : "Decrease quantity of ") + product.name);
    entry.row.querySelector(".item-count").textContent = quantity;
    entry.row.querySelector(".line-total").textContent = formatPrice(quantity * product.price);
  }

  let totalItems = 0;
  let totalCost = 0;
  for (const item of cart.values()) {
    totalItems += item.quantity;
    totalCost += item.quantity * item.product.price;
  }

  const itemUnit = totalItems === 1 ? " item" : " items";
  cartCount.textContent = totalItems;
  cartUnit.textContent = itemUnit;
  subtotal.textContent = formatPrice(totalCost);
  emptyCart.hidden = totalItems !== 0;
  cartItems.hidden = totalItems === 0;
  cartSummary.hidden = totalItems === 0;

  if (dialog.open) {
    const detail = quantity === 0 ? "removed" : "quantity " + quantity;
    dialogFeedback.textContent = product.name + " " + detail + ". Subtotal " + formatPrice(totalCost) + ".";
  } else {
    cartFeedback.textContent = product.name + " added to cart. " + totalItems + itemUnit + " in cart.";
  }
}

search.addEventListener("input", filterProducts);
category.addEventListener("change", filterProducts);
price.addEventListener("change", filterProducts);
filterForm.addEventListener("submit", (event) => event.preventDefault());
filterForm.addEventListener("reset", () => requestAnimationFrame(filterProducts));
openCart.addEventListener("click", () => {
  dialogFeedback.textContent = "";
  dialog.showModal();
});
dialog.addEventListener("close", () => openCart.focus());
filterProducts();
