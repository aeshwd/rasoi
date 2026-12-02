/**
 * ============================================================================
 * SKYLINESYNTAX ENTERPRISES - PAGE CONTROLLERS & WHATSAPP ORDER ENGINE
 * ============================================================================
 */

// 1. HOMEPAGE CONTROLLER
function initHomePage() {
  const heroTitle = document.getElementById("hero-business-name");
  if (!heroTitle) return;

  heroTitle.textContent = BUSINESS_CONFIG.businessName;
  document.getElementById("hero-tagline").textContent = BUSINESS_CONFIG.tagline;
  document.getElementById("hero-prep-time").textContent = BUSINESS_CONFIG.estimatedPrepTime;
  document.getElementById("hero-min-order").textContent = formatCurrency(BUSINESS_CONFIG.minimumOrderAmount);

  // Render Promotions
  const promoContainer = document.getElementById("promo-grid");
  if (promoContainer && typeof PROMOTIONS_DATA !== "undefined") {
    promoContainer.innerHTML = PROMOTIONS_DATA.map(
      (promo) => `
      <div class="promo-card">
        <span class="promo-badge">${promo.badge}</span>
        <h3>${promo.title}</h3>
        <p>${promo.description}</p>
        <div class="promo-meta">
          <span>Code: <strong>${promo.code}</strong></span>
          <span>${promo.validTill}</span>
        </div>
      </div>
    `
    ).join("");
  }

  // Render Category Pills linking to Menu
  const catContainer = document.getElementById("home-categories");
  if (catContainer && typeof FOOD_CATEGORIES !== "undefined") {
    catContainer.innerHTML = FOOD_CATEGORIES.filter((c) => c !== "All")
      .map(
        (cat) => `
        <a href="menu.html?category=${encodeURIComponent(cat)}" class="cat-pill">${cat}</a>
      `
      )
      .join("");
  }

  // Render Featured Dishes
  const featuredContainer = document.getElementById("featured-food-grid");
  if (featuredContainer && typeof MENU_ITEMS !== "undefined") {
    const featuredItems = MENU_ITEMS.filter((item) => item.isFeatured);
    featuredContainer.innerHTML = featuredItems.map(createFoodCardHTML).join("");
  }

  // Populate Home Contact Snippet
  const homeContact = document.getElementById("home-contact-details");
  if (homeContact) {
    homeContact.innerHTML = `
      <p><strong>📍 Address:</strong> ${BUSINESS_CONFIG.address}</p>
      <p><strong>📞 Phone:</strong> <a href="tel:${BUSINESS_CONFIG.phoneDial}">${BUSINESS_CONFIG.phoneDisplay}</a></p>
      <p><strong>💬 WhatsApp Orders:</strong> +${BUSINESS_CONFIG.whatsappNumber}</p>
      <p><strong>🕒 Hours:</strong> ${BUSINESS_CONFIG.businessHours.map((h) => `${h.days} (${h.time})`).join(" | ")}</p>
      <div style="margin-top:1.25rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
        <a href="${BUSINESS_CONFIG.googleMapsLink}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Open Google Maps ↗</a>
        <a href="menu.html" class="btn btn-primary btn-sm">Order Online Now</a>
      </div>
    `;
  }
}

// 2. MENU PAGE CONTROLLER (Search + Category + Diet Filter)
let activeCategory = "All";
let activeDiet = "all"; // 'all' | 'veg' | 'nonveg'
let searchQuery = "";

function initMenuPage() {
  const menuGrid = document.getElementById("full-menu-grid");
  if (!menuGrid) return;

  // Read optional category from URL query string
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get("category");
  if (urlCat && typeof FOOD_CATEGORIES !== "undefined" && FOOD_CATEGORIES.includes(urlCat)) {
    activeCategory = urlCat;
  }

  renderMenuCategoryPills();
  filterAndRenderMenu();

  const searchInput = document.getElementById("menu-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterAndRenderMenu();
    });
  }
}

function renderMenuCategoryPills() {
  const container = document.getElementById("menu-category-pills");
  if (!container || typeof FOOD_CATEGORIES === "undefined") return;

  container.innerHTML = FOOD_CATEGORIES.map(
    (cat) => `
    <button 
      type="button" 
      class="cat-pill ${activeCategory === cat ? "active" : ""}" 
      onclick="selectMenuCategory('${cat}')"
    >
      ${cat}
    </button>
  `
  ).join("");
}

