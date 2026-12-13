/* Merchant configuration: replace these client-side settings before launch.
   A static browser app cannot securely authenticate staff or process payments. */
const STORE_CONFIG = {
  adminPin: "3224",
  paymentSetupNotice: {
    id: "Kanal pembayaran merchant belum terhubung. Pratinjau dan referensi ini bukan instruksi transfer aktif; hubungi toko untuk pembayaran.",
    en: "Merchant payment processing is not connected. This preview and reference are not active transfer instructions; contact the store to pay."
  },
  paymentRecipients: { qris: "", paynowUen: "", virtualAccount: "" }
};

const STORAGE_KEYS = {
  cart: "setanSalto.cart.v1",
  orders: "setanSalto.orders.v1",
  language: "setanSalto.language",
  currency: "setanSalto.currency",
  currentInvoice: "setanSalto.currentInvoice"
};
const SIZE_CODES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];
const ORDER_FLOW = [
  "PAID / SIAP KIRIM", "PROCESSING", "PACKED", "SHIPPED",
  "IN_TRANSIT", "OUT_FOR_DELIVERY", "DELIVERED"
];
const TEXT = {
  id: {
    navCatalog: "Katalog", navSize: "Size chart", bag: "TAS",
    heroEyebrow: "Streetwear independen · Tangsel ke Singapura",
    heroTitle: 'GAYA BIASA ITU <span class="accent">TERLALU JINAK.</span>',
    heroCopy: "NOCTURNE 3224 adalah brand independent dark streetwear asal Tangerang Selatan yang memadukan estetika underground, biker culture, dan grafis cyclepank yang provokatif. Menghadirkan rilisan kaos berbahan Cotton Combed 24s berkualitas dengan desain berkarakter kuat, NOCTURNE 3224 dirancang untuk ekspresi bebas tanpa batas.",
    shopCollection: "Lihat koleksi", materialFit: "Bahan & potongan", shippingFrom: "Dikirim dari", international: "Pengiriman internasional",
    catalogTitle: "Koleksi terbaru", catalogCount: "10 DESAIN ORIGINAL",
    filterAll: "Semua", filterBiker: "Biker", filterGraphic: "Grafis", filterClub: "Club", filterExport: "Catatan ekspor",
    searchPlaceholder: "Cari desain...", detail: "Lihat detail", noProducts: "Tidak ada produk yang cocok dengan pencarian.",
    footerOrigin: "Dikirim dari Tangerang Selatan, Indonesia",
    category: "Kategori", color: "Warna", stock: "Stok", available: "Tersedia", brand: "Merek", origin: "Asal produk",
    material: "Bahan", fit: "Potongan", motif: "Motif", productDetails: "Detail produk", productDescription: "Kaos graphic streetwear berbahan nyaman untuk dipakai harian.",
    selectSize: "Pilih ukuran", sizeGuide: "Lihat panduan ukuran", addToCart: "Tambah ke keranjang",
    productAdded: "Produk ditambahkan ke tas.", exportNote: "Catatan pengiriman Singapura",
    paynowUen: "PayNow UEN", virtualAccount: "Virtual Account", onlinePayment: "Pembayaran online",
    sizeTitle: "Panduan ukuran internasional", sizeIntro: "Pilih ukuran dengan membandingkan kaos sejenis yang diukur rata. Semua ukuran regular fit unisex.",
    sizeTolerance: "Toleransi jahitan: ±1–2 cm · Regular Fit Unisex.",
    checkoutTitle: "Checkout", checkoutEyebrow: "DETAIL PESANAN · KIRIM DARI TANGSEL",
    emptyCart: "Tas belanja masih kosong.", continueShopping: "Lanjut belanja",
    orderSummary: "Ringkasan pesanan", shippingDestination: "Tujuan pengiriman", indonesia: "Indonesia", singapore: "Singapura",
    localShipping: "Pengiriman lokal · dari Tangsel", sgShipping: "Pengiriman ekspor · Tangsel ke Singapura",
    recipient: "Nama penerima", address: "Alamat lengkap & kode pos", email: "Email (opsional)",
    paymentMethod: "Metode pembayaran", qris: "QRIS", bankTransfer: "Transfer bank / Virtual Account", paynow: "PayNow Singapore",
    chooseCurrency: "Pilih mata uang pembayaran", currencyIDR: "Rupiah Indonesia", currencySGD: "Dolar Singapura",
    cardPayment: "Kartu / pembayaran online", subtotal: "Subtotal produk", shipping: "Ongkir", gst: "Estimasi SG GST 9% (produk + ongkir)",
    totalDue: "Total tagihan", placeOrder: "Buat pesanan · menunggu pembayaran", checkoutNotice: "Harga IDR dan SGD ditetapkan terpisah tanpa konversi. Pajak dan ongkir adalah estimasi; biaya impor final ditentukan oleh otoritas Singapura.",
    required: "Wajib diisi", paymentInstructions: "Instruksi pembayaran", invoice: "Nomor invoice", orderStatus: "Status pesanan",
    pending: "PENDING / MENUNGGU PEMBAYARAN", paymentDue: "Jumlah tagihan", selectedMethod: "Metode pembayaran",
    paymentNotReady: "Pengaturan pembayaran merchant diperlukan sebelum transfer.", reference: "Referensi pembayaran",
    qrisPreview: "Pratinjau QR · bukan kode pembayaran aktif", paynowQRPreview: "PayNow QR · bukan kode pembayaran aktif",
    confirmPayment: "Saya Sudah Bayar (Konfirmasi Pembayaran)", confirmationSent: "Konfirmasi pembayaran terkirim. Pesanan tetap menunggu verifikasi merchant.",
    confirmationPending: "Belum dikonfirmasi", confirmationSubmitted: "Konfirmasi terkirim",
    items: "Item pesanan", thankYou: "Terima kasih. Pesanan Anda tersimpan dan menunggu verifikasi pembayaran.",
    adminTitle: "Dashboard merchant", adminLoginTitle: "Akses admin",
    adminLoginCopy: "Masukkan PIN merchant untuk melihat pesanan yang tersimpan di browser ini.",
    adminSecurityNotice: "PIN di browser tidak mengamankan data; batasi akses perangkat ini.",
    adminPinLabel: "PIN Admin", adminLoginButton: "Buka dashboard", adminLogout: "Keluar",
    wrongPin: "PIN salah! Akses ditolak.", statPaidOrders: "Pesanan lunas", statRevenue: "Omzet IDR",
    statRevenueSgd: "Omzet SGD", statSg: "Pesanan ekspor Singapura", statGst: "GST IDR", statGstSgd: "GST SGD", ordersTitle: "Kelola pesanan",
    noOrders: "Belum ada pesanan masuk", paymentConfirmed: "Konfirmasi pembayaran",
    statusPending: "Menunggu pembayaran", statusPaid: "Pembayaran terverifikasi", statusProcessing: "Pesanan diproses",
    statusPacked: "Dikemas", statusShipped: "Diserahkan ke kurir", statusInTransit: "Dalam perjalanan",
    statusOutForDelivery: "Sedang diantar", statusDelivered: "Pesanan diterima",
    trackingTitle: "Lacak pesanan", trackingNumber: "Nomor resi", courier: "Kurir",
    receiptTitle: "Bukti pembayaran / kwitansi", receiptNotice: "Dibuat otomatis setelah merchant memverifikasi pembayaran.", downloadReceipt: "Unduh bukti pembayaran",
    reviewTitle: "Beri rating dan ulasan", rating: "Rating", reviewPlaceholder: "Ceritakan pengalaman Anda memakai produk ini",
    submitReview: "Kirim ulasan", reviewSaved: "Terima kasih, ulasan Anda tersimpan.",
    reviewPending: "Ulasan tersedia setelah pesanan diterima.", noReviews: "Belum ada ulasan.",
    confirmNotReceived: "Belum ada konfirmasi pelanggan", paymentConfirmationReceived: "Pelanggan mengonfirmasi pembayaran",
    statusUpdated: "Status pesanan diperbarui.", thInvoice: "Invoice / tanggal", thCustomer: "Pembeli / tujuan",
    thItems: "Produk", thTotal: "Total / pembayaran", thPaymentConfirmation: "Konfirmasi pembayaran", thStatus: "Status pesanan"
  },
  en: {
    navCatalog: "Catalog", navSize: "Size chart", bag: "BAG",
    heroEyebrow: "Independent streetwear · Tangsel to Singapore",
    heroTitle: 'ORDINARY STYLE IS <span class="accent">TOO TAME.</span>',
    heroCopy: "NOCTURNE 3224 is an independent dark streetwear brand from South Tangerang, blending underground aesthetics, biker culture, and provocative Cyclepank graphics. Its quality Cotton Combed 24s tees feature bold designs, made for limitless self-expression.",
    shopCollection: "Shop collection", materialFit: "Material & fit", shippingFrom: "Shipping from", international: "International shipping",
    catalogTitle: "Current collection", catalogCount: "10 ORIGINAL GRAPHICS",
    filterAll: "All", filterBiker: "Biker", filterGraphic: "Graphic", filterClub: "Club", filterExport: "Export notes",
    searchPlaceholder: "Search designs...", detail: "View details", noProducts: "No products match your search.",
    footerOrigin: "Shipped from South Tangerang, Indonesia",
    category: "Category", color: "Color", stock: "Stock", available: "Available", brand: "Brand", origin: "Product origin",
    material: "Material", fit: "Fit", motif: "Artwork", productDetails: "Product details", productDescription: "A streetwear graphic tee made for comfortable everyday wear.",
    selectSize: "Select size", sizeGuide: "View size guide", addToCart: "Add to cart",
    productAdded: "Added to your bag.", exportNote: "Singapore shipping note",
    paynowUen: "PayNow UEN", virtualAccount: "Virtual Account", onlinePayment: "Online payment",
    sizeTitle: "International size chart", sizeIntro: "Choose a size by measuring a similar garment flat. All sizes are regular fit unisex.",
    sizeTolerance: "Stitching tolerance: ±1–2 cm · Regular Fit Unisex.",
    checkoutTitle: "Checkout", checkoutEyebrow: "ORDER DETAILS · SHIPS FROM TANGSEL",
    emptyCart: "Your shopping bag is empty.", continueShopping: "Continue shopping",
    orderSummary: "Order summary", shippingDestination: "Shipping destination", indonesia: "Indonesia", singapore: "Singapore",
    localShipping: "Domestic shipping · from Tangsel", sgShipping: "Export shipping · Tangsel to Singapore",
    recipient: "Recipient name", address: "Full address & postal code", email: "Email (optional)",
    paymentMethod: "Payment method", qris: "QRIS", bankTransfer: "Bank transfer / Virtual Account", paynow: "PayNow Singapore",
    chooseCurrency: "Choose payment currency", currencyIDR: "Indonesian rupiah", currencySGD: "Singapore dollar",
    cardPayment: "Card / online payment", subtotal: "Product subtotal", shipping: "Shipping", gst: "Estimated SG GST 9% (goods + shipping)",
    totalDue: "Total due", placeOrder: "Place order · pending payment", checkoutNotice: "IDR and SGD prices are set separately without conversion. Tax and shipping are estimates; final import charges are determined by Singapore authorities.",
    required: "Required", paymentInstructions: "Payment instructions", invoice: "Invoice number", orderStatus: "Order status",
    pending: "PENDING / AWAITING PAYMENT", paymentDue: "Amount due", selectedMethod: "Payment method",
    paymentNotReady: "Merchant payment setup is required before transfer.", reference: "Payment reference",
    qrisPreview: "QR preview · not an active payment code", paynowQRPreview: "PayNow QR · not an active payment code",
    confirmPayment: "I Have Paid (Submit Confirmation)", confirmationSent: "Payment confirmation submitted. The order remains pending merchant verification.",
    confirmationPending: "Not confirmed", confirmationSubmitted: "Confirmation submitted",
    items: "Order items", thankYou: "Thank you. Your order is saved and awaiting payment verification.",
    adminTitle: "Merchant dashboard", adminLoginTitle: "Admin access",
    adminLoginCopy: "Enter your merchant PIN to view orders stored in this browser.",
    adminSecurityNotice: "A browser PIN does not secure customer data; restrict access to this device.",
    adminPinLabel: "Admin PIN", adminLoginButton: "Open dashboard", adminLogout: "Log out",
    wrongPin: "PIN salah! Akses ditolak.", statPaidOrders: "Paid orders", statRevenue: "Revenue (IDR)",
    statRevenueSgd: "Revenue (SGD)", statSg: "Singapore export orders", statGst: "GST (IDR)", statGstSgd: "GST (SGD)", ordersTitle: "Order management",
    noOrders: "Belum ada pesanan masuk", paymentConfirmed: "Payment confirmation",
    statusPending: "Awaiting payment", statusPaid: "Payment verified", statusProcessing: "Being processed",
    statusPacked: "Packed", statusShipped: "Handed to courier", statusInTransit: "In transit",
    statusOutForDelivery: "Out for delivery", statusDelivered: "Delivered",
    trackingTitle: "Track your order", trackingNumber: "Tracking number", courier: "Courier",
    receiptTitle: "Payment receipt", receiptNotice: "Generated automatically after the merchant verifies payment.", downloadReceipt: "Download payment receipt",
    reviewTitle: "Rate and review", rating: "Rating", reviewPlaceholder: "Tell us about your experience with this product",
    submitReview: "Submit review", reviewSaved: "Thank you, your review has been saved.",
    reviewPending: "Reviews are available after your order is delivered.", noReviews: "No reviews yet.",
    confirmNotReceived: "Customer has not confirmed", paymentConfirmationReceived: "Customer confirmed payment",
    statusUpdated: "Order status updated.", thInvoice: "Invoice / date", thCustomer: "Customer / destination",
    thItems: "Items", thTotal: "Total / payment", thPaymentConfirmation: "Payment confirmation", thStatus: "Order status"
  }
};

