const API = '/api';

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 0 });
}

const productsGrid = document.getElementById('products-grid');
const productsLoading = document.getElementById('products-loading');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const cartCountEl = document.getElementById('cart-count');
const cartList = document.getElementById('cart-list');
const cartEmpty = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartTotalEl = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const cancelCheckoutBtn = document.getElementById('cancel-checkout');

let products = [];
let cart = { items: [], total: 0, count: 0 };

async function fetchJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || res.statusText);
  }
  return res.json();
}

async function loadProducts(category = null) {
  productsLoading.hidden = false;
  productsGrid.innerHTML = '';
  try {
    const url = category ? `${API}/products?category=${encodeURIComponent(category)}` : `${API}/products`;
    products = await fetchJson(url);
    productsLoading.hidden = true;
    renderProducts(products);
  } catch (e) {
    productsLoading.textContent = 'Failed to load products.';
    console.error(e);
  }
}

function renderProducts(list) {
  productsGrid.innerHTML = list
    .map(
      (p) => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-emoji">${p.image || '📦'}</div>
      <h3>${escapeHtml(p.name)}</h3>
      <div class="product-category">${escapeHtml(p.category)}</div>
      <div class="product-price">${formatINR(p.price)}</div>
      <button type="button" class="btn btn-primary add-to-cart" data-id="${p.id}">Add to cart</button>
    </article>
  `
    )
    .join('');

  productsGrid.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.id)));
  });
}

function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

async function refreshCart() {
  try {
    cart = await fetchJson(`${API}/cart`);
    cartCountEl.textContent = cart.count;
    renderCart();
  } catch (e) {
    console.error(e);
  }
}

function renderCart() {
  const items = cart.items || [];
  cartEmpty.hidden = items.length > 0;
  cartFooter.hidden = items.length === 0;
  cartTotalEl.textContent = formatINR(cart.total || 0);

  cartList.innerHTML = items
    .map(
      (it) => `
    <li class="cart-item" data-product-id="${it.productId}">
      <span class="cart-item-emoji">${it.product?.image || '📦'}</span>
      <div class="cart-item-details">
        <div class="cart-item-name">${escapeHtml(it.product?.name || 'Product')}</div>
        <div class="cart-item-meta">
          <div class="cart-item-qty">
            <button type="button" data-action="minus">−</button>
            <span>${it.quantity}</span>
            <button type="button" data-action="plus">+</button>
          </div>
          <span>${formatINR(it.subtotal || 0)}</span>
        </div>
        <button type="button" class="cart-item-remove">Remove</button>
      </div>
    </li>
  `
    )
    .join('');

  cartList.querySelectorAll('.cart-item').forEach((row) => {
    const id = Number(row.dataset.productId);
    row.querySelector('[data-action="minus"]').addEventListener('click', () => updateCartQty(id, -1));
    row.querySelector('[data-action="plus"]').addEventListener('click', () => updateCartQty(id, 1));
    row.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(id));
  });
}

async function addToCart(productId) {
  try {
    cart = await fetchJson(`${API}/cart`, {
      method: 'POST',
      body: JSON.stringify({ productId, quantity: 1 }),
    });
    cartCountEl.textContent = cart.count;
    renderCart();
    showToast('Added to cart');
  } catch (e) {
    showToast(e.message || 'Error', true);
  }
}

async function updateCartQty(productId, delta) {
  const item = cart.items.find((i) => i.productId === productId);
  if (!item) return;
  const newQty = Math.max(0, item.quantity + delta);
  if (newQty === 0) {
    await removeFromCart(productId);
    return;
  }
  try {
    cart = await fetchJson(`${API}/cart/${productId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity: newQty }),
    });
    cartCountEl.textContent = cart.count;
    renderCart();
  } catch (e) {
    console.error(e);
  }
}

async function removeFromCart(productId) {
  try {
    cart = await fetchJson(`${API}/cart/${productId}`, { method: 'DELETE' });
    cartCountEl.textContent = cart.count;
    renderCart();
  } catch (e) {
    console.error(e);
  }
}

function openCart() {
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

function openCheckoutModal() {
  checkoutModal.setAttribute('aria-hidden', 'false');
  checkoutModal.classList.add('visible');
}

function closeCheckoutModal() {
  checkoutModal.setAttribute('aria-hidden', 'true');
  checkoutModal.classList.remove('visible');
}

function showToast(message, isError = false) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.style.background = isError ? '#f87171' : 'var(--success)';
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2500);
}

checkoutForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = checkoutForm.customerName.value.trim();
  const email = checkoutForm.customerEmail.value.trim();
  try {
    const result = await fetchJson(`${API}/orders`, {
      method: 'POST',
      body: JSON.stringify({ customerName: name, customerEmail: email }),
    });
    closeCheckoutModal();
    closeCart();
    checkoutForm.reset();
    await refreshCart();
    showToast(`Order #${result.orderId} placed. Total: ${formatINR(result.total)}`);
  } catch (err) {
    showToast(err.message || 'Order failed', true);
  }
});

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', openCheckoutModal);
cancelCheckoutBtn.addEventListener('click', closeCheckoutModal);

function setFilterActive(activeBtn) {
  document.querySelectorAll('nav .btn-ghost').forEach((b) => b.classList.remove('active'));
  if (activeBtn) activeBtn.classList.add('active');
}

document.getElementById('filter-all').addEventListener('click', () => {
  setFilterActive(document.getElementById('filter-all'));
  loadProducts();
});
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    setFilterActive(btn);
    loadProducts(btn.dataset.category);
  });
});

loadProducts();
refreshCart();
