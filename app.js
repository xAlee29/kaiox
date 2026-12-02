const CART_KEY = 'kaiox_cart_v1';
const WHATSAPP_NUMBER = '5491177487116';

const state = {
  intention: 'Todos',
  type: 'all',
  search: '',
  sort: 'featured',
  cart: loadCart(),
  paymentMethod: 'transfer',
  coupon: null,
  modalProduct: null,
  modalPack: 1
};

const PACK_DISCOUNTS = { 1: 0, 2: 0.05, 3: 0.10 };

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
}

function formatARS(amount) {
  return '$' + Math.round(amount).toLocaleString('es-AR');
}

function getPackPrice(unitPrice, packSize) {
  const discount = PACK_DISCOUNTS[packSize] || 0;
  return Math.round(unitPrice * packSize * (1 - discount));
}

// DOM Elements
const productGrid = document.getElementById('productGrid');
const emptyState = document.getElementById('emptyState');
const intentionFilters = document.getElementById('intentionFilters');
const typeFilters = document.getElementById('typeFilters');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const modalStickyFooter = document.getElementById('modalStickyFooter');
const closeModalBtn = document.getElementById('closeModalBtn');

const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartBadge = document.getElementById('cartBadge');
const shippingBar = document.getElementById('shippingBar');
const cartItemsEl = document.getElementById('cartItems');
const cartFooterEl = document.getElementById('cartFooter');
const cartSummaryEl = document.getElementById('cartSummary');
const couponInput = document.getElementById('couponInput');
const applyCouponBtn = document.getElementById('applyCouponBtn');
const couponFeedback = document.getElementById('couponFeedback');
const checkoutForm = document.getElementById('checkoutForm');

// Mobile Nav
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileNav.hasAttribute('hidden');
  if (isHidden) {
    mobileNav.removeAttribute('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  } else {
    mobileNav.setAttribute('hidden', '');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
});
mobileNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileNav.setAttribute('hidden', ''));
});

// Render Filters
function renderFilters() {
  const intentions = ['Todos', 'Foco', 'Energía', 'Calma', 'Descanso', 'Belleza', 'Vitalidad'];
  intentionFilters.innerHTML = intentions.map(intent => {
    const count = intent === 'Todos'
      ? PRODUCTS.length
      : PRODUCTS.filter(p => p.intentions.includes(intent)).length;
    return `<button class="filter-pill ${state.intention === intent ? 'active' : ''}" data-intent="${intent}">
      ${intent} (${count})
    </button>`;
  }).join('');

  const types = [
    { key: 'all', label: 'Todo', count: PRODUCTS.length },
    { key: 'cacao', label: 'Blends de cacao', count: PRODUCTS.filter(p => p.type === 'cacao').length },
    { key: 'adaptogeno', label: 'Adaptógenos', count: PRODUCTS.filter(p => p.type === 'adaptogeno').length }
  ];
  typeFilters.innerHTML = types.map(t => `
    <button class="filter-pill ${state.type === t.key ? 'active' : ''}" data-type="${t.key}">
      ${t.label} (${t.count})
    </button>
  `).join('');

  intentionFilters.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.intention = btn.dataset.intent;
      state.type = 'all';
      renderFilters();
      renderProducts();
    });
  });

  typeFilters.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.type = btn.dataset.type;
      state.intention = 'Todos';
      renderFilters();
      renderProducts();
    });
  });
}

// Render Products
function getFilteredProducts() {
  let list = PRODUCTS.filter(p => {
    const matchIntent = state.intention === 'Todos' || p.intentions.includes(state.intention);
    const matchType = state.type === 'all' || p.type === state.type;
    const q = state.search.trim().toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.ingredients.toLowerCase().includes(q) || p.benefit.toLowerCase().includes(q);
    return matchIntent && matchType && matchSearch;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (state.sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  if (list.length === 0) {
    productGrid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;
  productGrid.innerHTML = list.map(p => `
    <article class="product-card">
      <div>
        <div class="card-top">
          <span class="type-pill">${p.typeLabel}</span>
          <span class="benefit-tag">${p.benefit}</span>
        </div>
        <div class="product-visual ${p.type === 'adaptogeno' ? 'pouch' : ''}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <h3>${p.name}</h3>
        <p class="product-ingredients">${p.ingredients}</p>
      </div>
      <div>
        <div class="product-price">${formatARS(p.price)}</div>
        <div class="card-actions">
          <button class="btn btn-outline-dark btn-sm" data-detail="${p.id}">Detalle</button>
          <button class="btn btn-primary btn-sm" data-add="${p.id}">Agregar</button>
        </div>
      </div>
    </article>
  `).join('');

  productGrid.querySelectorAll('[data-detail]').forEach(btn => {
    btn.addEventListener('click', () => openProductModal(btn.dataset.detail));
  });
  productGrid.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.add, 1);
      openCart();
    });
  });
}

