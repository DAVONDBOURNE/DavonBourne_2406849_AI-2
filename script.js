/* 
   Phone Galaxy - Phone Accessories Store
   External JavaScript (script.js)
   IA#2 - E-Commerce Website
   */

/* 
   PRODUCT DATA (IA#2: Data structure for products)
   Description: Array of product objects for the store inventory.
    */
const products = [
  {
    id: 1,
    name: "Ultra Slim Phone Case",
    category: "cases",
    price: 3873.45,
    originalPrice: 5423.45,
    image: "../Assets/images/istockphoto-1201122345-612x612.jpg",
    badge: "sale",
    rating: 4.5,
    reviews: 128,
    description: "Premium ultra-slim protective case with shock-absorbent corners and anti-fingerprint coating.",
    specs: ["Shock-absorbent TPU material", "Anti-fingerprint matte finish", "Precise cutouts for ports", "Wireless charging compatible"]
  },
  {
    id: 2,
    name: "Wireless Charging Pad",
    category: "chargers",
    price: 4648.45,
    originalPrice: null,
    image: "../Assets/images/wsc.jpg",
    badge: "new",
    rating: 4.7,
    reviews: 89,
    description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek LED indicator design.",
    specs: ["15W fast charging", "Qi compatible", "LED charging indicator", "Anti-slip silicone base"]
  },
  {
    id: 3,
    name: "Bluetooth Airpods Pro",
    category: "Earphones",
    price: 7748.45,
    originalPrice: 10848.45,
    image: "../Assets/images/Airpods-Pro-3rd-generation-white.jpg",
    badge: "sale",
    rating: 4.8,
    reviews: 256,
    description: "True wireless airpods with active noise cancellation and 30-hour battery life.",
    specs: ["Active noise cancellation", "30-hour battery life", "IPX5 water resistant", "Touch controls"]
  },
  {
    id: 4,
    name: "Tempered Glass Protector",
    category: "protectors",
    price: 2013.45,
    originalPrice: 3098.45,
    image: "../Assets/images/tempglass.jpg",
    badge: "sale",
    rating: 4.3,
    reviews: 342,
    description: "9H hardness tempered glass screen protector with oleophobic coating. Easy bubble-free installation.",
    specs: ["9H hardness rating", "Oleophobic coating", "99.9% transparency", "Bubble-free installation kit"]
  },
  {
    id: 5,
    name: "Car Phone Mount",
    category: "mounts",
    price: 3098.45,
    originalPrice: null,
    image: "../Assets/images/carmount.jpg",
    badge: null,
    rating: 4.4,
    reviews: 167,
    description: "360° rotatable car phone mount with strong suction cup and one-hand operation.",
    specs: ["360° rotation", "Strong suction cup", "One-hand operation", "Fits 4.7-6.9 inch phones"]
  },
  {
    id: 6,
    name: "USB-C Fast Charger Cable",
    category: "chargers",
    price: 2323.45,
    originalPrice: null,
    image: "../Assets/images/C-Charger.jpg",
    badge: null,
    rating: 4.6,
    reviews: 204,
    description: "Braided nylon USB-C cable with fast charging support. 6ft length for convenience.",
    specs: ["6ft braided nylon", "3A fast charging", "480Mbps data transfer", "10000+ bend lifespan"]
  },
  {
    id: 7,
    name: "Phone Ring Holder",
    category: "mounts",
    price: 1548.45,
    originalPrice: 2323.45,
    image: "../Assets/images/ring.jpg",
    badge: "sale",
    rating: 4.2,
    reviews: 98,
    description: "Ultra-thin metal ring holder with 360° rotation and 180° flip. Doubles as a kickstand.",
    specs: ["360° rotation", "180° flip function", "Ultra-thin 3mm design", "Strong 3M adhesive"]
  },
  {
    id: 8,
    name: "Portable Power Bank 20000mAh",
    category: "chargers",
    price: 6198.45,
    originalPrice: 8523.45,
    image: "../Assets/images/51uj7VzFC6L._AC_SY445_.jpg",
    badge: "sale",
    rating: 4.9,
    reviews: 312,
    description: "High capacity 20000mAh portable charger with dual USB ports and LED power display.",
    specs: ["20000mAh capacity", "Dual USB output", "LED power display", "Charges 2 devices simultaneously"]
  },
  {
    id: 9,
    name: "Magnetic Wallet Case",
    category: "cases",
    price: 5423.45,
    originalPrice: null,
    image: "../Assets/images/HQZB2_AV1.jpg",
    badge: "new",
    rating: 4.5,
    reviews: 76,
    description: "Premium leather wallet case with magnetic closure and RFID blocking card slots.",
    specs: ["Genuine leather exterior", "RFID blocking technology", "3 card slots + cash pocket", "Magnetic flip closure"]
  },
  {
    id: 10,
    name: "Selfie Ring Light",
    category: "mounts",
    price: 2943.45,
    originalPrice: 3873.45,
    image: "../Assets/images/ringlight.jpg",
    badge: null,
    rating: 4.1,
    reviews: 134,
    description: "Clip-on LED selfie ring light with 3 brightness levels for perfect photos and video calls.",
    specs: ["3 brightness levels", "Rechargeable battery", "Universal clip-on design", "Long-lasting LED"]
  },
  {
    id: 11,
    name: "Anti-Spy Privacy Screen",
    category: "protectors",
    price: 2633.45,
    originalPrice: null,
    image: "../Assets/images/tpglass.jpg",
    badge: "new",
    rating: 4.0,
    reviews: 63,
    description: "Privacy screen protector that limits viewing angle to 30°. Perfect for public use.",
    specs: ["30° viewing angle", "9H hardness", "Anti-glare coating", "Easy installation"]
  },
  {
    id: 12,
    name: "Wireless Car Charger Mount",
    category: "chargers",
    price: 5578.45,
    originalPrice: 7128.45,
    image: "../Assets/images/carcharger.jpg",
    badge: "sale",
    rating: 4.6,
    reviews: 189,
    description: "Auto-clamping wireless car charger mount with 15W fast charging and air vent clip.",
    specs: ["15W fast wireless charging", "Auto-clamping mechanism", "Air vent + dashboard mount", "Built-in cooling fan"]
  }
];

