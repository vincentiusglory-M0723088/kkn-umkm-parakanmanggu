// ============================================================
// APLIKASI UTAMA — KKN UMKM Digital Parakanmanggu
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  renderKatalog();
  renderStatistik();
  initNavigation();
  initScrollAnimations();
  initCounterAnimations();
  initDarkMode();
  initMap();
  initMobileMenu();
  initFilterButtons();
});

// ============================================================
// NAVIGATION
// ============================================================

function initNavigation() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        const navHeight = document.querySelector(".navbar").offsetHeight;
        const y = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
        window.scrollTo({ top: y, behavior: "smooth" });

        // Close mobile menu if open
        const mobileMenu = document.getElementById("mobile-menu");
        if (mobileMenu && mobileMenu.classList.contains("active")) {
          mobileMenu.classList.remove("active");
          document.getElementById("menu-toggle").classList.remove("active");
        }
      }
    });
  });

  // Sticky navbar with background change
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    updateActiveSection();
  });
}

function updateActiveSection() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

// ============================================================
// MOBILE MENU
// ============================================================

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    menu.classList.toggle("active");
  });
}

// ============================================================
// DARK MODE
// ============================================================

function initDarkMode() {
  const toggle = document.getElementById("dark-mode-toggle");
  if (!toggle) return;

  // Check saved preference
  const savedTheme = localStorage.getItem("kkn-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    toggle.innerHTML = '<span class="toggle-icon">☀️</span>';
  }

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("kkn-theme", isDark ? "dark" : "light");
    toggle.innerHTML = isDark
      ? '<span class="toggle-icon">☀️</span>'
      : '<span class="toggle-icon">🌙</span>';
  });
}

// ============================================================
// SCROLL ANIMATIONS
// ============================================================

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        // Don't unobserve so we can re-animate if needed
      }
    });
  }, observerOptions);

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el);
  });
}

// ============================================================
// COUNTER ANIMATIONS
// ============================================================

function initCounterAnimations() {
  const counters = document.querySelectorAll(".stat-number");

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = "true";
          animateCounter(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute("data-target"));
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing function (ease-out cubic)
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    element.textContent = current.toLocaleString("id-ID");

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString("id-ID");
    }
  }

  requestAnimationFrame(update);
}

// ============================================================
// RENDER PIPELINE PROGRAM KERJA
// ============================================================

