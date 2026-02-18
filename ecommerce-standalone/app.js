/* eslint-env browser */
(function () {
  'use strict';

  // ========== CURRENCY: Indian Rupees ==========
  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 0 });
  }

  // ========== PRODUCT CATALOG (ARRAY - DSA) — prices in INR ==========
  var PRODUCTS = [
    { id: 1, name: 'Wireless Earbuds Pro', price: 4150, category: 'Electronics', image: '🎧' },
    { id: 2, name: 'Organic Cotton T-Shirt', price: 2075, category: 'Clothing', image: '👕' },
    { id: 3, name: 'Stainless Steel Water Bottle', price: 1660, category: 'Accessories', image: '🥤' },
    { id: 4, name: 'LED Desk Lamp', price: 2905, category: 'Electronics', image: '💡' },
    { id: 5, name: 'Running Shoes', price: 7470, category: 'Footwear', image: '👟' },
    { id: 6, name: 'Backpack Explorer', price: 4980, category: 'Accessories', image: '🎒' },
    { id: 7, name: 'Bluetooth Speaker', price: 3735, category: 'Electronics', image: '🔊' },
    { id: 8, name: 'Yoga Mat Premium', price: 2490, category: 'Sports', image: '🧘' },
  ];

  function getProducts(category) {
    if (!category) return PRODUCTS.slice();
    return PRODUCTS.filter(function (p) { return p.category === category; });
  }

  function getProductById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  // ========== CART (LINKED LIST - DSA) ==========
  function CartNode(productId, quantity, product) {
    this.productId = productId;
    this.quantity = quantity;
    this.product = product;
    this.next = null;
  }

  function CartLinkedList() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  CartLinkedList.prototype.append = function (productId, quantity, product) {
    var node = new CartNode(productId, quantity, product);
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.length++;
    return node;
  };

  CartLinkedList.prototype.find = function (productId) {
    var curr = this.head;
    while (curr) {
      if (curr.productId === productId) return curr;
      curr = curr.next;
    }
    return null;
  };

  CartLinkedList.prototype.updateQuantity = function (productId, quantity) {
    var node = this.find(productId);
    if (!node) return false;
    if (quantity <= 0) return this.remove(productId);
    node.quantity = quantity;
    return true;
  };

  CartLinkedList.prototype.remove = function (productId) {
    if (!this.head) return false;
    if (this.head.productId === productId) {
      this.head = this.head.next;
      if (!this.head) this.tail = null;
      this.length--;
      return true;
    }
    var curr = this.head;
    while (curr.next) {
      if (curr.next.productId === productId) {
        curr.next = curr.next.next;
        if (!curr.next) this.tail = curr;
        this.length--;
        return true;
      }
      curr = curr.next;
    }
    return false;
  };

  CartLinkedList.prototype.toArray = function () {
    var arr = [];
    var curr = this.head;
    while (curr) {
      arr.push({
        productId: curr.productId,
        quantity: curr.quantity,
        product: curr.product,
        subtotal: (curr.product && curr.product.price ? curr.product.price : 0) * curr.quantity,
      });
      curr = curr.next;
    }
    return arr;
  };

  CartLinkedList.prototype.getTotal = function () {
    var total = 0;
    var curr = this.head;
    while (curr) {
      total += (curr.product && curr.product.price ? curr.product.price : 0) * curr.quantity;
      curr = curr.next;
    }
    return Math.round(total * 100) / 100;
  };

  CartLinkedList.prototype.size = function () {
    return this.length;
  };

  CartLinkedList.prototype.clear = function () {
    this.head = this.tail = null;
    this.length = 0;
  };

  var cart = new CartLinkedList();

  // ========== SQL (sql.js - orders stored in browser) ==========
  var db = null;
  var DB_KEY = 'ecommerce_sqlite_db';

  function initDb(callback) {
    if (typeof initSqlJs !== 'undefined') {
      initSqlJs({ locateFile: function () { return 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.2/sql-wasm.wasm'; } })
        .then(function (SQL) {
          var data = localStorage.getItem(DB_KEY);
          if (data) {
            try {
              var buffer = Uint8Array.from(atob(data), function (c) { return c.charCodeAt(0); });
              db = new SQL.Database(buffer);
            } catch (e) {
              db = new SQL.Database();
            }
          } else {
            db = new SQL.Database();
          }
          db.run('CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_name TEXT NOT NULL, customer_email TEXT NOT NULL, items TEXT NOT NULL, total REAL NOT NULL, created_at TEXT DEFAULT (datetime(\'now\')))');
          if (callback) callback();
        })
        .catch(function (err) {
          console.error('SQL.js init failed', err);
          if (callback) callback();
        });
    } else {
      if (callback) callback();
    }
  }

  function saveDb() {
    if (db && typeof localStorage !== 'undefined') {
      var data = btoa(String.fromCharCode.apply(null, db.export()));
      localStorage.setItem(DB_KEY, data);
    }
  }

  function insertOrder(customerName, customerEmail, items, total) {
    if (!db) return null;
    db.run('INSERT INTO orders (customer_name, customer_email, items, total) VALUES (?, ?, ?, ?)',
      [customerName, customerEmail, JSON.stringify(items), total]);
    var row = db.exec('SELECT last_insert_rowid() as id');
    var id = row && row[0] && row[0].values[0][0];
    saveDb();
    return id;
  }

  function getAllOrders() {
    if (!db) return [];
    try {
      var rows = db.exec('SELECT id, customer_name, customer_email, items, total, created_at FROM orders ORDER BY created_at DESC');
      if (!rows || !rows[0]) return [];
      var cols = rows[0].columns;
      var out = [];
      for (var i = 0; i < rows[0].values.length; i++) {
        var v = rows[0].values[i];
        out.push({
          id: v[0],
          customer_name: v[1],
          customer_email: v[2],
          items: JSON.parse(v[3] || '[]'),
          total: v[4],
          created_at: v[5],
        });
      }
      return out;
    } catch (e) {
      return [];
    }
  }

  // ========== DOM ==========
  var productsGrid = document.getElementById('products-grid');
  var cartDrawer = document.getElementById('cart-drawer');
  var cartOverlay = document.getElementById('cart-overlay');
  var cartCountEl = document.getElementById('cart-count');
  var cartList = document.getElementById('cart-list');
  var cartEmpty = document.getElementById('cart-empty');
  var cartFooter = document.getElementById('cart-footer');
  var cartTotalEl = document.getElementById('cart-total');
  var checkoutBtn = document.getElementById('checkout-btn');
  var checkoutModal = document.getElementById('checkout-modal');
  var checkoutForm = document.getElementById('checkout-form');
  var ordersModal = document.getElementById('orders-modal');
  var ordersList = document.getElementById('orders-list');

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function renderProducts(list) {
    productsGrid.innerHTML = list.map(function (p) {
      return '<article class="product-card">' +
        '<div class="product-emoji">' + (p.image || '📦') + '</div>' +
        '<h3>' + escapeHtml(p.name) + '</h3>' +
        '<div class="product-category">' + escapeHtml(p.category) + '</div>' +
        '<div class="product-price">' + formatINR(p.price) + '</div>' +
        '<button type="button" class="btn btn-primary add-to-cart" data-id="' + p.id + '">Add to cart</button>' +
        '</article>';
    }).join('');

    productsGrid.querySelectorAll('.add-to-cart').forEach(function (btn) {
      btn.addEventListener('click', function () {
        addToCart(Number(btn.getAttribute('data-id')));
      });
    });
  }

  function renderCart() {
    var items = cart.toArray();
    cartEmpty.hidden = items.length > 0;
    cartFooter.hidden = items.length === 0;
    cartCountEl.textContent = cart.size();
    cartTotalEl.textContent = formatINR(cart.getTotal());

    cartList.innerHTML = items.map(function (it) {
      return '<li class="cart-item" data-product-id="' + it.productId + '">' +
        '<span class="cart-item-emoji">' + (it.product && it.product.image ? it.product.image : '📦') + '</span>' +
        '<div class="cart-item-details">' +
        '<div class="cart-item-name">' + escapeHtml(it.product && it.product.name ? it.product.name : 'Product') + '</div>' +
        '<div class="cart-item-meta">' +
        '<div class="cart-item-qty">' +
        '<button type="button" data-action="minus">−</button><span>' + it.quantity + '</span><button type="button" data-action="plus">+</button>' +
        '</div>' +
        '<span>' + formatINR(it.subtotal || 0) + '</span>' +
        '</div>' +
        '<button type="button" class="cart-item-remove">Remove</button>' +
        '</div></li>';
    }).join('');

    cartList.querySelectorAll('.cart-item').forEach(function (row) {
      var id = Number(row.getAttribute('data-product-id'));
      row.querySelector('[data-action="minus"]').addEventListener('click', function () { updateQty(id, -1); });
      row.querySelector('[data-action="plus"]').addEventListener('click', function () { updateQty(id, 1); });
      row.querySelector('.cart-item-remove').addEventListener('click', function () { removeFromCart(id); });
    });
  }

  function addToCart(productId) {
    var product = getProductById(productId);
    if (!product) return;
    var node = cart.find(productId);
    if (node) {
      node.quantity++;
    } else {
      cart.append(productId, 1, { id: product.id, name: product.name, price: product.price, image: product.image });
    }
    cartCountEl.textContent = cart.size();
    renderCart();
    showToast('Added to cart');
  }

  function updateQty(productId, delta) {
    var node = cart.find(productId);
    if (!node) return;
    var newQty = Math.max(0, node.quantity + delta);
    if (newQty === 0) {
      removeFromCart(productId);
      return;
    }
    cart.updateQuantity(productId, newQty);
    cartCountEl.textContent = cart.size();
    renderCart();
  }

  function removeFromCart(productId) {
    cart.remove(productId);
    cartCountEl.textContent = cart.size();
    renderCart();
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

  function openCheckout() {
    checkoutModal.setAttribute('aria-hidden', 'false');
    checkoutModal.classList.add('visible');
  }

  function closeCheckout() {
    checkoutModal.setAttribute('aria-hidden', 'true');
    checkoutModal.classList.remove('visible');
  }

  function showToast(message, isError) {
    var el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.style.background = isError ? '#f87171' : 'var(--success)';
    el.classList.add('show');
    setTimeout(function () { el.classList.remove('show'); }, 2500);
  }

  function showOrdersModal() {
    var orders = getAllOrders();
    ordersList.innerHTML = orders.length === 0
      ? '<p class="cart-empty">No orders yet. Place an order from the cart!</p>'
      : orders.map(function (o) {
          var itemsText = o.items.map(function (i) {
            return (i.product && i.product.name) + ' × ' + i.quantity;
          }).join(', ');
          return '<div class="order-block">' +
            '<strong>Order #' + o.id + '</strong> — ' + formatINR(o.total) + '<br/>' +
            o.customer_name + ' &lt;' + escapeHtml(o.customer_email) + '&gt;<br/>' +
            '<span class="order-meta">' + escapeHtml(itemsText) + '</span><br/>' +
            '<span class="order-meta">' + (o.created_at || '') + '</span>' +
            '</div>';
        }).join('');
    ordersModal.setAttribute('aria-hidden', 'false');
    ordersModal.classList.add('visible');
  }

  function closeOrdersModal() {
    ordersModal.setAttribute('aria-hidden', 'true');
    ordersModal.classList.remove('visible');
  }

  document.getElementById('open-cart').addEventListener('click', openCart);
  document.getElementById('close-cart').addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
  checkoutBtn.addEventListener('click', openCheckout);
  document.getElementById('cancel-checkout').addEventListener('click', closeCheckout);
  document.getElementById('close-orders').addEventListener('click', closeOrdersModal);

  checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = checkoutForm.customerName.value.trim();
    var email = checkoutForm.customerEmail.value.trim();
    var items = cart.toArray();
    if (items.length === 0) {
      showToast('Cart is empty', true);
      return;
    }
    var total = cart.getTotal();
    var orderId = insertOrder(name, email, items, total);
    if (orderId != null) {
      cart.clear();
      cartCountEl.textContent = 0;
      renderCart();
      closeCheckout();
      closeCart();
      checkoutForm.reset();
      showToast('Order #' + orderId + ' placed. Total: ' + formatINR(total));
    } else {
      showToast('Could not save order (SQL not ready)', true);
    }
  });

  function setFilterActive(btn) {
    document.querySelectorAll('nav .btn-ghost').forEach(function (b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
  }

  document.getElementById('filter-all').addEventListener('click', function () {
    setFilterActive(document.getElementById('filter-all'));
    renderProducts(getProducts(null));
  });
  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setFilterActive(btn);
      renderProducts(getProducts(btn.getAttribute('data-category')));
    });
  });

  // Add "Order history" link in hero
  var hero = document.querySelector('.hero');
  if (hero) {
    var historyBtn = document.createElement('button');
    historyBtn.type = 'button';
    historyBtn.className = 'btn btn-ghost order-history-btn';
    historyBtn.textContent = 'View order history (SQL)';
    historyBtn.addEventListener('click', showOrdersModal);
    hero.appendChild(historyBtn);
  }

  // Start app: init SQL then render
  initDb(function () {
    renderProducts(getProducts(null));
    renderCart();
  });
})();
