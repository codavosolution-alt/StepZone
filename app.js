const STORAGE_KEY = "stepzone-store-v2";
const ADMIN_KEY = "stepzone-admin-auth";
const THEME_KEY = "stepzone-theme";
const LANG_KEY = "stepzone-lang";

const translations = {
  ar: {
    navProducts: "المنتجات", navFit: "اعرف مقاسك", navOffers: "العروض", navContact: "التواصل",
    adminLogin: "دخول الأدمن", shopNow: "تسوق الآن", findSize: "اعرف مقاسك", dropLabel: "New Drop",
    dropText: "أداء خفيف للاستخدام اليومي", statModels: "موديل متاح", statDelivery: "توصيل سريع",
    statReturns: "يوم استبدال", statFit: "مساعد مقاس", allModels: "كل الموديلات",
    productsTitle: "اختار الكوتش المناسب", fitEyebrow: "AI Fit Assistant",
    fitTitle: "خلي العميل يعرف مقاسه قبل الطلب",
    fitText: "اكتب طول القدم بالسنتيمتر، اختار عرض القدم ونوع الاستخدام، والمساعد يقترح المقاس الأنسب.",
    footLength: "طول القدم بالسنتيمتر", footWidth: "عرض القدم", regular: "عادي", wide: "عريض",
    narrow: "رفيع", usage: "الاستخدام", daily: "استخدام يومي", running: "جري وتمرين",
    style: "ستايل وخروجات", calculateSize: "احسب المقاس", limitedOffer: "عرض محدود",
    claimOffer: "استغل العرض", contactEyebrow: "تواصل معنا", contactTitle: "جاهزين نساعدك تختار المقاس والموديل",
    whatsapp: "واتساب", cart: "السلة", total: "الإجمالي", orderWhatsapp: "اطلب عبر واتساب",
    adminPanel: "لوحة التحكم", adminSignIn: "تسجيل دخول الأدمن", username: "اسم المستخدم",
    password: "كلمة المرور", login: "دخول", defaultLogin: "الافتراضي: admin / admin123",
    manageStore: "إدارة المتجر", logout: "خروج", tabProducts: "المنتجات", tabContent: "المحتوى",
    tabSettings: "الإعدادات", tabSecurity: "الأمان", productName: "اسم المنتج", price: "السعر",
    category: "القسم", imageUrl: "رابط الصورة", sizes: "المقاسات", description: "الوصف",
    featured: "مميز", saveProduct: "حفظ المنتج", clear: "تفريغ", smallTitle: "عنوان صغير",
    heroTitleInput: "عنوان الهيرو", heroTextInput: "نص الهيرو", offerTitleInput: "عنوان العرض",
    offerTextInput: "نص العرض", saveContent: "حفظ المحتوى", storeNameInput: "اسم المتجر",
    phone: "رقم الهاتف", whatsappNo: "رقم واتساب", address: "العنوان", saveSettings: "حفظ الإعدادات",
    resetStore: "استرجاع الافتراضي", oldPassword: "كلمة المرور الحالية", newPassword: "كلمة المرور الجديدة",
    confirmPassword: "تأكيد كلمة المرور", changePassword: "تغيير الباسورد", all: "الكل",
    badge: "مميز", addToCart: "أضف للسلة", sizeLabel: "مقاسات", emptyCart: "السلة فارغة.",
    loginError: "بيانات الدخول غير صحيحة.", deleteConfirm: "هل تريد حذف المنتج؟",
    resetConfirm: "سيتم حذف كل التعديلات واسترجاع البيانات الافتراضية. هل أنت متأكد؟",
    oldPassError: "كلمة المرور الحالية غير صحيحة.", passMismatch: "كلمة المرور الجديدة غير متطابقة.",
    passChanged: "تم تغيير الباسورد بنجاح.", fitResult: "المقاس المقترح",
    fitAdviceWide: "اختار موديل واسع أو زود مقاس للراحة.", fitAdviceRun: "للجري، اترك مساحة بسيطة للأصابع.",
    fitAdviceDaily: "للاستخدام اليومي، المقاس القياسي مناسب غالبا.", bestProducts: "موديلات مناسبة",
    edit: "تعديل", delete: "حذف"
  },
  en: {
    navProducts: "Products", navFit: "Find size", navOffers: "Offers", navContact: "Contact",
    adminLogin: "Admin login", shopNow: "Shop now", findSize: "Find your size", dropLabel: "New Drop",
    dropText: "Lightweight daily performance", statModels: "available models", statDelivery: "fast delivery",
    statReturns: "day exchange", statFit: "fit assistant", allModels: "All models",
    productsTitle: "Pick the right sneaker", fitEyebrow: "AI Fit Assistant",
    fitTitle: "Help customers know their size before ordering",
    fitText: "Enter foot length in centimeters, choose width and use case, and the assistant recommends the right size.",
    footLength: "Foot length in cm", footWidth: "Foot width", regular: "Regular", wide: "Wide",
    narrow: "Narrow", usage: "Usage", daily: "Daily use", running: "Running and training",
    style: "Style and outings", calculateSize: "Calculate size", limitedOffer: "Limited offer",
    claimOffer: "Claim offer", contactEyebrow: "Contact us", contactTitle: "Ready to help you choose size and model",
    whatsapp: "WhatsApp", cart: "Cart", total: "Total", orderWhatsapp: "Order via WhatsApp",
    adminPanel: "Control panel", adminSignIn: "Admin sign in", username: "Username",
    password: "Password", login: "Login", defaultLogin: "Default: admin / admin123",
    manageStore: "Manage store", logout: "Logout", tabProducts: "Products", tabContent: "Content",
    tabSettings: "Settings", tabSecurity: "Security", productName: "Product name", price: "Price",
    category: "Category", imageUrl: "Image URL", sizes: "Sizes", description: "Description",
    featured: "Featured", saveProduct: "Save product", clear: "Clear", smallTitle: "Small title",
    heroTitleInput: "Hero title", heroTextInput: "Hero text", offerTitleInput: "Offer title",
    offerTextInput: "Offer text", saveContent: "Save content", storeNameInput: "Store name",
    phone: "Phone", whatsappNo: "WhatsApp number", address: "Address", saveSettings: "Save settings",
    resetStore: "Reset defaults", oldPassword: "Current password", newPassword: "New password",
    confirmPassword: "Confirm password", changePassword: "Change password", all: "All",
    badge: "Featured", addToCart: "Add to cart", sizeLabel: "Sizes", emptyCart: "Cart is empty.",
    loginError: "Incorrect login details.", deleteConfirm: "Delete this product?",
    resetConfirm: "All edits will be removed and defaults restored. Are you sure?",
    oldPassError: "Current password is incorrect.", passMismatch: "New passwords do not match.",
    passChanged: "Password changed successfully.", fitResult: "Recommended size",
    fitAdviceWide: "Choose a wide model or go one size up for comfort.", fitAdviceRun: "For running, leave a little toe room.",
    fitAdviceDaily: "For daily use, the standard size is usually right.", bestProducts: "Suggested models",
    edit: "Edit", delete: "Delete"
  }
};