/** Format amounts in Jamaican Dollars (JMD) for display. */
function formatJMD(amount) {
  return new Intl.NumberFormat('en-JM', { style: 'currency', currency: 'JMD' }).format(amount);
}

/** True if product.image is a file path/URL (not an emoji). */
function isProductImageFile(image) {
  return typeof image === 'string' && /\.(jpe?g|png|gif|webp|svg)(\?.*)?$/i.test(image);
}

/** Paths are relative to Codes/*.html — use ../Assets/images/... or ../images/... */
function normalizeProductImageSrc(image) {
  if (!image || typeof image !== 'string') return image;
  if (/^https?:\/\//i.test(image)) return image;
  if (image.startsWith('../')) return image;
  if (image.startsWith('/')) return '..' + image;
  return '../Assets/images/' + image;
}

/** Renders an <img> for file paths, or returns emoji HTML as-is. */
function productImageHtml(image, altText) {
  if (!isProductImageFile(image)) return image;
  const src = normalizeProductImageSrc(image);
  const safeAlt = String(altText || '').replace(/"/g, '&quot;');
  const safeSrc = String(src).replace(/"/g, '&quot;');
  return `<img class="product-photo" src="${safeSrc}" alt="${safeAlt}" loading="lazy">`;
}

/* ============================================================
   CART STATE (IA#2: Cart data management)
   Description: Manages the shopping cart state using localStorage.
   ============================================================ */
let cart = JSON.parse(localStorage.getItem('phoneGalaxyCart')) || [];

/* -- saveCart: Persists cart data to localStorage -- */
function saveCart() {
  localStorage.setItem('phoneGalaxyCart', JSON.stringify(cart));
  updateCartCount();
}

/* One-time: cart saved in USD before JMD switch (prices were all under ~US$70). */
(function migrateLegacyUsdCartPrices() {
  if (!cart.length) return;
  let changed = false;
  cart.forEach(item => {
    if (item.price < 200) {
      item.price = Math.round(item.price * 155 * 100) / 100;
      changed = true;
    }
  });
  if (changed) saveCart();
})();

/* -- updateCartCount: Updates the cart badge count in the navbar -- */
function updateCartCount() {
  const countElements = document.querySelectorAll('#cart-count');
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  countElements.forEach(el => {
    el.textContent = total;
  });
}

/* -- addToCart: Adds a product to the cart or increments quantity -- 
   Creator: Developer
   Purpose: DOM Manipulation + Event Handling (IA#2) */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      quantity: 1
    });
  }
  saveCart();
  showToast(`${product.name} added to cart!`, 'success');
}

