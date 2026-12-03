/*
  =====================================================
  DATA WEBSITE — hanya fail ini yang perlu anda edit
  =====================================================
  Untuk isi produk, tukar slot kosong(), contohnya:

    produk: [
      {
        nama: "Baju Melayu Teluk Belanga Hijau",
        gambar: "gambar/produk/baju-melayu-1.jpg",
        ulasan: "Kain lembut, tak panas. Warna sama macam dalam gambar.",
        link: "https://s.shopee.com.my/xxxxx"
      },
      ... (sampai 5 produk)
    ]

  Slot yang kosong akan tertulis "Akan dikemas kini".
*/

// Buat 5 slot produk kosong. Gantikan dengan produk sebenar bila sedia.
const kosong = () => Array.from({ length: 5 }, () => ({ nama: "", gambar: "", ulasan: "", link: "" }));

const KUMPULAN = [
  {
    id: "lelaki", nama: "Lelaki", ikon: "👔",
    kategori: [
      {
        id: "baju-melayu-bawah-rm100", nama: "Baju Melayu Bawah RM100",
        produk: [
          {
            nama: "Baju Melayu Slim Fit Kain Pearl Skin",
            gambar: "gambar/produk/baju-melayu-1.jpg",
            ulasan: "Dah lebih 4,000 terjual! Harga sangat berbaloi untuk baju melayu slim fit kain premium, dan banyak pilihan warna dari S hingga 3XL.",
            link: "https://s.shopee.com.my/W8iIYBpB2",
          },
          ...kosong().slice(1), // slot 2–5 belum diisi
        ],
      },
      { id: "kurta-bawah-rm50", nama: "Kurta Bawah RM50", produk: kosong() },
      { id: "kurta-rm50-rm100", nama: "Kurta RM50 – RM100", produk: kosong() },
      { id: "sampin-bawah-rm50", nama: "Sampin Bawah RM50", produk: kosong() },
      { id: "songkok-bawah-rm30", nama: "Songkok Bawah RM30", produk: kosong() },
      { id: "kasut-capal-bawah-rm100", nama: "Kasut Capal Lelaki Bawah RM100", produk: kosong() },
    ],
  },
  {
    id: "wanita", nama: "Wanita", ikon: "🧕",
    kategori: [
      { id: "baju-kurung-bawah-rm100", nama: "Baju Kurung Bawah RM100", produk: kosong() },
      { id: "jubah-bawah-rm100", nama: "Jubah Bawah RM100", produk: kosong() },
      { id: "abaya-rm50-rm100", nama: "Abaya RM50 – RM100", produk: kosong() },
      { id: "abaya-bawah-rm50", nama: "Abaya Bawah RM50", produk: kosong() },
      { id: "tudung-bawal-bawah-rm20", nama: "Tudung Bawal Bawah RM20", produk: kosong() },
      { id: "shawl-bawah-rm20", nama: "Shawl Bawah RM20", produk: kosong() },
      { id: "kasut-raya-wanita-bawah-rm100", nama: "Kasut Raya Wanita Bawah RM100", produk: kosong() },
      { id: "telekung-bawah-rm100", nama: "Telekung Bawah RM100", produk: kosong() },
    ],
  },
  {
    id: "kanak-kanak", nama: "Kanak-kanak", ikon: "🧒",
    kategori: [
      { id: "baju-raya-budak-lelaki", nama: "Baju Raya Budak Lelaki", produk: kosong() },
      { id: "baju-raya-budak-perempuan", nama: "Baju Raya Budak Perempuan", produk: kosong() },
      { id: "baju-raya-baby-bawah-rm50", nama: "Baju Raya Baby Bawah RM50", produk: kosong() },
    ],
  },
  {
    id: "hiasan-rumah", nama: "Hiasan Rumah", ikon: "🏡",
    kategori: [
      { id: "langsir-bawah-rm100", nama: "Langsir Bawah RM100", produk: kosong() },
      { id: "sarung-kusyen-bawah-rm20", nama: "Sarung Kusyen Bawah RM20", produk: kosong() },
      { id: "karpet-ruang-tamu-bawah-rm50", nama: "Karpet Ruang Tamu Bawah RM50", produk: kosong() },
      { id: "alas-meja-makan-bawah-rm50", nama: "Alas Meja Makan Bawah RM50", produk: kosong() },
      { id: "cermin-dinding-bawah-rm100", nama: "Cermin Dinding Bawah RM100", produk: kosong() },
      { id: "set-pinggan-tetamu", nama: "Set Pinggan Tetamu Paling Cantik", produk: kosong() },
      { id: "pewangi-rumah", nama: "Pewangi Rumah", produk: kosong() },
      { id: "pelita-led-bawah-rm20", nama: "Pelita LED Bawah RM20", produk: kosong() },
    ],
  },
  {
    id: "buku-al-quran", nama: "Buku & Al-Quran", ikon: "📖",
    kategori: [
      { id: "buku-persiapan-ramadhan", nama: "Buku Persiapan Menghadapi Ramadhan", produk: kosong() },
      { id: "al-quran-terjemahan", nama: "Al-Quran Terjemahan", produk: kosong() },
      { id: "buku-penghayatan-aidilfitri", nama: "Buku Penghayatan Aidilfitri", produk: kosong() },
      { id: "buku-tadabbur-ramadhan", nama: "Buku Tadabbur Ramadhan", produk: kosong() },
    ],
  },
  {
    id: "duit-raya", nama: "Duit Raya", ikon: "✉️",
    kategori: [
      { id: "sampul-duit-raya-kreatif", nama: "Sampul Duit Raya Paling Kreatif", produk: kosong() },
    ],
  },
];
