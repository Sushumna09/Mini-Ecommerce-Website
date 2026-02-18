/**
 * Mini E-commerce backend:
 * - Product catalog: ARRAY (data/catalog.js)
 * - Cart: LINKED LIST (data/cart.js)
 * - Orders: SQL (db/orders.js)
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const catalog = require('./data/catalog');
const { getCart } = require('./data/cart');
const ordersDb = require('./db/orders');

// Ensure SQL schema exists on startup
try {
  require('./db/init.js');
} catch (_) {}

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Product catalog (array)
app.get('/api/products', (req, res) => {
  const category = req.query.category;
  const products = category ? catalog.getByCategory(category) : catalog.getAll();
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = catalog.getById(Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Cart (linked list) – use session header or default
function getSessionId(req) {
  return req.headers['x-session-id'] || 'default';
}

app.get('/api/cart', (req, res) => {
  const cart = getCart(getSessionId(req));
  res.json({ items: cart.toArray(), total: cart.getTotal(), count: cart.size() });
});

app.post('/api/cart', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = catalog.getById(Number(productId));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const cart = getCart(getSessionId(req));
  const existing = cart.find(product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.append(product.id, quantity, { ...product });
  }
  res.json({ items: cart.toArray(), total: cart.getTotal(), count: cart.size() });
});

app.patch('/api/cart/:productId', (req, res) => {
  const productId = Number(req.params.productId);
  const { quantity } = req.body;
  const cart = getCart(getSessionId(req));
  const ok = cart.updateQuantity(productId, quantity);
  if (!ok) return res.status(404).json({ error: 'Item not in cart' });
  res.json({ items: cart.toArray(), total: cart.getTotal(), count: cart.size() });
});

app.delete('/api/cart/:productId', (req, res) => {
  const cart = getCart(getSessionId(req));
  const ok = cart.remove(Number(req.params.productId));
  if (!ok) return res.status(404).json({ error: 'Item not in cart' });
  res.json({ items: cart.toArray(), total: cart.getTotal(), count: cart.size() });
});

// Orders (SQL)
app.post('/api/orders', (req, res) => {
  const { customerName, customerEmail } = req.body;
  const cart = getCart(getSessionId(req));
  const items = cart.toArray();
  if (items.length === 0) return res.status(400).json({ error: 'Cart is empty' });
  if (!customerName?.trim() || !customerEmail?.trim()) {
    return res.status(400).json({ error: 'Name and email required' });
  }
  const total = cart.getTotal();
  const { id } = ordersDb.createOrder(customerName.trim(), customerEmail.trim(), items, total);
  cart.clear();
  res.status(201).json({ orderId: id, total });
});

app.get('/api/orders', (req, res) => {
  const list = ordersDb.getAllOrders();
  res.json(list);
});

// Frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Mini E-commerce running at http://localhost:${PORT}`);
});