function selectMenuCategory(category) {
  activeCategory = category;
  renderMenuCategoryPills();
  filterAndRenderMenu();
}

function selectDietFilter(diet, btnEl) {
  activeDiet = diet;
  document.querySelectorAll(".diet-filter-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  filterAndRenderMenu();
}

function filterAndRenderMenu() {
  const grid = document.getElementById("full-menu-grid");
  const countLabel = document.getElementById("menu-result-count");
  if (!grid || typeof MENU_ITEMS === "undefined") return;

  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesDiet =
      activeDiet === "all" ||
      (activeDiet === "veg" && item.isVeg) ||
      (activeDiet === "nonveg" && !item.isVeg);
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.description.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesDiet && matchesSearch;
  });

  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} dish${filtered.length === 1 ? "" : "es"}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="card-panel" style="grid-column: 1 / -1; text-align:center; padding: 3rem;">
        <h3>No matching dishes found</h3>
        <p style="color:var(--text-muted); margin:0.5rem 0 1rem;">Try clearing your search term or switching categories.</p>
        <button type="button" class="btn btn-primary btn-sm" onclick="resetMenuFilters()">Reset Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(createFoodCardHTML).join("");
}

function resetMenuFilters() {
  activeCategory = "All";
  activeDiet = "all";
  searchQuery = "";
  const input = document.getElementById("menu-search-input");
  if (input) input.value = "";
  document.querySelectorAll(".diet-filter-btn").forEach((b, idx) => {
    b.classList.toggle("active", idx === 0);
  });
  renderMenuCategoryPills();
  filterAndRenderMenu();
}

