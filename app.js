(() => {
  "use strict";

  const FREE_SHIPPING_MIN = 500;
  const SHIPPING_FEE = 14.99;
  const TAX_RATE = 0.08;
  const STORAGE_KEY = "voltforge-cart";

  const $ = (sel) => document.querySelector(sel);
  const money = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const categoryLabel = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

  const state = { category: "all", search: "", sort: "featured", cart: loadCart() };

  // ---------- Icons ----------
  const ICONS = {
    cpu: '<rect x="16" y="16" width="32" height="32" rx="5"/><rect x="25" y="25" width="14" height="14" rx="2"/><path d="M24 8v8M32 8v8M40 8v8M24 48v8M32 48v8M40 48v8M8 24h8M8 32h8M8 40h8M48 24h8M48 32h8M48 40h8"/>',
    gpu: '<rect x="6" y="18" width="52" height="26" rx="4"/><circle cx="22" cy="31" r="8"/><circle cx="43" cy="31" r="8"/><path d="M12 44v8M20 44v6M28 44v6"/>',
    motherboard: '<rect x="10" y="8" width="44" height="48" rx="4"/><rect x="18" y="16" width="14" height="14" rx="2"/><path d="M40 14v18M46 14v18M18 40h28M18 47h18"/>',
    ram: '<rect x="6" y="20" width="52" height="20" rx="3"/><path d="M14 26v8M22 26v8M30 26v8M38 26v8M46 26v8M12 40v6M20 40v6M28 40v6M36 40v6M44 40v6M52 40v6"/>',
    storage: '<rect x="8" y="22" width="48" height="20" rx="4"/><circle cx="46" cy="32" r="3"/><path d="M16 32h18"/>',
    psu: '<rect x="8" y="14" width="48" height="36" rx="4"/><circle cx="26" cy="32" r="11"/><path d="M26 21v22M15 32h22M46 24v4M46 36v4"/>',
    case: '<rect x="16" y="6" width="32" height="52" rx="4"/><rect x="22" y="14" width="20" height="24" rx="2"/><circle cx="32" cy="48" r="3"/>',
    cooling: '<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="4"/><path d="M32 28c-2-10 6-16 10-14 2 6-2 12-10 14zM36 32c10-2 16 6 14 10-6 2-12-2-14-10zM32 36c2 10-6 16-10 14-2-6 2-12 10-14zM28 32c-10 2-16-6-14-10 6-2 12 2 14 10z"/>',
  };
  const icon = (category) =>
    `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[category] || ""}</svg>`;

  const stars = (rating) => {
    const pct = Math.round((rating / 5) * 100);
    return `<span class="stars" style="--pct:${pct}%" aria-label="${rating} out of 5 stars"></span>`;
  };

  // ---------- Cart storage ----------
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      const clean = {};
      for (const [id, qty] of Object.entries(raw)) {
        const p = PRODUCTS.find((x) => x.id === id);
        if (p && Number.isInteger(qty) && qty > 0) clean[id] = Math.min(qty, p.stock);
      }
      return clean;
    } catch {
      return {};
    }
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart)); } catch { /* storage unavailable */ }
  }

  // ---------- Product cards ----------
  function cardHTML(p) {
    const out = p.stock === 0;
    const low = p.stock > 0 && p.stock <= 10;
    const save = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    return `
      <article class="card" data-id="${p.id}">
        <button class="card-media cat-${p.category}" data-action="details" aria-label="View ${p.name}">
          ${icon(p.category)}
          ${save ? `<span class="badge badge-sale">-${save}%</span>` : ""}
          ${out ? '<span class="badge badge-out">Sold out</span>' : ""}
        </button>
        <div class="card-body">
          <span class="card-brand">${p.brand} · ${categoryLabel[p.category]}</span>
          <h3><button class="link-title" data-action="details">${p.name}</button></h3>
          <div class="card-rating">${stars(p.rating)}<span>${p.rating.toFixed(1)} (${p.reviews.toLocaleString("en-US")})</span></div>
          <ul class="card-specs">${p.specs.slice(0, 2).map((s) => `<li>${s}</li>`).join("")}</ul>
          <div class="card-foot">
            <div class="price">
              <b>${money(p.price)}</b>
              ${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}
            </div>
            <button class="btn btn-primary btn-sm" data-action="add" ${out ? "disabled" : ""}>${out ? "Sold out" : "Add to cart"}</button>
          </div>
          <span class="stock ${out ? "is-out" : low ? "is-low" : ""}">${out ? "Out of stock" : low ? `Only ${p.stock} left` : "In stock"}</span>
        </div>
      </article>`;
  }

  function filteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => state.category === "all" || p.category === state.category);
    if (q) {
      list = list.filter((p) =>
        [p.name, p.brand, categoryLabel[p.category], ...p.specs].join(" ").toLowerCase().includes(q));
    }
    const sorters = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    return sorters[state.sort] ? [...list].sort(sorters[state.sort]) : list;
  }

  function renderCategories() {
    const counts = PRODUCTS.reduce((acc, p) => ((acc[p.category] = (acc[p.category] || 0) + 1), acc), {});
    const chips = [{ id: "all", label: "All", count: PRODUCTS.length }]
      .concat(CATEGORIES.map((c) => ({ ...c, count: counts[c.id] || 0 })));
    $("#categories").innerHTML = chips.map((c) =>
      `<button class="chip ${state.category === c.id ? "is-active" : ""}" role="tab" aria-selected="${state.category === c.id}" data-category="${c.id}">${c.label}<span>${c.count}</span></button>`
    ).join("");
  }

  function renderGrid() {
    const list = filteredProducts();
    $("#grid").innerHTML = list.map(cardHTML).join("");
    $("#empty").hidden = list.length > 0;
    $("#result-count").textContent = `${list.length} ${list.length === 1 ? "product" : "products"}`;
  }

  function renderDeals() {
    const deals = PRODUCTS.filter((p) => p.oldPrice && p.stock > 0)
      .sort((a, b) => (1 - b.price / b.oldPrice) - (1 - a.price / a.oldPrice))
      .slice(0, 4);
    $("#deals-grid").innerHTML = deals.map(cardHTML).join("");
  }

  // ---------- Cart ----------
  const cartEntries = () => Object.entries(state.cart).map(([id, qty]) => ({ product: byId[id], qty }));
  const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);

  function totals() {
    const subtotal = cartEntries().reduce((sum, e) => sum + e.product.price * e.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
    const tax = subtotal * TAX_RATE;
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  }

  function addToCart(id, qty = 1) {
    const p = byId[id];
    if (!p || p.stock === 0) return;
    const current = state.cart[id] || 0;
    if (current >= p.stock) {
      toast(`Only ${p.stock} of ${p.name} available`);
      return;
    }
    state.cart[id] = Math.min(current + qty, p.stock);
    saveCart();
    renderCart();
    toast(`${p.name} added to cart`);
  }

  function setQty(id, qty) {
    const p = byId[id];
    if (!p) return;
    if (qty <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(qty, p.stock);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const entries = cartEntries();
    const count = cartCount();
    const badge = $("#cart-count");
    badge.textContent = count;
    badge.hidden = count === 0;

    $("#cart-items").innerHTML = entries.length
      ? entries.map(({ product: p, qty }) => `
          <div class="cart-item" data-id="${p.id}">
            <div class="cart-thumb cat-${p.category}">${icon(p.category)}</div>
            <div class="cart-info">
              <b>${p.name}</b>
              <span>${money(p.price)} each</span>
              <div class="qty">
                <button data-action="dec" aria-label="Decrease quantity">−</button>
                <span aria-label="Quantity">${qty}</span>
                <button data-action="inc" aria-label="Increase quantity" ${qty >= p.stock ? "disabled" : ""}>+</button>
                <button class="link remove" data-action="remove">Remove</button>
              </div>
            </div>
            <b class="cart-line">${money(p.price * qty)}</b>
          </div>`).join("")
      : '<p class="cart-empty">Your cart is empty.<br>Add a few parts to get started.</p>';

    const t = totals();
    $("#t-subtotal").textContent = money(t.subtotal);
    $("#t-shipping").textContent = t.subtotal > 0 && t.shipping === 0 ? "Free" : money(t.shipping);
    $("#t-tax").textContent = money(t.tax);
    $("#t-total").textContent = money(t.total);
    $("#checkout-button").disabled = entries.length === 0;
  }

  function openCart() {
    $("#cart").classList.add("is-open");
    $("#cart").setAttribute("aria-hidden", "false");
    $("#overlay").hidden = false;
  }
  function closeCart() {
    $("#cart").classList.remove("is-open");
    $("#cart").setAttribute("aria-hidden", "true");
    $("#overlay").hidden = true;
  }

  // ---------- Product details ----------
  function openDetails(id) {
    const p = byId[id];
    if (!p) return;
    const out = p.stock === 0;
    $("#product-detail").innerHTML = `
      <div class="detail" data-id="${p.id}">
        <div class="detail-media cat-${p.category}">${icon(p.category)}</div>
        <div class="detail-body">
          <span class="card-brand">${p.brand} · ${categoryLabel[p.category]}</span>
          <h2>${p.name}</h2>
          <div class="card-rating">${stars(p.rating)}<span>${p.rating.toFixed(1)} · ${p.reviews.toLocaleString("en-US")} reviews</span></div>
          <p>${p.description}</p>
          <ul class="detail-specs">${p.specs.map((s) => `<li>${s}</li>`).join("")}</ul>
          <div class="price price-lg">
            <b>${money(p.price)}</b>
            ${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}
          </div>
          <span class="stock ${out ? "is-out" : p.stock <= 10 ? "is-low" : ""}">${out ? "Out of stock" : p.stock <= 10 ? `Only ${p.stock} left` : "In stock, ships within 24 hours"}</span>
          <button class="btn btn-primary btn-block" data-action="add" ${out ? "disabled" : ""}>${out ? "Sold out" : "Add to cart"}</button>
        </div>
      </div>`;
    $("#product-dialog").showModal();
  }

  // ---------- Checkout (mock) ----------
  function openCheckout() {
    if (cartCount() === 0) return;
    const t = totals();
    $("#checkout-content").innerHTML = `
      <h2>Checkout</h2>
      <p class="muted">This is a demo. No payment is taken and no order is sent.</p>
      <form id="checkout-form" class="form">
        <label>Full name<input name="name" required autocomplete="name"></label>
        <label>Email<input name="email" type="email" required autocomplete="email"></label>
        <label>Shipping address<input name="address" required autocomplete="street-address"></label>
        <div class="form-row">
          <label>City<input name="city" required autocomplete="address-level2"></label>
          <label>ZIP code<input name="zip" required inputmode="numeric" autocomplete="postal-code"></label>
        </div>
        <div class="checkout-total"><span>${cartCount()} ${cartCount() === 1 ? "item" : "items"}</span><b>${money(t.total)}</b></div>
        <button class="btn btn-primary btn-block" type="submit">Place demo order</button>
      </form>`;
    closeCart();
    $("#checkout-dialog").showModal();
  }

  function placeOrder(form) {
    const data = new FormData(form);
    const t = totals();
    const orderNo = "VF-" + Math.floor(100000 + Math.random() * 900000);
    const box = $("#checkout-content");
    box.innerHTML = `
      <div class="confirm">
        <div class="confirm-icon">✓</div>
        <h2>Order confirmed</h2>
        <p>Thanks, <span id="confirm-name"></span>. Your demo order <b>${orderNo}</b> for <b>${money(t.total)}</b> has been recorded.</p>
        <p class="muted">A confirmation would be sent to <span id="confirm-email"></span>.</p>
        <button class="btn btn-primary" data-close>Keep shopping</button>
      </div>`;
    box.querySelector("#confirm-name").textContent = String(data.get("name")).trim().split(/\s+/)[0];
    box.querySelector("#confirm-email").textContent = String(data.get("email"));
    state.cart = {};
    saveCart();
    renderCart();
  }

  // ---------- Toast ----------
  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  }

  // ---------- Events ----------
  function onProductClick(e) {
    const btn = e.target.closest("[data-action]");
    const host = e.target.closest("[data-id]");
    if (!btn || !host) return;
    if (btn.dataset.action === "add") addToCart(host.dataset.id);
    if (btn.dataset.action === "details") openDetails(host.dataset.id);
  }

  $("#grid").addEventListener("click", onProductClick);
  $("#deals-grid").addEventListener("click", onProductClick);
  $("#product-detail").addEventListener("click", onProductClick);

  $("#categories").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-category]");
    if (!chip) return;
    state.category = chip.dataset.category;
    renderCategories();
    renderGrid();
  });

  $("#search").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderGrid();
  });

  $("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderGrid();
  });

  $("#clear-filters").addEventListener("click", () => {
    state.category = "all";
    state.search = "";
    $("#search").value = "";
    renderCategories();
    renderGrid();
  });

  $("#cart-button").addEventListener("click", openCart);
  $("#cart-close").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

  $("#cart-items").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    const row = e.target.closest("[data-id]");
    if (!btn || !row) return;
    const id = row.dataset.id;
    const qty = state.cart[id] || 0;
    if (btn.dataset.action === "inc") setQty(id, qty + 1);
    if (btn.dataset.action === "dec") setQty(id, qty - 1);
    if (btn.dataset.action === "remove") setQty(id, 0);
  });

  $("#checkout-button").addEventListener("click", openCheckout);

  $("#checkout-content").addEventListener("submit", (e) => {
    if (e.target.id !== "checkout-form") return;
    e.preventDefault();
    placeOrder(e.target);
  });

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    });
  });

  $("#newsletter").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast("Thanks! You're on the list (demo only)");
  });

  // ---------- Init ----------
  $("#stat-products").textContent = PRODUCTS.length;
  renderCategories();
  renderDeals();
  renderGrid();
  renderCart();
})();
