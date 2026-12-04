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
      { nama: "Quran Terjemahan", anak: ["Rumi", "Jawi"] },
      { nama: "Quran Tajwid", anak: ["Tajwid Warna", "Quran Hafazan"] },
      "Rehal & Beg Quran",
    ]},
    { nama: "Buku", anak: [
      { nama: "Agama", anak: ["Fiqh", "Akidah", "Hadis", "Sirah"] },
      "Motivasi & Pembangunan Diri",
      { nama: "Kanak-kanak Islamik", anak: ["Kisah Nabi", "Buku Doa", "Buku Aktiviti"] },
      "Iqra' & Muqaddam",
    ]},
    { nama: "Kelengkapan Ibadah", anak: [
      { nama: "Sejadah", anak: ["Biasa", "Travel", "Kanak-kanak"] },
      { nama: "Telekung", anak: ["Dewasa", "Kanak-kanak", "Travel"] },
      { nama: "Tasbih", anak: ["Biasa", "Digital"] },
      "Beg Masjid",
    ]},
  ]},

  { nama: "Pakaian", ikon: "👔", anak: [
    { nama: "Lelaki", anak: [
      { nama: "Baju Melayu", anak: ["Teluk Belanga", "Cekak Musang", "Moden/Slim Fit", "Johor"] },
      { nama: "Samping", anak: ["Songket", "Tenun", "Siap Pakai"] },
      { nama: "Kurta", anak: ["Kurta Pendek", "Kurta Labuh"] },
      { nama: "Jubah", anak: ["Jubah Arab", "Jubah Moden"] },
      { nama: "Kemeja", anak: ["Lengan Panjang", "Lengan Pendek", "Batik"] },
      { nama: "T-shirt & Polo", anak: ["T-shirt Islamik", "Polo"] },
      { nama: "Seluar", anak: ["Slack", "Jeans", "Seluar Panjang Kasual"] },
      { nama: "Songkok & Kopiah", anak: ["Songkok Baldu", "Kopiah Putih", "Kopiah Rajut"] },
    ]},
    { nama: "Wanita", anak: [
      { nama: "Baju Kurung", anak: ["Pahang", "Riau", "Moden", "Kedah"] },
      { nama: "Kebaya", anak: ["Nyonya", "Labuh", "Moden"] },
      { nama: "Jubah & Abaya", anak: ["Abaya Hitam", "Jubah Moden", "Jubah Menyusu"] },
      { nama: "Blouse & Tunik", anak: ["Blouse", "Tunik Labuh"] },
      { nama: "Dress", anak: ["Maxi Dress", "Dress Muslimah"] },
      { nama: "Skirt & Seluar", anak: ["Skirt Labuh", "Palazzo", "Seluar Slack"] },
      { nama: "Tudung", anak: ["Bawal", "Shawl", "Sarung/Instant", "Anak Tudung"] },
    ]},
    { nama: "Kanak-kanak", anak: [
      { nama: "Lelaki", anak: ["Baju Melayu Budak", "Kurta Budak", "Kemeja Budak"] },
      { nama: "Perempuan", anak: ["Kurung Budak", "Jubah Budak", "Gaun"] },
      { nama: "Bayi", anak: ["Baju Melayu Baby", "Kurung Baby", "Romper Raya"] },
    ]},
    { nama: "Sedondon", anak: ["Ibu & Anak", "Ayah & Anak", "Pasangan", "Satu Keluarga"] },
    { nama: "Kasut & Capal", anak: [
      { nama: "Lelaki", anak: ["Capal", "Kasut Kulit", "Sandal"] },
      { nama: "Wanita", anak: ["Wedges", "Flat", "Sandal"] },
      "Kanak-kanak",
    ]},
    { nama: "Aksesori", anak: [
      { nama: "Lelaki", anak: ["Kerongsang Samping", "Jam", "Dompet"] },
      { nama: "Wanita", anak: ["Kerongsang & Pin Tudung", "Beg Tangan", "Jam"] },
    ]},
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