/* -- removeFromCart: Removes an item from the cart by product ID -- */
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

/* -- updateQuantity: Updates the quantity of a cart item -- 
   Purpose: Arithmetic calculations for cart (IA#2) */
function updateQuantity(productId, newQty) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }
  item.quantity = parseInt(newQty);
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

/* -- clearCart: Removes all items from the cart -- */
function clearCart() {
  cart = [];
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

/* -- getCartTotals: Calculates subtotal, discount, tax, and total -- 
   Purpose: Correct arithmetic calculations (IA#2) */
function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountRate = 0.05; // 5% discount
  const discount = subtotal * discountRate;
  const taxRate = 0.15; // 15% GCT tax
  const taxableAmount = subtotal - discount;
  const tax = taxableAmount * taxRate;
  const total = taxableAmount + tax;
  return { subtotal, discount, discountRate, tax, taxRate, taxableAmount, total };
}

/* ============================================================
   TOAST NOTIFICATION (IA#2: DOM Manipulation)
   Description: Shows temporary notification messages.
   ============================================================ */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || ''}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/* ============================================================
   MOBILE MENU TOGGLE (IA#2: Event Handling)
   Description: Toggles the mobile navigation menu.
   ============================================================ */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('active');
      // Animate hamburger to X
      this.classList.toggle('open');
    });
  }
}

/* ============================================================
   NEWSLETTER FORM (IA#2: Event Listener + Validation)
   Description: Handles newsletter subscription with email validation.
   ============================================================ */
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value.trim();
      // IA#2: Email validation using regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        showToast('Please enter your email address.', 'error');
        return;
      }
      if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }
      showToast('Thank you for subscribing!', 'success');
      emailInput.value = '';
    });
  }
}

/* ============================================================
   SEARCH FUNCTIONALITY (IA#2: DOM Manipulation)
   Description: Filters products based on search input.
   ============================================================ */
