/**
 * Shopping cart implemented as a LINKED LIST (DSA).
 * Each node = cart item; FIFO order preserved.
 */

class CartNode {
  constructor(productId, quantity, product) {
    this.productId = productId;
    this.quantity = quantity;
    this.product = product; // snapshot for display
    this.next = null;
  }
}

class CartLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(productId, quantity, product) {
    const node = new CartNode(productId, quantity, product);
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.length++;
    return node;
  }

  find(productId) {
    let curr = this.head;
    while (curr) {
      if (curr.productId === productId) return curr;
      curr = curr.next;
    }
    return null;
  }

  updateQuantity(productId, quantity) {
    const node = this.find(productId);
    if (!node) return false;
    if (quantity <= 0) return this.remove(productId);
    node.quantity = quantity;
    return true;
  }

  remove(productId) {
    if (!this.head) return false;
    if (this.head.productId === productId) {
      this.head = this.head.next;
      if (!this.head) this.tail = null;
      this.length--;
      return true;
    }
    let curr = this.head;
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
  }

  toArray() {
    const arr = [];
    let curr = this.head;
    while (curr) {
      arr.push({
        productId: curr.productId,
        quantity: curr.quantity,
        product: curr.product,
        subtotal: (curr.product?.price ?? 0) * curr.quantity,
      });
      curr = curr.next;
    }
    return arr;
  }

  getTotal() {
    let total = 0;
    let curr = this.head;
    while (curr) {
      total += (curr.product?.price ?? 0) * curr.quantity;
      curr = curr.next;
    }
    return Math.round(total * 100) / 100;
  }

  clear() {
    this.head = this.tail = null;
    this.length = 0;
  }

  size() {
    return this.length;
  }
}

// In-memory cart per session (keyed by sessionId or simple single cart for demo)
const carts = new Map();

function getCart(sessionId = 'default') {
  if (!carts.has(sessionId)) {
    carts.set(sessionId, new CartLinkedList());
  }
  return carts.get(sessionId);
}

module.exports = { CartLinkedList, getCart, CartNode };
