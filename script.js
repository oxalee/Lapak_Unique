/* =========================================================
   LUMIÈRE COSMETICS — SCRIPT.JS
   ========================================================= */

// ========================
// EDIT TOKO DI SINI
// ========================
const storeName = "Lumière Cosmetics";
const whatsappNumber = "6281234567890"; // format internasional tanpa tanda + atau spasi
const instagramUsername = "lumiere.cosmetics";

// Tanggal berakhirnya promo (format: "YYYY-MM-DDTHH:MM:SS")
const promoEndDate = "2026-09-30T23:59:59";

// ========================
// DATA PRODUK — tambah/edit produk di sini
// ========================
const products = [
  {
    id: 1,
    name: "Hydrating Serum",
    brand: "Somethinc",
    category: "Skincare",
    price: "Rp89.000",
    image: "images/product-1.jpg",
    badge: "Best Seller",
    description: "Serum hydrating dengan Niacinamide dan Hyaluronic Acid untuk kulit lembap dan cerah alami.",
    benefits: "Melembapkan kulit hingga 24 jam, mencerahkan, membantu memudarkan bekas jerawat.",
    usage: "Gunakan 2-3 tetes pada wajah bersih pagi dan malam hari sebelum pelembap."
  },
  {
    id: 2,
    name: "Velvet Matte Lipstick",
    brand: "Make Over",
    category: "Makeup",
    price: "Rp95.000",
    image: "images/product-2.jpg",
    badge: "New",
    description: "Lipstik matte dengan formula ringan, warna tahan lama tanpa membuat bibir kering.",
    benefits: "Tekstur creamy, warna pigmented, tahan hingga 8 jam.",
    usage: "Aplikasikan langsung pada bibir dari tengah ke arah luar."
  },
  {
    id: 3,
    name: "Nourishing Body Lotion",
    brand: "Azarine",
    category: "Body Care",
    price: "Rp45.000",
    image: "images/product-3.jpg",
    badge: "Best Seller",
    description: "Lotion tubuh dengan Shea Butter dan Vitamin E untuk kulit halus dan lembap seharian.",
    benefits: "Menutrisi kulit kering, cepat menyerap, wangi lembut tahan lama.",
    usage: "Oleskan merata ke seluruh tubuh setelah mandi."
  },
  {
    id: 4,
    name: "Repair Shampoo",
    brand: "Emina",
    category: "Hair Care",
    price: "Rp38.000",
    image: "images/product-4.jpg",
    badge: "",
    description: "Shampoo perawatan rambut rusak dengan kandungan keratin dan argan oil.",
    benefits: "Memperbaiki rambut kering & bercabang, membuat rambut lebih lembut.",
    usage: "Usapkan pada rambut basah, pijat lembut, lalu bilas hingga bersih."
  },
  {
    id: 5,
    name: "Bloom Eau de Parfum",
    brand: "The Originote",
    category: "Parfum",
    price: "Rp120.000",
    image: "images/product-5.jpg",
    badge: "New",
    description: "Parfum dengan aroma floral fruity yang segar dan elegan, tahan lama sepanjang hari.",
    benefits: "Aroma tahan hingga 8 jam, cocok untuk pemakaian harian maupun acara khusus.",
    usage: "Semprotkan pada titik nadi seperti pergelangan tangan dan leher."
  },
  {
    id: 6,
    name: "Gentle Facial Cleanser",
    brand: "Skintific",
    category: "Skincare",
    price: "Rp65.000",
    image: "images/product-6.jpg",
    badge: "Best Seller",
    description: "Facial wash lembut dengan pH balance untuk membersihkan wajah tanpa membuat kulit kering.",
    benefits: "Mengangkat kotoran & minyak berlebih, menjaga kelembapan alami kulit.",
    usage: "Gunakan pada wajah basah, pijat lembut, lalu bilas dengan air."
  },
  {
    id: 7,
    name: "Glow Cushion Foundation",
    brand: "Wardah",
    category: "Makeup",
    price: "Rp110.000",
    image: "images/product-7.jpg",
    badge: "",
    description: "Cushion foundation dengan coverage medium dan hasil akhir glowing natural.",
    benefits: "Ringan di kulit, tahan lama, mengandung SPF 30 PA+++.",
    usage: "Aplikasikan dengan puff, tepuk-tepuk lembut merata ke seluruh wajah."
  },
  {
    id: 8,
    name: "Translucent Setting Powder",
    brand: "Make Over",
    category: "Makeup",
    price: "Rp98.000",
    image: "images/product-8.jpg",
    badge: "New",
    description: "Bedak tabur translucent untuk mengunci riasan agar tahan lama seharian.",
    benefits: "Hasil akhir matte natural, tidak menggumpal, cocok untuk semua jenis kulit.",
    usage: "Aplikasikan tipis merata menggunakan spons atau kuas setelah makeup selesai."
  }
];

