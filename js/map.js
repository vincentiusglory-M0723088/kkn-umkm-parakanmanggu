// ============================================================
// PETA INTERAKTIF UMKM - Leaflet.js
// ============================================================

let map;
let markers = [];
let markerGroup;

function initMap() {
  const container = document.getElementById("peta-umkm");
  if (!container) return;

  map = L.map("peta-umkm", {
    scrollWheelZoom: false,
    zoomControl: true,
  }).setView([DESA_INFO.koordinat.lat, DESA_INFO.koordinat.lng], DESA_INFO.zoom);

  // Tile layer - OpenStreetMap
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> | KKN UMKM Digital Parakanmanggu',
    maxZoom: 19,
  }).addTo(map);

  markerGroup = L.featureGroup().addTo(map);

  // Add markers for each UMKM
  UMKM_DATA.forEach((umkm) => {
    addMarker(umkm);
  });

  // Fit bounds to show all markers
  if (markers.length > 0) {
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.2));
  }

  // Add village boundary circle (approximate)
  L.circle([DESA_INFO.koordinat.lat, DESA_INFO.koordinat.lng], {
    radius: 800,
    color: "#155e75",
    fillColor: "#0891b2",
    fillOpacity: 0.05,
    weight: 1.5,
    dashArray: "8, 8",
  }).addTo(map);
}

function addMarker(umkm) {
  const categoryColors = {
    makanan: "#e74c3c",
    kerajinan: "#9b59b6",
    pertanian: "#27ae60",
    herbal: "#f39c12",
  };

  const color = categoryColors[umkm.kategori] || "#155e75";

  const markerIcon = L.divIcon({
    className: "custom-marker",
    html: `
      <div class="marker-pin" style="background: ${color};">
        <span class="marker-emoji">${getKategoriIcon(umkm.kategori)}</span>
      </div>
      <div class="marker-pulse" style="border-color: ${color};"></div>
    `,
    iconSize: [36, 46],
    iconAnchor: [18, 46],
    popupAnchor: [0, -42],
  });

  const popupContent = `
    <div class="map-popup">
      <div class="popup-header" style="background: ${color};">
        <h4>${umkm.nama}</h4>
      </div>
      <div class="popup-body">
        <p class="popup-pelaku"><strong>👤 ${umkm.pelaku}</strong></p>
        <p class="popup-harga">💰 ${umkm.harga}/${umkm.satuan}</p>
        <p class="popup-lokasi">📍 ${umkm.dusun}</p>
        <p class="popup-desc">${umkm.deskripsi.substring(0, 100)}...</p>
        <a href="https://wa.me/${umkm.whatsapp}?text=Halo, saya tertarik dengan produk ${encodeURIComponent(umkm.nama)} dari Lapak Digital Desa Parakanmanggu" 
           target="_blank" rel="noopener" class="popup-wa-btn">
          📱 Hubungi via WhatsApp
        </a>
      </div>
    </div>
  `;

  const marker = L.marker([umkm.lat, umkm.lng], { icon: markerIcon })
    .bindPopup(popupContent, {
      maxWidth: 280,
      minWidth: 220,
      className: "custom-popup",
    })
    .addTo(markerGroup);

  marker._umkmData = umkm;
  markers.push(marker);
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

function filterMapMarkers(kategori) {
  markerGroup.clearLayers();
  markers = [];

  const filtered =
    kategori === "semua"
      ? UMKM_DATA
      : UMKM_DATA.filter((u) => u.kategori === kategori);

  filtered.forEach((umkm) => addMarker(umkm));

  if (markers.length > 0) {
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.2));
  }
}

// Invalidate map size when section becomes visible
function refreshMap() {
  if (map) {
    setTimeout(() => {
      map.invalidateSize();
    }, 300);
  }
}
