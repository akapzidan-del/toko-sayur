(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 100000;
  const SHIPPING_FEE = 12000;
  const STORAGE_KEY = 'panenpagi_cart_state_v1';

  const PROMO_CODES = {
    SEGAR10: {
      discountRate: 0.1,
      minSubtotal: 0,
      label: 'Diskon 10% semua produk'
    },
    PANEN15: {
      discountRate: 0.15,
      minSubtotal: 120000,
      label: 'Diskon 15% min. belanja Rp 120.000'
    }
  };

  const PRODUCTS = [
    {
      id: 'bayam-hijau',
      name: 'Bayam Hijau Organik',
      category: 'daun',
      categoryLabel: 'Sayur Daun',
      unit: '250 g / ikat',
      price: 6500,
      oldPrice: null,
      origin: 'Lembang',
      badge: 'Lembang',
      isPromo: false,
      popularity: 12,
      image: 'assets/images/bayam-hijau.jpg',
      shortDesc: 'Daun muda lembut bebas pestisida sintetis, dipetik pagi saat masih berembun.',
      description: 'Bayam hijau organik yang dibudidayakan di dataran tinggi Lembang dengan pupuk kompos alami. Batang empuk, daun lebar segar, kaya zat besi dan serat.',
      recipe: 'Sayur bening bayam jagung, tumis bayam bawang putih, atau campuran jus hijau.',
      storage: 'Simpan dalam wadah tertutup beralas tisu dapur di rak bawah kulkas; tahan 3-4 hari.'
    },
    {
      id: 'kangkung-segar',
      name: 'Kangkung Akar Segar',
      category: 'daun',
      categoryLabel: 'Sayur Daun',
      unit: '300 g / ikat',
      price: 5000,
      oldPrice: null,
      origin: 'Bogor',
      badge: 'Bogor',
      isPromo: false,
      popularity: 11,
      image: 'assets/images/kangkung-segar.jpg',
      shortDesc: 'Batang renyah dan daun hijau cerah, langsung dari kebun mitra di Bogor.',
      description: 'Kangkung cabut berbatang renyah dengan daun hijau cerah yang cepat empuk saat ditumis dengan api besar.',
      recipe: 'Cah kangkung terasi, kangkung bawang putih saus tiram, atau plecing kangkung.',
      storage: 'Bungkus ringan dengan kertas bersih atau kain lembap, simpan di kulkas hingga 3 hari.'
    },
    {
      id: 'pakcoy-hidroponik',
      name: 'Sawi Pakcoy Hidroponik',
      category: 'daun',
      categoryLabel: 'Sayur Daun',
      unit: '250 g / pak',
      price: 8500,
      oldPrice: 10000,
      origin: 'Puncak',
      badge: 'Hemat 15%',
      isPromo: true,
      popularity: 10,
      image: 'assets/images/pakcoy-hidroponik.jpg',
      shortDesc: 'Pakcoy bersih tanpa tanah dengan pangkal renyah dan daun hijau mengilap.',
      description: 'Ditanam menggunakan sistem hidroponik rumah kaca di Puncak sehingga bebas lumpur dan sangat praktis dibersihkan sebelum dimasak.',
      recipe: 'Pakcoy siram bawang putih, sup tahu pakcoy, atau pelengkap mi kuah hangat.',
      storage: 'Simpan dalam kantong berlubang di laci sayur kulkas agar tetap renyah hingga 5 hari.'
    },
    {
      id: 'brokoli-segar',
      name: 'Brokoli Segar Pilihan',
      category: 'buah',
      categoryLabel: 'Sayur Buah',
      unit: '500 g / bonggol',
      price: 18000,
      oldPrice: null,
      origin: 'Lembang',
      badge: 'Grade A',
      isPromo: false,
      popularity: 9,
      image: 'assets/images/brokoli-segar.jpg',
      shortDesc: 'Kuntum padat berwarna hijau tua dengan batang manis renyah.',
      description: 'Brokoli dataran tinggi berkualitas Grade A dengan kuntum rapat, bersih, dan kaya vitamin C serta antioksidan.',
      recipe: 'Brokoli saus tiram jamur, sup krim brokoli, atau kukusan sehat pendamping protein.',
      storage: 'Jangan dicuci sebelum disimpan; taruh di kulkas suhu dingin agar tahan 5-6 hari.'
    },
    {
      id: 'tomat-merah',
      name: 'Tomat Merah Segar',
      category: 'buah',
      categoryLabel: 'Sayur Buah',
      unit: '500 g',
      price: 11000,
      oldPrice: null,
      origin: 'Garut',
      badge: 'Garut',
      isPromo: false,
      popularity: 8,
      image: 'assets/images/tomat-merah.jpg',
      shortDesc: 'Matang pohon dengan rasa manis-segar seimbang, berdaging tebal dan berair.',
      description: 'Dipetik pada tingkat kematangan optimal sehingga menghasilkan aroma segar untuk sambal maupun masakan berkuah.',
      recipe: 'Sambal tomat terasi, sup ayam bening, tumis telur tomat, atau jus segar.',
      storage: 'Simpan di suhu ruang sejuk bila belum terlalu matang, atau kulkas untuk tahan hingga 7 hari.'
    },
    {
      id: 'terong-ungu',
      name: 'Terong Ungu Segar',
      category: 'buah',
      categoryLabel: 'Sayur Buah',
      unit: '500 g (3-4 buah)',
      price: 9500,
      oldPrice: null,
      origin: 'Sukabumi',
      badge: 'Sukabumi',
      isPromo: false,
      popularity: 6,
      image: 'assets/images/terong-ungu.jpg',
      shortDesc: 'Kulit ungu mengilap, daging putih empuk, dan sedikit biji.',
      description: 'Terong ungu muda pilihan yang manis alami saat dibakar atau ditumis balado tanpa terasa pahit.',
      recipe: 'Terong balado pedas, terong raos renyah, atau sayur lodeh gurih.',
      storage: 'Simpan di tempat sejuk dan kering atau di rak kulkas terpisah dari apel dan tomat.'
    },
    {
      id: 'wortel-manis',
      name: 'Wortel Manis Berastagi',
      category: 'umbi',
      categoryLabel: 'Umbi & Akar',
      unit: '500 g',
      price: 12000,
      oldPrice: 14000,
      origin: 'Berastagi',
      badge: 'Favorit',
      isPromo: true,
      popularity: 10,
      image: 'assets/images/wortel-manis.svg',
      shortDesc: 'Berwarna oranye cerah dengan rasa manis renyah khas dataran tinggi.',
      description: 'Wortel pilihan dengan tekstur padat dan rasa manis alami, cocok untuk sop anak-anak hingga olahan jus sehat.',
      recipe: 'Sayur sop bening, capcay kuah kental, orak-arik buncis wortel, atau jus wortel jeruk.',
      storage: 'Simpan dalam plastik berlubang di kulkas setelah dikeringkan permukaannya; tahan 10-14 hari.'
    },
    {
      id: 'kentang-dieng',
      name: 'Kentang Dieng Kuning',
      category: 'umbi',
      categoryLabel: 'Umbi & Akar',
      unit: '1 kg',
      price: 21000,
      oldPrice: null,
      origin: 'Dieng',
      badge: 'Dieng',
      isPromo: false,
      popularity: 8,
      image: 'assets/images/kentang-dieng.svg',
      shortDesc: 'Daging kuning pulen, tidak berair, ideal untuk perkedel dan sambal goreng.',
      description: 'Kentang varietas unggulan dataran tinggi Dieng dengan kadar pati pas sehingga hasilnya pulen dan gurih saat digoreng maupun direbus.',
      recipe: 'Perkedel kentang daging, sambal goreng kentang ati, atau pelengkap sayur sop.',
      storage: 'Simpan di wadah terbuka yang sejuk dan gelap (bukan kulkas) agar tidak cepat bertunas.'
    },
    {
      id: 'cabai-merah',
      name: 'Cabai Merah Keriting',
      category: 'bumbu',
      categoryLabel: 'Bumbu & Rempah',
      unit: '250 g',
      price: 16500,
      oldPrice: null,
      origin: 'Magelang',
      badge: 'Pedas Segar',
      isPromo: false,
      popularity: 9,
      image: 'assets/images/cabai-merah.svg',
      shortDesc: 'Warna merah menyala dengan aroma pedas harum khas masakan Nusantara.',
      description: 'Cabai merah keriting segar hasil petikan pagi, disortir tanpa tangkai busuk sehingga tahan lebih lama di dapur Anda.',
      recipe: 'Sambal balado, bumbu rendang, tumisan pedas, atau rica-rica.',
      storage: 'Buang tangkai, lapisi tisu kering dalam wadah kedap udara di kulkas; awet hingga 10 hari.'
    },
    {
      id: 'bawang-merah',
      name: 'Bawang Merah Brebes',
      category: 'bumbu',
      categoryLabel: 'Bumbu & Rempah',
      unit: '500 g',
      price: 22000,
      oldPrice: 25000,
      origin: 'Brebes',
      badge: 'Hemat 12%',
      isPromo: true,
      popularity: 11,
      image: 'assets/images/bawang-merah.svg',
      shortDesc: 'Umbi padat harum khas Brebes, renyah untuk bawang goreng dan tumisan.',
      description: 'Bawang merah asli Brebes yang sudah melalui pengeringan alami, menghasilkan aroma wangi kuat dan rasa gurih pada setiap masakan.',
      recipe: 'Bawang goreng renyah, sambal matah, bumbu dasar merah, dan berbagai tumisan harian.',
      storage: 'Simpan di keranjang terbuka dengan sirkulasi udara baik di suhu ruang.'
    },
    {
      id: 'paket-sop',
      name: 'Paket Sayur Sop Keluarga',
      category: 'paket',
      categoryLabel: 'Paket Hemat',
      unit: '1 Paket (~800 g)',
      price: 24000,
      oldPrice: 29000,
      origin: 'Racikan Kebun',
      badge: 'Hemat 17%',
      isPromo: true,
      popularity: 12,
      image: 'assets/images/paket-sop.svg',
      shortDesc: 'Isi lengkap: wortel, kentang, kol putih, buncis, daun bawang & seledri.',
      description: 'Paket praktis untuk 4-5 porsi sayur sop keluarga. Semua sayur disortir segar pada pagi hari dengan takaran seimbang dan lebih hemat.',
      recipe: 'Sayur sop ayam hangat, sop bakso rumahan, atau sup makaroni anak.',
      storage: 'Simpan di chiller kulkas dalam kemasan bersih; sebaiknya diolah dalam 2-3 hari.'
    },
    {
      id: 'paket-tumis',
      name: 'Paket Tumis Sehat 3 Hari',
      category: 'paket',
      categoryLabel: 'Paket Hemat',
      unit: '1 Paket (~1,2 kg)',
      price: 38000,
      oldPrice: 45000,
      origin: 'Racikan Kebun',
      badge: 'Best Seller',
      isPromo: true,
      popularity: 11,
      image: 'assets/images/paket-tumis.svg',
      shortDesc: 'Pakcoy, brokoli, buncis, tomat merah & bawang putih untuk stok masak 3 hari.',
      description: 'Solusi belanja ringkas untuk keluarga sibuk. Berisi komposisi sayur tumis kaya serat dan vitamin dengan harga bundel lebih ekonomis.',
      recipe: 'Tumis pakcoy bawang putih, capcay brokoli wortel, dan tumis buncis tomat.',
      storage: 'Pisahkan tomat di rak buah dan sayuran hijau di laci sayur agar tetap segar 4-5 hari.'
    }
  ];

  const state = {
    cart: {},
    promoCode: null,
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'popular',
    modalProductId: null,
    modalQty: 1
  };

  // DOM Elements
  const el = {
    productGrid: document.getElementById('product-grid'),
    catalogStatus: document.getElementById('catalog-status'),
    emptyState: document.getElementById('empty-state'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    categoryTabs: document.getElementById('category-tabs'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    sortSelect: document.getElementById('sort-select'),
    heroBundleBtn: document.getElementById('hero-bundle-btn'),
    copyPromoBtn: document.getElementById('copy-promo-btn'),

    cartToggleBtn: document.getElementById('cart-toggle-btn'),
    cartCount: document.getElementById('cart-count'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartBackdrop: document.getElementById('cart-backdrop'),
    cartCloseBtn: document.getElementById('cart-close-btn'),
    cartBrowseBtn: document.getElementById('cart-browse-btn'),
    cartHeaderSub: document.getElementById('cart-header-sub'),
    cartEmpty: document.getElementById('cart-empty'),
    cartItemsList: document.getElementById('cart-items-list'),
    cartFooter: document.getElementById('cart-footer'),
    shippingProgressText: document.getElementById('shipping-progress-text'),
    shippingProgressFill: document.getElementById('shipping-progress-fill'),

    promoForm: document.getElementById('promo-form'),
    promoInput: document.getElementById('promo-input'),
    promoFeedback: document.getElementById('promo-feedback'),
    removePromoBtn: document.getElementById('remove-promo-btn'),

    summarySubtotal: document.getElementById('summary-subtotal'),
    summaryDiscountRow: document.getElementById('summary-discount-row'),
    summaryPromoCode: document.getElementById('summary-promo-code'),
    summaryDiscount: document.getElementById('summary-discount'),
    summaryShipping: document.getElementById('summary-shipping'),
    summaryTotal: document.getElementById('summary-total'),
    checkoutOpenBtn: document.getElementById('checkout-open-btn'),

    productModal: document.getElementById('product-modal'),
    productModalClose: document.getElementById('product-modal-close'),
    modalProductImg: document.getElementById('modal-product-img'),
    modalProductCategory: document.getElementById('modal-product-category'),
    modalProductOrigin: document.getElementById('modal-product-origin'),
    modalProductName: document.getElementById('modal-product-name'),
    modalProductUnit: document.getElementById('modal-product-unit'),
    modalProductPrice: document.getElementById('modal-product-price'),
    modalProductOldPrice: document.getElementById('modal-product-old-price'),
    modalProductDesc: document.getElementById('modal-product-desc'),
    modalProductRecipe: document.getElementById('modal-product-recipe'),
    modalProductStorage: document.getElementById('modal-product-storage'),
    modalQtyMinus: document.getElementById('modal-qty-minus'),
    modalQtyValue: document.getElementById('modal-qty-value'),
    modalQtyPlus: document.getElementById('modal-qty-plus'),
    modalAddBtn: document.getElementById('modal-add-btn'),

    checkoutModal: document.getElementById('checkout-modal'),
    checkoutModalClose: document.getElementById('checkout-modal-close'),
    checkoutForm: document.getElementById('checkout-form'),
    checkoutItemsPreview: document.getElementById('checkout-items-preview'),
    checkoutTotals: document.getElementById('checkout-totals'),
    orderSuccessView: document.getElementById('order-success-view'),
    orderReceiptCard: document.getElementById('order-receipt-card'),
    whatsappOrderLink: document.getElementById('whatsapp-order-link'),
    orderDoneBtn: document.getElementById('order-done-btn'),

    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNav: document.getElementById('mobile-nav'),
    toastContainer: document.getElementById('toast-container')
  };

  function formatRupiah(amount) {
    return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
  }

  function getProductById(productId) {
    return PRODUCTS.find((item) => item.id === productId) || null;
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed.cart === 'object' && parsed.cart !== null) {
        Object.entries(parsed.cart).forEach(([id, qty]) => {
          if (getProductById(id) && Number.isInteger(qty) && qty > 0) {
            state.cart[id] = qty;
          }
        });
      }
      if (parsed && typeof parsed.promoCode === 'string' && PROMO_CODES[parsed.promoCode]) {
        state.promoCode = parsed.promoCode;
      }
    } catch (_err) {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart: state.cart,
          promoCode: state.promoCode
        })
      );
    } catch (_err) {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    el.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      window.setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory = state.activeCategory === 'all' || product.category === state.activeCategory;
      if (!matchesCategory) return false;

      if (!query) return true;
      const haystack = `${product.name} ${product.categoryLabel} ${product.origin} ${product.shortDesc} ${product.recipe}`.toLowerCase();
      return haystack.includes(query);
    });

    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-asc':
          return a.name.localeCompare(b.name, 'id');
        case 'popular':
        default:
          return b.popularity - a.popularity;
      }
    });

    return filtered;
  }

  function renderCatalog() {
    const products = getFilteredProducts();
    el.catalogStatus.textContent = `Menampilkan ${products.length} dari ${PRODUCTS.length} produk segar`;

    if (products.length === 0) {
      el.productGrid.innerHTML = '';
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.productGrid.innerHTML = products
      .map((product) => {
        const qtyInCart = state.cart[product.id] || 0;
        const actionMarkup =
          qtyInCart > 0
            ? `
              <div class="qty-stepper" aria-label="Atur jumlah ${escapeHtml(product.name)}">
                <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Kurangi ${escapeHtml(product.name)}">&minus;</button>
                <span>${qtyInCart}</span>
                <button type="button" data-action="increase" data-id="${product.id}" aria-label="Tambah ${escapeHtml(product.name)}">+</button>
              </div>
            `
            : `
              <button type="button" class="add-to-cart-btn" data-action="add" data-id="${product.id}">
                + Tambah
              </button>
            `;

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media" data-action="detail" data-id="${product.id}">
              <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">
              <span class="product-badge ${product.isPromo ? 'is-promo' : ''}">${escapeHtml(product.badge)}</span>
              <button type="button" class="product-detail-trigger" data-action="detail" data-id="${product.id}" aria-label="Lihat detail ${escapeHtml(product.name)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </button>
            </div>
            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-category-label">${escapeHtml(product.categoryLabel)}</span>
                <span class="product-unit">${escapeHtml(product.unit)}</span>
              </div>
              <h3 class="product-title" data-action="detail" data-id="${product.id}">${escapeHtml(product.name)}</h3>
              <p class="product-short-desc">${escapeHtml(product.shortDesc)}</p>
              <div class="product-footer">
                <div class="product-price">
                  <strong>${formatRupiah(product.price)}</strong>
                  ${product.oldPrice ? `<del>${formatRupiah(product.oldPrice)}</del>` : ''}
                </div>
                ${actionMarkup}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function calculateTotals() {
    let totalItems = 0;
    let subtotal = 0;

    const items = Object.entries(state.cart)
      .map(([id, qty]) => {
        const product = getProductById(id);
        if (!product || qty <= 0) return null;
        totalItems += qty;
        const lineTotal = product.price * qty;
        subtotal += lineTotal;
        return { product, qty, lineTotal };
      })
      .filter(Boolean);

    let discount = 0;
    let activePromo = null;
    if (state.promoCode && PROMO_CODES[state.promoCode]) {
      const promo = PROMO_CODES[state.promoCode];
      if (subtotal >= promo.minSubtotal && subtotal > 0) {
        discount = Math.round(subtotal * promo.discountRate);
        activePromo = { code: state.promoCode, ...promo };
      }
    }

    const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = Math.max(0, subtotal - discount) + shipping;

    return { items, totalItems, subtotal, discount, activePromo, shipping, total };
  }

  function renderCart() {
    const { items, totalItems, subtotal, discount, activePromo, shipping, total } = calculateTotals();

    el.cartCount.textContent = String(totalItems);
    el.cartHeaderSub.textContent = `${totalItems} item dipilih`;

    // Free Shipping Progress
    const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    el.shippingProgressFill.style.width = `${progressPct}%`;
    if (subtotal === 0) {
      el.shippingProgressText.innerHTML = `Belanja minimal <strong>${formatRupiah(FREE_SHIPPING_THRESHOLD)}</strong> untuk <strong>Gratis Ongkir</strong>`;
    } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      el.shippingProgressText.innerHTML = `Selamat! Pesanan Anda mendapatkan <strong>Gratis Ongkir</strong>`;
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      el.shippingProgressText.innerHTML = `Tambah <strong>${formatRupiah(remaining)}</strong> lagi untuk <strong>Gratis Ongkir</strong>`;
    }

    if (items.length === 0) {
      el.cartEmpty.hidden = false;
      el.cartItemsList.innerHTML = '';
      el.cartFooter.hidden = true;
      return;
    }

    el.cartEmpty.hidden = true;
    el.cartFooter.hidden = false;

    el.cartItemsList.innerHTML = items
      .map(
        ({ product, qty, lineTotal }) => `
        <li class="cart-item">
          <img src="${product.image}" alt="${escapeHtml(product.name)}">
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h3 class="cart-item-title">${escapeHtml(product.name)}</h3>
              <button type="button" class="cart-item-remove" data-action="remove" data-id="${product.id}">Hapus</button>
            </div>
            <span class="cart-item-unit">${escapeHtml(product.unit)} • ${formatRupiah(product.price)}</span>
            <div class="cart-item-bottom">
              <div class="qty-stepper">
                <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Kurangi jumlah ${escapeHtml(product.name)}">&minus;</button>
                <span>${qty}</span>
                <button type="button" data-action="increase" data-id="${product.id}" aria-label="Tambah jumlah ${escapeHtml(product.name)}">+</button>
              </div>
              <span class="cart-item-subtotal">${formatRupiah(lineTotal)}</span>
            </div>
          </div>
        </li>
      `
      )
      .join('');

    // Promo status
    if (state.promoCode) {
      const promoObj = PROMO_CODES[state.promoCode];
      el.removePromoBtn.hidden = false;
      if (activePromo) {
        el.promoFeedback.textContent = `Kode ${state.promoCode} aktif: ${promoObj.label}`;
        el.promoFeedback.className = 'promo-feedback is-success';
      } else {
        el.promoFeedback.textContent = `Kode ${state.promoCode} butuh min. belanja ${formatRupiah(promoObj.minSubtotal)}`;
        el.promoFeedback.className = 'promo-feedback is-error';
      }
    } else {
      el.removePromoBtn.hidden = true;
      el.promoFeedback.textContent = '';
      el.promoFeedback.className = 'promo-feedback';
    }

    el.summarySubtotal.textContent = formatRupiah(subtotal);
    if (discount > 0 && activePromo) {
      el.summaryDiscountRow.hidden = false;
      el.summaryPromoCode.textContent = activePromo.code;
      el.summaryDiscount.textContent = `-${formatRupiah(discount)}`;
    } else {
      el.summaryDiscountRow.hidden = true;
    }
    el.summaryShipping.textContent = shipping === 0 ? 'Gratis' : formatRupiah(shipping);
    el.summaryTotal.textContent = formatRupiah(total);
  }

  function addToCart(productId, qty = 1, notify = true) {
    const product = getProductById(productId);
    if (!product) return;
    state.cart[productId] = (state.cart[productId] || 0) + qty;
    saveState();
    renderCatalog();
    renderCart();
    if (notify) {
      showToast(`${product.name} ditambahkan ke keranjang`);
    }
  }

  function updateCartQuantity(productId, delta) {
    const current = state.cart[productId] || 0;
    const next = current + delta;
    if (next <= 0) {
      delete state.cart[productId];
    } else {
      state.cart[productId] = next;
    }
    saveState();
    renderCatalog();
    renderCart();
  }

  function removeFromCart(productId) {
    const product = getProductById(productId);
    delete state.cart[productId];
    saveState();
    renderCatalog();
    renderCart();
    if (product) {
      showToast(`${product.name} dihapus dari keranjang`);
    }
  }

  function openCartDrawer() {
    el.cartBackdrop.hidden = false;
    el.cartDrawer.hidden = false;
    el.cartToggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    el.cartCloseBtn.focus();
  }

  function closeCartDrawer() {
    el.cartBackdrop.hidden = true;
    el.cartDrawer.hidden = true;
    el.cartToggleBtn.setAttribute('aria-expanded', 'false');
    if (el.productModal.hidden && el.checkoutModal.hidden) {
      document.body.style.overflow = '';
    }
  }

  function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.modalProductId = product.id;
    state.modalQty = 1;

    el.modalProductImg.src = product.image;
    el.modalProductImg.alt = product.name;
    el.modalProductCategory.textContent = product.categoryLabel;
    el.modalProductOrigin.textContent = `Asal: ${product.origin}`;
    el.modalProductName.textContent = product.name;
    el.modalProductUnit.textContent = `Berat / Kemasan: ${product.unit}`;
    el.modalProductPrice.textContent = formatRupiah(product.price);

    if (product.oldPrice) {
      el.modalProductOldPrice.textContent = formatRupiah(product.oldPrice);
      el.modalProductOldPrice.hidden = false;
    } else {
      el.modalProductOldPrice.hidden = true;
    }

    el.modalProductDesc.textContent = product.description;
    el.modalProductRecipe.textContent = product.recipe;
    el.modalProductStorage.textContent = product.storage;
    el.modalQtyValue.textContent = '1';

    el.productModal.hidden = false;
    document.body.style.overflow = 'hidden';
    el.productModalClose.focus();
  }

  function closeProductModal() {
    el.productModal.hidden = true;
    state.modalProductId = null;
    if (el.cartDrawer.hidden && el.checkoutModal.hidden) {
      document.body.style.overflow = '';
    }
  }

  function openCheckoutModal() {
    const { items, subtotal, discount, activePromo, shipping, total } = calculateTotals();
    if (items.length === 0) {
      showToast('Keranjang belanja Anda masih kosong');
      return;
    }

    closeCartDrawer();
    el.checkoutForm.hidden = false;
    el.orderSuccessView.hidden = true;
    clearCheckoutErrors();

    el.checkoutItemsPreview.innerHTML = items
      .map(
        ({ product, qty, lineTotal }) => `
        <li class="checkout-preview-row">
          <span>${qty}x ${escapeHtml(product.name)}</span>
          <strong>${formatRupiah(lineTotal)}</strong>
        </li>
      `
      )
      .join('');

    let totalsHtml = `
      <div class="summary-row"><dt>Subtotal</dt><dd>${formatRupiah(subtotal)}</dd></div>
    `;
    if (discount > 0 && activePromo) {
      totalsHtml += `<div class="summary-row summary-discount"><dt>Promo (${escapeHtml(activePromo.code)})</dt><dd>-${formatRupiah(discount)}</dd></div>`;
    }
    totalsHtml += `
      <div class="summary-row"><dt>Ongkos Kirim</dt><dd>${shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</dd></div>
      <div class="summary-row summary-total"><dt>Total Tagihan</dt><dd>${formatRupiah(total)}</dd></div>
    `;
    el.checkoutTotals.innerHTML = totalsHtml;

    el.checkoutModal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('customer-name').focus();
  }

  function closeCheckoutModal() {
    el.checkoutModal.hidden = true;
    if (el.cartDrawer.hidden && el.productModal.hidden) {
      document.body.style.overflow = '';
    }
  }

  function clearCheckoutErrors() {
    ['name', 'phone', 'address'].forEach((field) => {
      const errorEl = document.getElementById(`error-${field}`);
      if (errorEl) errorEl.textContent = '';
    });
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    clearCheckoutErrors();

    const name = document.getElementById('customer-name').value.trim();
    const phoneRaw = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    const notes = document.getElementById('customer-notes').value.trim();
    const deliverySlot = el.checkoutForm.querySelector('input[name="deliverySlot"]:checked')?.value || 'Pagi (06.00 - 09.00 WIB)';
    const paymentMethod = el.checkoutForm.querySelector('input[name="paymentMethod"]:checked')?.value || 'QRIS / Transfer Bank';

    let valid = true;

    if (name.length < 2) {
      document.getElementById('error-name').textContent = 'Mohon isi nama lengkap minimal 2 huruf.';
      valid = false;
    }

    const phoneDigits = phoneRaw.replace(/\D/g, '');
    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      document.getElementById('error-phone').textContent = 'Masukkan nomor WhatsApp yang valid (9-15 digit).';
      valid = false;
    }

    if (address.length < 10) {
      document.getElementById('error-address').textContent = 'Mohon lengkapi alamat pengiriman agar kurir mudah menemukan lokasi.';
      valid = false;
    }

    if (!valid) return;

    const { items, total, discount, shipping } = calculateTotals();
    const orderNumber = 'PP-' + Math.floor(100000 + Math.random() * 900000);

    const itemLines = items.map(({ product, qty, lineTotal }) => `- ${qty}x ${product.name} (${formatRupiah(lineTotal)})`).join('\n');

    el.orderReceiptCard.innerHTML = `
      <div class="receipt-row"><span>Nomor Pesanan</span><strong>#${orderNumber}</strong></div>
      <div class="receipt-row"><span>Penerima</span><strong>${escapeHtml(name)}</strong></div>
      <div class="receipt-row"><span>WhatsApp</span><strong>${escapeHtml(phoneRaw)}</strong></div>
      <div class="receipt-row"><span>Jadwal Kirim</span><strong>${escapeHtml(deliverySlot)}</strong></div>
      <div class="receipt-row"><span>Pembayaran</span><strong>${escapeHtml(paymentMethod)}</strong></div>
      <div class="receipt-row"><span>Alamat</span><strong>${escapeHtml(address)}</strong></div>
      ${notes ? `<div class="receipt-row"><span>Catatan</span><strong>${escapeHtml(notes)}</strong></div>` : ''}
      <div class="receipt-row"><span>Ongkos Kirim</span><strong>${shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</strong></div>
      ${discount > 0 ? `<div class="receipt-row"><span>Diskon Promo</span><strong>-${formatRupiah(discount)}</strong></div>` : ''}
      <div class="receipt-row" style="padding-top:8px;border-top:1px solid #E5DFD3;">
        <span>Total Pembayaran</span>
        <strong style="color:#1E4D2B;font-size:1.05rem;">${formatRupiah(total)}</strong>
      </div>
    `;

    const waMessage = [
      `Halo PanenPagi! Saya ingin konfirmasi pesanan #${orderNumber}:`,
      '',
      itemLines,
      '',
      `Total: ${formatRupiah(total)}`,
      `Nama: ${name}`,
      `Alamat: ${address}`,
      `Jadwal Kirim: ${deliverySlot}`,
      `Pembayaran: ${paymentMethod}`,
      notes ? `Catatan: ${notes}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    el.whatsappOrderLink.href = `https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`;

    // Kosongkan keranjang setelah pesanan dibuat
    state.cart = {};
    state.promoCode = null;
    saveState();
    renderCatalog();
    renderCart();
    el.checkoutForm.reset();

    el.checkoutForm.hidden = true;
    el.orderSuccessView.hidden = false;
  }

  function selectCategory(category) {
    state.activeCategory = category;
    el.categoryTabs.querySelectorAll('.category-tab').forEach((btn) => {
      const isSelected = btn.dataset.category === category;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
    renderCatalog();
  }

  function bindEvents() {
    // Filter Kategori
    el.categoryTabs.addEventListener('click', (event) => {
      const tab = event.target.closest('.category-tab');
      if (!tab) return;
      selectCategory(tab.dataset.category);
    });

    // Pencarian Produk
    el.searchInput.addEventListener('input', (event) => {
      state.searchQuery = event.target.value;
      el.clearSearchBtn.hidden = state.searchQuery.length === 0;
      renderCatalog();
    });

    el.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      el.searchInput.value = '';
      el.clearSearchBtn.hidden = true;
      renderCatalog();
      el.searchInput.focus();
    });

    // Pengurutan Produk
    el.sortSelect.addEventListener('change', (event) => {
      state.sortBy = event.target.value;
      renderCatalog();
    });

    // Reset Filter dari Empty State
    el.resetFiltersBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.sortBy = 'popular';
      el.searchInput.value = '';
      el.clearSearchBtn.hidden = true;
      el.sortSelect.value = 'popular';
      selectCategory('all');
    });

    // Tombol Paket Hemat di Hero
    el.heroBundleBtn.addEventListener('click', () => {
      selectCategory('paket');
      document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Salin / Terapkan Kode Promo di Top Banner
    el.copyPromoBtn.addEventListener('click', () => {
      state.promoCode = 'SEGAR10';
      saveState();
      renderCart();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('SEGAR10').catch(() => {});
      }
      showToast('Kode promo SEGAR10 disalin & siap dipakai!');
    });

    // Delegasi Aksi di Grid Produk
    el.productGrid.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-action]');
      if (!trigger) return;
      const action = trigger.dataset.action;
      const id = trigger.dataset.id;

      if (action === 'add') {
        addToCart(id, 1);
      } else if (action === 'increase') {
        updateCartQuantity(id, 1);
      } else if (action === 'decrease') {
        updateCartQuantity(id, -1);
      } else if (action === 'detail') {
        openProductModal(id);
      }
    });

    // Quick-add Bundle Buttons
    document.querySelectorAll('.quick-add-bundle').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.productId, 1);
      });
    });

    // Cart Drawer Controls
    el.cartToggleBtn.addEventListener('click', openCartDrawer);
    el.cartCloseBtn.addEventListener('click', closeCartDrawer);
    el.cartBackdrop.addEventListener('click', closeCartDrawer);
    el.cartBrowseBtn.addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Delegasi Aksi di dalam Keranjang
    el.cartItemsList.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'increase') {
        updateCartQuantity(id, 1);
      } else if (action === 'decrease') {
        updateCartQuantity(id, -1);
      } else if (action === 'remove') {
        removeFromCart(id);
      }
    });

    // Promo Form
    el.promoForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const code = el.promoInput.value.trim().toUpperCase();
      if (!code) return;

      if (!PROMO_CODES[code]) {
        el.promoFeedback.textContent = 'Kode promo tidak ditemukan. Coba SEGAR10.';
        el.promoFeedback.className = 'promo-feedback is-error';
        return;
      }

      state.promoCode = code;
      el.promoInput.value = '';
      saveState();
      renderCart();
      showToast(`Kode promo ${code} diterapkan`);
    });

    el.removePromoBtn.addEventListener('click', () => {
      state.promoCode = null;
      saveState();
      renderCart();
      showToast('Kode promo dihapus');
    });

    // Product Modal Controls
    el.productModalClose.addEventListener('click', closeProductModal);
    el.productModal.addEventListener('click', (event) => {
      if (event.target === el.productModal) closeProductModal();
    });
    el.modalQtyMinus.addEventListener('click', () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        el.modalQtyValue.textContent = String(state.modalQty);
      }
    });
    el.modalQtyPlus.addEventListener('click', () => {
      state.modalQty += 1;
      el.modalQtyValue.textContent = String(state.modalQty);
    });
    el.modalAddBtn.addEventListener('click', () => {
      if (!state.modalProductId) return;
      addToCart(state.modalProductId, state.modalQty);
      closeProductModal();
    });

    // Checkout Modal Controls
    el.checkoutOpenBtn.addEventListener('click', openCheckoutModal);
    el.checkoutModalClose.addEventListener('click', closeCheckoutModal);
    el.checkoutModal.addEventListener('click', (event) => {
      if (event.target === el.checkoutModal) closeCheckoutModal();
    });
    el.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    el.orderDoneBtn.addEventListener('click', () => {
      closeCheckoutModal();
      document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
    });

    // Mobile Navigation Menu
    el.mobileMenuBtn.addEventListener('click', () => {
      const isHidden = el.mobileNav.hidden;
      el.mobileNav.hidden = !isHidden;
      el.mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });
    el.mobileNav.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        el.mobileNav.hidden = true;
        el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Global Escape Key
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!el.checkoutModal.hidden) {
        closeCheckoutModal();
      } else if (!el.productModal.hidden) {
        closeProductModal();
      } else if (!el.cartDrawer.hidden) {
        closeCartDrawer();
      }
    });
  }

  function init() {
    loadState();
    bindEvents();
    renderCatalog();
    renderCart();
  }

  init();
})();