// 3. DEDICATED CART PAGE CONTROLLER
function renderCartPage() {
  const container = document.getElementById("cart-page-content");
  if (!container) return;

  const cart = CartStore.getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="card-panel" style="text-align:center; padding: 4rem 1.5rem;">
        <div style="font-size: 3.5rem; margin-bottom: 1rem;">🛒</div>
        <h2>Your Shopping Cart is Empty</h2>
        <p style="color:var(--text-muted); max-width:450px; margin:0.65rem auto 1.5rem;">
          Looks like you haven't added any dishes yet. Browse our fresh menu to start building your order.
        </p>
        <a href="menu.html" class="btn btn-primary">Explore Food Menu</a>
      </div>
    `;
    return;
  }

  const subtotal = CartStore.getSubtotal();
  const { amount: discount, promo } = CartStore.calculateDiscount(subtotal);
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const estDelivery = CartStore.calculateDeliveryFee(discountedSubtotal, "Delivery");
  const total = discountedSubtotal + estDelivery;

  container.innerHTML = `
    <div class="two-col-layout">
      <div class="card-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <h3>Selected Items (${CartStore.getTotalCount()})</h3>
          <button type="button" class="btn btn-sm btn-outline" onclick="CartStore.clearCart()">Clear Cart</button>
        </div>

        ${cart
          .map(
            (item) => `
          <div class="cart-item-row">
            <div class="cart-item-info">
              <img src="${item.image}" alt="${item.name}" />
              <div>
                <div style="display:flex; align-items:center; gap:0.45rem;">
                  <span class="diet-badge ${item.isVeg ? "" : "non-veg"}"></span>
                  <h4>${item.name}</h4>
                </div>
                <p style="color:var(--text-muted); font-size:0.9rem;">Unit Price: ${formatCurrency(item.price)}</p>
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:1rem;">
              <div class="qty-controls">
                <button type="button" aria-label="Decrease quantity" onclick="CartStore.updateQuantity('${item.id}', -1)">−</button>
                <span>${item.qty}</span>
                <button type="button" aria-label="Increase quantity" onclick="CartStore.updateQuantity('${item.id}', 1)">+</button>
              </div>
              <strong style="min-width:75px; text-align:right;">${formatCurrency(item.price * item.qty)}</strong>
              <button type="button" aria-label="Remove item" style="background:none; border:none; color:#b91c1c; cursor:pointer; font-size:1.1rem;" onclick="CartStore.removeItem('${item.id}')">🗑️</button>
            </div>
          </div>
        `
          )
          .join("")}

        <div style="margin-top:1.5rem;">
          <a href="menu.html" class="btn btn-outline btn-sm">← Continue Shopping</a>
        </div>
      </div>

      <div class="card-panel">
        <h3 style="margin-bottom:1.25rem;">Bill Summary</h3>
        <div class="summary-row">
          <span>Items Subtotal</span>
          <span>${formatCurrency(subtotal)}</span>
        </div>
        ${
          discount > 0
            ? `
          <div class="summary-row" style="color:#15803d; font-weight:700;">
            <span>Sample Promo (${promo.code})</span>
            <span>−${formatCurrency(discount)}</span>
          </div>
        `
            : ""
        }
        <div class="summary-row">
          <span>Standard Delivery Fee</span>
          <span>${estDelivery === 0 ? "FREE" : formatCurrency(estDelivery)}</span>
        </div>
        <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.75rem;">
          * Takeaway orders have ₹0 delivery fee. Free delivery on orders above ${formatCurrency(BUSINESS_CONFIG.freeDeliveryAbove)}.
        </p>
        <div class="summary-total">
          <span>Estimated Total</span>
          <span>${formatCurrency(total)}</span>
        </div>
        <a href="checkout.html" class="btn btn-primary" style="width:100%; margin-top:1.5rem;">Proceed to Checkout →</a>
      </div>
    </div>
  `;
}

// 4. CHECKOUT & WHATSAPP ORDERING CONTROLLER
let selectedOrderType = BUSINESS_CONFIG.isDeliveryAvailable ? "Delivery" : "Takeaway";

function initCheckoutPage() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  const deliveryBtn = document.getElementById("opt-delivery");
  const takeawayBtn = document.getElementById("opt-takeaway");

  if (!BUSINESS_CONFIG.isDeliveryAvailable && deliveryBtn) {
    deliveryBtn.style.display = "none";
    selectedOrderType = "Takeaway";
  }
  if (!BUSINESS_CONFIG.isTakeawayAvailable && takeawayBtn) {
    takeawayBtn.style.display = "none";
    selectedOrderType = "Delivery";
  }

  const areasEl = document.getElementById("service-areas-text");
  const minOrderEl = document.getElementById("min-order-text");
  if (areasEl) areasEl.textContent = BUSINESS_CONFIG.serviceAreas;
  if (minOrderEl) minOrderEl.textContent = formatCurrency(BUSINESS_CONFIG.minimumOrderAmount);

  setOrderType(selectedOrderType);
  renderCheckoutSummary();

  form.addEventListener("submit", handleWhatsAppOrderSubmit);
}

function setOrderType(type) {
  selectedOrderType = type;
  const deliveryBtn = document.getElementById("opt-delivery");
  const takeawayBtn = document.getElementById("opt-takeaway");
  const addressSection = document.getElementById("delivery-address-fields");
  const addressInput = document.getElementById("cust-address");

  if (deliveryBtn) deliveryBtn.classList.toggle("selected", type === "Delivery");
  if (takeawayBtn) takeawayBtn.classList.toggle("selected", type === "Takeaway");

  if (addressSection && addressInput) {
    if (type === "Takeaway") {
      addressSection.style.display = "none";
      addressInput.removeAttribute("required");
    } else {
      addressSection.style.display = "block";
      addressInput.setAttribute("required", "required");
    }
  }

  renderCheckoutSummary();
}

function applyPromoFromUI() {
  const input = document.getElementById("promo-code-input");
  const msgEl = document.getElementById("promo-feedback");
  if (!input || !msgEl) return;

  const res = CartStore.applyPromoCode(input.value);
  msgEl.innerHTML = `<span style="color:${res.ok ? "#065f46" : "#991b1b"}; font-weight:600; font-size:0.85rem;">${res.message}</span>`;
}