// ========================
// DATA BRAND — ganti logo di folder /images
// ========================
const brands = [
  { name: "Wardah", logo: "images/brand-1.png" },
  { name: "Emina", logo: "images/brand-2.png" },
  { name: "Make Over", logo: "images/brand-3.png" },
  { name: "Somethinc", logo: "images/brand-4.png" },
  { name: "Azarine", logo: "images/brand-5.png" },
  { name: "Skintific", logo: "images/brand-6.png" },
  { name: "The Originote", logo: "images/brand-7.png" }
];

// ========================
// DATA TESTIMONI
// ========================
const testimonials = [
  { name: "Aulia", avatar: "images/avatar-1.jpg", rating: 5, review: "Produknya lengkap dan pengirimannya cepat. Packaging juga sangat aman." },
  { name: "Rizky Pratama", avatar: "images/avatar-2.jpg", rating: 5, review: "Skincare-nya original dan harganya bersaing. Admin juga fast response di WhatsApp." },
  { name: "Dinda Kurnia", avatar: "images/avatar-3.jpg", rating: 4, review: "Suka banget belanja di sini, banyak pilihan brand lokal favorit dengan promo menarik." }
];

// ========================
// DATA INSTAGRAM (placeholder)
// ========================
const instaPosts = [
  "images/insta-1.jpg","images/insta-2.jpg","images/insta-3.jpg",
  "images/insta-4.jpg","images/insta-5.jpg","images/insta-6.jpg"
];

/* ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavbar();
  initMobileNav();
  initSearch();
  renderProducts();
  initProductFilter();
  initModal();
  renderBrands();
  initCountdown();
  renderTestimonials();
  renderInstagram();
  initWhatsappLinks();
  initScrollReveal();
  initStatCounters();
  initNewsletter();
});

/* ---------- Loader ---------- */
function initLoader() {
  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => loader.classList.add("hidden"), 350);
  });
}

/* ---------- Navbar scroll + active link ---------- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const toggleSolid = () => {
    if (window.scrollY > 40) navbar.classList.add("solid");
    else navbar.classList.remove("solid");
  };
  toggleSolid();
  window.addEventListener("scroll", toggleSolid);

  const sections = document.querySelectorAll("main section[id], .hero[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { rootMargin: "-40% 0px -50% 0px" });
  sections.forEach(s => observer.observe(s));
}

/* ---------- Mobile nav ---------- */
function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobileNav");
  hamburger.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });
  mobileNav.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      hamburger.classList.remove("open");
    });
  });
}