function readStorage(key, fallback) {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error(`Invalid saved store data for ${key}.`, error);
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save store data for ${key}.`, error);
    window.alert("Data could not be saved in this browser. Check storage availability and try again.");
    return false;
  }
}

let language = localStorage.getItem(STORAGE_KEYS.language) === "en" ? "en" : "id";
let currency = localStorage.getItem(STORAGE_KEYS.currency) === "SGD" ? "SGD" : "IDR";
let cart = readStorage(STORAGE_KEYS.cart, []);
let orders = readStorage(STORAGE_KEYS.orders, []);
let catalogFilter = "all";
let checkoutDestination = "ID";
let checkoutPayment = "QRIS";
let checkoutState = { name: "", address: "", email: "" };

function t(key) {
  return TEXT[language][key] || TEXT.id[key] || key;
}

function escapeHTML(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function money(value, selectedCurrency = currency) {
  const amount = Number(value) || 0;
  if (selectedCurrency === "SGD") {
    return `S$${amount.toFixed(2)}`;
  }
  return `Rp${Math.round(amount).toLocaleString("id-ID")}`;
}

function priceForCurrency(product, selectedCurrency = currency) {
  return selectedCurrency === "SGD" ? product.priceSGD : product.priceIDR;
}

function orderAmount(order, field) {
  const amountField = `${field}Amount`;
  if (Number.isFinite(order[amountField])) return order[amountField];
  return Number(order[`${field}IDR`]) || 0;
}

function orderCurrency(order) {
  return order.currency === "SGD" ? "SGD" : "IDR";
}

function applyLanguageAndCurrency() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const key = node.dataset.i18n;
    if (TEXT[language][key]) node.innerHTML = TEXT[language][key];
  });
  document.querySelectorAll("[data-lang]").forEach(button => button.classList.toggle("active", button.dataset.lang === language));
  document.querySelectorAll("[data-currency]").forEach(button => button.classList.toggle("active", button.dataset.currency === currency));
  const search = document.querySelector("[data-search]");
  if (search) search.placeholder = t("searchPlaceholder");
  updateBagCount();
}

function updateBagCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll("[data-bag-count]").forEach(node => { node.textContent = String(count); });
}

function productById(id) {
  return STORE_DATA.products.find(product => product.id === id);
}

function localizedColor(color) {
  if (language === "en") return color === "Putih" ? "White" : color === "Hitam" ? "Black" : color;
  return color;
}

function localizedCategory(category) {
  if (language === "en") return category === "Grafis" ? "Graphic" : category;
  return category;
}

function productImageMarkup(product, extraClass = "") {
  const fallback = `<div class="image-fallback ${extraClass}" role="img" aria-label="${escapeHTML(product.title)}"><div class="fallback-shirt"><span>${escapeHTML(product.frontText)}</span></div></div>`;
  return `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.title)}" data-product-image data-fallback="${escapeHTML(fallback)}">`;
}

