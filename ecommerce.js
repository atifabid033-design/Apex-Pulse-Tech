(() => {
  const CART_KEY = 'harvelCart';
  const OLD_CART_KEY = 'apexCart';
  const CATALOG_KEY = 'apexProductCatalog';

  const fallbackProducts = {
    101: product(101, 'GalaxyView 55 4K', 89999, 'Monitors', 'product-pic/displays/1.1.jpg', '4K UHD, HDR10, built-in apps, voice control, sleek frame.'),
    102: product(102, 'NovaTech 50 QLED', 79999, 'Monitors', 'product-pic/displays/2.1.jpg', 'Quantum Dot colors, 4K, Dolby Atmos, smart streaming.'),
    103: product(103, 'Orion 65 UHD', 119999, 'Monitors', 'product-pic/displays/3.1.jpg', '65 inch screen, AI picture enhancement, 4K, multiple HDMI and USB ports.'),
    104: product(104, 'Horizon 43 LED', 35999, 'Monitors', 'product-pic/displays/4.1.jpg', 'Full HD, HDMI/USB ready, quick and easy setup.'),
    105: product(105, 'ClearView 50 HD', 45999, 'Monitors', 'product-pic/displays/5.1.jpg', 'HD display with solid contrast and multiple input options.'),
    106: product(106, 'Titan 32 Compact', 24999, 'Monitors', 'product-pic/displays/10.1.jpg', 'Compact display for bedrooms, desks, and smaller setups.'),
    201: product(201, 'AeroBreeze Mechanical TKL', 7500, 'Keyboards', 'product-pic/keyboards/16.1.jpg', 'Tenkeyless mechanical keyboard with fast switches and RGB lighting.'),
    202: product(202, 'WindMaster Full-Size', 8500, 'Keyboards', 'product-pic/keyboards/17.1.jpg', 'Full-size keyboard with number pad, comfortable key travel, and durable build.'),
    203: product(203, 'UltraBreeze 60% RGB', 11000, 'Keyboards', 'product-pic/keyboards/18.1.jpg', 'Compact 60 percent keyboard for clean gaming desks and fast play.'),
    301: product(301, 'Razer DeathAdder V3', 12500, 'Mouse', 'product-pic/mouse/wired mouse/26.1.jpg', 'Ergonomic gaming mouse with precise sensor and lightweight shell.'),
    302: product(302, 'Redragon M711 Cobra', 4500, 'Mouse', 'product-pic/mouse/wired mouse/27.1.jpg', 'RGB gaming mouse with programmable buttons and smooth tracking.'),
    303: product(303, 'Logitech G502 X', 9999, 'Mouse', 'product-pic/mouse/wireless mouse/21.1.jpg', 'High-performance mouse with adjustable controls and fast response.'),
    401: product(401, 'SteelSeries Arctis Nova 3', 17999, 'Headphones', 'product-pic/headphones/wire less headphones/12.1.jpg', 'Comfortable gaming headset with clear sound and modern styling.'),
    402: product(402, 'HyperX Cloud Stinger 2', 8999, 'Headphones', 'product-pic/headphones/wired headphone/8.1.jpg', 'Lightweight headset with soft earcups and clear microphone.'),
    403: product(403, 'Razer Kraken V3 Pro', 28999, 'Headphones', 'product-pic/headphones/wire less headphones/15.1.jpg', 'Wireless gaming headset with powerful audio and deep immersion.'),
    501: product(501, 'Secretlab Titan Evo', 89999, 'Gaming Chairs', 'product-pic/gaming chair/77.1.jpg', 'Premium ergonomic chair for long gaming and work sessions.'),
    502: product(502, 'Razer Iskur', 79999, 'Gaming Chairs', 'product-pic/gaming chair/77.2.jpg', 'Supportive gaming chair with bold styling and lumbar comfort.'),
    503: product(503, 'DXRacer Master Series', 119999, 'Gaming Chairs', 'product-pic/gaming chair/77.3.jpg', 'High-end chair with wide frame, strong materials, and premium support.'),
    504: product(504, 'AndaSeat Kaiser 3', 35999, 'Gaming Chairs', 'product-pic/gaming chair/78.1.jpg', 'Comfortable chair with adjustable support for everyday gaming.'),
    505: product(505, 'Corsair TC100 Relaxed', 45999, 'Gaming Chairs', 'product-pic/gaming chair/79.1.jpg', 'Relaxed-fit gaming chair with strong padding and clean styling.'),
    506: product(506, 'AutoFull M6 Gaming Chair', 24999, 'Gaming Chairs', 'product-pic/gaming chair/80.1.jpg', 'Budget gaming chair with headrest, armrests, and reclining comfort.'),
    601: product(601, 'Logitech C920 HD Pro Webcam', 14999, 'Cameras', 'product-pic/Cameras/100.1.jpg', 'Reliable 1080p webcam for streaming, classes, meetings, and calls.'),
    602: product(602, 'Logitech Brio 4K Webcam', 29999, 'Cameras', 'product-pic/Cameras/110.1.jpg', 'Sharp 4K webcam with excellent detail and bright video quality.'),
    603: product(603, 'Logitech StreamCam', 24999, 'Cameras', 'product-pic/Cameras/120.1.jpg', 'Creator-friendly camera for streaming, vertical video, and meetings.'),
    604: product(604, 'Sony Alpha A7 IV', 189999, 'Cameras', 'product-pic/Cameras/99.5.jpg', 'Full-frame camera body for professional photos and video.'),
    605: product(605, 'Sony ZV-E10 Vlog Camera', 99999, 'Cameras', 'product-pic/Cameras/130.1.jpg', 'Compact camera made for vlogging, content creation, and travel.'),
    606: product(606, 'Sony FX30 Cinema Camera', 74999, 'Cameras', 'product-pic/Cameras/99.6.jpg', 'Cinema camera for video creators who need rich detail and control.'),
    607: product(607, 'HD 1080p Webcam', 4999, 'Cameras', 'product-pic/Cameras/140.1.jpg', 'Plug-and-play 1080p webcam with built-in mic.')
  };

  function product(id, name, price, category, image, desc) {
    return { id, name, price, category, cat: category, image, images: imageSet(image), desc, specs: defaultSpecs(category) };
  }

  function defaultSpecs(category) {
    return [
      ['Category', category || 'Gaming Gear'],
      ['Warranty', '1 Year'],
      ['Delivery', 'Free in Karachi'],
      ['Payment', 'COD / Card']
    ];
  }

  function readJSON(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || 'null');
      return value || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function normalizeCartItem(item) {
    const id = Number(item.id);
    const found = getProduct(id);
    return {
      id,
      name: item.name || found.name,
      price: Number(item.price || found.price || 0),
      image: item.image || found.image || (found.images && found.images[0]) || '',
      qty: Math.max(1, Number(item.qty || 1))
    };
  }

  function getCart() {
    const oldCart = readJSON(OLD_CART_KEY, []);
    let cart = readJSON(CART_KEY, []);
    if (!cart.length && oldCart.length) {
      cart = oldCart;
      saveJSON(CART_KEY, cart);
    }
    return cart.map(normalizeCartItem).filter(item => item.id && item.price);
  }

  function saveCart(cart) {
    const clean = cart.map(normalizeCartItem);
    saveJSON(CART_KEY, clean);
    saveJSON(OLD_CART_KEY, clean);
    updateCartCount();
  }

  function catalog() {
    const items = Object.assign({}, fallbackProducts, readJSON(CATALOG_KEY, {}));
    Object.keys(items).forEach(id => { items[id] = repairKnownProduct(items[id]); });
    return items;
  }

  function saveCatalog(items) {
    saveJSON(CATALOG_KEY, Object.assign({}, readJSON(CATALOG_KEY, {}), items));
  }

  function getProduct(id) {
    return catalog()[Number(id)] || fallbackProducts[101];
  }

  function repairKnownProduct(item) {
    if (!item || !item.id) return item;
    const fixedImages = {
      106: 'product-pic/displays/10.1.jpg',
      501: 'product-pic/gaming chair/77.1.jpg',
      502: 'product-pic/gaming chair/77.2.jpg',
      503: 'product-pic/gaming chair/77.3.jpg',
      504: 'product-pic/gaming chair/78.1.jpg',
      505: 'product-pic/gaming chair/79.1.jpg',
      506: 'product-pic/gaming chair/80.1.jpg',
      601: 'product-pic/Cameras/100.1.jpg',
      602: 'product-pic/Cameras/110.1.jpg',
      603: 'product-pic/Cameras/120.1.jpg',
      604: 'product-pic/Cameras/99.5.jpg',
      605: 'product-pic/Cameras/130.1.jpg',
      606: 'product-pic/Cameras/99.6.jpg',
      607: 'product-pic/Cameras/140.1.jpg'
    };
    const image = fixedImages[Number(item.id)];
    if (!image) return item;
    return Object.assign({}, item, { image, images: imageSet(image) });
  }

  function currentQty() {
    return Math.max(1, Number(document.getElementById('qtyInput')?.textContent || 1));
  }

  function formatPrice(amount) {
    return `Rs. ${Number(amount || 0).toLocaleString()}`;
  }

  function imageSet(src) {
    if (!src) return [];
    const normalized = src.replace(/\\/g, '/');
    const match = normalized.match(/^(.*\/)(\d+)\.(\d+)(\.[a-z0-9]+)$/i);
    if (!match) return [normalized];
    const dir = match[1];
    const number = match[2];
    const ext = match[4];
    let first = 1;
    let max = 3;
    if (dir.includes('Cameras') && number === '99') {
      first = 5;
      max = 7;
    }
    const list = [];
    for (let i = first; i <= max; i += 1) list.push(`${dir}${number}.${i}${ext}`);
    return list;
  }

  function productFromCard(card) {
    const id = Number(card.dataset.id);
    const image = card.querySelector('img')?.getAttribute('src') || '';
    const category = card.closest('.apex-section')?.querySelector('.apex-section__title')?.textContent.trim().replace(/\s+/g, ' ') || 'Gaming Gear';
    const name = card.dataset.name || card.querySelector('.apex-card__name')?.textContent.trim() || `Product ${id}`;
    const desc = card.querySelector('.apex-card__desc')?.textContent.trim() || 'High-quality gaming product from ApexPulse Tech.';
    const price = Number(card.dataset.price || 0);
    return product(id, name, price, category, image, desc);
  }

  function registerProductCards() {
    const items = {};
    document.querySelectorAll('.apex-card[data-id]').forEach(card => {
      const item = productFromCard(card);
      items[item.id] = item;
      const link = card.querySelector('a[href^="product1.html"]');
      if (link) link.href = `product1.html?id=${item.id}`;
    });
    if (Object.keys(items).length) saveCatalog(items);
  }

  function addToCart(id, name, price, qty = 1) {
    const found = getProduct(id);
    const cart = getCart();
    const existing = cart.find(item => item.id === Number(id));
    if (existing) {
      existing.qty += Number(qty) || 1;
    } else {
      cart.push({
        id: Number(id),
        name: name || found.name,
        price: Number(price || found.price),
        image: found.image || found.images?.[0] || '',
        qty: Number(qty) || 1
      });
    }
    saveCart(cart);
    showSharedToast(`${name || found.name} added to cart`);
  }

  function updateCartCount() {
    const total = getCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('#cartCount, .cart-count, .cart-badge').forEach(el => {
      el.textContent = total;
      el.style.display = total > 0 ? 'flex' : 'none';
      el.classList.toggle('visible', total > 0);
    });
    document.querySelectorAll('#cartButton').forEach(btn => {
      btn.setAttribute('aria-label', `Shopping cart, ${total} item${total === 1 ? '' : 's'}`);
    });
  }

  function showSharedToast(message) {
    const existing = document.getElementById('toast') || document.getElementById('toastMsg') || document.getElementById('hdrToast');
    if (existing) {
      existing.textContent = message;
      existing.classList.add('is-visible', 'show');
      clearTimeout(existing._timer);
      existing._timer = setTimeout(() => existing.classList.remove('is-visible', 'show'), 2400);
      return;
    }
    const toast = document.createElement('div');
    toast.className = 'apex-toast is-visible';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2400);
  }

  function renderDetailPage() {
    if (!document.getElementById('productName') || !document.getElementById('mainImg')) return;
    const id = Number(new URLSearchParams(location.search).get('id') || 101);
    const item = getProduct(id);
    const images = (item.images && item.images.length ? item.images : imageSet(item.image)).filter(Boolean);
    let selectedQty = currentQty();

    function updateDetailPrice() {
      const qtyEl = document.getElementById('qtyInput');
      if (qtyEl) qtyEl.textContent = selectedQty;
      const priceEl = document.getElementById('productPrice');
      if (priceEl) {
        const total = item.price * selectedQty;
        priceEl.innerHTML = `${formatPrice(total)}<span class="price-save">${selectedQty} x ${formatPrice(item.price)}</span>`;
      }
      const origEl = document.getElementById('productPriceOrig');
      if (origEl) {
        const original = Math.round(item.price * 1.18) * selectedQty;
        origEl.textContent = `Was ${formatPrice(original)}`;
        origEl.style.display = 'block';
      }
    }

    document.title = `${item.name} - ApexPulse Tech`;
    setText('breadcrumbName', item.name);
    setText('productCategory', item.category || item.cat || 'Gaming Gear');
    setText('productName', item.name);
    setText('productDesc', item.desc || 'Premium gaming product ready for your setup.');
    const main = document.getElementById('mainImg');
    main.src = images[0] || item.image;
    main.alt = item.name;
    main.onerror = () => { main.style.display = 'none'; };
    const thumbs = document.getElementById('galleryThumbs');
    if (thumbs) {
      thumbs.innerHTML = '';
      images.forEach((src, index) => {
        const button = document.createElement('button');
        button.className = `thumb${index === 0 ? ' active' : ''}`;
        button.type = 'button';
        button.setAttribute('aria-label', `View ${item.name} image ${index + 1}`);
        const img = document.createElement('img');
        img.src = src;
        img.alt = '';
        img.onerror = () => button.remove();
        button.appendChild(img);
        button.addEventListener('click', () => {
          main.style.display = '';
          main.src = src;
          thumbs.querySelectorAll('.thumb').forEach(el => el.classList.remove('active'));
          button.classList.add('active');
        });
        thumbs.appendChild(button);
      });
    }
    const specs = document.getElementById('specsGrid');
    if (specs) {
      specs.innerHTML = (item.specs || defaultSpecs(item.category || item.cat)).map(([label, value]) =>
        `<div class="spec-item"><div class="spec-label">${label}</div><div class="spec-value">${value}</div></div>`
      ).join('');
    }
    window.changeQty = (delta) => {
      selectedQty = Math.min(99, Math.max(1, selectedQty + Number(delta || 0)));
      updateDetailPrice();
    };
    window.addToCart = () => addToCart(item.id, item.name, item.price, selectedQty);
    window.quickBuy = () => {
      const buyItem = { id: item.id, name: item.name, price: item.price, image: item.image || images[0], qty: selectedQty };
      sessionStorage.setItem('quickBuyItem', JSON.stringify(buyItem));
      location.href = 'checkout.html?mode=quickbuy';
    };
    updateDetailPrice();
    renderRelated(item);
  }

  function renderRelated(item) {
    const grid = document.getElementById('relatedGrid');
    if (!grid) return;
    const same = Object.values(catalog()).filter(p => p.id !== item.id && (p.category || p.cat) === (item.category || item.cat)).slice(0, 4);
    grid.innerHTML = same.map(p => `
      <a href="product1.html?id=${p.id}" class="related-card">
        <img src="${p.image || p.images?.[0] || ''}" alt="${p.name}">
        <div class="related-card-body">
          <div class="related-card-name">${p.name}</div>
          <div class="related-card-price">Rs. ${Number(p.price).toLocaleString()}</div>
        </div>
      </a>
    `).join('');
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function wireCartButtons() {
    document.querySelectorAll('#cartButton').forEach(btn => {
      btn.onclick = () => { location.href = 'card.html'; };
    });
  }

  window.ApexStore = { getCart, saveCart, addToCart, getProduct, catalog, updateCartCount };
  window.addToCart = addToCart;

  function init() {
    registerProductCards();
    updateCartCount();
    wireCartButtons();
    renderDetailPage();
  }

  window.addEventListener('storage', event => {
    if ([CART_KEY, OLD_CART_KEY].includes(event.key)) updateCartCount();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
