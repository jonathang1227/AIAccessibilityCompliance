const products = [
  { id: 'mug', name: 'Speckled Stoneware Mug', category: 'Ceramics', price: 1800, alt: 'Cream ceramic mug with dark speckles and a rounded handle' },
  { id: 'throw', name: 'Moss Cotton Throw', category: 'Textiles', price: 4800, alt: 'Folded moss-green throw with woven texture and fringed edges' },
  { id: 'vase', name: 'Amber Glass Vase', category: 'Accents', price: 3400, alt: 'Rounded translucent amber vase with a narrow neck' },
  { id: 'bowl', name: 'Everyday Ceramic Bowl', category: 'Ceramics', price: 2400, alt: 'Shallow cream ceramic bowl with a softly curved rim' },
  { id: 'cushion', name: 'Oat Linen Cushion', category: 'Textiles', price: 4200, alt: 'Oat-colored cushion with a subtle striped weave' },
  { id: 'candle', name: 'Olive Jar Candle', category: 'Accents', price: 2600, alt: 'Dark olive jar with an unlit candle inside' }
];

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const formatPrice = cents => dollars.format(cents / 100);
const cart = new Map();

const catalogForm = document.querySelector('#catalog-form');
const search = document.querySelector('#query');
const category = document.querySelector('#category');
const price = document.querySelector('#price');
const results = document.querySelector('#results');
const productList = document.querySelector('#products');
const productTemplate = document.querySelector('#product-card');
const shopStatus = document.querySelector('#shop-status');

const openCart = document.querySelector('#open-cart');
const cartCount = document.querySelector('#cart-count');
const cartCountUnit = document.querySelector('#cart-count-unit');
const cartDialog = document.querySelector('#cart');
const closeCart = cartDialog.querySelector('button');
const cartItems = document.querySelector('#cart-items');
const emptyCart = document.querySelector('#empty-cart');
const subtotal = document.querySelector('#subtotal');
const cartStatus = document.querySelector('#cart-status');

function renderCatalog() {
  const query = search.value.trim();
  const terms = query.toLowerCase().split(/\s+/);
  const matching = products.filter(product => {
    const description = `${product.name} ${product.category}`.toLowerCase();
    const priceMatches = !price.value || (price.value === 'under' ? product.price < 3000 : product.price >= 3000);
    return terms.every(term => description.includes(term)) &&
      (!category.value || product.category === category.value) && priceMatches;
  });

  productList.replaceChildren(...matching.map(product => {
    const card = productTemplate.content.firstElementChild.cloneNode(true);
    const image = document.createElement('img');
    image.className = 'product-image';
    image.width = 512;
    image.height = 512;
    image.alt = product.alt;
    image.src = `images/${product.id}.jpg`;
    card.prepend(image);
    card.querySelector('.category').textContent = product.category;
    card.querySelector('h3').textContent = product.name;
    card.querySelector('.price').textContent = formatPrice(product.price);
    const button = card.querySelector('.add');
    button.setAttribute('aria-label', `Add to cart: ${product.name}`);
    button.addEventListener('click', () => {
      cart.set(product, (cart.get(product) ?? 0) + 1);
      const count = updateCartCount();
      shopStatus.textContent = `${product.name} added to cart. ${count} ${count === 1 ? 'item' : 'items'} in cart.`;
    });
    return card;
  }));

  const criteria = [query && `“${query}”`, category.value, price.value && price.selectedOptions[0].textContent].filter(Boolean);
  const scope = criteria.length ? ` for ${criteria.join(', ')}` : '';
  const summary = `${matching.length} ${matching.length === 1 ? 'product' : 'products'} found${scope}.`;
  results.textContent = matching.length ? summary : `${summary} Try another search or clear the filters.`;
}

function updateCartCount() {
  const count = [...cart.values()].reduce((total, quantity) => total + quantity, 0);
  cartCount.textContent = count;
  cartCountUnit.textContent = count === 1 ? ' item' : ' items';
  return count;
}

function renderCart() {
  cartItems.replaceChildren();
  let total = 0;

  for (const [product, quantity] of cart) {
    const lineTotal = product.price * quantity;
    total += lineTotal;
    const row = document.createElement('li');
    const details = document.createElement('div');
    const name = document.createElement('p');
    name.className = 'cart-item-name';
    name.textContent = product.name;
    const quantityAndPrice = document.createElement('p');
    quantityAndPrice.textContent = `Quantity ${quantity} · ${formatPrice(lineTotal)}`;
    details.append(name, quantityAndPrice);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'secondary';
    remove.textContent = 'Remove one';
    remove.setAttribute('aria-label', `Remove one ${product.name} from cart`);
    remove.addEventListener('click', () => {
      const index = Array.from(cart.keys()).indexOf(product);
      if (quantity === 1) {
        cart.delete(product);
      } else {
        cart.set(product, quantity - 1);
      }
      updateCartCount();
      renderCart();
      const nextRow = cartItems.children[Math.min(index, cartItems.children.length - 1)];
      (nextRow?.querySelector('button') ?? closeCart).focus();
      const cartSummary = cart.size ? subtotal.textContent : emptyCart.textContent;
      cartStatus.textContent = `${product.name} removed. ${cartSummary}`;
    });
    row.append(details, remove);
    cartItems.append(row);
  }

  emptyCart.hidden = cart.size !== 0;
  cartItems.hidden = cart.size === 0;
  subtotal.hidden = cart.size === 0;
  subtotal.textContent = `Subtotal ${formatPrice(total)}`;
}

catalogForm.addEventListener('submit', event => {
  event.preventDefault();
  renderCatalog();
});
catalogForm.addEventListener('reset', () => requestAnimationFrame(renderCatalog));
category.addEventListener('change', renderCatalog);
price.addEventListener('change', renderCatalog);

openCart.addEventListener('click', () => {
  cartStatus.textContent = '';
  renderCart();
  cartDialog.showModal();
});
cartDialog.addEventListener('close', () => openCart.focus());

renderCatalog();
