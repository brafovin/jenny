// ─── PRODUCTS DATA ───────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: 'Tailored Blazer',
    category: 'Blazers',
    price: 285,
    originalPrice: null,
    badge: 'New',
    description: 'A structured silhouette crafted from premium Italian wool. Designed for the modern woman who moves between boardroom and evening with effortless confidence. Features a single-button closure, welt pockets, and a half-lining for breathability.',
    materials: '100% Italian Wool',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    imgColor: '#2d2820',
    collection: 'Spring / Summer 2025',
  },
  {
    id: 2,
    name: 'Wide-Leg Trousers',
    category: 'Trousers',
    price: 195,
    originalPrice: null,
    badge: null,
    description: 'Fluid wide-leg trousers with a high-rise waist and clean drape. Cut from a lightweight crepe blend that moves beautifully. Press creases are sewn in for a polished, low-maintenance silhouette.',
    materials: '68% Viscose, 32% Polyester',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    imgColor: '#c4b5a5',
    collection: 'Spring / Summer 2025',
  },
  {
    id: 3,
    name: 'Silk Blouse',
    category: 'Tops',
    price: 165,
    originalPrice: 220,
    badge: 'Sale',
    description: 'Luxuriously soft 100% silk blouse with a relaxed drape and discreet button placket. The slightly oversized cut creates an effortless, editorial look that transitions from day to evening.',
    materials: '100% Silk',
    sizes: ['XS', 'S', 'M', 'L'],
    imgColor: '#a89585',
    collection: 'Essentials',
  },
  {
    id: 4,
    name: 'Cashmere Knit',
    category: 'Knitwear',
    price: 245,
    originalPrice: null,
    badge: null,
    description: 'A fine-gauge cashmere pullover in a relaxed crewneck silhouette. Sourced from Grade A Mongolian cashmere — feather-light, remarkably warm, and only gets softer with wear.',
    materials: '100% Grade A Cashmere',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    imgColor: '#8a8078',
    collection: 'Essentials',
  },
  {
    id: 5,
    name: 'Linen Coat',
    category: 'Coats',
    price: 395,
    originalPrice: null,
    badge: 'New',
    description: 'A statement coat in washed linen that softens with every wear. Slightly oversized with drop shoulders and a notched collar. Two generous side pockets, no fuss, pure elegance.',
    materials: '100% Washed Linen',
    sizes: ['S', 'M', 'L', 'XL'],
    imgColor: '#6d6560',
    collection: 'Spring / Summer 2025',
  },
  {
    id: 6,
    name: 'Slip Dress',
    category: 'Dresses',
    price: 225,
    originalPrice: null,
    badge: null,
    description: 'A fluid slip dress in bias-cut silk satin. The barely-there silhouette skims the body effortlessly. Wear alone or layer under the tailored blazer for the definitive VELORA look.',
    materials: '94% Silk, 6% Elastane',
    sizes: ['XS', 'S', 'M', 'L'],
    imgColor: '#3d3428',
    collection: 'Spring / Summer 2025',
  },
  {
    id: 7,
    name: 'Leather Belt',
    category: 'Accessories',
    price: 95,
    originalPrice: null,
    badge: null,
    description: 'Full-grain vegetable-tanned leather belt with a minimal matte buckle. Improves with age and develops a beautiful patina. One size, adjustable to fit all waist sizes.',
    materials: 'Full-Grain Vegetable Leather',
    sizes: ['One Size'],
    imgColor: '#4a3d2e',
    collection: 'Essentials',
  },
  {
    id: 8,
    name: 'Canvas Tote',
    category: 'Accessories',
    price: 125,
    originalPrice: null,
    badge: 'New',
    description: 'Heavyweight waxed canvas tote with leather handles and interior organisation. Built to last decades. Embossed VELORA logo and antique brass hardware details.',
    materials: 'Waxed Canvas, Full-Grain Leather',
    sizes: ['One Size'],
    imgColor: '#2a2520',
    collection: 'Essentials',
  },
];