function bindProductImageFallbacks(root = document) {
  root.querySelectorAll("[data-product-image]").forEach(image => {
    image.addEventListener("error", () => {
      if (image.dataset.fallbackApplied) return;
      image.dataset.fallbackApplied = "true";
      image.outerHTML = image.dataset.fallback;
    }, { once: true });
  });
}

function renderCatalog() {
  const grid = document.querySelector("[data-product-grid]");
  if (!grid) return;
  const query = (document.querySelector("[data-search]")?.value || "").trim().toLowerCase();
  const shown = STORE_DATA.products.filter(product => {
    const matchesFilter = catalogFilter === "all" ||
      (catalogFilter === "sg-note" ? Boolean(product.exportNote) : product.category === catalogFilter);
    return matchesFilter && `${product.title} ${product.model} ${product.id} ${product.motif}`.toLowerCase().includes(query);
  });
  grid.innerHTML = shown.length ? shown.map(product => `
    <a class="product-card" href="product.html?id=${encodeURIComponent(product.id)}">
      <div class="product-visual">${productImageMarkup(product)}<span class="product-code">${escapeHTML(product.id)}</span></div>
      <div class="product-info">
        <div class="product-meta"><span>${escapeHTML(localizedColor(product.color))} · 24S</span><span>XS–4XL</span></div>
        <h3>${escapeHTML(product.title)}</h3>
        <div class="product-bottom"><span class="price">${money(priceForCurrency(product))}</span><span class="text-link">${t("detail")} →</span></div>
      </div>
    </a>`).join("") : `<div class="empty-state">${t("noProducts")}</div>`;
  bindProductImageFallbacks(grid);
  document.querySelectorAll("[data-filter]").forEach(button => button.classList.toggle("active", button.dataset.filter === catalogFilter));
}

