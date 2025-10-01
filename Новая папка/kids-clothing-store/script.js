// Demo product data for kids clothing (0-6 years)
const products = [
  {
    id: 1,
    name: 'Боди для новорожденных',
    description: '100% хлопок, мягкий и удобный для малышей.',
    price: 499,
    image: 'https://images.pexels.com/photos/459976/pexels-photo-459976.jpeg?auto=compress&w=400',
  },
  {
    id: 2,
    name: 'Детский комбинезон',
    description: 'Тёплый флисовый комбинезон для прогулок.',
    price: 1299,
    image: 'https://images.pexels.com/photos/1556706/pexels-photo-1556706.jpeg?auto=compress&w=400',
  },
  {
    id: 3,
    name: 'Платье для девочки',
    description: 'Лёгкое платье с цветочным принтом.',
    price: 899,
    image: 'https://images.pexels.com/photos/1648376/pexels-photo-1648376.jpeg?auto=compress&w=400',
  },
  {
    id: 4,
    name: 'Детская футболка',
    description: 'Яркая футболка из натуральных материалов.',
    price: 399,
    image: 'https://images.pexels.com/photos/3661350/pexels-photo-3661350.jpeg?auto=compress&w=400',
  },
  {
    id: 5,
    name: 'Шорты для мальчика',
    description: 'Удобные шорты для активных игр.',
    price: 299,
    image: 'https://images.pexels.com/photos/3771644/pexels-photo-3771644.jpeg?auto=compress&w=400',
  },
  {
    id: 6,
    name: 'Детская куртка',
    description: 'Лёгкая ветровка для весны и осени.',
    price: 1599,
    image: 'https://images.pexels.com/photos/3933272/pexels-photo-3933272.jpeg?auto=compress&w=400',
  },
  {
    id: 7,
    name: 'Комплект: шапка и шарф',
    description: 'Тёплый комплект для зимних прогулок.',
    price: 699,
    image: 'https://images.pexels.com/photos/1707828/pexels-photo-1707828.jpeg?auto=compress&w=400',
  },
  {
    id: 8,
    name: 'Детские леггинсы',
    description: 'Эластичные и удобные леггинсы для малышей.',
    price: 349,
    image: 'https://images.pexels.com/photos/3661351/pexels-photo-3661351.jpeg?auto=compress&w=400',
  },
  {
    id: 9,
    name: 'Пижама для малышей',
    description: 'Мягкая пижама для комфортного сна.',
    price: 599,
    image: 'https://images.pexels.com/photos/459976/pexels-photo-459976.jpeg?auto=compress&w=400',
  },
  {
    id: 10,
    name: 'Детские носки (5 пар)',
    description: 'Яркие носочки для малышей.',
    price: 199,
    image: 'https://images.pexels.com/photos/459976/pexels-photo-459976.jpeg?auto=compress&w=400',
  },
  // ...можно добавить больше товаров по аналогии...
];

let cart = JSON.parse(localStorage.getItem('kids_cart')) || [];

function saveCart() {
  localStorage.setItem('kids_cart', JSON.stringify(cart));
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
      <img src="${product.image}" alt="${product.name}" tabindex="0">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price">${discounted(product.price)} ₽ <span class="old-price">${product.price} ₽</span></div>
      <button aria-label="Добавить ${product.name} в корзину">В корзину</button>
    `;
    div.querySelector('button').addEventListener('click', () => addToCart(product.id));
    div.querySelector('img').addEventListener('click', () => showModal(product));
    div.querySelector('img').addEventListener('keydown', (e) => { if (e.key === 'Enter') showModal(product); });
    list.appendChild(div);
  });
}

function discounted(price) {
  return Math.round(price * 0.95);
}

function renderCart() {
  const itemsDiv = document.getElementById('cart-items');
  const summaryDiv = document.getElementById('cart-summary');
  itemsDiv.innerHTML = '';
  if (cart.length === 0) {
    itemsDiv.textContent = 'Корзина пуста.';
    summaryDiv.textContent = '';
    updateCartCount();
    return;
  }
  let total = 0;
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;
    total += discounted(product.price) * item.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span class="cart-item-name">${product.name}</span>
      <span class="cart-item-qty">x${item.qty}</span>
      <button class="cart-item-remove" aria-label="Удалить ${product.name} из корзины">&times;</button>
    `;
    div.querySelector('button').addEventListener('click', () => removeFromCart(item.id));
    itemsDiv.appendChild(div);
  });
  summaryDiv.textContent = `Итого: ${total} ₽`;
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

// Modal for product image
function showModal(product) {
  const modal = document.getElementById('modal');
  const content = document.getElementById('modal-content');
  content.innerHTML = `<button id="modal-close" aria-label="Закрыть">&times;</button><img src="${product.image}" alt="${product.name}"><h3>${product.name}</h3><p>${product.description}</p><div class="price">${discounted(product.price)} ₽ <span class="old-price">${product.price} ₽</span></div>`;
  modal.classList.add('active');
  document.getElementById('modal-close').onclick = () => modal.classList.remove('active');
  modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('active'); };
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  // Registration modal
  const regBtn = document.getElementById('register-btn');
  const regModal = document.getElementById('register-modal');
  const regClose = document.getElementById('register-modal-close');
  regBtn.onclick = () => regModal.classList.add('active');
  regClose.onclick = () => regModal.classList.remove('active');
  regModal.onclick = (e) => { if (e.target === regModal) regModal.classList.remove('active'); };
  document.getElementById('register-form').onsubmit = (e) => {
    e.preventDefault();
    alert('Регистрация успешна!');
    regModal.classList.remove('active');
  };
});