// ─── CART ────────────────────────────────────────────────────────
const Cart = {
  get() {
    try { return JSON.parse(localStorage.getItem('velora_cart') || '[]'); }
    catch { return []; }
  },
  save(items) {
    localStorage.setItem('velora_cart', JSON.stringify(items));
    this.updateCount();
  },
  add(productId, size, qty = 1) {
    const items = this.get();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const key = `${productId}-${size}`;
    const existing = items.find(i => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ key, productId, size, qty, name: product.name, price: product.price, category: product.category, imgColor: product.imgColor });
    }
    this.save(items);
    showToast(`${product.name} wurde dem Warenkorb hinzugefügt`);
  },
  remove(key) {
    const items = this.get().filter(i => i.key !== key);
    this.save(items);
    renderCart();
  },
  updateQty(key, delta) {
    const items = this.get();
    const item = items.find(i => i.key === key);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    this.save(items);
    renderCart();
  },
  count() { return this.get().reduce((n, i) => n + i.qty, 0); },
  total() { return this.get().reduce((s, i) => s + i.price * i.qty, 0); },
  updateCount() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = this.count();
      el.style.display = this.count() === 0 ? 'none' : '';
    });
  },
};

// ─── TOAST ───────────────────────────────────────────────────────
function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────
function initAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
}

// ─── MOBILE NAV ──────────────────────────────────────────────────
function initNav() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    const isOpen = nav.classList.contains('open');
    toggle.querySelectorAll('span')[0].style.transform = isOpen ? 'translateY(6px) rotate(45deg)' : '';
    toggle.querySelectorAll('span')[1].style.opacity = isOpen ? '0' : '';
    toggle.querySelectorAll('span')[2].style.transform = isOpen ? 'translateY(-6px) rotate(-45deg)' : '';
  });
}

// ─── FILTER BAR ──────────────────────────────────────────────────
function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const grid = document.getElementById('productGrid');
  if (!btns.length || !grid) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      const cards = grid.querySelectorAll('.product-card');
      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

// ─── RENDER PRODUCTS ─────────────────────────────────────────────
function renderProducts(containerId, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const list = limit ? PRODUCTS.slice(0, limit) : PRODUCTS;
  container.innerHTML = list.map(p => `
    <div class="product-card fade-up" data-category="${p.category}" data-price="${p.price}" data-name="${p.name}" data-id="${p.id}" onclick="location.href='product.html?id=${p.id}'">
      <div class="product-img-wrap">
        <div class="product-img-placeholder" style="background:linear-gradient(160deg, ${p.imgColor} 0%, #1a1512 100%)">
          V
        </div>
        ${p.badge ? `<span class="product-badge ${p.badge === 'New' ? 'new' : ''}">${p.badge}</span>` : ''}
        <div class="product-actions" onclick="event.stopPropagation()">
          <button class="btn-add" onclick="Cart.add(${p.id}, '${p.sizes[1] || p.sizes[0]}'); event.stopPropagation()">
            + Warenkorb
          </button>
          <button class="btn-view" onclick="location.href='product.html?id=${p.id}'">
            Details
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <a class="product-name" href="product.html?id=${p.id}">${p.name}</a>
        <div class="product-price">
          €${p.price}
          ${p.originalPrice ? `<span class="price-original">€${p.originalPrice}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');
  initAnimations();
}

// ─── RENDER PRODUCT DETAIL ────────────────────────────────────────
function renderProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const p = PRODUCTS.find(pr => pr.id === id) || PRODUCTS[0];

  document.title = `${p.name} — VELORA`;

  const nameEl = document.getElementById('pdName');
  const catEl = document.getElementById('pdCategory');
  const priceEl = document.getElementById('pdPrice');
  const descEl = document.getElementById('pdDesc');
  const sizesEl = document.getElementById('pdSizes');
  const matEl = document.getElementById('pdMaterial');
  const colEl = document.getElementById('pdCollection');
  const imgMain = document.getElementById('pdImgMain');

  if (nameEl) nameEl.textContent = p.name;
  if (catEl) catEl.textContent = p.category;
  if (priceEl) priceEl.innerHTML = `€${p.price}${p.originalPrice ? ` <span class="price-original">€${p.originalPrice}</span>` : ''}`;
  if (descEl) descEl.textContent = p.description;
  if (matEl) matEl.textContent = p.materials;
  if (colEl) colEl.textContent = p.collection;

  if (imgMain) {
    imgMain.style.background = `linear-gradient(160deg, ${p.imgColor} 0%, #1a1512 100%)`;
    imgMain.innerHTML = `<div style="font-family:var(--serif);font-size:64px;color:rgba(196,181,165,0.12);font-style:italic">V</div>`;
  }

  if (sizesEl) {
    sizesEl.innerHTML = p.sizes.map(s =>
      `<button class="size-btn" data-size="${s}" onclick="selectSize(this,'${s}')">${s}</button>`
    ).join('');
  }

  const addBtn = document.getElementById('addToCartBtn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const active = document.querySelector('.size-btn.active');
      if (!active) { showToast('Bitte wähle eine Größe aus'); return; }
      Cart.add(p.id, active.dataset.size);
    });
  }
}