function initSearch() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const query = this.value.toLowerCase().trim();
      const productCards = document.querySelectorAll('.product-card');
      productCards.forEach(card => {
        const name = card.dataset.name ? card.dataset.name.toLowerCase() : '';
        const category = card.dataset.category ? card.dataset.category.toLowerCase() : '';
        if (name.includes(query) || category.includes(query) || query === '') {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
}

/* ============================================================
   PRODUCT RENDERING (IA#2: DOM Manipulation)
   Description: Dynamically renders product cards to the page.
   ============================================================ */
function renderProducts(productsToRender, containerId = 'products-container') {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';

  productsToRender.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.name = product.name;
    card.dataset.category = product.category;
    card.dataset.id = product.id;

    let badgeHTML = '';
    if (product.badge) {
      badgeHTML = `<span class="product-badge ${product.badge}">${product.badge === 'sale' ? 'Sale' : 'New'}</span>`;
    }

    let originalPriceHTML = '';
    if (product.originalPrice) {
      originalPriceHTML = `<span class="original">${formatJMD(product.originalPrice)}</span>`;
    }

    const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');

    card.innerHTML = `
      ${badgeHTML}
      <div class="product-image">
        ${productImageHtml(product.image, product.name)}
        <div class="product-actions">
          <button onclick="quickView(${product.id})" title="Quick View" aria-label="Quick view ${product.name}">👁️</button>
          <button onclick="addToCart(${product.id})" title="Add to Cart" aria-label="Add ${product.name} to cart">🛒</button>
        </div>
      </div>
      <div class="product-info">
        <p class="category">${product.category}</p>
        <h3>${product.name}</h3>
        <div class="product-rating">
          ${stars} <span>(${product.reviews} reviews)</span>
        </div>
        <div class="product-price">
          <span class="current">${formatJMD(product.price)}</span>
          ${originalPriceHTML}
        </div>
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Add ${product.name} to cart">
          🛒 Add to Cart
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

/* ============================================================
   CATEGORY FILTER (IA#2: Event Handling + DOM Manipulation)
   Description: Filters products by category on click.
   ============================================================ */
function initCategoryFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function () {
      // IA#2: Remove active class from all buttons
      buttons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const category = this.dataset.category;
      if (category === 'all') {
        renderProducts(products);
      } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
      }
    });
  });
}

/* ============================================================
   QUICK VIEW MODAL (IA#2: DOM Manipulation + Event Handling)
   Description: Shows a modal with detailed product information.
   ============================================================ */
function quickView(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  // Remove existing modal if any
  let existingModal = document.querySelector('.modal-overlay');
  if (existingModal) existingModal.remove();

  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal" role="dialog" aria-label="Product details for ${product.name}">
      <div class="modal-header">
        <h3>${product.name}</h3>
        <button class="modal-close" onclick="closeModal()" aria-label="Close modal">&times;</button>
      </div>
      <div class="modal-body">
        <div class="product-detail-grid" style="grid-template-columns: 1fr;">
          <div class="product-detail-image" style="font-size: 6rem; padding: 1.5rem;">
            ${productImageHtml(product.image, product.name)}
          </div>
          <div class="product-detail-info">
            <p class="category" style="color: var(--accent); text-transform: uppercase; font-weight: 600; font-size: 0.85rem;">${product.category}</p>
            <h2 style="font-size: 1.3rem; margin: 0.5rem 0;">${product.name}</h2>
            <div class="product-rating" style="margin-bottom: 0.5rem;">
              ${'★'.repeat(Math.floor(product.rating))} <span>(${product.reviews} reviews)</span>
            </div>
            <p class="price" style="font-size: 1.4rem; color: var(--accent); font-weight: 700; margin-bottom: 0.75rem;">
              ${formatJMD(product.price)}
              ${product.originalPrice ? `<span style="color:#999;text-decoration:line-through;font-size:1rem;margin-left:0.5rem;">${formatJMD(product.originalPrice)}</span>` : ''}
            </p>
            <p style="color: #666; line-height: 1.6; margin-bottom: 1rem;">${product.description}</p>
            <ul class="product-specs">
              ${product.specs.map(s => `<li>✅ ${s}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal()">Close</button>
        <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">🛒 Add to Cart</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // IA#2: Event listener - close modal on overlay click
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
}

/* -- closeModal: Closes the currently open modal -- */
function closeModal() {
  const modal = document.querySelector('.modal-overlay');
  if (modal) modal.remove();
}

/* ============================================================
   FORM VALIDATION (IA#2: Form Validation / Input Handling)
   Description: Validates form inputs and shows error messages.
   ============================================================ */

/* -- validateField: Validates a single form field -- 
   Purpose: Check if field is empty, validate format (IA#2) */
function validateField(input) {
  const value = input.value.trim();
  const type = input.type;
  const name = input.name || input.id;
  let isValid = true;
  let message = '';

  // IA#2: Check if field is empty
  if (input.hasAttribute('required') && !value) {
    isValid = false;
    message = 'This field is required.';
  }
  // IA#2: Validate email format
  else if (type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      isValid = false;
      message = 'Please enter a valid email address.';
    }
  }
  // Validate password length
  else if (type === 'password' && value && value.length < 6) {
    isValid = false;
    message = 'Password must be at least 6 characters.';
  }
  // Validate phone number
  else if (name === 'phone' && value) {
    const phoneRegex = /^[\d\s\-\+\(\)]{7,15}$/;
    if (!phoneRegex.test(value)) {
      isValid = false;
      message = 'Please enter a valid phone number.';
    }
  }
  // Validate username length
  else if (name === 'username' && value && value.length < 3) {
    isValid = false;
    message = 'Username must be at least 3 characters.';
  }

  // IA#2: Update DOM with error/success states
  const errorMsg = input.nextElementSibling;
  if (!isValid) {
    input.classList.add('error');
    input.classList.remove('success');
    if (errorMsg && errorMsg.classList.contains('error-msg')) {
      errorMsg.textContent = message;
      errorMsg.style.display = 'block';
    }
  } else if (value) {
    input.classList.remove('error');
    input.classList.add('success');
    if (errorMsg && errorMsg.classList.contains('error-msg')) {
      errorMsg.style.display = 'none';
    }
  } else {
    input.classList.remove('error', 'success');
    if (errorMsg && errorMsg.classList.contains('error-msg')) {
      errorMsg.style.display = 'none';
    }
  }

  return isValid;
}

/* -- validateForm: Validates all fields in a form -- 
   Purpose: Form validation across the site (IA#2) */
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;

  const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
  let allValid = true;

  inputs.forEach(input => {
    if (!validateField(input)) {
      allValid = false;
    }
  });

  return allValid;
}

/* -- initFormValidation: Attaches real-time validation listeners --
   Purpose: Event listeners for form validation (IA#2) */