searchInput.addEventListener('input', e => {
  state.search = e.target.value;
  renderProducts();
});
sortSelect.addEventListener('change', e => {
  state.sort = e.target.value;
  renderProducts();
});
resetFiltersBtn.addEventListener('click', () => {
  state.intention = 'Todos';
  state.type = 'all';
  state.search = '';
  searchInput.value = '';
  renderFilters();
  renderProducts();
});

// Product Modal
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  state.modalProduct = product;
  state.modalPack = 1;
  renderModalContent();
  productModal.hidden = false;
  productModal.setAttribute('aria-hidden', 'false');
}

function closeProductModal() {
  productModal.hidden = true;
  productModal.setAttribute('aria-hidden', 'true');
}

function renderModalContent() {
  const p = state.modalProduct;
  const packPrice = getPackPrice(p.price, state.modalPack);

  modalBody.innerHTML = `
    <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap; margin-bottom:14px;">
      <img src="${p.image}" alt="${p.name}" style="width:120px; height:120px; object-fit:contain; background:#FAF6F0; border-radius:12px; padding:8px; border:1px solid var(--border-light);" />
      <div>
        <span class="type-pill">${p.typeLabel}</span>
        <h2 id="modalTitle" style="margin: 8px 0 4px;">${p.name}</h2>
        <p style="color: var(--amber); font-weight: 600; margin: 0;">${p.benefit}</p>
      </div>
    </div>
    <p style="margin: 0 0 14px; color: var(--text-muted);">${p.description}</p>
    <p style="font-size: 0.9rem; margin: 0 0 18px;"><strong>Ingredientes:</strong> ${p.ingredients}</p>
    <div>
      <strong style="font-size: 0.9rem;">Elegí tu formato:</strong>
      <div class="pack-grid">
        <button class="pack-option ${state.modalPack === 1 ? 'active' : ''}" data-pack="1">
          <div><strong>1 unidad</strong></div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${formatARS(p.price)}</div>
        </button>
        <button class="pack-option ${state.modalPack === 2 ? 'active' : ''}" data-pack="2">
          <span class="pack-badge">Más elegido · 5% OFF</span>
          <div><strong>Pack x2</strong></div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${formatARS(getPackPrice(p.price, 2))}</div>
        </button>
        <button class="pack-option ${state.modalPack === 3 ? 'active' : ''}" data-pack="3">
          <span class="pack-badge">10% OFF</span>
          <div><strong>Pack x3</strong></div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${formatARS(getPackPrice(p.price, 3))}</div>
        </button>
      </div>
    </div>
  `;

  modalStickyFooter.innerHTML = `
    <div>
      <div style="font-size: 0.78rem; color: var(--text-muted);">Total formato</div>
      <strong style="font-size: 1.2rem;">${formatARS(packPrice)}</strong>
    </div>
    <button id="modalAddBtn" class="btn btn-primary">Agregar al carrito · ${formatARS(packPrice)}</button>
  `;

  modalBody.querySelectorAll('[data-pack]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.modalPack = Number(btn.dataset.pack);
      renderModalContent();
    });
  });

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    addToCart(p.id, state.modalPack);
    closeProductModal();
    openCart();
  });
}

closeModalBtn.addEventListener('click', closeProductModal);
productModal.addEventListener('click', e => {
  if (e.target === productModal) closeProductModal();
});

// Cart Logic
function addToCart(productId, quantity = 1) {
  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += quantity;
  } else {
    state.cart.push({ id: productId, qty: quantity });
  }
  saveCart();
  renderCart();
}

function updateQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(i => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function openCart() {
  cartDrawer.hidden = false;
  cartBackdrop.hidden = false;
  renderCart();
}

function closeCart() {
  cartDrawer.hidden = true;
  cartBackdrop.hidden = true;
}

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
  radio.addEventListener('change', e => {
    state.paymentMethod = e.target.value;
    renderCart();
  });
});

applyCouponBtn.addEventListener('click', () => {
  const code = couponInput.value.trim().toUpperCase();
  couponFeedback.hidden = false;
  if (code === 'KAIOX10') {
    state.coupon = { code: 'KAIOX10', discount: 0.10 };
    couponFeedback.textContent = '✓ Cupón KAIOX10 aplicado (10% off adicional).';
  } else if (!code) {
    state.coupon = null;
    couponFeedback.textContent = 'Ingresá un código válido.';
  } else {
    state.coupon = null;
    couponFeedback.textContent = 'Código no válido. Probá con KAIOX10.';
  }
  renderCart();
});

