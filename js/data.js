// ============================================================
// DATA UMKM DESA PARAKANMANGGU
// File ini berisi semua data UMKM yang ditampilkan di website.
// Tim KKN bisa mengedit data ini langsung.
// ============================================================

const DESA_INFO = {
  nama: "Desa Parakanmanggu",
  kecamatan: "Parigi",
  kabupaten: "Pangandaran",
  provinsi: "Jawa Barat",
  website: "https://parakanmanggu.desa.id",
  lapakDesa: "https://parakanmanggu.desa.id/lapak",
  email: "pemdesparakanmanggu2023@gmail.com",
  kepalaDesa: "ANO",
  koordinat: { lat: -7.6546, lng: 108.4721 },
  zoom: 14,
};

const KATEGORI_UMKM = [
  { id: "semua", label: "Semua Produk", icon: "🏪" },
  { id: "makanan", label: "Makanan & Minuman", icon: "🍽️" },
  { id: "kerajinan", label: "Kerajinan", icon: "🎨" },
  { id: "pertanian", label: "Pertanian", icon: "🌾" },
  { id: "herbal", label: "Obat Herbal", icon: "🌿" },
];

const UMKM_DATA = [
  {
    id: 1,
    nama: "Gula Kaung / Gula Aren",
    pelaku: "Yanti Kusmiati",
    kategori: "makanan",
    harga: "Rp 35.000",
    satuan: "kg",
    deskripsi:
      "Gula Kaung atau Gula Aren asli produksi rumahan dari Desa Parakanmanggu. Diproduksi secara tradisional dari nira pohon aren pilihan, menghasilkan gula dengan aroma khas dan rasa manis alami.",
    whatsapp: "6285223893593",
    lat: -7.654572807125183,
    lng: 108.47207039602837,
    dusun: "Dusun 1",
    foto: "https://parakanmanggu.desa.id/desa/upload/produk/P6Zoh_1754888893_gula_kaung.jpg",
    verified: true,
  },
  {
    id: 2,
    nama: "Sangray Suuk (Kacang Sangrai)",
    pelaku: "Upan Sukmana",
    kategori: "makanan",
    harga: "Rp 60.000",
    satuan: "kg",
    deskripsi:
      "Kacang tanah sangrai khas Parakanmanggu, diproses dengan cara tradisional. Renyah, gurih, dan cocok sebagai camilan atau oleh-oleh.",
    whatsapp: "6285223893593",
    lat: -7.6551,
    lng: 108.4735,
    dusun: "Dusun 2",
    foto: "https://parakanmanggu.desa.id/desa/upload/produk/VbVBh_1754888843_suuk.jpg",
    verified: true,
  },
  {
    id: 3,
    nama: "Keripik Pisang Aneka Rasa",
    pelaku: "Ibu Eneng Sukaesih",
    kategori: "makanan",
    harga: "Rp 15.000",
    satuan: "bungkus",
    deskripsi:
      "Keripik pisang renyah dengan berbagai pilihan rasa: original, manis, pedas, dan keju. Terbuat dari pisang tanduk pilihan yang diiris tipis dan digoreng hingga garing sempurna.",
    whatsapp: "6281234567890",
    lat: -7.6562,
    lng: 108.4698,
    dusun: "Dusun 3",
    foto: null,
    verified: false,
  },
  {
    id: 4,
    nama: "Madu Hutan Asli",
    pelaku: "Pak Dedi Kurniawan",
    kategori: "herbal",
    harga: "Rp 85.000",
    satuan: "botol (500ml)",
    deskripsi:
      "Madu hutan asli yang dipanen langsung dari lebah liar di kawasan hutan Parakanmanggu. Murni tanpa campuran, kaya antioksidan dan nutrisi alami.",
    whatsapp: "6281234567891",
    lat: -7.6538,
    lng: 108.4752,
    dusun: "Dusun 1",
    foto: null,
    verified: false,
  },
  {
    id: 5,
    nama: "Anyaman Bambu",
    pelaku: "Bapak Asep Hidayat",
    kategori: "kerajinan",
    harga: "Rp 25.000",
    satuan: "buah",
    deskripsi:
      "Kerajinan anyaman bambu tradisional berupa boboko, tampah, dan aseupan. Dibuat dengan teknik anyaman turun-temurun dari bambu berkualitas.",
    whatsapp: "6281234567892",
    lat: -7.6573,
    lng: 108.4710,
    dusun: "Dusun 4",
    foto: null,
    verified: false,
  },
  {
    id: 6,
    nama: "Beras Organik Lokal",
    pelaku: "Kelompok Tani Mekar Jaya",
    kategori: "pertanian",
    harga: "Rp 14.000",
    satuan: "kg",
    deskripsi:
      "Beras organik yang ditanam secara alami tanpa pestisida kimia di sawah-sawah Parakanmanggu. Pulen, wangi, dan bergizi tinggi.",
    whatsapp: "6281234567893",
    lat: -7.6520,
    lng: 108.4690,
    dusun: "Dusun 2",
    foto: null,
    verified: false,
  },
  {
    id: 7,
    nama: "Jamu Tradisional Racikan",
    pelaku: "Ibu Cicih Sukarti",
    kategori: "herbal",
    harga: "Rp 10.000",
    satuan: "botol",
    deskripsi:
      "Jamu tradisional racikan turun-temurun dari empon-empon segar: kunyit asam, beras kencur, temulawak. Segar dan menyehatkan.",
    whatsapp: "6281234567894",
    lat: -7.6559,
    lng: 108.4743,
    dusun: "Dusun 3",
    foto: null,
    verified: false,
  },
  {
    id: 8,
    nama: "Dodol Nangka",
    pelaku: "Ibu Rina Marlina",
    kategori: "makanan",
    harga: "Rp 20.000",
    satuan: "kotak",
    deskripsi:
      "Dodol nangka khas Pangandaran, legit, kenyal, dan beraroma nangka harum. Cocok sebagai oleh-oleh khas desa.",
    whatsapp: "6281234567895",
    lat: -7.6542,
    lng: 108.4768,
    dusun: "Dusun 1",
    foto: null,
    verified: false,
  },
];