const defaultState = {
  admin: { username: "admin", password: "admin123" },
  settings: { storeName: "StepZone", phone: "+201000000000", whatsapp: "201000000000", address: "القاهرة، مصر" },
  content: {
    heroEyebrow: "تشكيلة 2026 وصلت",
    heroTitle: "كوتشات أصلية لستايل أسرع، أريح، وأجرأ.",
    heroText: "اختار موديلك من أحدث الكوتشات الأصلية، مع مقاسات دقيقة، شحن سريع، وتجربة شراء سهلة.",
    offerTitle: "خصم 20% على كوتشات الجري",
    offerText: "العرض متاح حتى نهاية الأسبوع على المقاسات المتوفرة."
  },
  products: [
    { id: "p1", name: "Nike Air Zoom Pulse", price: 2850, category: "جري", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", sizes: ["40", "41", "42", "43"], description: "تصميم خفيف وثابت مناسب للجري والتمرين اليومي.", featured: true },
    { id: "p2", name: "Adidas Street Core", price: 2400, category: "كاجوال", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80", sizes: ["39", "40", "41", "42", "44"], description: "ستايل يومي مريح مع خامة تتحمل الاستخدام الطويل.", featured: false },
    { id: "p3", name: "Puma Court Flex", price: 2150, category: "كاجوال", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80", sizes: ["40", "42", "43", "45"], description: "كوتش عملي للخروجات والمشاوير السريعة.", featured: true },
    { id: "p4", name: "Runner Max Pro", price: 3100, category: "رياضة", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80", sizes: ["41", "42", "43", "44"], description: "نعل مرن وتهوية قوية للتمارين المكثفة.", featured: false }
  ]
};

let state = loadState();
let cart = [];
let lang = localStorage.getItem(LANG_KEY) || "ar";
let currentFilter = translations[lang].all;

const $ = (selector) => document.querySelector(selector);
const els = {
  storeName: $("#storeName"), heroEyebrow: $("#heroEyebrow"), heroTitle: $("#heroTitle"), heroText: $("#heroText"),
  offerTitle: $("#offerTitle"), offerText: $("#offerText"), productGrid: $("#productGrid"), filters: $("#filters"),
  phoneLink: $("#phoneLink"), whatsappLink: $("#whatsappLink"), addressText: $("#addressText"), cartToggle: $("#cartToggle"),
  cartDrawer: $("#cartDrawer"), closeCart: $("#closeCart"), cartCount: $("#cartCount"), cartItems: $("#cartItems"),
  cartTotal: $("#cartTotal"), checkoutBtn: $("#checkoutBtn"), openAdmin: $("#openAdmin"), closeAdmin: $("#closeAdmin"),
  adminModal: $("#adminModal"), loginView: $("#loginView"), adminView: $("#adminView"), loginForm: $("#loginForm"),
  loginError: $("#loginError"), logoutBtn: $("#logoutBtn"), productForm: $("#productForm"), resetProductForm: $("#resetProductForm"),
  adminProducts: $("#adminProducts"), contentForm: $("#contentForm"), settingsForm: $("#settingsForm"),
  securityForm: $("#securityForm"), securityMessage: $("#securityMessage"), resetStore: $("#resetStore"),
  langToggle: $("#langToggle"), themeToggle: $("#themeToggle"), fitForm: $("#fitForm"), fitResult: $("#fitResult")
};

function t(key) { return translations[lang][key] || key; }
function uid() { return crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}`; }
function cleanPhone(phone) { return String(phone).replace(/[^\d]/g, ""); }
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(defaultState);
    const parsed = JSON.parse(saved);
    return { ...structuredClone(defaultState), ...parsed, admin: { ...defaultState.admin, ...(parsed.admin || {}) } };
  } catch {
    return structuredClone(defaultState);
  }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function formatPrice(price) {
  const locale = lang === "ar" ? "ar-EG" : "en-US";
  return `${Number(price).toLocaleString(locale)} ${lang === "ar" ? "ج.م" : "EGP"}`;
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  els.langToggle.textContent = lang === "ar" ? "EN" : "AR";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
}
function applyTheme() {
  const theme = localStorage.getItem(THEME_KEY) || "light";
  document.body.classList.toggle("dark", theme === "dark");
  els.themeToggle.textContent = theme === "dark" ? "☀" : "◐";
}
function renderStore() {
  applyLanguage();
  els.storeName.textContent = state.settings.storeName;
  document.title = `${state.settings.storeName} | Sneaker Store`;
  els.heroEyebrow.textContent = state.content.heroEyebrow;
  els.heroTitle.textContent = state.content.heroTitle;
  els.heroText.textContent = state.content.heroText;
  els.offerTitle.textContent = state.content.offerTitle;
  els.offerText.textContent = state.content.offerText;
  els.phoneLink.textContent = state.settings.phone;
  els.phoneLink.href = `tel:${state.settings.phone}`;
  els.whatsappLink.href = `https://wa.me/${cleanPhone(state.settings.whatsapp)}`;
  els.addressText.textContent = state.settings.address;
  renderFilters();
  renderProducts();
  renderCart();
  fillAdminForms();
}
function renderFilters() {
  const categories = [t("all"), ...new Set(state.products.map((product) => product.category))];
  if (currentFilter === translations.ar.all || currentFilter === translations.en.all) currentFilter = t("all");
  if (!categories.includes(currentFilter)) currentFilter = t("all");
  els.filters.innerHTML = categories.map((category) => `<button class="filter-btn ${category === currentFilter ? "active" : ""}" type="button" data-filter="${category}">${category}</button>`).join("");
}
function renderProducts() {
  const products = currentFilter === t("all") ? state.products : state.products.filter((product) => product.category === currentFilter);
  els.productGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy">${product.featured ? `<span class="badge">${t("badge")}</span>` : ""}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta"><span class="price">${formatPrice(product.price)}</span><span class="sizes">${t("sizeLabel")}: ${product.sizes.join(" / ")}</span></div>
        <button class="primary-btn" type="button" data-add="${product.id}">${t("addToCart")}</button>
      </div>
    </article>
  `).join("");
}
function renderCart() {
  els.cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
  if (!cart.length) {
    els.cartItems.innerHTML = `<p class="hint">${t("emptyCart")}</p>`;
    els.cartTotal.textContent = formatPrice(0);
    els.checkoutBtn.href = "#";
    return;
  }
  els.cartItems.innerHTML = cart.map((item) => `
    <div class="cart-row">
      <img src="${item.image}" alt="${item.name}">
      <div><h3>${item.name}</h3><p>${item.quantity} × ${formatPrice(item.price)}</p></div>
      <button class="icon-only" type="button" data-remove="${item.id}">×</button>
    </div>
  `).join("");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const orderText = cart.map((item) => `${item.name} x ${item.quantity}`).join(" - ");
  els.cartTotal.textContent = formatPrice(total);
  els.checkoutBtn.href = `https://wa.me/${cleanPhone(state.settings.whatsapp)}?text=${encodeURIComponent(`Hello, I want to order: ${orderText}. Total ${formatPrice(total)}`)}`;
}

function addToCart(id) {
  const product = state.products.find((item) => item.id === id);
  if (!product) return;
  const existing = cart.find((item) => item.id === id);
  existing ? existing.quantity += 1 : cart.push({ ...product, quantity: 1 });
  renderCart();
  toggleDrawer(true);
}
function removeFromCart(id) { cart = cart.filter((item) => item.id !== id); renderCart(); }
function toggleDrawer(show) {
  els.cartDrawer.classList.toggle("show", show);
  els.cartDrawer.setAttribute("aria-hidden", String(!show));
}
function toggleAdmin(show) {
  els.adminModal.classList.toggle("show", show);
  els.adminModal.setAttribute("aria-hidden", String(!show));
  if (show) toggleAdminViews();
}
function toggleAdminViews() {
  const isLoggedIn = sessionStorage.getItem(ADMIN_KEY) === "true";
  els.loginView.hidden = isLoggedIn;
  els.adminView.hidden = !isLoggedIn;
  if (isLoggedIn) { renderAdminProducts(); fillAdminForms(); }
}
function fillAdminForms() {
  $("#editHeroEyebrow").value = state.content.heroEyebrow;
  $("#editHeroTitle").value = state.content.heroTitle;
  $("#editHeroText").value = state.content.heroText;
  $("#editOfferTitle").value = state.content.offerTitle;
  $("#editOfferText").value = state.content.offerText;
  $("#editStoreName").value = state.settings.storeName;
  $("#editPhone").value = state.settings.phone;
  $("#editWhatsapp").value = state.settings.whatsapp;
  $("#editAddress").value = state.settings.address;
}
function renderAdminProducts() {
  els.adminProducts.innerHTML = state.products.map((product) => `
    <div class="admin-product">
      <img src="${product.image}" alt="${product.name}">
      <div><h3>${product.name}</h3><p>${product.category} - ${formatPrice(product.price)}</p></div>
      <div class="admin-actions"><button class="secondary-btn" type="button" data-edit="${product.id}">${t("edit")}</button><button class="danger-btn" type="button" data-delete="${product.id}">${t("delete")}</button></div>
    </div>
  `).join("");
}
function resetProductForm() {
  els.productForm.reset();
  $("#productId").value = "";
}
function editProduct(id) {
  const product = state.products.find((item) => item.id === id);
  if (!product) return;
  $("#productId").value = product.id;
  $("#productName").value = product.name;
  $("#productPrice").value = product.price;
  $("#productCategory").value = product.category;
  $("#productImage").value = product.image;
  $("#productSizes").value = product.sizes.join(", ");
  $("#productDescription").value = product.description;
  $("#productFeatured").checked = product.featured;
}
function upsertProduct(event) {
  event.preventDefault();
  const id = $("#productId").value || uid();
  const product = {
    id,
    name: $("#productName").value.trim(),
    price: Number($("#productPrice").value),
    category: $("#productCategory").value.trim(),
    image: $("#productImage").value.trim(),
    sizes: $("#productSizes").value.split(",").map((size) => size.trim()).filter(Boolean),
    description: $("#productDescription").value.trim(),
    featured: $("#productFeatured").checked
  };
  const index = state.products.findIndex((item) => item.id === id);
  index >= 0 ? state.products[index] = product : state.products.unshift(product);
  saveState();
  resetProductForm();
  renderStore();
  renderAdminProducts();
}
function deleteProduct(id) {
  state.products = state.products.filter((product) => product.id !== id);
  cart = cart.filter((product) => product.id !== id);
  saveState();
  renderStore();
  renderAdminProducts();
}
function calculateSize(length, width, usage) {
  let euSize = Math.round((Number(length) + 1.5) * 1.5);
  if (width === "wide") euSize += 1;
  if (width === "narrow") euSize -= 1;
  if (usage === "running") euSize += 1;
  euSize = Math.max(35, Math.min(48, euSize));
  const advice = width === "wide" ? t("fitAdviceWide") : usage === "running" ? t("fitAdviceRun") : t("fitAdviceDaily");
  const products = state.products.filter((product) => product.sizes.includes(String(euSize)) || product.sizes.includes(String(euSize + 1))).slice(0, 2);
  return { euSize, advice, products };
}

els.fitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = calculateSize($("#footLength").value, $("#footWidth").value, $("#fitUsage").value);
  const fallback = lang === "ar" ? "اسألنا على واتساب عن المتاح" : "Ask us on WhatsApp for availability";
  const suggestions = result.products.length ? result.products.map((product) => product.name).join("، ") : fallback;
  els.fitResult.hidden = false;
  els.fitResult.innerHTML = `<strong>${t("fitResult")}: EU ${result.euSize}</strong><br>${result.advice}<br>${t("bestProducts")}: ${suggestions}`;
});
els.langToggle.addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem(LANG_KEY, lang);
  currentFilter = t("all");
  renderStore();
});
els.themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme();
});
els.filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  currentFilter = button.dataset.filter;
  renderFilters();
  renderProducts();
});
els.productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});
els.cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (button) removeFromCart(button.dataset.remove);
});
els.cartToggle.addEventListener("click", () => toggleDrawer(true));
els.closeCart.addEventListener("click", () => toggleDrawer(false));
els.cartDrawer.addEventListener("click", (event) => { if (event.target === els.cartDrawer) toggleDrawer(false); });
els.openAdmin.addEventListener("click", () => toggleAdmin(true));
els.closeAdmin.addEventListener("click", () => toggleAdmin(false));
els.adminModal.addEventListener("click", (event) => { if (event.target === els.adminModal) toggleAdmin(false); });
els.loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if ($("#username").value.trim() === state.admin.username && $("#password").value === state.admin.password) {
    sessionStorage.setItem(ADMIN_KEY, "true");
    els.loginError.textContent = "";
    toggleAdminViews();
  } else {
    els.loginError.textContent = t("loginError");
  }
});
els.logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem(ADMIN_KEY);
  toggleAdminViews();
});
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".admin-panel").forEach((panel) => panel.hidden = true);
    tab.classList.add("active");
    $(`#${tab.dataset.tab}`).hidden = false;
  });
});
els.productForm.addEventListener("submit", upsertProduct);
els.resetProductForm.addEventListener("click", resetProductForm);
els.adminProducts.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit]");
  const deleteButton = event.target.closest("[data-delete]");
  if (editButton) editProduct(editButton.dataset.edit);
  if (deleteButton && confirm(t("deleteConfirm"))) deleteProduct(deleteButton.dataset.delete);
});
els.contentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.content = {
    heroEyebrow: $("#editHeroEyebrow").value.trim(),
    heroTitle: $("#editHeroTitle").value.trim(),
    heroText: $("#editHeroText").value.trim(),
    offerTitle: $("#editOfferTitle").value.trim(),
    offerText: $("#editOfferText").value.trim()
  };
  saveState();
  renderStore();
});
els.settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.settings = {
    storeName: $("#editStoreName").value.trim(),
    phone: $("#editPhone").value.trim(),
    whatsapp: $("#editWhatsapp").value.trim(),
    address: $("#editAddress").value.trim()
  };
  saveState();
  renderStore();
});
els.securityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if ($("#oldPassword").value !== state.admin.password) {
    els.securityMessage.textContent = t("oldPassError");
    return;
  }
  if ($("#newPassword").value !== $("#confirmPassword").value) {
    els.securityMessage.textContent = t("passMismatch");
    return;
  }
  state.admin.password = $("#newPassword").value;
  saveState();
  els.securityForm.reset();
  els.securityMessage.textContent = t("passChanged");
});
els.resetStore.addEventListener("click", () => {
  if (!confirm(t("resetConfirm"))) return;
  state = structuredClone(defaultState);
  cart = [];
  saveState();
  renderStore();
  renderAdminProducts();
});

applyTheme();
renderStore();