function selectSize(btn, size) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ─── RENDER CART ─────────────────────────────────────────────────
function renderCart() {
  const container = document.getElementById('cartItems');
  const summary = document.getElementById('cartSummary');
  if (!container) return;

  const items = Cart.get();

  if (!items.length) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">○</div>
        <div class="empty-cart-title">Dein Warenkorb ist leer</div>
        <div class="empty-cart-sub">Entdecke unsere Kollektion und füge deine Lieblingsstücke hinzu.</div>
        <a href="shop.html" class="btn btn-dark">Zur Kollektion</a>
      </div>
    `;
    if (summary) summary.style.display = 'none';
    return;
  }

  if (summary) summary.style.display = '';

  container.innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <div style="width:100%;height:100%;background:linear-gradient(160deg,${item.imgColor},#1a1512);display:flex;align-items:center;justify-content:center;font-family:var(--serif);color:rgba(196,181,165,0.2);font-size:24px;font-style:italic">V</div>
      </div>
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">Größe: ${item.size} &nbsp;·&nbsp; ${item.category}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="Cart.updateQty('${item.key}', -1)">−</button>
          <div class="qty-num">${item.qty}</div>
          <button class="qty-btn" onclick="Cart.updateQty('${item.key}', 1)">+</button>
        </div>
      </div>
      <div style="text-align:right">
        <div class="cart-item-price">€${(item.price * item.qty).toFixed(2)}</div>
        <button class="cart-remove" onclick="Cart.remove('${item.key}')">Entfernen</button>
      </div>
    </div>
  `).join('');

  const subtotal = Cart.total();
  const shipping = subtotal >= 150 ? 0 : 9.90;
  const total = subtotal + shipping;

  const subtotalEl = document.getElementById('summarySubtotal');
  const shippingEl = document.getElementById('summaryShipping');
  const totalEl = document.getElementById('summaryTotal');
  if (subtotalEl) subtotalEl.textContent = `€${subtotal.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Kostenlos' : `€${shipping.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `€${total.toFixed(2)}`;
}

// ─── NEWSLETTER ──────────────────────────────────────────────────
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value) {
      showToast('Danke! Du bist jetzt Teil von VELORA.');
      input.value = '';
    }
  });
}

// ─── ACTIVE NAV ──────────────────────────────────────────────────
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ─── INIT ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateCount();
  initNav();
  initFilters();
  setActiveNav();
  initNewsletter();
  renderProducts('productGrid');
  renderProducts('featuredGrid', 4);
  renderProductDetail();
  renderCart();
  initAnimations();
});