function renderProductDetail() {
  const root = document.querySelector("[data-product-detail]");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const product = productById(id) || STORE_DATA.products[0];
  const reviews = orders.filter(order => order.status === "DELIVERED" && order.review &&
    order.items.some(item => item.productId === product.id));
  const averageRating = reviews.length
    ? (reviews.reduce((sum, order) => sum + order.review.rating, 0) / reviews.length).toFixed(1)
    : null;
  document.title = `${product.title} — ${STORE_DATA.brand}`;
  document.querySelector("[data-product-breadcrumb]").textContent = product.title;
  root.innerHTML = `
    <article class="product-detail">
      <div class="detail-visual">${productImageMarkup(product)}</div>
      <div class="detail-copy">
        <span class="eyebrow">${escapeHTML(product.id)} · ${escapeHTML(product.model)}</span>
        <h1 class="display">${escapeHTML(product.title)}</h1>
        <div class="detail-price">${money(priceForCurrency(product))}</div>
        <p>${escapeHTML(language === "id" ? product.notes : product.notesEN)}</p>
        <dl class="spec-list">
          <dt>${t("material")}</dt><dd>${escapeHTML(product.material)}</dd>
          <dt>${t("fit")}</dt><dd>Regular Fit · Unisex</dd>
          <dt>${t("brand")}</dt><dd>${escapeHTML(STORE_DATA.brand)} · CYCLEPANK</dd>
          <dt>${t("category")}</dt><dd>${escapeHTML(localizedCategory(product.category))}</dd>
          <dt>${t("color")}</dt><dd>${escapeHTML(localizedColor(product.color))}</dd>
          <dt>${t("motif")}</dt><dd>${escapeHTML(product.motif)}</dd>
          <dt>${t("stock")}</dt><dd>${t("available")} · XS–4XL</dd>
          <dt>${t("origin")}</dt><dd>Kota Tangerang Selatan, Indonesia</dd>
        </dl>
        ${product.exportNote ? `<div class="note-box"><strong>${t("exportNote")}</strong><br>${escapeHTML(language === "id" ? product.exportNote : product.exportNoteEN)}</div>` : ""}
        <div class="field"><label for="product-size">${t("selectSize")}</label>
          <select class="size-select" id="product-size" data-size-select>${SIZE_CODES.map(size => `<option value="${size}"${size === "L" ? " selected" : ""}>${size}</option>`).join("")}</select>
        </div>
        <p><a class="text-link" href="size-chart.html">${t("sizeGuide")} →</a></p>
        <button class="button" type="button" data-add-product="${escapeHTML(product.id)}">${t("addToCart")}</button>
        <p class="size-note" role="status" data-product-feedback></p>
        <section class="reviews">
          <h2>${t("reviewTitle")}${averageRating ? ` · ★ ${averageRating} (${reviews.length})` : ""}</h2>
          ${reviews.length ? reviews.map(order => `<article class="review-card">
            <strong>${"★".repeat(order.review.rating)}${"☆".repeat(5 - order.review.rating)}</strong>
            <p>${escapeHTML(order.review.text)}</p>
            <small>${escapeHTML(order.customer)} · ${escapeHTML(new Date(order.review.createdAt).toLocaleDateString(language === "id" ? "id-ID" : "en-SG"))}</small>
          </article>`).join("") : `<p class="size-note">${t("noReviews")}</p>`}
        </section>
      </div>
    </article>`;
  bindProductImageFallbacks(root);
}

function renderSizeTable() {
  const body = document.querySelector("[data-size-table]");
  if (!body) return;
  body.innerHTML = STORE_DATA.sizes.map(row => `<tr><td>${row.size}</td><td>${row.width}</td><td>${row.length}</td><td>${escapeHTML(row.fit)}</td></tr>`).join("");
}

function cartTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const product = productById(item.productId);
    return sum + (product ? priceForCurrency(product) : item.priceIDR || 0) * item.quantity;
  }, 0);
  const shipping = STORE_DATA.shipping[currency][checkoutDestination];
  const gstBase = (subtotal + shipping) * STORE_DATA.singaporeGstRate;
  const gst = checkoutDestination !== "SG" ? 0
    : currency === "SGD" ? Math.round(gstBase * 100) / 100 : Math.round(gstBase);
  return { subtotal, shipping, gst, total: subtotal + shipping + gst };
}

function paymentChoices() {
  return currency === "SGD"
    ? [{ id: "PAYNOW", label: t("paynow") }, { id: "CARD", label: t("cardPayment") }]
    : [{ id: "QRIS", label: t("qris") }, { id: "VA", label: t("bankTransfer") }];
}

function storeCheckoutInput(event) {
  const target = event.target;
  if (target.matches("[data-customer-name]")) checkoutState.name = target.value;
  if (target.matches("[data-customer-address]")) checkoutState.address = target.value;
  if (target.matches("[data-customer-email]")) checkoutState.email = target.value;
}

function renderOrderHistory() {
  if (!orders.length) return "";
  return `<section class="panel stack"><h2>${t("trackingTitle")}</h2>
    ${orders.map(order => `<div class="cart-line">
      <div><strong class="mono">${escapeHTML(order.invoice)}</strong><div class="cart-line-meta">${statusLabel(order.status)} · ${money(orderAmount(order, "total"), orderCurrency(order))}</div></div>
      <button class="button secondary" type="button" data-view-order="${escapeHTML(order.invoice)}">${t("trackingTitle")}</button>
    </div>`).join("")}
  </section>`;
}

function renderCheckout() {
  const root = document.querySelector("[data-checkout-root]");
  if (!root) return;
  const invoice = localStorage.getItem(STORAGE_KEYS.currentInvoice);
  const activeOrder = invoice ? orders.find(order => order.invoice === invoice) : null;
  if (activeOrder) {
    if (activeOrder.status === "PENDING / MENUNGGU PEMBAYARAN") renderPaymentInstructions(root, activeOrder);
    else renderOrderTracking(root, activeOrder);
    if (orders.length > 1) root.insertAdjacentHTML("beforeend", renderOrderHistory());
    return;
  }
  if (!cart.length) {
    root.innerHTML = `${renderOrderHistory()}<section class="panel empty-state"><p>${t("emptyCart")}</p><a class="button" href="index.html#catalog">${t("continueShopping")}</a></section>`;
    return;
  }

  const totals = cartTotals();
  const choices = paymentChoices();
  if (!choices.some(choice => choice.id === checkoutPayment)) checkoutPayment = choices[0].id;
  const lines = cart.map((item, index) => {
    const product = productById(item.productId);
    if (!product) return "";
    return `<div class="cart-line">
      <div><div class="cart-line-title">${escapeHTML(product.title)}</div><div class="cart-line-meta">${escapeHTML(item.size)} · ${escapeHTML(localizedColor(product.color))} · ${money(priceForCurrency(product))}</div></div>
      <div class="quantity"><button type="button" aria-label="Remove one" data-quantity="${index}" data-delta="-1">−</button><span>${item.quantity}</span><button type="button" aria-label="Add one" data-quantity="${index}" data-delta="1">+</button></div>
    </div>`;
  }).join("");

  root.innerHTML = `${renderOrderHistory()}<form class="checkout-layout" data-checkout-form>
    <div class="stack">
      <section class="panel"><h2>${t("orderSummary")}</h2>${lines}
        <div style="padding-top:12px"><a class="text-link" href="index.html#catalog">${t("continueShopping")}</a></div>
      </section>
      <section class="panel">
        <h2>${t("shippingDestination")}</h2>
        <div class="destination-options">
          <button type="button" class="choice ${checkoutDestination === "ID" ? "active" : ""}" data-destination="ID"><strong>${t("indonesia")}</strong><small>${t("localShipping")}</small></button>
          <button type="button" class="choice ${checkoutDestination === "SG" ? "active" : ""}" data-destination="SG"><strong>${t("singapore")}</strong><small>${t("sgShipping")} · GST 9%</small></button>
        </div>
        <div class="field"><label for="recipient">${t("recipient")} *</label><input id="recipient" class="form-control" data-customer-name required autocomplete="name" value="${escapeHTML(checkoutState.name)}"></div>
        <div class="field"><label for="address">${t("address")} *</label><textarea id="address" class="form-control" rows="3" data-customer-address required autocomplete="street-address">${escapeHTML(checkoutState.address)}</textarea></div>
        <div class="field"><label for="email">${t("email")}</label><input id="email" type="email" class="form-control" data-customer-email autocomplete="email" value="${escapeHTML(checkoutState.email)}"></div>
      </section>
      <section class="panel"><h2>${t("paymentMethod")}</h2>
        <p class="field-label">${t("chooseCurrency")}</p>
        <div class="destination-options">
          <button type="button" class="choice ${currency === "IDR" ? "active" : ""}" data-currency="IDR"><strong>IDR</strong><small>${t("currencyIDR")}</small></button>
          <button type="button" class="choice ${currency === "SGD" ? "active" : ""}" data-currency="SGD"><strong>SGD</strong><small>${t("currencySGD")}</small></button>
        </div>
        <div class="payment-options">
        ${choices.map(choice => `<button type="button" class="choice ${checkoutPayment === choice.id ? "active" : ""}" data-payment="${choice.id}"><strong>${escapeHTML(choice.label)}</strong><small>${currency} settlement</small></button>`).join("")}
      </div></section>
    </div>
    <aside class="panel stack">
      <h2>${t("orderSummary")}</h2>
      <div class="totals">
        <div class="total-row"><span>${t("subtotal")}</span><strong>${money(totals.subtotal)}</strong></div>
        <div class="total-row"><span>${t("shipping")}</span><strong>${money(totals.shipping)}</strong></div>
        ${checkoutDestination === "SG" ? `<div class="total-row"><span>${t("gst")}</span><strong>${money(totals.gst)}</strong></div>` : ""}
        <div class="total-row grand"><span>${t("totalDue")}</span><strong>${money(totals.total)}</strong></div>
      </div>
      <p class="notice">${t("checkoutNotice")}</p>
      <button class="button" type="submit">${t("placeOrder")}</button>
    </aside>
  </form>`;
}

