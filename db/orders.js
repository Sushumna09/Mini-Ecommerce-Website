/**
 * Orders stored in SQL (SQLite).
 */

const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');

function getDb() {
  return new Database(dbPath);
}

function createOrder(customerName, customerEmail, items, total) {
  const db = getDb();
  const stmt = db.prepare(
    'INSERT INTO orders (customer_name, customer_email, items, total) VALUES (?, ?, ?, ?)'
  );
  const result = stmt.run(customerName, customerEmail, JSON.stringify(items), total);
  db.close();
  return { id: result.lastInsertRowid };
}

function getAllOrders() {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
  db.close();
  return rows.map((r) => ({
    ...r,
    items: JSON.parse(r.items),
  }));
}

module.exports = { createOrder, getAllOrders, getDb };