function renderCheckoutSummary() {
  const summaryBox = document.getElementById("checkout-order-summary");
  if (!summaryBox) return;

  const cart = CartStore.getCart();
  if (cart.length === 0) {
    summaryBox.innerHTML = `
      <div class="alert-box alert-error">
        Your cart is currently empty. Please <a href="menu.html" style="text-decoration:underline; font-weight:700;">add items from the menu</a> before checking out.
      </div>
    `;
    return;
  }

  const subtotal = CartStore.getSubtotal();
  const { amount: discount, promo, belowMin } = CartStore.calculateDiscount(subtotal);
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const deliveryFee = CartStore.calculateDeliveryFee(discountedSubtotal, selectedOrderType);
  const grandTotal = discountedSubtotal + deliveryFee;

  summaryBox.innerHTML = `
    <h3 style="margin-bottom:1rem;">Order Summary</h3>
    <div style="max-height:240px; overflow-y:auto; margin-bottom:1rem; border-bottom:1px solid var(--border-color); padding-bottom:0.75rem;">
      ${cart
        .map(
          (item) => `
        <div class="summary-row" style="color:var(--text-main);">
          <span>${item.qty} × ${item.name}</span>
          <strong>${formatCurrency(item.price * item.qty)}</strong>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="form-group" style="margin-bottom:1rem;">
      <label for="promo-code-input">Sample Promo Code (Try: FAMILY15 or SAVE40)</label>
      <div class="promo-input-row">
        <input 
          type="text" 
          id="promo-code-input" 
          class="form-control" 
          placeholder="Enter sample code" 
          value="${promo ? promo.code : ""}"
        />
        ${
          promo
            ? `<button type="button" class="btn btn-outline btn-sm" onclick="CartStore.removePromoCode()">Remove</button>`
            : `<button type="button" class="btn btn-secondary btn-sm" onclick="applyPromoFromUI()">Apply</button>`
        }
      </div>
      <div id="promo-feedback">
        ${
          promo && belowMin
            ? `<span style="color:#991b1b; font-size:0.82rem; font-weight:600;">Add ${formatCurrency(promo.minSubtotal - subtotal)} more to activate ${promo.code}.</span>`
            : promo && discount > 0
            ? `<span style="color:#065f46; font-size:0.82rem; font-weight:600;">Applied ${promo.code} (−${formatCurrency(discount)})</span>`
            : ""
        }
      </div>
    </div>

    <div class="summary-row">
      <span>Order Mode</span>
      <strong>${selectedOrderType}</strong>
    </div>
    <div class="summary-row">
      <span>Subtotal</span>
      <span>${formatCurrency(subtotal)}</span>
    </div>
    ${
      discount > 0
        ? `
      <div class="summary-row" style="color:#15803d; font-weight:700;">
        <span>Sample Discount (${promo.code})</span>
        <span>−${formatCurrency(discount)}</span>
      </div>
    `
        : ""
    }
    <div class="summary-row">
      <span>Delivery Charges</span>
      <span>${deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}</span>
    </div>
    <div class="summary-total">
      <span>Final Payable</span>
      <span>${formatCurrency(grandTotal)}</span>
    </div>
  `;
}

function handleWhatsAppOrderSubmit(e) {
  e.preventDefault();
  const feedbackEl = document.getElementById("checkout-feedback");
  const cart = CartStore.getCart();

  if (cart.length === 0) {
    feedbackEl.innerHTML = `<div class="alert-box alert-error">Cannot place order: Your cart is empty.</div>`;
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const landmark = document.getElementById("cust-landmark").value.trim();
  const instructions = document.getElementById("cust-instructions").value.trim();

  if (name.length < 2) {
    feedbackEl.innerHTML = `<div class="alert-box alert-error">Please enter your full name.</div>`;
    return;
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    feedbackEl.innerHTML = `<div class="alert-box alert-error">Please enter a valid 10-digit mobile number.</div>`;
    return;
  }

  const subtotal = CartStore.getSubtotal();
  const { amount: discount, promo } = CartStore.calculateDiscount(subtotal);
  const discountedSubtotal = Math.max(0, subtotal - discount);

  if (selectedOrderType === "Delivery" && discountedSubtotal < BUSINESS_CONFIG.minimumOrderAmount) {
    feedbackEl.innerHTML = `
      <div class="alert-box alert-error">
        Minimum order amount for Home Delivery is <strong>${formatCurrency(BUSINESS_CONFIG.minimumOrderAmount)}</strong>. 
        Please add more items or switch to Takeaway.
      </div>
    `;
    return;
  }

  if (selectedOrderType === "Delivery" && address.length < 6) {
    feedbackEl.innerHTML = `<div class="alert-box alert-error">Please enter your complete delivery address.</div>`;
    return;
  }

  const deliveryFee = CartStore.calculateDeliveryFee(discountedSubtotal, selectedOrderType);
  const finalTotal = discountedSubtotal + deliveryFee;

  const itemsListText = cart
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.isVeg ? "Veg" : "Non-Veg"}) × ${item.qty} = ${formatCurrency(item.price * item.qty)}`
    )
    .join("\n");

  const addressBlock =
    selectedOrderType === "Delivery"
      ? `*Delivery Address:* ${address}${landmark ? `\n*Nearby Landmark:* ${landmark}` : ""}`
      : `*Pickup Mode:* Customer Takeaway from Shop`;

  const discountLine = discount > 0 ? `*Sample Discount (${promo.code}):* −${formatCurrency(discount)}\n` : "";

  const orderSummary = `*NEW FOOD ORDER - ${BUSINESS_CONFIG.businessName.toUpperCase()}*
--------------------------------
*Customer Name:* ${name}
*Mobile Number:* ${phone}
*Order Type:* ${selectedOrderType}
${addressBlock}

*ORDERED ITEMS:*
${itemsListText}

--------------------------------
*Subtotal:* ${formatCurrency(subtotal)}
${discountLine}*Delivery Charges:* ${deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}
*Final Total:* ${formatCurrency(finalTotal)}
${instructions ? `\n*Special Instructions:* ${instructions}` : ""}
--------------------------------
_Sent via ${BUSINESS_CONFIG.businessName} Online Menu_`;

  const message = encodeURIComponent(orderSummary);
  const whatsappNumber = BUSINESS_CONFIG.whatsappNumber;
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

  feedbackEl.innerHTML = `
    <div class="alert-box alert-success">
      <strong>WhatsApp Order Window Opened!</strong><br/>
      Please tap <strong>Send</strong> inside WhatsApp to transmit your order to <strong>${BUSINESS_CONFIG.businessName}</strong>.<br/>
      <em>Important: Your order is NOT confirmed until the shopkeeper replies on WhatsApp.</em>
    </div>
  `;

  window.open(whatsappURL, "_blank", "noopener");
}