function initFormValidation(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  // IA#2: Event listener - blur event for real-time validation
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', function () {
      validateField(this);
    });
    input.addEventListener('input', function () {
      if (this.classList.contains('error')) {
        validateField(this);
      }
    });
  });
}

/* ============================================================
   PASSWORD STRENGTH METER (IA#2: Control structures + DOM)
   Description: Displays password strength as user types.
   ============================================================ */
function initPasswordStrength() {
  const passwordInput = document.getElementById('reg-password');
  const strengthBar = document.querySelector('.strength-bar');
  if (!passwordInput || !strengthBar) return;

  passwordInput.addEventListener('input', function () {
    const value = this.value;
    let strength = 0;

    // IA#2: Control structures - checking conditions
    if (value.length >= 6) strength++;
    if (value.length >= 10) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    const width = (strength / 5) * 100;
    let color = '#e74c3c';
    if (strength >= 4) color = '#2ecc71';
    else if (strength >= 3) color = '#f39c12';
    else if (strength >= 2) color = '#e67e22';

    strengthBar.style.width = width + '%';
    strengthBar.style.background = color;
  });
}

/* ============================================================
   LOGIN HANDLER (IA#2: Event Handling + Validation)
   Description: Handles the login form submission.
   ============================================================ */
function initLoginForm() {
  const form = document.getElementById('login-form');
  if (!form) return;

  initFormValidation('login-form');

  // IA#2: Event listener - form submit
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateForm('login-form')) {
      showToast('Please fill in all required fields correctly.', 'error');
      return;
    }

    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    // Check stored users
    const users = JSON.parse(localStorage.getItem('phoneGalaxyUsers')) || [];
    const user = users.find(u => (u.username === username || u.email === username) && u.password === password);

    if (user) {
      localStorage.setItem('phoneGalaxyCurrentUser', JSON.stringify(user));
      showToast(`Welcome back, ${user.firstName}!`, 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    } else {
      // Demo login
      if (username === 'demo' && password === 'demo123') {
        localStorage.setItem('phoneGalaxyCurrentUser', JSON.stringify({ firstName: 'Demo', lastName: 'User', username: 'demo', email: 'demo@phonegalaxy.com' }));
        showToast('Welcome, Demo User!', 'success');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1500);
      } else {
        showToast('Invalid username or password. Try demo/demo123', 'error');
      }
    }
  });
}

/* ============================================================
   REGISTRATION HANDLER (IA#2: Event Handling + Validation)
   Description: Handles the registration form submission.
   ============================================================ */
function initRegistrationForm() {
  const form = document.getElementById('register-form');
  if (!form) return;

  initFormValidation('register-form');
  initPasswordStrength();

  // IA#2: Event listener - form submit
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateForm('register-form')) {
      showToast('Please fill in all required fields correctly.', 'error');
      return;
    }

    // IA#2: Check password confirmation match
    const password = document.getElementById('reg-password').value;
    const confirmPassword = document.getElementById('reg-confirm-password').value;

    if (password !== confirmPassword) {
      showToast('Passwords do not match!', 'error');
      const confirmInput = document.getElementById('reg-confirm-password');
      confirmInput.classList.add('error');
      return;
    }

    // Gather form data
    const userData = {
      firstName: document.getElementById('reg-firstname').value.trim(),
      lastName: document.getElementById('reg-lastname').value.trim(),
      email: document.getElementById('reg-email').value.trim(),
      phone: document.getElementById('reg-phone').value.trim(),
      dob: document.getElementById('reg-dob').value,
      username: document.getElementById('reg-username').value.trim(),
      password: password,
      registeredAt: new Date().toISOString()
    };

    // Store user data
    const users = JSON.parse(localStorage.getItem('phoneGalaxyUsers')) || [];
    // Check if username or email exists
    if (users.find(u => u.username === userData.username)) {
      showToast('Username already taken!', 'error');
      return;
    }
    if (users.find(u => u.email === userData.email)) {
      showToast('Email already registered!', 'error');
      return;
    }

    users.push(userData);
    localStorage.setItem('phoneGalaxyUsers', JSON.stringify(users));
    localStorage.setItem('phoneGalaxyCurrentUser', JSON.stringify(userData));

    showToast('Registration successful! Welcome to Phone Galaxy!', 'success');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
  });
}

/* ============================================================
   CART PAGE RENDERING (IA#2: DOM Manipulation + Arithmetic)
   Description: Renders the cart page with items and totals.
   ============================================================ */