function makeInvoice(destination) {
  let invoice;
  do {
    const code = Math.floor(100000 + Math.random() * 900000);
    invoice = `N3224-${destination}-${code}`;
  } while (orders.some(order => order.invoice === invoice));
  return invoice;
}

function processCheckout(event) {
  event.preventDefault();
  if (!cart.length) return;
  const form = event.target.closest("[data-checkout-form]");
  if (!form) return;
  if (!form.reportValidity()) return;
  const name = form.querySelector("[data-customer-name]").value.trim();
  const address = form.querySelector("[data-customer-address]").value.trim();
  const email = form.querySelector("[data-customer-email]").value.trim();
  if (!name || !address) return;
  const totals = cartTotals();
  const invoice = makeInvoice(checkoutDestination);
  const paymentLabels = Object.fromEntries(paymentChoices().map(choice => [choice.id, choice.label]));
  const order = {
    invoice,
    createdAt: new Date().toISOString(),
    customer: name,
    address,
    email,
    destination: checkoutDestination,
    items: cart.map(item => ({ ...item })),
    paymentMethod: paymentLabels[checkoutPayment] || checkoutPayment,
    paymentMethodId: checkoutPayment,
    currency,
    paymentCode: `${invoice}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    subtotalAmount: totals.subtotal,
    shippingAmount: totals.shipping,
    gstAmount: totals.gst,
    totalAmount: totals.total,
    paymentConfirmationSubmitted: false,
    status: "PENDING / MENUNGGU PEMBAYARAN",
    statusHistory: [{ status: "PENDING / MENUNGGU PEMBAYARAN", at: new Date().toISOString() }],
    courier: "",
    trackingNumber: "",
    paymentReceipt: null,
    review: null
  };
  const nextOrders = [order, ...orders];
  if (!saveStorage(STORAGE_KEYS.orders, nextOrders)) return;
  orders = nextOrders;
  cart = [];
  if (!saveStorage(STORAGE_KEYS.cart, cart)) {
    orders = orders.filter(saved => saved.invoice !== invoice);
    saveStorage(STORAGE_KEYS.orders, orders);
    return;
  }
  localStorage.setItem(STORAGE_KEYS.currentInvoice, invoice);
  updateBagCount();
  renderCheckout();
}

function makeQRPattern(seed) {
  const cells = [];
  let state = 0;
  for (const char of seed) state = (state * 31 + char.charCodeAt(0)) >>> 0;
  for (let index = 0; index < 169; index++) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const row = Math.floor(index / 13);
    const col = index % 13;
    const finder = (row < 3 && col < 3) || (row < 3 && col > 9) || (row > 9 && col < 3);
    const dark = finder
      ? row === 0 || row === 2 || col === 0 || col === 2 || (row === 1 && col === 1) ||
        (row === 0 && col > 9) || (row === 2 && col > 9) || (col === 11 && row < 3) ||
        (row > 9 && (col === 0 || col === 2)) || (col === 1 && row === 11)
      : (state & 1) === 1;
    cells.push(`<i class="${dark ? "dark" : ""}"></i>`);
  }
  return `<div class="qr-pattern" aria-hidden="true">${cells.join("")}</div>`;
}

function renderPaymentInstructions(root, order) {
  const label = escapeHTML(order.paymentMethod);
  const isQR = order.paymentMethodId === "QRIS" || order.paymentMethodId === "PAYNOW";
  const details = order.paymentMethodId === "PAYNOW"
    ? `${t("paynowUen")}${STORE_CONFIG.paymentRecipients.paynowUen ? `: ${escapeHTML(STORE_CONFIG.paymentRecipients.paynowUen)}` : ""}`
    : order.paymentMethodId === "VA"
      ? `${t("virtualAccount")}${STORE_CONFIG.paymentRecipients.virtualAccount ? `: ${escapeHTML(STORE_CONFIG.paymentRecipients.virtualAccount)}` : ""}`
      : order.paymentMethodId === "QRIS"
        ? `QRIS${STORE_CONFIG.paymentRecipients.qris ? `: ${escapeHTML(STORE_CONFIG.paymentRecipients.qris)}` : ""}`
        : t("onlinePayment");
  const submitted = order.paymentConfirmationSubmitted;
  const itemSummary = order.items.map(item => {
    const product = productById(item.productId);
    return `${product ? escapeHTML(product.title) : escapeHTML(item.productId)} · ${escapeHTML(item.size)} × ${item.quantity}`;
  }).join("<br>");
  root.innerHTML = `<section class="stack">
    <div class="panel">
      <span class="status">${t("pending")}</span>
      <h2 style="margin-top:14px">${t("paymentInstructions")}</h2>
      <p>${t("thankYou")}</p>
      <div class="spec-list">
        <dt>${t("invoice")}</dt><dd class="mono">${escapeHTML(order.invoice)}</dd>
        <dt>${t("orderStatus")}</dt><dd>${statusLabel(order.status)}</dd>
        <dt>${t("selectedMethod")}</dt><dd>${label}</dd>
        <dt>${t("paymentDue")}</dt><dd>${money(orderAmount(order, "total"), orderCurrency(order))}</dd>
      </div>
      ${isQR ? `<div class="payment-visual"><div style="text-align:center">${makeQRPattern(order.paymentCode)}<div class="mono" style="margin-top:10px;font-size:9px;color:#aaa">${order.paymentMethodId === "PAYNOW" ? t("paynowQRPreview") : t("qrisPreview")}</div></div></div>` : ""}
      ${order.paymentMethodId === "VA" ? `<div class="payment-visual"><div><p class="mono">${t("reference")}</p><strong class="instruction-code">${escapeHTML(order.paymentCode)}</strong></div></div>` : ""}
      <p class="mono" style="font-size:11px">${escapeHTML(details)} · ${t("reference")}</p>
      <p class="instruction-code">${escapeHTML(order.paymentCode)}</p>
      <p class="notice">${escapeHTML(STORE_CONFIG.paymentSetupNotice[language])}</p>
      <button class="button ${submitted ? "secondary" : ""}" type="button" data-confirm-payment="${escapeHTML(order.invoice)}"${submitted ? " disabled" : ""}>${submitted ? t("confirmationSubmitted") : t("confirmPayment")}</button>
      ${submitted ? `<p class="size-note" role="status">${t("confirmationSent")}</p>` : ""}
    </div>
    ${renderTrackingPanel(order)}
    <div class="panel"><h2>${t("orderSummary")}</h2>
      <div class="cart-line"><div>${itemSummary}</div></div>
      <div class="totals">
        <div class="total-row"><span>${t("subtotal")}</span><strong>${money(orderAmount(order, "subtotal"), orderCurrency(order))}</strong></div>
        <div class="total-row"><span>${t("shipping")}</span><strong>${money(orderAmount(order, "shipping"), orderCurrency(order))}</strong></div>
        ${orderAmount(order, "gst") ? `<div class="total-row"><span>${t("gst")}</span><strong>${money(orderAmount(order, "gst"), orderCurrency(order))}</strong></div>` : ""}
        <div class="total-row grand"><span>${t("totalDue")}</span><strong>${money(orderAmount(order, "total"), orderCurrency(order))}</strong></div>
      </div>
    </div>
  </section>`;
}

function renderOrderTracking(root, order) {
  const items = order.items.map(item => {
    const product = productById(item.productId);
    return `${product ? escapeHTML(product.title) : escapeHTML(item.productId)} · ${escapeHTML(item.size)} × ${item.quantity}`;
  }).join("<br>");
  root.innerHTML = `<section class="stack">
    ${renderTrackingPanel(order)}
    <div class="panel"><h2>${t("orderSummary")}</h2>
      <div class="cart-line"><div>${items}</div></div>
      <div class="totals">
        <div class="total-row"><span>${t("subtotal")}</span><strong>${money(orderAmount(order, "subtotal"), orderCurrency(order))}</strong></div>
        <div class="total-row"><span>${t("shipping")}</span><strong>${money(orderAmount(order, "shipping"), orderCurrency(order))}</strong></div>
        ${orderAmount(order, "gst") ? `<div class="total-row"><span>${t("gst")}</span><strong>${money(orderAmount(order, "gst"), orderCurrency(order))}</strong></div>` : ""}
        <div class="total-row grand"><span>${t("totalDue")}</span><strong>${money(orderAmount(order, "total"), orderCurrency(order))}</strong></div>
      </div>
    </div>
    <div class="panel"><button class="button secondary" type="button" data-view-orders>${t("trackingTitle")}</button></div>
  </section>`;
}

function renderTrackingPanel(order) {
  const currentIndex = ORDER_FLOW.indexOf(order.status);
  const history = order.statusHistory || [{ status: order.status, at: order.createdAt }];
  const receipt = order.paymentReceipt;
  const review = order.review;
  const reviewSection = order.status !== "DELIVERED"
    ? `<p class="size-note">${t("reviewPending")}</p>`
    : review
      ? `<p class="notice">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)} · ${escapeHTML(review.text)}</p>`
      : `<form class="review-form" data-review-form="${escapeHTML(order.invoice)}">
          <label for="review-rating">${t("rating")}</label>
          <select class="form-control" id="review-rating" name="rating" required>
            <option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option>
            <option value="2">2 ★</option><option value="1">1 ★</option>
          </select>
          <label for="review-text">${t("reviewTitle")}</label>
          <textarea class="form-control" id="review-text" name="review" rows="3" maxlength="1000" placeholder="${t("reviewPlaceholder")}" required></textarea>
          <button class="button" type="submit">${t("submitReview")}</button>
        </form>`;
  const timeline = order.status === "PENDING / MENUNGGU PEMBAYARAN"
    ? `<li class="timeline-item current">${statusLabel(order.status)}</li>`
    : ORDER_FLOW.map((status, index) => {
      const event = history.slice().reverse().find(entry => entry.status === status);
      const reached = index <= currentIndex;
      const date = event ? new Date(event.at).toLocaleString(language === "id" ? "id-ID" : "en-SG") : "";
      return `<li class="timeline-item ${reached ? "complete" : ""} ${index === currentIndex ? "current" : ""}">
        <strong>${statusLabel(status)}</strong>${date ? `<small>${escapeHTML(date)}</small>` : ""}
      </li>`;
    }).join("");
  return `<section class="panel stack">
    <div class="section-heading"><div><span class="eyebrow">${escapeHTML(order.invoice)}</span><h2 class="display">${t("trackingTitle")}</h2></div>
      <span class="status ${order.status === "DELIVERED" ? "paid" : "shipped"}">${statusLabel(order.status)}</span>
    </div>
    <ol class="order-timeline">${timeline}</ol>
    ${order.courier || order.trackingNumber ? `<dl class="spec-list">
      <dt>${t("courier")}</dt><dd>${escapeHTML(order.courier || "—")}</dd>
      <dt>${t("trackingNumber")}</dt><dd class="mono">${escapeHTML(order.trackingNumber || "—")}</dd>
    </dl>` : ""}
    ${receipt ? `<div class="receipt-box">
      <h3>${t("receiptTitle")}</h3>
      <p class="size-note">${t("receiptNotice")}</p>
      <p class="mono">${escapeHTML(receipt.number)} · ${escapeHTML(new Date(receipt.issuedAt).toLocaleString(language === "id" ? "id-ID" : "en-SG"))}</p>
      <p>${money(receipt.amount, receipt.currency)} · ${escapeHTML(order.paymentMethod)}</p>
      <button class="button secondary" type="button" data-download-receipt="${escapeHTML(order.invoice)}">${t("downloadReceipt")}</button>
    </div>` : ""}
    <div><h3>${t("reviewTitle")}</h3>${reviewSection}</div>
  </section>`;
}

function submitPaymentConfirmation(invoice) {
  const order = orders.find(item => item.invoice === invoice);
  if (!order || order.status !== "PENDING / MENUNGGU PEMBAYARAN") return;
  order.paymentConfirmationSubmitted = true;
  if (saveStorage(STORAGE_KEYS.orders, orders)) renderCheckout();
}

function downloadPaymentReceipt(order) {
  const receipt = order.paymentReceipt;
  if (!receipt) return;
  const lines = [
    `${STORE_DATA.brand} - PAYMENT RECEIPT`,
    `Receipt: ${receipt.number}`,
    `Invoice: ${order.invoice}`,
    `Customer: ${order.customer}`,
    `Payment method: ${order.paymentMethod}`,
    `Amount: ${money(receipt.amount, receipt.currency)}`,
    `Paid/verified: ${new Date(receipt.issuedAt).toLocaleString(language === "id" ? "id-ID" : "en-SG")}`,
    "",
    "Generated after merchant payment verification."
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${receipt.number}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

function statusLabel(status) {
  const labels = {
    "PENDING / MENUNGGU PEMBAYARAN": "statusPending",
    "PAID / SIAP KIRIM": "statusPaid",
    PROCESSING: "statusProcessing",
    PACKED: "statusPacked",
    SHIPPED: "statusShipped",
    IN_TRANSIT: "statusInTransit",
    OUT_FOR_DELIVERY: "statusOutForDelivery",
    DELIVERED: "statusDelivered"
  };
  return t(labels[status] || "statusPending");
}

function renderAdminDashboard() {
  const root = document.querySelector("[data-admin-orders]");
  if (!root) return;
  const paidOrders = orders.filter(order => order.status !== "PENDING / MENUNGGU PEMBAYARAN");
  const paidRevenueIDR = paidOrders.filter(order => orderCurrency(order) === "IDR")
    .reduce((sum, order) => sum + orderAmount(order, "total"), 0);
  const paidRevenueSGD = paidOrders.filter(order => orderCurrency(order) === "SGD")
    .reduce((sum, order) => sum + orderAmount(order, "total"), 0);
  const singaporeOrders = orders.filter(order => order.destination === "SG").length;
  const collectedGstIDR = paidOrders.filter(order => orderCurrency(order) === "IDR")
    .reduce((sum, order) => sum + orderAmount(order, "gst"), 0);
  const collectedGstSGD = paidOrders.filter(order => orderCurrency(order) === "SGD")
    .reduce((sum, order) => sum + orderAmount(order, "gst"), 0);
  document.querySelector("[data-stat-orders]").textContent = String(paidOrders.length);
  document.querySelector("[data-stat-revenue]").textContent = money(paidRevenueIDR, "IDR");
  document.querySelector("[data-stat-revenue-sgd]").textContent = money(paidRevenueSGD, "SGD");
  document.querySelector("[data-stat-sg]").textContent = String(singaporeOrders);
  document.querySelector("[data-stat-gst]").textContent = money(collectedGstIDR, "IDR");
  document.querySelector("[data-stat-gst-sgd]").textContent = money(collectedGstSGD, "SGD");
  if (!orders.length) {
    root.innerHTML = `<tr><td class="empty-state" colspan="7">${t("noOrders")}</td></tr>`;
    return;
  }
  root.innerHTML = orders.map(order => {
    const items = order.items.map(item => {
      const product = productById(item.productId);
      return `${product ? escapeHTML(product.title) : escapeHTML(item.productId)} (${escapeHTML(item.size)}) ×${item.quantity}`;
    }).join("<br>");
    const date = new Date(order.createdAt).toLocaleString(language === "id" ? "id-ID" : "en-SG");
    return `<tr>
      <td><strong class="mono">${escapeHTML(order.invoice)}</strong><br><small>${escapeHTML(date)}</small></td>
      <td>${escapeHTML(order.customer)} · ${order.destination === "SG" ? "SG" : "ID"}<br><small>${escapeHTML(order.address)}</small></td>
      <td>${items}</td>
      <td><strong>${money(orderAmount(order, "total"), orderCurrency(order))}</strong><br><small>${escapeHTML(order.paymentMethod)}</small></td>
      <td>${order.paymentConfirmationSubmitted ? `<span class="status">${t("paymentConfirmationReceived")}</span>` : `<span class="status">${t("confirmNotReceived")}</span>`}
        ${order.paymentReceipt ? `<br><small class="mono">${escapeHTML(order.paymentReceipt.number)}</small>` : ""}</td>
      <td><input class="admin-controls" type="text" data-order-courier="${escapeHTML(order.invoice)}" placeholder="${t("courier")}" value="${escapeHTML(order.courier || "")}">
        <input class="admin-controls" type="text" data-order-tracking="${escapeHTML(order.invoice)}" placeholder="${t("trackingNumber")}" value="${escapeHTML(order.trackingNumber || "")}"></td>
      <td><select class="admin-controls" data-order-status="${escapeHTML(order.invoice)}" aria-label="${escapeHTML(order.invoice)} status">
        <option value="PENDING / MENUNGGU PEMBAYARAN"${order.status === "PENDING / MENUNGGU PEMBAYARAN" ? " selected" : ""}>${t("statusPending")}</option>
        <option value="PAID / SIAP KIRIM"${order.status === "PAID / SIAP KIRIM" ? " selected" : ""}>${t("statusPaid")}</option>
        ${ORDER_FLOW.slice(1).map(status => `<option value="${status}"${order.status === status ? " selected" : ""}>${statusLabel(status)}</option>`).join("")}
      </select></td>
    </tr>`;
  }).join("");
}

function initializeAdmin() {
  const form = document.querySelector("[data-admin-form]");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const input = form.querySelector("#admin-pin");
    if (input.value === STORE_CONFIG.adminPin) {
      document.querySelector("[data-admin-login]").classList.add("hidden");
      document.querySelector("[data-admin-dashboard]").classList.remove("hidden");
      renderAdminDashboard();
    } else {
      const error = document.querySelector("[data-admin-error]");
      error.textContent = "PIN salah! Akses ditolak.";
      error.classList.remove("hidden");
      input.select();
    }
  });
}

function bindEvents() {
  document.addEventListener("click", event => {
    const target = event.target.closest("button, [data-filter]");
    if (!target) return;
    if (target.dataset.lang) {
      language = target.dataset.lang;
      localStorage.setItem(STORAGE_KEYS.language, language);
      applyLanguageAndCurrency();
      rerenderCurrentPage();
    }
    if (target.dataset.currency) {
      currency = target.dataset.currency;
      localStorage.setItem(STORAGE_KEYS.currency, currency);
      applyLanguageAndCurrency();
      rerenderCurrentPage();
    }
    if (target.dataset.filter) {
      catalogFilter = target.dataset.filter;
      renderCatalog();
    }
    if (target.dataset.addProduct) {
      const product = productById(target.dataset.addProduct);
      const size = document.querySelector("[data-size-select]")?.value || "L";
      if (!product || !SIZE_CODES.includes(size)) return;
      const found = cart.find(item => item.productId === product.id && item.size === size);
      if (found) found.quantity += 1;
      else cart.push({ productId: product.id, size, priceIDR: product.priceIDR, priceSGD: product.priceSGD, quantity: 1 });
      if (saveStorage(STORAGE_KEYS.cart, cart)) {
        updateBagCount();
        const feedback = document.querySelector("[data-product-feedback]");
        if (feedback) feedback.textContent = t("productAdded");
      }
    }
    if (target.dataset.destination) {
      checkoutState = collectCheckoutState();
      checkoutDestination = target.dataset.destination;
      checkoutPayment = paymentChoices()[0].id;
      renderCheckout();
    }
    if (target.dataset.payment) {
      checkoutState = collectCheckoutState();
      checkoutPayment = target.dataset.payment;
      renderCheckout();
    }
    if (target.dataset.quantity !== undefined) {
      const index = Number(target.dataset.quantity);
      const delta = Number(target.dataset.delta);
      if (!Number.isInteger(index) || !cart[index] || ![-1, 1].includes(delta)) return;
      cart[index].quantity += delta;
      if (cart[index].quantity <= 0) cart.splice(index, 1);
      if (saveStorage(STORAGE_KEYS.cart, cart)) {
        updateBagCount();
        renderCheckout();
      }
    }
    if (target.dataset.confirmPayment) submitPaymentConfirmation(target.dataset.confirmPayment);
    if (target.dataset.viewOrder) {
      localStorage.setItem(STORAGE_KEYS.currentInvoice, target.dataset.viewOrder);
      renderCheckout();
    }
    if (target.matches("[data-view-orders]")) {
      localStorage.removeItem(STORAGE_KEYS.currentInvoice);
      renderCheckout();
    }
    if (target.dataset.downloadReceipt) {
      const order = orders.find(item => item.invoice === target.dataset.downloadReceipt);
      if (order) downloadPaymentReceipt(order);
    }
    if (target.matches("[data-admin-logout]")) {
      document.querySelector("[data-admin-dashboard]").classList.add("hidden");
      document.querySelector("[data-admin-login]").classList.remove("hidden");
      document.querySelector("#admin-pin").value = "";
    }
  });

  document.addEventListener("input", event => {
    if (event.target.matches("[data-search]")) renderCatalog();
    storeCheckoutInput(event);
  });
  document.addEventListener("change", event => {
    if (event.target.matches("[data-order-status]")) {
      const order = orders.find(item => item.invoice === event.target.dataset.orderStatus);
      if (!order) return;
      if (order.status !== event.target.value) {
        order.status = event.target.value;
        order.statusHistory = order.statusHistory || [{ status: "PENDING / MENUNGGU PEMBAYARAN", at: order.createdAt }];
        order.statusHistory.push({ status: order.status, at: new Date().toISOString() });
      }
      if (order.status !== "PENDING / MENUNGGU PEMBAYARAN" && !order.paymentReceipt) {
        order.paymentReceipt = {
          number: `N3224-R-${Date.now().toString(36).toUpperCase()}`,
          issuedAt: new Date().toISOString(),
          amount: orderAmount(order, "total"),
          currency: orderCurrency(order)
        };
      }
      if (saveStorage(STORAGE_KEYS.orders, orders)) renderAdminDashboard();
    }
    if (event.target.matches("[data-order-courier], [data-order-tracking]")) {
      const invoice = event.target.dataset.orderCourier || event.target.dataset.orderTracking;
      const order = orders.find(item => item.invoice === invoice);
      if (!order) return;
      if (event.target.matches("[data-order-courier]")) order.courier = event.target.value.trim();
      if (event.target.matches("[data-order-tracking]")) order.trackingNumber = event.target.value.trim();
      if (saveStorage(STORAGE_KEYS.orders, orders)) renderAdminDashboard();
    }
  });
  document.addEventListener("submit", event => {
    if (event.target.matches("[data-checkout-form]")) processCheckout(event);
    if (event.target.matches("[data-review-form]")) {
      event.preventDefault();
      const order = orders.find(item => item.invoice === event.target.dataset.reviewForm);
      if (!order || order.status !== "DELIVERED" || order.review) return;
      const formData = new FormData(event.target);
      const rating = Number(formData.get("rating"));
      const text = String(formData.get("review") || "").trim();
      if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !text) return;
      order.review = { rating, text, createdAt: new Date().toISOString() };
      if (saveStorage(STORAGE_KEYS.orders, orders)) renderCheckout();
    }
  });
  const checkoutRoot = document.querySelector("[data-checkout-root]");
  if (checkoutRoot) checkoutRoot.addEventListener("input", storeCheckoutInput);
}

function collectCheckoutState() {
  const root = document.querySelector("[data-checkout-root]");
  if (!root) return checkoutState;
  return {
    name: root.querySelector("[data-customer-name]")?.value || checkoutState.name,
    address: root.querySelector("[data-customer-address]")?.value || checkoutState.address,
    email: root.querySelector("[data-customer-email]")?.value || checkoutState.email
  };
}

function rerenderCurrentPage() {
  const page = document.body.dataset.page;
  if (page === "home") renderCatalog();
  if (page === "product") renderProductDetail();
  if (page === "size-chart") renderSizeTable();
  if (page === "checkout") renderCheckout();
  if (page === "admin" && !document.querySelector("[data-admin-dashboard]").classList.contains("hidden")) renderAdminDashboard();
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguageAndCurrency();
  bindEvents();
  renderCatalog();
  renderProductDetail();
  renderSizeTable();
  renderCheckout();
  initializeAdmin();
});