// 5. CONTACT & ABOUT PAGE HYDRATION
function initStaticInfoPages() {
  const contactCard = document.getElementById("contact-page-details");
  if (contactCard) {
    contactCard.innerHTML = `
      <div class="form-group">
        <label>Shop Address</label>
        <p>${BUSINESS_CONFIG.address}</p>
      </div>
      <div class="form-group">
        <label>Phone & WhatsApp Ordering</label>
        <p>Call: <a href="tel:${BUSINESS_CONFIG.phoneDial}" style="color:var(--primary); font-weight:700;">${BUSINESS_CONFIG.phoneDisplay}</a></p>
        <p>WhatsApp: <a href="https://wa.me/${BUSINESS_CONFIG.whatsappNumber}" target="_blank" rel="noopener" style="color:var(--whatsapp-dark); font-weight:700;">+${BUSINESS_CONFIG.whatsappNumber}</a></p>
      </div>
      <div class="form-group">
        <label>Opening Hours</label>
        ${BUSINESS_CONFIG.businessHours.map((h) => `<p><strong>${h.days}:</strong> ${h.time}</p>`).join("")}
      </div>
      <div class="form-group">
        <label>Delivery Coverage Areas</label>
        <p>${BUSINESS_CONFIG.serviceAreas}</p>
      </div>
      <a href="${BUSINESS_CONFIG.googleMapsLink}" target="_blank" rel="noopener" class="btn btn-primary">View Location on Google Maps ↗</a>
    `;
  }

  const aboutTitle = document.getElementById("about-business-name");
  if (aboutTitle) {
    aboutTitle.textContent = BUSINESS_CONFIG.businessName;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initHomePage();
  initMenuPage();
  renderCartPage();
  initCheckoutPage();
  initStaticInfoPages();
});