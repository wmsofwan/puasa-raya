/*
  =====================================================
  PRODUK — tambah produk anda di sini
  =====================================================
  Setiap kategori hujung ada "kunci" (laluan). Semasa mod ujian hidup,
  kunci itu tertulis di bahagian bawah halaman kategori — salin terus ke sini.

  Contoh:
    "pakaian/lelaki/kurta/kurta-labuh": [
      { nama: "...", gambar: "gambar/produk/kurta-1.jpg", ulasan: "...", link: "https://..." },
      { nama: "...", gambar: "...", ulasan: "...", link: "..." },
    ],

  Bilangan produk tiada had.
*/

// true  = fasa test: semua kategori dipaparkan, yang kosong tertulis "Akan dikemas kini"
// false = bila lancar: kategori tanpa produk disembunyikan
const TUNJUK_KATEGORI_KOSONG = true;

const PRODUK = {
  // Bentuk lengkap: tajuk, subtajuk dan kriteria sendiri untuk halaman kategori
  "santapan-rohani/al-quran/mushaf/saiz-kecil": {
    tajuk: "4 Pilihan Al-Quran Saiz A7 Bawah RM30",
    subtajuk: "Muat masuk poket Baju Melayu",
    kriteria: [
      "Al-Quran berzip (elak daripada mudah basah)",
      "Dah terjual sekurang-kurangnya 250 naskhah (dipercayai)",
      "Rating produk 4.9 ⭐ dan ke atas (berkualiti)",
    ],
    produk: [
      {
        nama: "Al-Quran Suhuf Tajwid Plus Hafalan A7",
        gambar: "gambar/produk/quran-a7-1.jpg",
        ulasan: "Tajwid warna",
        link: "https://s.shopee.com.my/7pvKSkrcl4",
      },
      {
        nama: "Al-Quran Al-Karim Mini Saiz Poket Berzip",
        gambar: "gambar/produk/quran-a7-2.jpg",
        ulasan: "Lulus KDN",
        link: "https://s.shopee.com.my/LpJX0gOie",
      },
      {
        nama: "Al-Quran Al-Mitsaq A7 Tilawah Tajwid Warna",
        gambar: "gambar/produk/quran-a7-3.jpg",
        ulasan: "Cover design lawa",
        link: "https://s.shopee.com.my/3LSv6YgCQr",
      },
      {
        nama: "Al-Quran Hufaz Saku A7 Cordoba",
        gambar: "gambar/produk/quran-a7-4.jpg",
        ulasan: "Al-Quran 5 blok warna (untuk memudahkan hafalan)",
        link: "https://s.shopee.com.my/40ibtomgUM",
      },
    ],
  },

  // Bentuk ringkas: senarai produk sahaja
  "pakaian/lelaki/baju-melayu/moden-slim-fit": [
    {
      nama: "Baju Melayu Slim Fit Kain Pearl Skin",
      gambar: "gambar/produk/baju-melayu-1.jpg",
      ulasan: "Dah lebih 4,000 terjual! Harga sangat berbaloi untuk baju melayu slim fit kain premium, dan banyak pilihan warna dari S hingga 3XL.",
      link: "https://s.shopee.com.my/W8iIYBpB2",
    },
  ],
};
