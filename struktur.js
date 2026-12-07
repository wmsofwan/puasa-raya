/*
  =====================================================
  STRUKTUR KATEGORI
  =====================================================
  - Teks biasa "..."            = kategori hujung (tempat letak produk)
  - { nama: "...", anak: [...] } = kategori yang ada sub-kategori
  - Link setiap kategori dijana automatik daripada nama.
    Kalau nama ditukar, link kategori itu (dan kunci dalam produk.js) turut bertukar.
*/

const STRUKTUR = [
  { nama: "Santapan Rohani", ikon: "📖", anak: [
    { nama: "Al-Quran", anak: [
      { nama: "Mushaf", anak: ["Saiz Kecil", "Saiz Sederhana", "Saiz Besar"] },
      "Al-Quran Terjemahan",
    ]},
    { nama: "Buku", anak: [
      "Tadabbur Al-Quran",
      "Sirah Nabi",
    ]},
    { nama: "Kelengkapan Ibadah", anak: [
      "Sejadah",
      "Telekung",
      "Tasbih",
    ]},
  ]},

  { nama: "Pakaian", ikon: "👔", anak: [
    { nama: "Lelaki", anak: [
      "Baju Melayu",
      "Samping",
      "Kurta",
      "Jubah",
      "Kemeja",
      "Songkok & Kopiah",
    ]},
    { nama: "Wanita", anak: [
      { nama: "Baju Kurung", anak: ["Pahang", "Riau", "Moden", "Kedah"] },
      { nama: "Jubah & Abaya", anak: ["Abaya Hitam", "Jubah Moden", "Jubah Menyusu"] },
      { nama: "Tudung", anak: ["Bawal", "Shawl", "Sarung/Instant", "Anak Tudung"] },
    ]},
    "Kanak-kanak",
    "Kasut & Capal",
  ]},

  { nama: "Hiasan Rumah", ikon: "🏡", anak: [
    { nama: "Tekstil", anak: [
      { nama: "Langsir", anak: ["Eyelet", "Cangkuk", "Kanak-kanak"] },
      "Alas Meja",
      "Sarung Kusyen",
      { nama: "Karpet", anak: ["Ruang Tamu", "Bilik Tidur"] },
    ]},
    { nama: "Lampu", anak: [
      { nama: "Lampu Hiasan", anak: ["Gantung", "Meja", "Dinding"] },
      { nama: "Lampu LED", anak: ["Lip-lap", "Langsir", "Solar"] },
    ]},
    { nama: "Hiasan Dinding", anak: ["Frame Khat", "Wall Art & Sticker", "Jam Dinding"] },
    { nama: "Perabot Kecil", anak: ["Rak & Bekas Simpanan", "Meja Kopi & Meja Sisi"] },
    { nama: "Bunga & Pasu", anak: ["Bunga Hiasan", "Pasu"] },
  ]},

  { nama: "Persiapan Puasa & Raya", ikon: "🌙", anak: [
    { nama: "Puasa", anak: [
      { nama: "Kurma", anak: ["Ajwa", "Medjool", "Mariami", "Lain-lain"] },
      { nama: "Set Iftar & Sahur", anak: ["Bekas Makanan", "Termos", "Botol Air"] },
      { nama: "Hiasan Ramadan", anak: ["Lampu Ramadan", "Banner", "Kalendar Ramadan"] },
    ]},
    { nama: "Sampul Raya", anak: [
      { nama: "Biasa", anak: ["Set Pek", "Borong"] },
      { nama: "Custom", anak: ["Nama", "Gambar"] },
      { nama: "Tema", anak: ["Kartun", "Elegan", "Tradisional"] },
    ]},
    { nama: "Balang & Bekas Kuih", anak: ["Balang Kaca", "Bekas Plastik", "Set Bekas Kuih"] },
    { nama: "Hiasan Raya", anak: ["Ketupat Hiasan", "Pelita & Lampu Raya", "Banner & Backdrop"] },
    "Kad Raya",
  ]},

  { nama: "Dapur & Masakan", ikon: "🍳", anak: [
    { nama: "Peralatan Baking", anak: [
      { nama: "Acuan Kuih", anak: ["Kuih Raya", "Kek", "Biskut"] },
      "Oven & Mixer",
      "Loyang & Dulang",
    ]},
    { nama: "Peralatan Memasak", anak: ["Periuk & Kuali", "Periuk Nasi & Pressure Cooker", "Air Fryer"] },
    { nama: "Bahan Baking", anak: ["Tepung & Gula", "Coklat & Hiasan Kek"] },
    { nama: "Pinggan Mangkuk", anak: ["Set Pinggan", "Set Hidangan Raya"] },
  ]},

  { nama: "Makanan & Minuman", ikon: "🍪", anak: [
    { nama: "Kuih Raya Siap", anak: ["Biskut Raya", "Kerepek & Snek"] },
    { nama: "Minuman", anak: ["Kopi & Teh", "Air Kotak & Cordial"] },
    { nama: "Makanan Segera", anak: ["Rendang & Lauk Siap", "Ketupat & Lemang Segera"] },
  ]},
];