/* ---------- Search ---------- */
function initSearch() {
  const toggle = document.getElementById("searchToggle");
  const panel = document.getElementById("searchPanel");
  const input = document.getElementById("searchInput");
  const closeBtn = document.getElementById("searchClose");
  const resultsEl = document.getElementById("searchResults");

  toggle.addEventListener("click", () => {
    const open = panel.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    if (open) setTimeout(() => input.focus(), 300);
  });
  closeBtn.addEventListener("click", () => {
    panel.classList.remove("open");
    input.value = "";
    resultsEl.innerHTML = "";
  });

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { resultsEl.innerHTML = ""; return; }
    const matches = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
    if (!matches.length) {
      resultsEl.innerHTML = `<p class="search-empty">Tidak ada produk yang cocok dengan "${escapeHtml(input.value)}".</p>`;
      return;
    }
    resultsEl.innerHTML = matches.map(p => `
      <div class="search-result-item" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <div class="sr-name">${p.name}</div>
          <div class="sr-meta">${p.brand} · ${p.price}</div>
        </div>
      </div>
    `).join("");
    resultsEl.querySelectorAll(".search-result-item").forEach(item => {
      item.addEventListener("click", () => {
        panel.classList.remove("open");
        document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
        setTimeout(() => openProductModal(Number(item.dataset.id)), 500);
      });
    });
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- Products ---------- */
function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-media">
        <img src="${p.image}" alt="${p.name} - ${p.brand}" loading="lazy">
        ${p.badge ? `<span class="product-badge ${p.badge === 'Best Seller' ? 'best' : 'new'}">${p.badge}</span>` : ""}
        <a href="${buildWaLink(waMessageProduct(p.name))}" target="_blank" rel="noopener" class="product-wa-icon" aria-label="Pesan ${p.name} via WhatsApp" onclick="event.stopPropagation()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.62 1.44 5.13L2 22l5.14-1.53a9.87 9.87 0 0 0 4.9 1.3h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.64-1.03-5.13-2.9-7C17.17 3.02 14.68 2 12.04 2Z"/></svg>
        </a>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.category}</span>
        <div class="product-brand">${p.brand}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">${p.price}</div>
        <button class="product-detail-btn" data-id="${p.id}">Lihat Detail</button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".product-detail-btn").forEach(btn => {
    btn.addEventListener("click", () => openProductModal(Number(btn.dataset.id)));
  });
}

function initProductFilter() {
  const bar = document.getElementById("filterBar");
  bar.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      bar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.filter);
    });
  });
}

/* ---------- Modal ---------- */
function initModal() {
  const overlay = document.getElementById("productModal");
  const closeBtn = document.getElementById("modalClose");
  closeBtn.addEventListener("click", closeProductModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeProductModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeProductModal(); });
}

