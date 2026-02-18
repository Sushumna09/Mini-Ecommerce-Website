# Mini E-commerce

Product catalog (**array**), shopping cart (**linked list**), orders in **SQL**, and a **frontend product page**.

## Stack

| Part | Implementation |
|------|----------------|
| **Product catalog** | Array (in-memory list in `data/catalog.js`) |
| **Cart** | Singly linked list (`data/cart.js` – `CartLinkedList`) |
| **Orders** | SQLite – table `orders` (SQL) |
| **Frontend** | Single product page (HTML/CSS/JS) |

## Quick start

```bash
cd mini-ecommerce
npm install
npm start
```

Open **http://localhost:3000** in the browser.

## Project layout

```
mini-ecommerce/
├── server.js           # Express API
├── data/
│   ├── catalog.js       # Product catalog (ARRAY)
│   └── cart.js          # Cart (LINKED LIST)
├── db/
│   ├── init.js          # SQLite schema
│   └── orders.js        # Orders (SQL)
├── public/
│   ├── index.html       # Product page
│   ├── style.css
│   └── app.js
└── package.json
```

## API

- `GET /api/products` – list products (optional `?category=…`)
- `GET /api/products/:id` – one product
- `GET /api/cart` – cart (items, total, count)
- `POST /api/cart` – add item `{ productId, quantity? }`
- `PATCH /api/cart/:productId` – set quantity `{ quantity }`
- `DELETE /api/cart/:productId` – remove item
- `POST /api/orders` – place order `{ customerName, customerEmail }` (cart → SQL, then cart cleared)
- `GET /api/orders` – list orders (for admin/debug)

Orders are stored in `database.sqlite` (created on first run).