// ============================================================
// PIPELINE PROGRAM KERJA KKN
// ============================================================

const PIPELINE_DATA = [
  {
    fase: 1,
    minggu: "1–2",
    judul: "Persiapan & Observasi",
    icon: "🔍",
    warna: "#155e75",
    kegiatan: [
      {
        nama: "Koordinasi Awal",
        detail: "Silaturahmi ke perangkat desa, tokoh masyarakat, dan ketua RT/RW",
        output: "Izin & dukungan program",
      },
      {
        nama: "Sosialisasi Program",
        detail: "Pengenalan program KKN UMKM Digital kepada warga desa",
        output: "Pemahaman & antusiasme warga",
      },
      {
        nama: "Identifikasi Awal UMKM",
        detail: "Pendataan awal pelaku UMKM via survey door-to-door",
        output: "Daftar awal UMKM desa",
      },
      {
        nama: "Pemetaan Wilayah",
        detail: "Identifikasi sebaran UMKM per dusun/RT/RW",
        output: "Peta sebaran awal",
      },
    ],
  },
  {
    fase: 2,
    minggu: "3–4",
    judul: "Pendataan & Dokumentasi",
    icon: "📋",
    warna: "#0891b2",
    kegiatan: [
      {
        nama: "Pendataan Lengkap UMKM",
        detail:
          "Pengisian formulir data UMKM: nama usaha, produk, lokasi GPS, kontak, omzet, kapasitas produksi",
        output: "Database UMKM lengkap",
      },
      {
        nama: "Dokumentasi Produk",
        detail: "Foto produk profesional, penulisan deskripsi, dokumentasi proses produksi",
        output: "Aset visual produk",
      },
      {
        nama: "Klasifikasi UMKM",
        detail: "Kategorisasi berdasarkan jenis usaha, skala, dan potensi pengembangan",
        output: "Peta tematik UMKM",
      },
      {
        nama: "Setup Platform Digital",
        detail: "Pembuatan website & input data awal produk",
        output: "Website draft v1",
      },
    ],
  },
  {
    fase: 3,
    minggu: "5–6",
    judul: "Pengembangan Platform Digital",
    icon: "💻",
    warna: "#ca8a04",
    kegiatan: [
      {
        nama: "Finalisasi Website",
        detail: "Input seluruh data UMKM, optimasi tampilan, testing",
        output: "Website live & responsif",
      },
      {
        nama: "Pendaftaran Lapak Desa",
        detail: "Membantu pelaku UMKM mendaftarkan produk di Lapak Desa (OpenSID)",
        output: "Produk terdaftar di lapak desa",
      },
      {
        nama: "Pelatihan Digital Marketing",
        detail:
          "Workshop penggunaan WhatsApp Business, media sosial, dan fotografi produk",
        output: "Materi pelatihan & peserta terlatih",
      },
      {
        nama: "Branding Produk",
        detail: "Pendampingan desain kemasan, label, dan identitas visual produk",
        output: "Desain kemasan baru",
      },
    ],
  },
  {
    fase: 4,
    minggu: "7–8",
    judul: "Pendampingan & Evaluasi",
    icon: "📊",
    warna: "#059669",
    kegiatan: [
      {
        nama: "Monitoring & Evaluasi",
        detail: "Evaluasi penggunaan platform digital oleh pelaku UMKM",
        output: "Laporan monitoring",
      },
      {
        nama: "Pendampingan Lanjutan",
        detail: "Troubleshooting, optimasi konten produk, dan strategi pemasaran",
        output: "Konten & strategi optimal",
      },
      {
        nama: "Serah Terima Platform",
        detail:
          "Penyerahan website & akun ke Pemerintah Desa, pelatihan maintenance",
        output: "Berita acara serah terima",
      },
      {
        nama: "Laporan Akhir Program",
        detail: "Dokumentasi kegiatan, capaian program, dan rekomendasi keberlanjutan",
        output: "Laporan akhir KKN",
      },
    ],
  },
];

// ============================================================
// STATISTIK (akan diupdate sesuai data real)
// ============================================================

const STATISTIK = {
  totalUMKM: UMKM_DATA.length,
  totalProduk: UMKM_DATA.length,
  totalKategori: KATEGORI_UMKM.length - 1, // minus "Semua"
  totalDusun: 4,
  totalPelatihan: 3,
  produkTerdaftar: UMKM_DATA.filter((u) => u.verified).length,
};
