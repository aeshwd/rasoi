/**
 * ============================================================================
 * SKYLINESYNTAX ENTERPRISES - SHARED UI & SHOPPING CART ENGINE
 * ============================================================================
 */

/**
 * ============================================================================
 * SKYLINESYNTAX ENTERPRISES - SHARED UI & SHOPPING CART ENGINE (V2)
 * ============================================================================
 */

const CART_STORAGE_KEY = "skylinesyntax_food_cart_v1";
const PROMO_STORAGE_KEY = "skylinesyntax_applied_promo_v1";

const CartStore = {
  getCart() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Error reading cart from localStorage:", e);
      return [];
    }
  },

  saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    if (cart.length === 0) {
      localStorage.removeItem(PROMO_STORAGE_KEY);
    }
    this.updateUI();
  },

  getItemQty(productId) {
    const item = this.getCart().find((entry) => entry.id === productId);
    return item ? item.qty : 0;
  },

  addItem(productId) {
    const product = MENU_ITEMS.find((item) => item.id === productId);
    if (!product || !product.inStock) return;

    const cart = this.getCart();
    const existing = cart.find((entry) => entry.id === productId);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        isVeg: product.isVeg,
        qty: 1
      });
    }

    this.saveCart(cart);
    showToast(`Added "${product.name}" to cart`);
  },

  updateQuantity(productId, delta) {
    let cart = this.getCart();
    const index = cart.findIndex((item) => item.id === productId);
    if (index === -1) return;

    const newQty = cart[index].qty + delta;
    if (newQty <= 0) {
      cart.splice(index, 1);
    } else if (newQty <= 50) {
      cart[index].qty = newQty;
    }

    this.saveCart(cart);
  },

  removeItem(productId) {
    const cart = this.getCart().filter((item) => item.id !== productId);
    this.saveCart(cart);
  },

  clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    localStorage.removeItem(PROMO_STORAGE_KEY);
    this.updateUI();
  },

  getTotalCount() {
    return this.getCart().reduce((sum, item) => sum + item.qty, 0);
  },

  getSubtotal() {
    return this.getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  getAppliedPromo() {
    try {
      const raw = localStorage.getItem(PROMO_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  applyPromoCode(rawCode) {
    const code = (rawCode || "").trim().toUpperCase();
    const subtotal = this.getSubtotal();

    if (!code) {
      return { ok: false, message: "Please enter a sample promo code." };
    }

    const promo = (typeof PROMOTIONS_DATA !== "undefined" ? PROMOTIONS_DATA : []).find(
      (p) => p.code.toUpperCase() === code && p.type !== "none"
    );

    if (!promo) {
      return { ok: false, message: `Code "${code}" is not a valid sample promo code.` };
    }

    if (subtotal < promo.minSubtotal) {
      return {
        ok: false,
        message: `Add ${formatCurrency(promo.minSubtotal - subtotal)} more to unlock ${promo.code} (min. ${formatCurrency(promo.minSubtotal)}).`
      };
    }

    localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(promo));
    this.updateUI();
    return { ok: true, message: `Sample code ${promo.code} applied!` };
  },

  removePromoCode() {
    localStorage.removeItem(PROMO_STORAGE_KEY);
    this.updateUI();
  },

  calculateDiscount(subtotal) {
    const promo = this.getAppliedPromo();
    if (!promo || subtotal === 0) return { amount: 0, promo: null };

    if (subtotal < promo.minSubtotal) {
      return { amount: 0, promo, belowMin: true };
    }

    let discount = 0;
    if (promo.type === "percent") {
      discount = Math.round((subtotal * promo.value) / 100);
      if (promo.maxDiscount) discount = Math.min(discount, promo.maxDiscount);
    } else if (promo.type === "flat") {
      discount = promo.value;
    }

    discount = Math.min(discount, subtotal);
    return { amount: discount, promo, belowMin: false };
  },

  calculateDeliveryFee(discountedSubtotal, orderType = "Delivery") {
    if (orderType === "Takeaway" || !BUSINESS_CONFIG.isDeliveryAvailable) {
      return 0;
    }
    if (discountedSubtotal === 0 || discountedSubtotal >= BUSINESS_CONFIG.freeDeliveryAbove) {
      return 0;
    }
    return BUSINESS_CONFIG.deliveryCharge;
  },

  updateUI() {
    const count = this.getTotalCount();
    const subtotal = this.getSubtotal();

    document.querySelectorAll(".cart-badge").forEach((badge) => {
      badge.textContent = count;
    });

    // Update Mobile Sticky Cart Bar
    const stickyBar = document.getElementById("mobile-sticky-cart");
    if (stickyBar) {
      if (count > 0) {
        stickyBar.innerHTML = `
          <div>
            <strong>${count} item${count === 1 ? "" : "s"} • ${formatCurrency(subtotal)}</strong>
            <span>Tap to view cart & checkout</span>
          </div>
          <a href="cart.html" class="btn btn-primary btn-sm">View Cart →</a>
        `;
        stickyBar.classList.add("visible");
        document.body.classList.add("has-sticky-cart");
      } else {
        stickyBar.classList.remove("visible");
        document.body.classList.remove("has-sticky-cart");
      }
    }

    // Refresh inline card action buttons without re-fetching or losing scroll
    document.querySelectorAll("[data-card-action-for]").forEach((slot) => {
      const id = slot.getAttribute("data-card-action-for");
      const product = MENU_ITEMS.find((m) => m.id === id);
      if (product) {
        slot.innerHTML = renderCardActionControl(product);
      }
    });

    renderCartDrawer();
    if (typeof renderCartPage === "function") renderCartPage();
    if (typeof renderCheckoutSummary === "function") renderCheckoutSummary();
  }
};

function formatCurrency(amount) {
  return `${BUSINESS_CONFIG.currencySymbol}${amount.toLocaleString("en-IN")}`;
}

function showToast(message) {
  let toast = document.getElementById("global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function renderSharedLayout() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const headerHTML = `
    <header class="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="brand-logo">
          <span class="brand-icon">${BUSINESS_CONFIG.logoIcon}</span>
          <span>${BUSINESS_CONFIG.businessName}</span>
        </a>

        <nav class="nav-links" id="nav-links">
          <a href="index.html" class="${currentPage === "index.html" ? "active" : ""}">Home</a>
          <a href="menu.html" class="${currentPage === "menu.html" ? "active" : ""}">Food Menu</a>
          <a href="about.html" class="${currentPage === "about.html" ? "active" : ""}">About Us</a>
          <a href="contact.html" class="${currentPage === "contact.html" ? "active" : ""}">Contact</a>
          <a href="cart.html" class="${currentPage === "cart.html" ? "active" : ""}">Cart</a>
        </nav>

        <div class="nav-actions">
          <button type="button" class="cart-trigger" aria-label="Open Cart Drawer" onclick="toggleCartDrawer(true)">
            🛒
            <span class="cart-badge">0</span>
          </button>
          <a href="menu.html" class="btn btn-primary btn-sm nav-order-btn">Order Now</a>
          <button type="button" class="mobile-menu-btn" aria-label="Toggle Navigation" onclick="toggleMobileNav()">☰</button>
        </div>
      </div>
    </header>

    <div class="drawer-backdrop" id="drawer-backdrop" onclick="toggleCartDrawer(false)"></div>
    <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping Cart">
      <div class="drawer-header">
        <h3>Your Food Cart</h3>
        <button type="button" class="btn btn-sm btn-outline" onclick="toggleCartDrawer(false)">✕</button>
      </div>
      <div class="drawer-body" id="drawer-body"></div>
      <div class="drawer-footer" id="drawer-footer"></div>
    </aside>

    <div class="mobile-sticky-cart" id="mobile-sticky-cart" aria-live="polite"></div>
  `;

  const footerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h3>${BUSINESS_CONFIG.logoIcon} ${BUSINESS_CONFIG.businessName}</h3>
            <p style="margin-bottom: 1rem;">${BUSINESS_CONFIG.tagline}. Freshly prepared upon order with hygienic ingredients and direct WhatsApp ordering convenience.</p>
            <p><strong>Prep Time:</strong> ${BUSINESS_CONFIG.estimatedPrepTime}</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="menu.html">Full Food Menu</a></li>
              <li><a href="cart.html">Shopping Cart</a></li>
              <li><a href="checkout.html">Checkout</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="contact.html">Contact & Location</a></li>
            </ul>
          </div>

          <div>
            <h4>Contact & Hours</h4>
            <p style="margin-bottom: 0.5rem;">📍 ${BUSINESS_CONFIG.address}</p>
            <p style="margin-bottom: 0.5rem;">📞 <a href="tel:${BUSINESS_CONFIG.phoneDial}">${BUSINESS_CONFIG.phoneDisplay}</a></p>
            <p style="margin-bottom: 0.85rem;">🕒 ${BUSINESS_CONFIG.businessHours[0].days}: ${BUSINESS_CONFIG.businessHours[0].time}</p>
            <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
              ${BUSINESS_CONFIG.socialLinks.instagram ? `<a href="${BUSINESS_CONFIG.socialLinks.instagram}" target="_blank" rel="noopener" class="btn btn-sm btn-primary">Instagram</a>` : ""}
              ${BUSINESS_CONFIG.socialLinks.facebook ? `<a href="${BUSINESS_CONFIG.socialLinks.facebook}" target="_blank" rel="noopener" class="btn btn-sm btn-primary">Facebook</a>` : ""}
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${BUSINESS_CONFIG.businessName}. All rights reserved.</span>
          <span class="agency-credit">Website developed by <strong>${BUSINESS_CONFIG.developerCredit.name}</strong></span>
        </div>
      </div>
    </footer>
  `;

  const headerContainer = document.getElementById("shared-header");
  const footerContainer = document.getElementById("shared-footer");
  if (headerContainer) headerContainer.innerHTML = headerHTML;
  if (footerContainer) footerContainer.innerHTML = footerHTML;

  CartStore.updateUI();
}

function toggleMobileNav() {
  const nav = document.getElementById("nav-links");
  if (nav) nav.classList.toggle("open");
}

function toggleCartDrawer(open) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  if (!drawer || !backdrop) return;
  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("open", open);
}

function renderCartDrawer() {
  const body = document.getElementById("drawer-body");
  const footer = document.getElementById("drawer-footer");
  if (!body || !footer) return;

  const cart = CartStore.getCart();
  if (cart.length === 0) {
    body.innerHTML = `
      <div style="text-align:center; padding: 3rem 1rem;">
        <div style="font-size: 3rem; margin-bottom: 0.75rem;">🍽️</div>
        <h4>Your cart is empty</h4>
        <p style="color: var(--text-muted); margin: 0.5rem 0 1.25rem;">Explore our fresh menu and add your favorite dishes.</p>
        <a href="menu.html" class="btn btn-primary btn-sm">Browse Menu</a>
      </div>
    `;
    footer.innerHTML = "";
    return;
  }

  body.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item-row">
        <div style="flex:1;">
          <div style="display:flex; align-items:center; gap:0.4rem;">
            <span class="diet-badge ${item.isVeg ? "" : "non-veg"}"></span>
            <strong>${item.name}</strong>
          </div>
          <div style="color: var(--text-muted); font-size:0.88rem; margin-top:0.25rem;">
            ${formatCurrency(item.price)} × ${item.qty} = <strong>${formatCurrency(item.price * item.qty)}</strong>
          </div>
        </div>
        <div class="qty-controls">
          <button type="button" onclick="CartStore.updateQuantity('${item.id}', -1)">−</button>
          <span>${item.qty}</span>
          <button type="button" onclick="CartStore.updateQuantity('${item.id}', 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");

  const subtotal = CartStore.getSubtotal();
  footer.innerHTML = `
    <div class="summary-row" style="font-weight:700; color:var(--secondary); font-size:1.05rem;">
      <span>Subtotal</span>
      <span>${formatCurrency(subtotal)}</span>
    </div>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem; margin-top:0.85rem;">
      <a href="cart.html" class="btn btn-outline btn-sm">View Full Cart</a>
      <a href="checkout.html" class="btn btn-primary btn-sm">Checkout →</a>
    </div>
  `;
}

// Renders either "+ Add to Cart" or inline "- qty +" stepper
function renderCardActionControl(item) {
  if (!item.inStock) {
    return `<button type="button" class="btn btn-primary btn-sm" disabled>Unavailable</button>`;
  }

  const qty = CartStore.getItemQty(item.id);
  if (qty > 0) {
    return `
      <div class="card-qty-stepper">
        <button type="button" aria-label="Decrease quantity" onclick="CartStore.updateQuantity('${item.id}', -1)">−</button>
        <span>${qty}</span>
        <button type="button" aria-label="Increase quantity" onclick="CartStore.updateQuantity('${item.id}', 1)">+</button>
      </div>
    `;
  }

  return `
    <button type="button" class="btn btn-primary btn-sm" onclick="CartStore.addItem('${item.id}')">
      + Add
    </button>
  `;
}

function createFoodCardHTML(item) {
  return `
    <article class="food-card">
      <div class="food-card-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="food-category-tag">${item.category}</span>
        ${!item.inStock ? `<div class="stock-overlay">Out of Stock</div>` : ""}
      </div>
      <div class="food-card-body">
        <div class="food-title-row">
          <h3>${item.name}</h3>
          <span class="diet-badge ${item.isVeg ? "" : "non-veg"}" title="${item.isVeg ? "Vegetarian" : "Non-Vegetarian"}"></span>
        </div>
        <p class="food-desc">${item.description}</p>
        <div class="food-footer">
          <span class="food-price">${formatCurrency(item.price)}</span>
          <div data-card-action-for="${item.id}">
            ${renderCardActionControl(item)}
          </div>
        </div>
      </div>
    </article>
  `;
}

document.addEventListener("DOMContentLoaded", renderSharedLayout);