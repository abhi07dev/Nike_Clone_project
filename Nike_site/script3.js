
/* ─── HERO SLIDESHOW ─── */
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dot');

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  dots[currentSlide].setAttribute('aria-selected', 'false');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  dots[currentSlide].setAttribute('aria-selected', 'true');
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    clearInterval(heroTimer);
    goToSlide(i);
    heroTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
  });
});

let heroTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);

/* ─── MOBILE MENU ─── */
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');

hamburgerBtn.addEventListener('click', () => {
  mobileMenu.style.display = 'block';
  requestAnimationFrame(() => mobileMenu.classList.add('open'));
  document.body.style.overflow = 'hidden';
});

mobileClose.addEventListener('click', closeMobileMenu);

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { mobileMenu.style.display = ''; }, 300);
}

/* ─── CAROUSEL ─── */
function scrollCarousel(dir) {
  const track = document.getElementById('carousel');
  track.scrollBy({ left: dir * 300, behavior: 'smooth' });
}

/* ─── CART ─── */
let cartItems = [];

function openCart() {
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('cart-btn').addEventListener('click', openCart);

function addToCart(name, price, btn) {
  const existing = cartItems.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ name, price, qty: 1, img: btn.closest('.product-card').querySelector('img').src });
  }
  renderCart();
  showToast(`${name} added to bag`);

  btn.textContent = 'Added!';
  btn.style.background = '#2d6a4f';
  setTimeout(() => {
    btn.textContent = 'Add to Cart';
    btn.style.background = '';
  }, 1800);
}

function renderCart() {
  const body = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');

  if (cartItems.length === 0) {
    empty.style.display = 'block';
    body.innerHTML = '';
    footer.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  footer.style.display = 'block';

  body.innerHTML = cartItems.map((item, idx) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-meta">Qty: ${item.qty}</p>
          <p class="cart-item-price">${item.price}</p>
        </div>
        <button class="cart-remove" onclick="removeFromCart(${idx})" aria-label="Remove ${item.name}">×</button>
      </div>
    `).join('');

  const total = cartItems.reduce((sum, i) => {
    const num = parseInt(i.price.replace(/[^0-9]/g, ''));
    return sum + num * i.qty;
  }, 0);
  document.getElementById('cart-total-price').textContent = '₹' + total.toLocaleString('en-IN');
}

function removeFromCart(idx) {
  cartItems.splice(idx, 1);
  renderCart();
}

/* ─── WISHLIST ─── */
function handleWishlist(btn) {
  const svg = btn.querySelector('svg');
  const liked = btn.getAttribute('data-liked');
  if (liked) {
    btn.removeAttribute('data-liked');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
  } else {
    btn.setAttribute('data-liked', '1');
    svg.setAttribute('fill', '#fe0000');
    svg.setAttribute('stroke', '#fe0000');
    showToast('Saved to Favourites');
  }
}

/* ─── TOAST ─── */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ─── KEYBOARD ─── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeCart();
  }
});
