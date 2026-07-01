/**
 * Product catalog implemented as an ARRAY (DSA).
 * In-memory product list; could be loaded from DB later.
 */

// Prices in Indian Rupees (INR)
const products = [
  { id: 1, name: 'Wireless Earbuds Pro', price: 4150, category: 'Electronics', image: '🎧' },
  { id: 2, name: 'Organic Cotton T-Shirt', price: 2075, category: 'Clothing', image: '👕' },
  { id: 3, name: 'Stainless Steel Water Bottle', price: 1660, category: 'Accessories', image: '🥤' },
  { id: 4, name: 'LED Desk Lamp', price: 2905, category: 'Electronics', image: '💡' },
  { id: 5, name: 'Running Shoes', price: 7470, category: 'Footwear', image: '👟' },
  { id: 6, name: 'Backpack Explorer', price: 4980, category: 'Accessories', image: '🎒' },
  { id: 7, name: 'Bluetooth Speaker', price: 3735, category: 'Electronics', image: '🔊' },
  { id: 8, name: 'Yoga Mat Premium', price: 2490, category: 'Sports', image: '🧘' },
];

function getAll() {
  return products;
}

function getById(id) {
  const idx = products.findIndex((p) => p.id === id);
  return idx >= 0 ? products[idx] : null;
}

function getByCategory(category) {
  return products.filter((p) => p.category === category);
}

module.exports = { getAll, getById, getByCategory, products };
