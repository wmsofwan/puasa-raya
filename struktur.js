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
  { nama: "Santapan Rohani", ikon: "rohani", anak: [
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

  { nama: "Pakaian", ikon: "pakaian", anak: [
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

  { nama: "Hiasan Rumah", ikon: "rumah", anak: [
    { nama: "Tekstil", anak: [
      "Langsir",
      "Alas Meja",
      "Sarung Kusyen",
      "Karpet",
    ]},
    "Lampu",
    { nama: "Perabot Kecil", anak: ["Rak & Bekas Simpanan", "Meja Kopi & Meja Sisi"] },
    { nama: "Bunga & Pasu", anak: ["Bunga Hiasan", "Pasu"] },
  ]},

  { nama: "Persiapan Puasa & Raya", ikon: "persiapan", anak: [
    { nama: "Puasa", anak: [
      "Kurma",
      { nama: "Set Iftar & Sahur", anak: ["Bekas Makanan", "Termos", "Botol Air"] },
    ]},
    "Sampul Raya",
    "Balang & Bekas Kuih",
  ]},

  { nama: "Dapur & Masakan", ikon: "dapur", anak: [
    { nama: "Peralatan Baking", anak: [
      "Acuan Kuih",
      "Oven & Mixer",
      "Loyang & Dulang",
    ]},
    "Peralatan Memasak",
    "Pinggan Mangkuk",
  ]},

  { nama: "Makanan & Minuman", ikon: "makanan", anak: [
    { nama: "Kuih Raya Siap", anak: ["Biskut Raya", "Kerepek & Snek"] },
    { nama: "Minuman", anak: ["Kopi & Teh", "Air Kotak & Cordial"] },
  ]},
];
