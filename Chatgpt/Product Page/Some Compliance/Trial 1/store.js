const products = [
  { id: 'mug', name: 'Ceramic Mug', category: 'Home', price: 1800, alt: 'Moss-green glazed mug with a rounded handle' },
  { id: 'tote', name: 'Canvas Tote', category: 'Accessories', price: 2600, alt: 'Ivory canvas tote with olive-green straps' },
  { id: 'planter', name: 'Terracotta Planter', category: 'Home', price: 3200, alt: 'Matte terracotta pot holding a leafy green plant' },
  { id: 'notebook', name: 'Clothbound Notebook', category: 'Stationery', price: 1600, alt: 'Olive-green cloth cover with rounded corners' },
  { id: 'candle', name: 'Amber Glass Candle', category: 'Home', price: 2200, alt: 'Amber glass jar with cream wax and a single wick' },
  { id: 'bottle', name: 'Steel Water Bottle', category: 'Accessories', price: 3400, alt: 'Dark green bottle with a stainless steel screw cap' }
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const formatPrice = cents => money.format(cents / 100);
const cart = new Map();

const search = document.querySelector('#search');
const category = document.querySelector('#category');
const price = document.querySelector('#price');
const grid = document.querySelector('#products');
const resultCount = document.querySelector('#result-count');
const noResults = document.querySelector('#no-results');
const storeStatus = document.querySelector('#store-status');
const cartTrigger = document.querySelector('#open-cart');
const cartDialog = document.querySelector('#cart');
const cartCount = document.querySelector('#cart-count');
const cartItems = document.querySelector('#cart-items');
const cartStatus = document.querySelector('#cart-status');
const emptyCart = document.querySelector('#empty-cart');
const cartTotal = document.querySelector('#cart-total');
const subtotal = document.querySelector('#subtotal');

// The photo sheet contains square images in a three-column grid in catalog order.
products.forEach((product, index) => {
  const item = document.createElement('li');
  const photoX = -(index % 3) * 100;
  const photoY = -Math.floor(index / 3) * 100;

  item.innerHTML = `
    <article class="product-card">
      <div class="product-photo" style="--photo-x: ${photoX}%; --photo-y: ${photoY}%">
        <img src="product-photos.png" alt="${product.alt}">
      </div>
      <div class="product-details">
        <p class="product-category">${product.category}</p>
        <div class="product-heading">
          <h3>${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
        <button class="button" type="button" aria-label="Add to cart: ${product.name}">Add to cart</button>
      </div>
    </article>`;

  item.querySelector('button').addEventListener('click', () => {
    cart.set(product, (cart.get(product) ?? 0) + 1);
    const count = renderCart();
    storeStatus.textContent = `${product.name} added. ${count} ${count === 1 ? 'item' : 'items'} in your cart.`;
  });

  product.card = item;
  grid.append(item);
});

function filterProducts() {
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  let count = 0;

  for (const product of products) {
    const searchable = `${product.name} ${product.category} ${product.alt}`.toLowerCase();
    const matchesPrice = !price.value || (price.value === 'under-25' ? product.price < 2500 : product.price >= 2500);
    const matches = terms.every(term => searchable.includes(term)) &&
      (!category.value || category.value === product.category) && matchesPrice;
    product.card.hidden = !matches;
    count += Number(matches);
  }

  noResults.hidden = count !== 0;
  const message = `${count} ${count === 1 ? 'product' : 'products'}`;
  if (resultCount.textContent !== message) resultCount.textContent = message;
}

function renderCart() {
  let count = 0;
  let total = 0;
  cartItems.replaceChildren();

  for (const [product, quantity] of cart) {
    count += quantity;
    total += product.price * quantity;

    const item = document.createElement('li');
    item.innerHTML = `
      <div>
        <h3>${product.name}</h3>
        <p>${quantity} × ${formatPrice(product.price)}</p>
      </div>
      <button class="remove" type="button" aria-label="Remove ${product.name} from cart">Remove</button>`;

    const remove = item.querySelector('button');
    remove.addEventListener('click', () => {
      const index = Array.from(cartItems.children).indexOf(item);
      cart.delete(product);
      renderCart();
      const remaining = cartItems.querySelectorAll('button');
      const next = remaining[index] ?? remaining[index - 1] ?? cartDialog.querySelector('.close-cart');
      next.focus();
      cartStatus.textContent = `${product.name} removed from your cart.`;
    });
    cartItems.append(item);
  }

  cartCount.textContent = count;
  emptyCart.hidden = count > 0;
  cartTotal.hidden = count === 0;
  subtotal.textContent = formatPrice(total);
  return count;
}

search.addEventListener('input', filterProducts);
category.addEventListener('change', filterProducts);
price.addEventListener('change', filterProducts);
document.querySelector('#reset-filters').addEventListener('click', () => {
  search.value = '';
  category.value = '';
  price.value = '';
  search.focus();
  filterProducts();
});

cartTrigger.addEventListener('click', () => {
  cartStatus.textContent = '';
  cartDialog.showModal();
});
cartDialog.addEventListener('close', () => cartTrigger.focus());

filterProducts();
