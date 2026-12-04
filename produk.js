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
  "pakaian/lelaki/baju-melayu/moden-slim-fit": [
    {
      nama: "Baju Melayu Slim Fit Kain Pearl Skin",
      gambar: "gambar/produk/baju-melayu-1.jpg",
      ulasan: "Dah lebih 4,000 terjual! Harga sangat berbaloi untuk baju melayu slim fit kain premium, dan banyak pilihan warna dari S hingga 3XL.",
      link: "https://s.shopee.com.my/W8iIYBpB2",
    },
  ],
};