function renderCart() {
  const totalUnits = state.cart.reduce((sum, i) => sum + i.qty, 0);
  cartBadge.textContent = totalUnits;

  if (totalUnits === 0) {
    shippingBar.innerHTML = 'Sumá <strong>2 unidades</strong> y el envío es gratis 🎁';
    cartItemsEl.innerHTML = `
      <div style="text-align:center; padding: 40px 10px; color: var(--text-muted);">
        <p>Tu carrito está vacío.</p>
        <button id="emptyCartCta" class="btn btn-primary btn-sm">Ver blends</button>
      </div>
    `;
    document.getElementById('emptyCartCta').addEventListener('click', () => {
      closeCart();
      document.getElementById('tienda').scrollIntoView({ behavior: 'smooth' });
    });
    cartFooterEl.hidden = true;
    return;
  }

  cartFooterEl.hidden = false;
  shippingBar.innerHTML = totalUnits >= 2
    ? '🎉 <strong>¡Tenés envío gratis!</strong>'
    : 'Te falta <strong>1 unidad</strong> para el envío gratis 🚚';

  let subtotal = 0;
  cartItemsEl.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return '';
    const lineTotal = p.price * item.qty;
    subtotal += lineTotal;
    return `
      <div class="cart-item">
        <div>
          <strong>${p.name}</strong>
          <div style="font-size: 0.82rem; color: var(--text-muted);">${formatARS(p.price)} c/u</div>
          <button class="btn-link" data-remove="${p.id}" style="background:none;border:none;padding:0;color:var(--amber);font-size:0.78rem;margin-top:4px;">Quitar</button>
        </div>
        <div style="text-align: right;">
          <div class="qty-stepper">
            <button data-dec="${p.id}" aria-label="Restar">−</button>
            <span>${item.qty}</span>
            <button data-inc="${p.id}" aria-label="Sumar">+</button>
          </div>
          <div style="font-weight: 700; margin-top: 6px;">${formatARS(lineTotal)}</div>
        </div>
      </div>
    `;
  }).join('');

  cartItemsEl.querySelectorAll('[data-dec]').forEach(b => b.addEventListener('click', () => updateQty(b.dataset.dec, -1)));
  cartItemsEl.querySelectorAll('[data-inc]').forEach(b => b.addEventListener('click', () => updateQty(b.dataset.inc, 1)));
  cartItemsEl.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => {
    state.cart = state.cart.filter(i => i.id !== b.dataset.remove);
    saveCart();
    renderCart();
  }));

  let total = subtotal;
  const transferDiscount = state.paymentMethod === 'transfer' ? Math.round(total * 0.10) : 0;
  total -= transferDiscount;
  const couponDiscount = state.coupon ? Math.round(total * state.coupon.discount) : 0;
  total -= couponDiscount;

  cartSummaryEl.innerHTML = `
    <div class="summary-line"><span>Subtotal</span><span>${formatARS(subtotal)}</span></div>
    ${transferDiscount ? `<div class="summary-line" style="color:var(--amber);"><span>Transferencia (−10%)</span><span>−${formatARS(transferDiscount)}</span></div>` : ''}
    ${couponDiscount ? `<div class="summary-line" style="color:var(--amber);"><span>Cupón ${state.coupon.code}</span><span>−${formatARS(couponDiscount)}</span></div>` : ''}
    <div class="summary-line"><span>Envío</span><span>${totalUnits >= 2 ? 'Gratis' : 'A calcular según CP'}</span></div>
    <div class="summary-line summary-total"><span>Total</span><span>${formatARS(total)}</span></div>
    ${state.paymentMethod === 'card' ? `<div style="font-size:0.78rem;color:var(--text-muted);text-align:right;">3 cuotas sin interés de ${formatARS(total / 3)}</div>` : ''}
  `;
}

checkoutForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('buyerName').value.trim();
  const city = document.getElementById('buyerCity').value.trim();
  const zip = document.getElementById('buyerZip').value.trim();

  const lines = state.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    return `• ${item.qty}x ${p.name} (${formatARS(p.price * item.qty)})`;
  }).join('\n');

  const payLabel = state.paymentMethod === 'transfer' ? 'Transferencia (-10%)' : 'Tarjeta (3 cuotas s/interés)';
  const msg = `Hola KAIOX! Quiero confirmar mi pedido:\n\n${lines}\n\nPago: ${payLabel}\nNombre: ${name}\nLocalidad: ${city} (CP ${zip})`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
});

// Render Moments
function renderMoments() {
  const grid = document.getElementById('momentsGrid');
  grid.innerHTML = MOMENTS.map(m => `
    <article class="moment-card">
      <span class="moment-num">${m.num}</span>
      <h3>${m.title}</h3>
      <div class="moment-pills">
        ${m.suggested.map(id => {
          const p = PRODUCTS.find(prod => prod.id === id);
          return `<button class="moment-pill" data-moment-product="${id}">Sugerido: ${p.name}</button>`;
        }).join('')}
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-moment-product]').forEach(btn => {
    btn.addEventListener('click', () => openProductModal(btn.dataset.momentProduct));
  });
}

// Render FAQs
function renderFaqs() {
  const list = document.getElementById('faqList');
  list.innerHTML = FAQS.map((f, idx) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false" data-faq="${idx}">
        <span>${f.q}</span>
        <span>+</span>
      </button>
      <div class="faq-a" hidden>${f.a}</div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isHidden = answer.hasAttribute('hidden');
      if (isHidden) {
        answer.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
        btn.lastElementChild.textContent = '−';
      } else {
        answer.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
        btn.lastElementChild.textContent = '+';
      }
    });
  });
}

// Init
renderFilters();
renderProducts();
renderMoments();
renderFaqs();
renderCart();
