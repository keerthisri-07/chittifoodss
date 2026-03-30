// Shared utilities for all pages

const cartKey = 'chittiCart';
const themeKey = 'chittiTheme';

/* ---- Cart Helpers ---- */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(cartKey)) || [];
  } catch {
    return [];
  }
}

function setCart(items) {
  localStorage.setItem(cartKey, JSON.stringify(items));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((acc, item) => acc + item.quantity, 0);
  document.querySelectorAll('#nav-cart-count').forEach((el) => {
    el.textContent = count;
  });
}

function addToCart(food) {
  // Require login to add items
  const user = JSON.parse(localStorage.getItem('chittiCurrentUser') || 'null');
  if (!user) {
    showNotification('Please login first to add items to cart.', 'error');
    setTimeout(() => { window.location.href = 'login.html'; }, 1500);
    return;
  }

  const cart = getCart();
  const existing = cart.find((item) => item.id === food.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...food, quantity: 1 });
  }
  setCart(cart);
  showNotification(`${food.name} added to cart!`, 'success');
}

function formatPrice(value) {
  return `₹${value.toFixed(0)}`;
}

function setYear() {
  const year = new Date().getFullYear();
  document.querySelectorAll('#year').forEach((el) => (el.textContent = year));
}

function smoothScrollTo(selector) {
  const element = document.querySelector(selector);
  if (!element) return;
  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---- Theme Toggle ---- */
function getPreferredTheme() {
  const stored = localStorage.getItem(themeKey);
  if (stored) return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(themeKey, theme);
}

function initThemeToggle() {
  const theme = getPreferredTheme();
  applyTheme(theme);

  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showNotification(`Switched to ${next} mode`, 'info');
  });
}

/* ---- Notification Toasts ---- */
function showNotification(message, type = 'info') {
  const container = document.getElementById('notification-container');
  if (!container) return;

  const icons = {
    success: '✅',
    error: '❌',
    info: '💡',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto-remove after 3 seconds
  setTimeout(() => {
    toast.classList.add('toast-exit');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ---- Auth-Aware Navbar ---- */
function initAuthNavbar() {
  const user = JSON.parse(localStorage.getItem('chittiCurrentUser') || 'null');
  const loginBtn = document.getElementById('nav-login-btn');

  if (!user || !loginBtn) return;

  // User is logged in — replace Login button with profile avatar
  const profileEl = document.createElement('div');
  profileEl.className = 'nav-profile';
  profileEl.innerHTML = `
    <button class="nav-avatar" id="nav-avatar-btn" aria-label="Profile menu">
      ${(user.name || user.email[0]).charAt(0).toUpperCase()}
    </button>
    <div class="nav-profile-dropdown" id="nav-profile-dropdown">
      <div class="dropdown-header">
        <span class="dropdown-name">${user.name || user.email.split('@')[0]}</span>
        <span class="dropdown-email">${user.email}</span>
      </div>
      <div class="dropdown-divider"></div>
      <a href="profile.html" class="dropdown-item">👤 My Profile</a>
      <a href="orders.html" class="dropdown-item">📦 My Orders</a>
      <a href="cart.html" class="dropdown-item">🛒 My Cart</a>
      <div class="dropdown-divider"></div>
      <button class="dropdown-item dropdown-logout" id="nav-logout-btn">🚪 Logout</button>
    </div>
  `;

  loginBtn.replaceWith(profileEl);

  // Toggle dropdown
  const avatarBtn = document.getElementById('nav-avatar-btn');
  const dropdown = document.getElementById('nav-profile-dropdown');

  avatarBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    dropdown.classList.remove('open');
  });

  dropdown.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  // Logout
  document.getElementById('nav-logout-btn').addEventListener('click', () => {
    localStorage.removeItem('chittiCurrentUser');
    showNotification('Logged out successfully.', 'info');
    setTimeout(() => { window.location.href = 'index.html'; }, 800);
  });
}

/* ---- Init Common ---- */
function initCommon() {
  setYear();
  updateCartCount();
  initThemeToggle();
  initScrollReveal();
  initAuthNavbar();

  document.getElementById('home-search')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      document.getElementById('home-search-btn')?.click();
    }
  });

  document.getElementById('home-search-btn')?.addEventListener('click', () => {
    const query = document.getElementById('home-search')?.value.trim();
    if (query) {
      localStorage.setItem('chittiSearch', query);
      window.location.href = 'menu.html';
    }
  });

  document.querySelectorAll('.category-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      if (!category) return;
      localStorage.setItem('chittiCategory', category);
      window.location.href = 'menu.html';
    });
  });
}

window.addEventListener('DOMContentLoaded', initCommon);