function renderPipeline() {
  const container = document.getElementById("pipeline-container");
  if (!container) return;

  let html = "";

  PIPELINE_DATA.forEach((fase, index) => {
    html += `
      <div class="pipeline-fase animate-on-scroll" style="--delay: ${index * 0.15}s">
        <div class="fase-header" style="--fase-color: ${fase.warna}">
          <div class="fase-icon">${fase.icon}</div>
          <div class="fase-info">
            <span class="fase-badge" style="background: ${fase.warna}">Fase ${fase.fase}</span>
            <h3 class="fase-title">${fase.judul}</h3>
            <p class="fase-minggu">📅 Minggu ke-${fase.minggu}</p>
          </div>
        </div>
        <div class="fase-kegiatan">
          ${fase.kegiatan
            .map(
              (k, ki) => `
            <div class="kegiatan-item" style="--delay: ${ki * 0.1}s">
              <div class="kegiatan-dot" style="background: ${fase.warna}"></div>
              <div class="kegiatan-content">
                <h4>${k.nama}</h4>
                <p>${k.detail}</p>
                <span class="kegiatan-output">📎 Output: ${k.output}</span>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// ============================================================
// RENDER KATALOG PRODUK
// ============================================================

function renderKatalog(filterKategori = "semua") {
  const container = document.getElementById("katalog-container");
  if (!container) return;

  const filtered =
    filterKategori === "semua"
      ? UMKM_DATA
      : UMKM_DATA.filter((u) => u.kategori === filterKategori);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📦</span>
        <p>Belum ada produk dalam kategori ini</p>
      </div>
    `;
    return;
  }

  let html = "";

  filtered.forEach((umkm, index) => {
    const fotoUrl = umkm.foto || generatePlaceholderGradient(umkm.kategori);
    const fotoStyle = umkm.foto
      ? `background-image: url('${umkm.foto}'); background-size: cover; background-position: center;`
      : fotoUrl;

    html += `
      <div class="produk-card animate-on-scroll" style="--delay: ${index * 0.1}s">
        <div class="produk-foto" ${umkm.foto ? `style="${fotoStyle}"` : ""}>
          ${
            !umkm.foto
              ? `<div class="foto-placeholder" style="${fotoUrl}">
                   <span>${getKategoriIcon(umkm.kategori)}</span>
                   <p>Foto Segera</p>
                 </div>`
              : ""
          }
          <span class="produk-kategori-badge">${getKategoriLabel(umkm.kategori)}</span>
          ${umkm.verified ? '<span class="verified-badge">✅ Terverifikasi</span>' : ""}
        </div>
        <div class="produk-info">
          <h3 class="produk-nama">${umkm.nama}</h3>
          <p class="produk-pelaku">👤 ${umkm.pelaku}</p>
          <p class="produk-desc">${umkm.deskripsi.substring(0, 120)}${umkm.deskripsi.length > 120 ? "..." : ""}</p>
          <div class="produk-bottom">
            <div class="produk-harga">
              <span class="harga-value">${umkm.harga}</span>
              <span class="harga-satuan">/ ${umkm.satuan}</span>
            </div>
            <div class="produk-actions">
              <a href="https://wa.me/${umkm.whatsapp}?text=Halo, saya tertarik dengan produk ${encodeURIComponent(umkm.nama)} dari Lapak Digital Desa Parakanmanggu" 
                 target="_blank" rel="noopener" class="btn-wa" title="Hubungi via WhatsApp">
                📱 Pesan
              </a>
              <button class="btn-lokasi" onclick="showOnMap(${umkm.lat}, ${umkm.lng})" title="Lihat di Peta">
                📍
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  // Re-init scroll animations for new elements
  initScrollAnimations();
}

function getKategoriLabel(id) {
  const kat = KATEGORI_UMKM.find((k) => k.id === id);
  return kat ? `${kat.icon} ${kat.label}` : id;
}

function getKategoriIcon(kategori) {
  const icons = {
    makanan: "🍽️",
    kerajinan: "🎨",
    pertanian: "🌾",
    herbal: "🌿",
  };
  return icons[kategori] || "🏪";
}

function generatePlaceholderGradient(kategori) {
  const gradients = {
    makanan: "background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);",
    kerajinan: "background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%);",
    pertanian: "background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);",
    herbal: "background: linear-gradient(135deg, #f6d365 0%, #fda085 100%);",
  };
  return gradients[kategori] || "background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);";
}

// ============================================================
// FILTER BUTTONS
// ============================================================

function initFilterButtons() {
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const kategori = btn.getAttribute("data-kategori");
      renderKatalog(kategori);
      filterMapMarkers(kategori);
    });
  });
}

// ============================================================
// RENDER STATISTIK
// ============================================================

function renderStatistik() {
  const stats = [
    { label: "UMKM Terdata", value: STATISTIK.totalUMKM, icon: "🏪" },
    { label: "Produk Unggulan", value: STATISTIK.totalProduk, icon: "📦" },
    { label: "Kategori Usaha", value: STATISTIK.totalKategori, icon: "📊" },
    { label: "Dusun Tercakup", value: STATISTIK.totalDusun, icon: "🏘️" },
  ];

  const container = document.getElementById("statistik-container");
  if (!container) return;

  container.innerHTML = stats
    .map(
      (s, i) => `
    <div class="stat-card animate-on-scroll" style="--delay: ${i * 0.1}s">
      <span class="stat-icon">${s.icon}</span>
      <span class="stat-number" data-target="${s.value}">0</span>
      <span class="stat-label">${s.label}</span>
    </div>
  `
    )
    .join("");
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function showOnMap(lat, lng) {
  const petaSection = document.getElementById("peta");
  if (petaSection) {
    petaSection.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      if (map) {
        map.setView([lat, lng], 16);
        refreshMap();
        // Open popup of the marker at this location
        markers.forEach((m) => {
          const pos = m.getLatLng();
          if (Math.abs(pos.lat - lat) < 0.0001 && Math.abs(pos.lng - lng) < 0.0001) {
            m.openPopup();
          }
        });
      }
    }, 500);
  }
}

// Particle-like floating elements for hero
function createFloatingElements() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  for (let i = 0; i < 15; i++) {
    const particle = document.createElement("div");
    particle.className = "floating-particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = 3 + Math.random() * 4 + "s";
    particle.style.animationDelay = Math.random() * 3 + "s";
    particle.style.opacity = 0.1 + Math.random() * 0.3;
    particle.style.width = particle.style.height = 4 + Math.random() * 8 + "px";
    hero.appendChild(particle);
  }
}

// Run particles on load
window.addEventListener("load", createFloatingElements);