function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartSummaryContainer = document.getElementById('cart-summary');
  const cartEmptyMsg = document.getElementById('cart-empty');
  const cartContent = document.getElementById('cart-content');

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    if (cartContent) cartContent.style.display = 'none';
    if (cartEmptyMsg) cartEmptyMsg.style.display = 'block';
    return;
  }

  if (cartContent) cartContent.style.display = '';
  if (cartEmptyMsg) cartEmptyMsg.style.display = 'none';

  // Render cart items
  cartItemsContainer.innerHTML = '';
  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    const row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML = `
      <div class="cart-item-img">${productImageHtml(item.image, item.name)}</div>
      <div class="cart-item-name">
        <h4>${item.name}</h4>
        <p>${item.category}</p>
      </div>
      <div class="cart-item-price cart-item-price-col">${formatJMD(item.price)}</div>
      <div class="cart-item-qty-col">
        <div class="qty-control">
          <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" aria-label="Decrease quantity">−</button>
          <input type="number" value="${item.quantity}" min="1" max="99"
            onchange="updateQuantity(${item.id}, parseInt(this.value))"
            aria-label="Quantity for ${item.name}">
          <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item-subtotal">${formatJMD(subtotal)}</div>
      <button class="cart-remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove ${item.name} from cart">🗑️</button>
    `;
    cartItemsContainer.appendChild(row);
  });

  // IA#2: Arithmetic calculations for cart totals
  if (cartSummaryContainer) {
    const totals = getCartTotals();
    cartSummaryContainer.innerHTML = `
      <h3>🧾 Order Summary</h3>
      <div class="summary-row">
        <span>Subtotal (${cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
        <span>${formatJMD(totals.subtotal)}</span>
      </div>
      <div class="summary-row discount">
        <span>Discount (${(totals.discountRate * 100).toFixed(0)}%)</span>
        <span>${formatJMD(-totals.discount)}</span>
      </div>
      <div class="summary-row">
        <span>GCT Tax (${(totals.taxRate * 100).toFixed(0)}%)</span>
        <span>${formatJMD(totals.tax)}</span>
      </div>
      <div class="summary-row">
        <span>Shipping</span>
        <span style="color: var(--success);">Free</span>
      </div>
      <div class="summary-row total">
        <span>Total</span>
        <span>${formatJMD(totals.total)}</span>
      </div>
      <a href="checkout.html" class="btn btn-primary" style="width:100%;margin-top:0.75rem;display:block;text-align:center;">
        Proceed to Checkout →
      </a>
      <a href="products.html" class="btn btn-outline" style="width:100%;margin-top:0.5rem;display:block;text-align:center;">
        Continue Shopping
      </a>
      <div class="coupon-input" style="margin-top:1rem;">
        <input type="text" placeholder="Coupon code" id="coupon-code" aria-label="Enter coupon code">
        <button onclick="applyCoupon()" aria-label="Apply coupon">Apply</button>
      </div>
    `;
  }
}

/* -- applyCoupon: Handles coupon code application -- */
function applyCoupon() {
  const code = document.getElementById('coupon-code');
  if (!code) return;
  const val = code.value.trim().toUpperCase();
  if (val === 'SAVE10') {
    showToast('Coupon applied! 10% extra discount!', 'success');
  } else if (val === '') {
    showToast('Please enter a coupon code.', 'error');
  } else {
    showToast('Invalid coupon code. Try SAVE10', 'error');
  }
}

/* ============================================================
   CHECKOUT PAGE (IA#2: Form Validation + Cart Summary)
   Description: Renders checkout summary and handles order placement.
   ============================================================ */
