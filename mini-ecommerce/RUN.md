# How to run and expected results

## Run (with Node.js installed)

In a terminal (PowerShell or Command Prompt):

```bash
cd "c:\Users\Sushumna\OneDrive\Desktop\project new\mini-ecommerce"
npm install
npm start
```

**Expected terminal output:**

```
Mini E-commerce running at http://localhost:3000
```

(On first start you may also see database init output.)

Then open in your browser: **http://localhost:3000**

---

## Expected results in the browser

1. **Product page**
   - Header: "Mini Shop", nav filters (All, Electronics, Clothing, …), cart icon with count "0".
   - Hero: "Product catalog" and "Arrays • Linked list cart • SQL orders".
   - Grid of 8 product cards, e.g.:
     - Wireless Earbuds Pro — $49.99 — Add to cart
     - Organic Cotton T-Shirt — $24.99 — Add to cart
     - Stainless Steel Water Bottle — $19.99 — Add to cart
     - … (LED Desk Lamp, Running Shoes, Backpack Explorer, Bluetooth Speaker, Yoga Mat Premium).

2. **Click "Add to cart" on a product**
   - Cart count in header updates (e.g. 1).
   - Toast: "Added to cart".

3. **Click cart icon**
   - Drawer opens on the right with "Your cart", the item, quantity controls (+/−), Remove, Total, and "Checkout" button.

4. **Checkout**
   - Click "Checkout", enter Name and Email, "Place order".
   - Order is stored in SQL (database.sqlite); cart clears; toast with order ID and total.

5. **Category filter**
   - Click "Electronics" → only Electronics products (Earbuds, Desk Lamp, Speaker). "All" shows all again.

---

## If npm is not found

Install Node.js (includes npm): https://nodejs.org/  
Then restart the terminal and run the commands above again.