function openProductModal(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = p.name;
  document.getElementById("modalBrand").textContent = p.brand;
  document.getElementById("modalProductName").textContent = p.name;
  document.getElementById("modalPrice").textContent = p.price;
  document.getElementById("modalDesc").textContent = p.description;
  document.getElementById("modalBenefits").textContent = p.benefits;
  document.getElementById("modalUsage").textContent = p.usage;
  document.getElementById("modalWhatsapp").href = buildWaLink(waMessageProduct(p.name));

  const overlay = document.getElementById("productModal");
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  const overlay = document.getElementById("productModal");
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ---------- Brands carousel ---------- */
function renderBrands() {
  const track = document.getElementById("brandTrack");
  const doubled = [...brands, ...brands]; // seamless loop
  track.innerHTML = doubled.map(b => `
    <div class="brand-item">
      <img src="${b.logo}" alt="Logo ${b.name}" loading="lazy">
    </div>
  `).join("");
}

/* ---------- Countdown ---------- */
function initCountdown() {
  const end = new Date(promoEndDate).getTime();
  const els = {
    days: document.getElementById("cdDays"),
    hours: document.getElementById("cdHours"),
    minutes: document.getElementById("cdMinutes"),
    seconds: document.getElementById("cdSeconds")
  };
  function tick() {
    const now = Date.now();
    let diff = end - now;
    if (diff < 0) diff = 0;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    els.days.textContent = String(days).padStart(2, "0");
    els.hours.textContent = String(hours).padStart(2, "0");
    els.minutes.textContent = String(minutes).padStart(2, "0");
    els.seconds.textContent = String(seconds).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- Testimonials carousel ---------- */
function renderTestimonials() {
  const track = document.getElementById("testiTrack");
  const dotsEl = document.getElementById("testiDots");
  track.innerHTML = testimonials.map(t => `
    <div class="testi-slide">
      <div class="testi-card">
        <img src="${t.avatar}" alt="Foto ${t.name}" class="testi-avatar">
        <div class="testi-stars">${"★".repeat(t.rating)}${"☆".repeat(5 - t.rating)}</div>
        <p class="testi-review">"${t.review}"</p>
        <div class="testi-name">— ${t.name}</div>
      </div>
    </div>
  `).join("");
  dotsEl.innerHTML = testimonials.map((_, i) => `<span class="testi-dot ${i === 0 ? "active" : ""}" data-i="${i}"></span>`).join("");

  let current = 0;
  const dots = dotsEl.querySelectorAll(".testi-dot");

  function goTo(i) {
    current = i;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle("active", idx === i));
  }
  dots.forEach(dot => dot.addEventListener("click", () => goTo(Number(dot.dataset.i))));

  let autoplay = setInterval(() => goTo((current + 1) % testimonials.length), 5000);

  const carousel = document.querySelector(".testi-carousel");
  carousel.addEventListener("mouseenter", () => clearInterval(autoplay));
  carousel.addEventListener("mouseleave", () => {
    autoplay = setInterval(() => goTo((current + 1) % testimonials.length), 5000);
  });

  // basic touch swipe support
  let startX = 0;
  carousel.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (diff > 50) goTo((current - 1 + testimonials.length) % testimonials.length);
    else if (diff < -50) goTo((current + 1) % testimonials.length);
  }, { passive: true });
}

/* ---------- Instagram grid ---------- */
function renderInstagram() {
  const grid = document.getElementById("instaGrid");
  grid.innerHTML = instaPosts.map(src => `
    <a class="insta-item" href="https://instagram.com/${instagramUsername}" target="_blank" rel="noopener">
      <img src="${src}" alt="Postingan Instagram ${storeName}" loading="lazy">
    </a>
  `).join("");
}

/* ---------- WhatsApp helpers ---------- */
function buildWaLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
function waMessageProduct(productName) {
  return `Halo ${storeName}, saya tertarik dengan produk ${productName}. Apakah produknya masih tersedia?`;
}
function waMessageGeneral() {
  return `Halo ${storeName}, saya ingin bertanya mengenai produk kosmetik.`;
}

function initWhatsappLinks() {
  const generalLink = buildWaLink(waMessageGeneral());
  ["navWhatsapp", "mobileWhatsapp", "contactWhatsapp", "footerWhatsapp", "floatingWhatsapp"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = generalLink;
  });
  const displayNumber = "+" + whatsappNumber.replace(/^62/, "62 ").replace(/(\d{2})(\d{3,4})(\d{4})(\d*)/, "$1-$2-$3$4");
  const contactWaText = document.getElementById("contactWaText");
  if (contactWaText) contactWaText.textContent = displayNumber;
}

/* ---------- Scroll reveal (IntersectionObserver) ---------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));
}

/* ---------- Animated stat counters ---------- */
function initStatCounters() {
  const stats = document.querySelectorAll(".stat-num");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  stats.forEach(el => observer.observe(el));
}

function animateCount(el) {
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  const duration = 1600;
  const start = performance.now();
  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(frame);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(frame);
}

/* ---------- Newsletter (static, client-side only) ---------- */
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  const msg = document.getElementById("newsletterMsg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "Terima kasih! Anda berhasil berlangganan newsletter kami.";
    form.reset();
    setTimeout(() => { msg.textContent = ""; }, 4000);
  });
}