function renderCheckout() {
  const orderItemsContainer = document.getElementById('order-items');
  const orderSummaryTotals = document.getElementById('order-summary-totals');

  if (!orderItemsContainer) return;

  if (cart.length === 0) {
    orderItemsContainer.innerHTML = '<p style="text-align:center;color:#999;padding:1rem;">Your cart is empty.</p>';
    return;
  }

  orderItemsContainer.innerHTML = '';
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'order-item';
    div.innerHTML = `
      <div class="order-item-info">
        <span class="order-item-icon">${productImageHtml(item.image, item.name)}</span>
        <div class="order-item-details">
          <h4>${item.name}</h4>
          <p>Qty: ${item.quantity}</p>
        </div>
      </div>
      <div class="order-item-price">${formatJMD(item.price * item.quantity)}</div>
    `;
    orderItemsContainer.appendChild(div);
  });

  if (orderSummaryTotals) {
    const totals = getCartTotals();
    orderSummaryTotals.innerHTML = `
      <div class="summary-row">
        <span>Subtotal</span><span>${formatJMD(totals.subtotal)}</span>
      </div>
      <div class="summary-row discount">
        <span>Discount (5%)</span><span>${formatJMD(-totals.discount)}</span>
      </div>
      <div class="summary-row">
        <span>GCT (15%)</span><span>${formatJMD(totals.tax)}</span>
      </div>
      <div class="summary-row">
        <span>Shipping</span><span style="color:var(--success);">Free</span>
      </div>
      <div class="summary-row total">
        <span>Total</span><span>${formatJMD(totals.total)}</span>
      </div>
    `;
  }
}

/* -- initCheckoutForm: Handles checkout form submission -- */
function initCheckoutForm() {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  initFormValidation('checkout-form');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateForm('checkout-form')) {
      showToast('Please fill in all required shipping details.', 'error');
      return;
    }

    showToast('Order placed successfully! Thank you for shopping with Phone Galaxy!', 'success');
    clearCart();
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 2000);
  });
}

/* -- cancelCheckout: Cancels the checkout and goes back -- */
function cancelCheckout() {
  if (confirm('Are you sure you want to cancel checkout?')) {
    window.location.href = 'cart.html';
  }
}

/* ============================================================
   CONTACT FORM (IA#2: Form Validation)
   Description: Handles the About Us contact form.
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  initFormValidation('contact-form');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateForm('contact-form')) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    showToast('Message sent successfully! We\'ll respond soon.', 'success');
    form.reset();
    // Remove success states
    form.querySelectorAll('input, textarea').forEach(el => el.classList.remove('success'));
  });
}

/* ============================================================
   AUTH STATE CHECK (IA#2: Control structures)
   Description: Checks if user is logged in and updates nav.
   ============================================================ */
function checkAuthState() {
  const user = JSON.parse(localStorage.getItem('phoneGalaxyCurrentUser'));
  const authLink = document.getElementById('auth-nav-link');
  if (authLink && user) {
    authLink.innerHTML = `👤 ${user.firstName}`;
    authLink.href = '#';
    authLink.title = `Logged in as ${user.firstName} ${user.lastName}`;
    authLink.onclick = function (e) {
      e.preventDefault();
      if (confirm('Do you want to log out?')) {
        localStorage.removeItem('phoneGalaxyCurrentUser');
        showToast('Logged out successfully.', 'info');
        setTimeout(() => location.reload(), 1000);
      }
    };
  }
}

/* ============================================================
   PAYMENT METHOD SELECTION (IA#2: Event Handling)
   Description: Handles payment method toggle on checkout.
   ============================================================ */
function initPaymentMethods() {
  const methods = document.querySelectorAll('.payment-method');
  methods.forEach(method => {
    method.addEventListener('click', function () {
      methods.forEach(m => m.classList.remove('selected'));
      this.classList.add('selected');
      // Show/hide card fields
      const cardFields = document.getElementById('card-fields');
      if (cardFields) {
        cardFields.style.display = this.dataset.method === 'card' ? 'block' : 'none';
      }
    });
  });
}

/* ============================================================
   INITIALIZATION (IA#2: DOMContentLoaded Event)
   Description: Initializes all components when DOM is ready.
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  // Universal initializations
  updateCartCount();
  initMobileMenu();
  initNewsletter();
  checkAuthState();
  initSearch();

  // Page-specific initializations
  if (document.getElementById('products-container')) {
    renderProducts(products);
    initCategoryFilter();
  }

  if (document.getElementById('featured-products')) {
    const featured = products.filter(p => p.badge === 'sale' || p.rating >= 4.5).slice(0, 4);
    renderProducts(featured, 'featured-products');
  }

  if (document.getElementById('cart-items')) {
    renderCart();
  }

  if (document.getElementById('order-items')) {
    renderCheckout();
    initCheckoutForm();
    initPaymentMethods();
  }

  if (document.getElementById('login-form')) {
    initLoginForm();
  }

  if (document.getElementById('register-form')) {
    initRegistrationForm();
  }

  if (document.getElementById('contact-form')) {
    initContactForm();
  }
});
