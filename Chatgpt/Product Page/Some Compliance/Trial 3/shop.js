const products = [
  { name: 'Speckled Stoneware Mug', category: 'Kitchen', price: 18, column: 0, row: 0, alt: 'Cream ceramic mug with brown speckles and a round handle' },
  { name: 'Amber Glass Candle', category: 'Decor', price: 24, column: 1, row: 0, alt: 'Unlit candle in a frosted amber glass jar' },
  { name: 'Olive Linen Throw', category: 'Textiles', price: 58, column: 2, row: 0, alt: 'Folded olive green linen blanket with fringed edges' },
  { name: 'Sculptural Ceramic Vase', category: 'Decor', price: 36, column: 0, row: 1, alt: 'Sand-colored ceramic vase with two rounded tiers' },
  { name: 'Acacia Serving Set', category: 'Kitchen', price: 26, column: 1, row: 1, alt: 'Two acacia wood servers, one with a notched bowl' },
  { name: 'Woven Storage Basket', category: 'Decor', price: 42, column: 2, row: 1, alt: 'Round woven straw basket with two loop handles' },
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const filters = document.querySelector('.filters');
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const price = document.querySelector('#price');
const results = document.querySelector('#products');
const resultCount = document.querySelector('#result-count');
const emptyResults = document.querySelector('#empty-results');
const productTemplate = document.querySelector('#product-template');

const cart = new Map();
const cartButton = document.querySelector('#open-cart');
const cartCount = document.querySelector('#cart-count');
const cartStatus = document.querySelector('#cart-status');
const cartDialog = document.querySelector('#cart-dialog');
const closeCart = document.querySelector('#close-cart');
const cartItems = document.querySelector('#cart-items');
const cartTotal = document.querySelector('#cart-total');
const emptyCart = document.querySelector('#empty-cart');
const cartItemTemplate = document.querySelector('#cart-item-template');

const cards = products.map((product) => {
  const card = productTemplate.content.firstElementChild.cloneNode(true);
  const photo = card.querySelector('img');
  const addButton = card.querySelector('button');

  photo.alt = product.alt;
  photo.style.setProperty('--photo-left', `${-100 * product.column}%`);
  photo.style.setProperty('--photo-top', `${-100 * product.row}%`);
  card.querySelector('h3').textContent = product.name;
  card.querySelector('.product-category').textContent = product.category;
  card.querySelector('.product-price').textContent = money.format(product.price);

  addButton.setAttribute('aria-label', `Add to cart: ${product.name}`);
  addButton.addEventListener('click', () => {
    const quantity = (cart.get(product) ?? 0) + 1;
    cart.set(product, quantity);
    renderCart();
    cartStatus.textContent = `${product.name} added to cart. Quantity: ${quantity}.`;
  });

  results.append(card);
  return card;
});

function filterProducts() {
  const query = search.value.trim().toLowerCase();
  let visibleCount = 0;

  products.forEach((product, index) => {
    const searchableText = `${product.name} ${product.category} ${product.alt}`.toLowerCase();
    const matchesCategory = !category.value || product.category === category.value;
    const matchesPrice = (price.value !== 'under' || product.price < 30)
      && (price.value !== 'over' || product.price >= 30);
    const visible = searchableText.includes(query) && matchesCategory && matchesPrice;
    cards[index].hidden = !visible;
    if (visible) visibleCount += 1;
  });

  const noun = visibleCount === 1 ? 'product' : 'products';
  const message = `${visibleCount} ${noun}`;
  if (resultCount.textContent !== message) resultCount.textContent = message;
  emptyResults.hidden = visibleCount > 0;
}

function renderCart() {
  let itemCount = 0;
  let subtotal = 0;
  cartItems.replaceChildren();

  for (const [product, quantity] of cart) {
    const line = cartItemTemplate.content.firstElementChild.cloneNode(true);
    const removeButton = line.querySelector('button');
    const lineTotal = product.price * quantity;

    itemCount += quantity;
    subtotal += lineTotal;
    line.querySelector('.cart-item-name').textContent = product.name;
    line.querySelector('.cart-item-detail').textContent = `Qty ${quantity} · ${money.format(lineTotal)}`;
    removeButton.setAttribute('aria-label', `Remove ${product.name} from cart`);
    removeButton.addEventListener('click', () => {
      const index = Array.from(cart.keys()).indexOf(product);
      cart.delete(product);
      renderCart();
      const buttons = cartItems.querySelectorAll('button');
      const focusTarget = buttons[Math.min(index, buttons.length - 1)] ?? closeCart;
      focusTarget.focus();
    });
    cartItems.append(line);
  }

  cartCount.textContent = itemCount;
  const noun = itemCount === 1 ? 'item' : 'items';
  cartButton.setAttribute('aria-label', `Cart, ${itemCount} ${noun}`);
  emptyCart.hidden = itemCount > 0;
  cartTotal.hidden = itemCount === 0;
  cartTotal.textContent = `Subtotal ${money.format(subtotal)}`;
}

search.addEventListener('input', filterProducts);
category.addEventListener('change', filterProducts);
price.addEventListener('change', filterProducts);
filters.addEventListener('submit', (event) => {
  event.preventDefault();
  filterProducts();
});
filters.addEventListener('reset', () => requestAnimationFrame(filterProducts));
cartButton.addEventListener('click', () => cartDialog.showModal());

filterProducts();
renderCart();
