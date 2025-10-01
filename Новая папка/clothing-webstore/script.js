// Demo product data
const products = [
  {
    id: 1,
    name: 'Classic T-Shirt',
    description: 'Soft cotton, unisex fit, available in multiple colors.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 2,
    name: 'Denim Jacket',
    description: 'Trendy and durable, perfect for all seasons.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 3,
    name: 'Summer Dress',
    description: 'Lightweight, floral print, ideal for warm days.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 4,
    name: 'Athletic Shorts',
    description: 'Breathable fabric, great for workouts or lounging.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80'
  }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = count;
}

function renderProducts() {
  const list = document.getElementById('product-list');
  list.innerHTML = '';
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price">$${product.price.toFixed(2)}</div>
      <button aria-label="Add ${product.name} to cart">Add to Cart</button>
    `;
    div.querySelector('button').addEventListener('click', () => addToCart(product.id));
    list.appendChild(div);
  });
}

function renderCart() {
  const itemsDiv = document.getElementById('cart-items');
  const summaryDiv = document.getElementById('cart-summary');
  itemsDiv.innerHTML = '';
  if (cart.length === 0) {
    itemsDiv.textContent = 'Your cart is empty.';
    summaryDiv.textContent = '';
    updateCartCount();
    return;
  }
  let total = 0;
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;
    total += product.price * item.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span class="cart-item-name">${product.name}</span>
      <span class="cart-item-qty">x${item.qty}</span>
      <button class="cart-item-remove" aria-label="Remove ${product.name} from cart">&times;</button>
    `;
    div.querySelector('button').addEventListener('click', () => removeFromCart(item.id));
    itemsDiv.appendChild(div);
  });
  summaryDiv.textContent = `Total: $${total.toFixed(2)}`;
  updateCartCount();
}

function addToCart(productId) {
  const idx = cart.findIndex(item => item.id === productId);
  if (idx > -1) {
    cart[idx].qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
});
