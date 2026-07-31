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


/* ─── CAROUSEL ─── */
window.scrollCarousel = function scrollCarousel(dir) {
  const track = document.getElementById('carousel');
  track.scrollBy({ left: dir * 300, behavior: 'smooth' });
};


/* ─── SEARCH ─── */
function SearchProduct() {
  const query = document.getElementById('search-input')
    ? document.getElementById('search-input').value.trim()
    : '';
  if (query) {
    showToast(`Searching for "${query}"…`);
  }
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

// Cart button in nav-actions
const cartBtn = document.getElementById('cart-btn');
if (cartBtn) cartBtn.addEventListener('click', openCart);

window.addToCart = function addToCart(name, price, btn) {
  const existing = cartItems.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({
      name,
      price,
      qty: 1,
      img: btn.closest('.product-card').querySelector('img').src
    });
  }
  renderCart();
  updateCartBadge();
  showToast(`${name} added to bag 🛒`);

  btn.textContent = 'Added!';
  btn.style.background = '#2d6a4f';
  setTimeout(() => {
    btn.textContent = 'Add to Cart';
    btn.style.background = '';
  }, 1800);
};

function renderCart() {
  const body   = document.getElementById('cart-items');
  const empty  = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');

  if (cartItems.length === 0) {
    empty.style.display  = 'flex';
    body.innerHTML       = '';
    footer.style.display = 'none';
    return;
  }

  empty.style.display  = 'none';
  footer.style.display = 'block';

  body.innerHTML = cartItems.map((item, idx) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <div class="cart-item-qty">
          <button onclick="changeQty(${idx}, -1)" class="qty-btn">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${idx}, 1)" class="qty-btn">+</button>
        </div>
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

window.removeFromCart = function (idx) {
  cartItems.splice(idx, 1);
  renderCart();
  updateCartBadge();
};

window.changeQty = function (idx, delta) {
  cartItems[idx].qty = Math.max(1, cartItems[idx].qty + delta);
  renderCart();
  updateCartBadge();
};

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const total = cartItems.reduce((sum, i) => sum + i.qty, 0);
  if (badge) {
    if (total > 0) {
      badge.textContent = total;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  }
}


/* ─── WISHLIST ─── */
window.handleWishlist = function (btn) {
  const svg   = btn.querySelector('svg');
  const liked = btn.getAttribute('data-liked');
  if (liked) {
    btn.removeAttribute('data-liked');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
  } else {
    btn.setAttribute('data-liked', '1');
    svg.setAttribute('fill', '#fe0000');
    svg.setAttribute('stroke', '#fe0000');
    showToast('Saved to Favourites ♥');
  }
};


/* ─── TOAST ─── */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}


/* ─── MOBILE MENU ─── */
function openMobileMenu() {
  document.getElementById('mobile-menu-overlay').classList.add('open');
  document.getElementById('mobile-menu-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('hamburger-btn').addEventListener('click', openMobileMenu);

function closeMobileMenu() {
  document.getElementById('mobile-menu-overlay').classList.remove('open');
  document.getElementById('mobile-menu-drawer').classList.remove('open');
  document.body.style.overflow = '';
}


/* ─── KEYBOARD ─── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    closeMobileMenu();
  }
});


/* ─── SCROLL-REVEAL (IntersectionObserver) ─── */
const revealTargets = document.querySelectorAll(
  '.product-card, .banner-card, .sport-card, .story-grid, .section-header, .carousel-item'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((el) => revealObserver.observe(el));


/* ─── BACK-TO-TOP ─── */
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
