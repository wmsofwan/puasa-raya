/*
  =====================================================
  PRODUK — tambah produk anda di sini
  =====================================================
  Setiap kategori hujung ada "kunci" (laluan) — sama dengan alamat halaman
  selepas "#/", cth. puasaraya.pages.dev/#/pakaian/lelaki/baju-melayu.

  Contoh:
    "pakaian/lelaki/kurta": [
      { nama: "...", gambar: "gambar/produk/kurta-1.jpg", ulasan: "...", link: "https://..." },
      { nama: "...", gambar: "...", ulasan: "...", link: "..." },
    ],

  Bilangan produk tiada had.
*/

// true  = fasa test: semua kategori dipaparkan, yang kosong tertulis "Akan dikemas kini"
// false = bila lancar: kategori tanpa produk disembunyikan
const TUNJUK_KATEGORI_KOSONG = true;

// Kira detik di halaman utama (tarikh jangkaan; kemas kini bila diumumkan rasmi)
const TARIKH_SYABAN = "2027-01-09";   // 1 Sya'ban 1448H (teks kad ucapan "Menjelang Ramadhan" bertukar ikut fasa)
const TARIKH_RAMADHAN = "2027-02-08"; // 1 Ramadhan 1448H
const TARIKH_SYAWAL = "2027-03-10";   // 1 Syawal 1448H (Hari Raya Aidilfitri)

// "Pilihan Minggu Ini" di halaman utama: senarai link produk (mesti ada dalam PRODUK di bawah)
const PILIHAN_MINGGU_INI = [
  "https://s.shopee.com.my/4LLTjmhVHA", // Tasbih Weslamic NAWA
  "https://s.shopee.com.my/7AfiSOz1l6", // Baju Melayu Hellas (teal)
  "https://s.shopee.com.my/7AfedYZa3E", // Sejadah Nusuki
  "https://s.shopee.com.my/70METYzdHl", // Telekung Nuha TravelEasy
  "https://s.shopee.com.my/7fbuT4cBC0", // Al-Quran Humaira Edisi Raudhah
  "https://s.shopee.com.my/70MGB3cH9c", // Tadabbur 30
  "https://s.shopee.com.my/2gDIwIkuZs", // Baju Melayu Elrah Veyron
  "https://s.shopee.com.my/907Kbn2JBm", // Surat Cinta dari Nabi
];

const PRODUK = {
  // Beberapa senarai dalam satu kategori (setiap satu ada tajuk, kriteria & produk sendiri)
  "santapan-rohani/al-quran/mushaf/saiz-kecil": {
    seksyen: [
      {
        label: "Saiz A6",
        tajuk: "3 Pilihan Terbaik Mushaf Al-Quran Saiz A6 Bawah RM30",
        subtajuk: "Besar tapak tangan",
        kriteria: [
          "Seller penjual Al-Quran dan buku-buku agama",
          "Rating produk 4.9 ⭐ dan ke atas (berkualiti)",
        ],
        produk: [
          {
            nama: "Al-Quran Mushaf At-Tajwid A6 Ummul Qura (Berzip)",
            gambar: "gambar/produk/quran-a6-1.jpg",
            ulasan: "Nota tajwid dalam tulisan rumi (sesuai untuk yang masih dalam pembelajaran ilmu tajwid)",
            link: "https://s.shopee.com.my/2LaNyMqTEl",
          },
          {
            nama: "Al-Quran Al-Huffaz Saiz A6",
            gambar: "gambar/produk/quran-a6-2.jpg",
            ulasan: "5 blok warna (untuk memudahkan hafalan)",
            link: "https://s.shopee.com.my/50b99IIgfy",
          },
          {
            nama: "Al-Quran Hilmi A6 Tanpa Terjemahan",
            gambar: "gambar/produk/quran-a6-3.jpg",
            ulasan: "Soft cover ada, hard cover ada",
            link: "https://s.shopee.com.my/AUw5hQtR3I",
          },
        ],
      },
      {
        label: "Saiz A7",
        tajuk: "4 Pilihan Terbaik Mushaf Al-Quran Saiz A7 Bawah RM30",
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
    ],
  },

  "santapan-rohani/al-quran/mushaf/saiz-sederhana": {
    seksyen: [
      {
        label: "Saiz A4",
        tajuk: "2 Pilihan Terbaik Mushaf Al-Quran Saiz A4 Bawah RM50",
        kriteria: [
          "Al-Quran Waqaf dan Ibtida'",
          "Dah terjual lebih 2,000 naskhah",
          "Lulus KDN",
          "Lebih 1,000 ulasan",
          "Rating produk 5.0 ⭐",
        ],
        produk: [
          {
            nama: "Al-Quran Mushaf Karya Bestari (Tajwid Berwarna, Waqaf Ibtida')",
            gambar: "gambar/produk/quran-a4-1.jpg",
            ulasan: "Dah terjual lebih 9,000 naskhah",
            link: "https://s.shopee.com.my/gSA29vmTr",
          },
          {
            nama: "Al-Quran Al-Karim Mushaf Resam Uthmani (Tajwid Berwarna, Waqaf & Ibtida')",
            gambar: "gambar/produk/quran-a4-2.jpg",
            ulasan: "Cover design nampak aestetik",
            link: "https://s.shopee.com.my/50b9CD7NJx",
          },
        ],
      },
      {
        label: "Saiz A5",
        tajuk: "2 Pilihan Terbaik Mushaf Al-Quran Saiz A5 Bawah RM40",
        subtajuk: "Saiz paling ideal untuk baca sambil dipegang",
        kriteria: [
          "Al-Quran Waqaf dan Ibtida'",
          "Dah terjual lebih 2,000 naskhah",
          "Lulus KDN",
          "Lebih 1,000 ulasan",
          "Rating produk 5.0 ⭐",
        ],
        produk: [
          {
            nama: "Al-Quran Mushaf Karya Bestari (Tajwid Berwarna, Waqaf Ibtida')",
            gambar: "gambar/produk/quran-a5-1.jpg",
            ulasan: "Dah terjual lebih 9,000 naskhah",
            link: "https://s.shopee.com.my/gSA29vmTr",
          },
          {
            nama: "Al-Quran Al-Karim Mushaf Resam Uthmani (Tajwid Berwarna, Waqaf & Ibtida')",
            gambar: "gambar/produk/quran-a5-2.jpg",
            ulasan: "Cover design nampak aestetik",
            link: "https://s.shopee.com.my/50b9CD7NJx",
          },
        ],
      },
    ],
  },

  "santapan-rohani/al-quran/mushaf/saiz-besar": {
    tajuk: "3 Pilihan Terbaik Mushaf Al-Quran Untuk Imam Terawih",
    subtajuk: "Boleh di masjid atau di rumah",
    kriteria: [
      "Al-Quran Waqaf dan Ibtida'",
      "Tajwid berwarna",
      "Rating produk 5.0 ⭐",
    ],
    produk: [
      {
        nama: "Al-Quran Al-Kubra Saiz A3 Karya Bestari (Waqaf Ibtida', Tajwid Berwarna)",
        gambar: "gambar/produk/quran-besar-1.jpg",
        ulasan: "Cover yang menarik",
        link: "https://s.shopee.com.my/20xXeuOhvI",
      },
      {
        nama: "Al-Quran Al-Imam Saiz B4 Karya Bestari (Tajwid Berwarna, Waqaf Ibtida')",
        gambar: "gambar/produk/quran-besar-2.jpg",
        ulasan: "Saiz B4, kecil sikit",
        link: "https://s.shopee.com.my/907HzrrAP2",
      },
      {
        nama: "Al-Quran Jumbo Tadarus Saiz A3 An-Nur (Tajwid Berwarna)",
        gambar: "gambar/produk/quran-besar-3.jpg",
        ulasan: "Produk jiran kita Indonesia",
        link: "https://s.shopee.com.my/1LhqrqoqFn",
      },
    ],
  },

  "santapan-rohani/al-quran/al-quran-terjemahan": {
    tajuk: "5 Pilihan Terbaik Al-Quran Terjemahan Yang Wanita Akan Jatuh Cinta",
    kriteria: [
      "Tajwid berwarna",
      "Lulus KDN",
      "Rating produk 5.0 ⭐",
    ],
    produk: [
      {
        nama: "Al-Quran Humaira Wanita Terjemahan & Bertajwid A5",
        gambar: "gambar/produk/quran-terjemahan-1.jpg",
        ulasan: "Eksklusif untuk wanita - ada cermin di dalam",
        link: "https://s.shopee.com.my/7Kz44BFaPk",
      },
      {
        nama: "Al-Quran Mu'jam Organizer Bercorak A5 Karya Bestari",
        gambar: "gambar/produk/quran-terjemahan-2.jpg",
        ulasan: "Corak bunga yang cantik-cantik",
        link: "https://s.shopee.com.my/9zzpFEwvVn",
      },
      {
        nama: "Al-Quran Humaira Edisi Raudhah",
        gambar: "gambar/produk/quran-terjemahan-3.jpg",
        ulasan: "Edisi Raudhah cantik sangat!",
        link: "https://s.shopee.com.my/7fbuT4cBC0",
      },
      {
        nama: "Al-Quran Humaira Mini Zip A6 (Tajwid & Terjemahan)",
        gambar: "gambar/produk/quran-terjemahan-4.jpg",
        ulasan: "Design yang menawan hati",
        link: "https://s.shopee.com.my/2VtoJfBI3c",
      },
      {
        nama: "Al-Quran Humaira Edisi Batik",
        gambar: "gambar/produk/quran-terjemahan-5.jpg",
        ulasan: "Edisi batik",
        link: "https://s.shopee.com.my/7VIUGv42rv",
      },
    ],
  },

  "santapan-rohani/kelengkapan-ibadah/sejadah": {
    tajuk: "5 Pilihan Terbaik Sejadah Yang Sangat Selesa",
    subtajuk: "Yang ada sakit lutut boleh tengok sini",
    kriteria: [
      "Dah terjual sekurang-kurangnya 200 unit",
      "Sesuai untuk dijadikan hadiah",
      "Rating produk 4.9 ⭐ ke atas",
    ],
    produk: [
      {
        nama: "Sejadah Nawaitu Square Alila (Memory Foam, Dengan Kotak)",
        gambar: "gambar/produk/sejadah-1.jpg",
        ulasan: "Tengok dengan mata pun terasa selesanya",
        link: "https://s.shopee.com.my/5AuaFRJWPx",
      },
      {
        nama: "Sejadah Dunlopillo Tebal (Hamper Dengan Kotak)",
        gambar: "gambar/produk/sejadah-2.jpg",
        ulasan: "Syarikat buat tilam keluarkan sejadah, bayangkan..",
        link: "https://s.shopee.com.my/3VmMGVRn6n",
      },
      {
        nama: "Mikael Sujud Sejadah Raudhah 22mm (Special Edition)",
        gambar: "gambar/produk/sejadah-3.jpg",
        ulasan: "Raudhah-inspired",
        link: "https://s.shopee.com.my/1151I7aSNm",
      },
      {
        nama: "Nusuki Sejadah Memory Foam 25mm (Buatan Madinah)",
        gambar: "gambar/produk/sejadah-4.jpg",
        ulasan: "Siapa pernah pakai akan tahu tahap selesa sejadah ini",
        link: "https://s.shopee.com.my/7AfedYZa3E",
      },
      {
        nama: "Naelofar Sakina Sejadah",
        gambar: "gambar/produk/sejadah-5.jpg",
        ulasan: "Material sejadah ini memang selesa",
        link: "https://s.shopee.com.my/40icrtwAdS",
      },
    ],
  },

  "santapan-rohani/kelengkapan-ibadah/telekung": {
    seksyen: [
      {
        lencana: "RM100",
        tajuk: "3 Pilihan Terbaik Telekung Nak Berqiamullail Harga RM70 - RM100",
        subtajuk: "Moga memudahkan untuk mendapat khusyuk",
        kriteria: [
          "Dah terjual sekurang-kurangnya 5,000 unit",
          "Sesuai untuk dijadikan hadiah",
          "Sekurang-kurangnya 1,500 ulasan",
          "Rating produk 4.9 ⭐ ke atas",
          "Disertakan beg telekung (mudah nak ke sana ke sini)",
        ],
        produk: [
          {
            nama: "Telekung Nuha TravelEasy by Hiqmah (Cotton Micro Premium)",
            gambar: "gambar/produk/telekung-1.jpg",
            ulasan: "Banyak warna pastel",
            link: "https://s.shopee.com.my/70METYzdHl",
          },
          {
            nama: "Telekung Ameena Pleated Premium (Ironless)",
            gambar: "gambar/produk/telekung-2.jpg",
            ulasan: "Ironless dan stretchable",
            link: "https://s.shopee.com.my/2qWfW3LcZm",
          },
          {
            nama: "Telekung Camellita-X by Zara Awliya (Free Beg & Kotak)",
            gambar: "gambar/produk/telekung-3.jpg",
            ulasan: "Dah terjual 30,000 unit",
            link: "https://s.shopee.com.my/6An7UJ59M7",
          },
        ],
      },
      {
        lencana: "RM200",
        tajuk: "3 Pilihan Terbaik Telekung Selesa Yang Amat Bawah RM200",
        subtajuk: "Niat nak hadiahkan orang, last sekali beli juga untuk diri sendiri",
        kriteria: [
          "Sesuai untuk dijadikan hadiah",
          "Rating produk 5.0 ⭐",
          "Disertakan beg telekung (mudah nak ke sana ke sini)",
          "Material yang sangat selesa",
        ],
        produk: [
          {
            nama: "Siti Khadijah Telekung Flair Rajna Plus",
            gambar: "gambar/produk/telekung-4.jpg",
            ulasan: "Brand Siti Khadijah, siapa tak kenal",
            link: "https://s.shopee.com.my/60ThJMxVGy",
          },
          {
            nama: "Tia Zalikha Telekung Sejuk 100% Cotton (Giftbox)",
            gambar: "gambar/produk/telekung-5.jpg",
            ulasan: "Dah terjual 2,000 unit",
            link: "https://s.shopee.com.my/1BORYVgzvi",
          },
          {
            nama: "Zara Awliya Telekung Premium Inara (Free Box, Beg & Totebag)",
            gambar: "gambar/produk/telekung-6.jpg",
            ulasan: "Material embossed satin silk",
            link: "https://s.shopee.com.my/9fMzg9NECB",
          },
        ],
      },
    ],
  },

  "santapan-rohani/kelengkapan-ibadah/tasbih": {
    tajuk: "4 Pilihan Terbaik Tasbih Digital Paling Canggih",
    subtajuk: "Smart Ring",
    kriteria: [
      "Waterproof",
      "Product rating 4.9 ⭐ dan ke atas",
      "Bateri tahan sekurang-kurangnya 3 hari",
    ],
    produk: [
      {
        nama: "Weslamic NAWA Tasbih Digital Smart Ring",
        gambar: "gambar/produk/tasbih-1.jpg",
        ulasan: "Ada solat reminder",
        link: "https://s.shopee.com.my/4LLTjmhVHA",
      },
      {
        nama: "iQibla Zikr Ring Lite S",
        gambar: "gambar/produk/tasbih-2.jpg",
        ulasan: "1 year warranty",
        link: "https://s.shopee.com.my/4qHkKsAl2x",
      },
      {
        nama: "Carabat AI Smart Ring (With Screen)",
        gambar: "gambar/produk/tasbih-3.jpg",
        ulasan: "Ada heart rate monitor",
        link: "https://s.shopee.com.my/7pvLuWmtzd",
      },
      {
        nama: "FJINP Zikir Ring",
        gambar: "gambar/produk/tasbih-4.jpg",
        ulasan: "Ada screen scrolling",
        link: "https://s.shopee.com.my/AKcgtFXXco",
      },
    ],
  },

  "santapan-rohani/buku/tadabbur-al-quran": {
    seksyen: [
      {
        lencana: "30 Juz",
        tajuk: "3 Pilihan Terbaik Buku Sinopsis 30 Juzu' Al-Quran",
        subtajuk: "Sesuai untuk kita membiasakan diri kita dengan kisah dan apa yang dibawa dalam Al-Quran",
        kriteria: [
          "Product rating 5.0 ⭐",
          "Sekurang-kurangnya 1.3k ulasan",
        ],
        produk: [
          {
            nama: "Tadabbur 30 (Sinopsis Tadabbur 30 Juz + 114 Surah)",
            gambar: "gambar/produk/tadabbur-1.jpg",
            ulasan: "Ada tadabbur 4 musim emosi",
            link: "https://s.shopee.com.my/70MGB3cH9c",
          },
          {
            nama: "Sinopsis 30 Juzuk (Tadabbur Centre)",
            gambar: "gambar/produk/tadabbur-2.jpg",
            ulasan: "Ada QR untuk video kuliah",
            link: "https://s.shopee.com.my/2qWhDUlWKa",
          },
          {
            nama: "Surat Cinta Dari Tuhan (Sinopsis Tadabbur 30 Juz Al-Quran)",
            gambar: "gambar/produk/tadabbur-3.jpg",
            ulasan: "Tadabbur 5 ayat pilihan untuk setiap juzu'",
            link: "https://s.shopee.com.my/60TizPkEzG",
          },
        ],
      },
      {
        lencana: "Surah",
        tajuk: "7 Pilihan Terbaik Tadabbur Surah Pilihan",
        subtajuk: "Apa yang Tuhanku nak sampaikan padaku?",
        kriteria: [
          "Product rating 4.9 ⭐ dan ke atas",
        ],
        produk: [
          {
            nama: "Kompas Surah Al-Fatihah: Tafsir Mendalam 7 Ayat Menuju Khusyuk Solat",
            gambar: "gambar/produk/tadabbur-4.jpg",
            ulasan: "Surah Al-Fatihah",
            link: "https://s.shopee.com.my/5qAIoN61hN",
          },
          {
            nama: "Tadabbur Juz Amma: Bila Surah-surah Pendek Berbicara",
            gambar: "gambar/produk/tadabbur-5.jpg",
            ulasan: "Surah dalam Juz Amma",
            link: "https://s.shopee.com.my/9fN1NUlDhY",
          },
          {
            nama: "Tadabbur & Aplikasi Surah Yusuf (Fazrul Ismail)",
            gambar: "gambar/produk/tadabbur-6.jpg",
            ulasan: "Surah Yusuf",
            link: "https://s.shopee.com.my/4fyLQMFtkQ",
          },
          {
            nama: "Tadabbur Surah Yasin: Tentang Makna Kehidupan dan Kematian",
            gambar: "gambar/produk/tadabbur-7.jpg",
            ulasan: "Surah Yasin",
            link: "https://s.shopee.com.my/4VevE6XGPL",
          },
          {
            nama: "Tadabbur Surah Al-Mulk (Edisi Kemas Kini)",
            gambar: "gambar/produk/tadabbur-8.jpg",
            ulasan: "Surah Al-Mulk",
            link: "https://s.shopee.com.my/3g5oEczceC",
          },
          {
            nama: "Tadabbur Surah Al-Ma'aarij",
            gambar: "gambar/produk/tadabbur-9.jpg",
            ulasan: "Surah Al-Maarij",
            link: "https://s.shopee.com.my/5VXSQ20dR1",
          },
          {
            nama: "Tadabbur Ad-Dhuha Hingga An-Nas",
            gambar: "gambar/produk/tadabbur-10.jpg",
            ulasan: "Surah Ad-Dhuha hingga An-Nas",
            link: "https://s.shopee.com.my/1BOTG81QG1",
          },
        ],
      },
    ],
  },

  "santapan-rohani/buku/sirah-nabi": {
    tajuk: "4 Pilihan Terbaik Buku Sirah Nabi Muhammad",
    subtajuk: "Menelusuri kehidupan nabi kita",
    kriteria: [
      "Product rating 5.0 ⭐",
    ],
    produk: [
      {
        nama: "Surat Cinta dari Nabi (Adnin Roslan)",
        gambar: "gambar/produk/sirah-1.jpg",
        ulasan: "Sirah untuk pemula",
        link: "https://s.shopee.com.my/907Kbn2JBm",
      },
      {
        nama: "Ensiklopedia Sirah Kekasihku Muhammad",
        gambar: "gambar/produk/sirah-2.jpg",
        ulasan: "Dalam ada banyak gambar",
        link: "https://s.shopee.com.my/30q7SqnWqV",
      },
      {
        nama: "Ar-Rahiq Al-Makhtum: Sirah Nabawiyyah",
        gambar: "gambar/produk/sirah-3.jpg",
        ulasan: "Johan pertandingan antarabangsa menulis sirah 1978",
        link: "https://s.shopee.com.my/3LSxrW6QZw",
      },
      {
        nama: "Muhammad SAW: Hikmah dan Rahsia di Sebalik Peristiwa dalam Sirah Baginda",
        gambar: "gambar/produk/sirah-4.jpg",
        ulasan: "Di sebalik peristiwa sirah",
        link: "https://s.shopee.com.my/qlct258uw",
      },
    ],
  },

  "pakaian/lelaki/baju-melayu": {
    seksyen: [
      {
        lencana: "Cekak",
        tajuk: "6 Pilihan Terbaik Baju Melayu Cekak Musang Bawah RM200",
        subtajuk: "Kemas. Segak. Mendunia.",
        kriteria: [
          "Product rating 4.9 ⭐ dan ke atas",
        ],
        produk: [
          {
            nama: "Elrah Exclusive Veyron Slim Fit (Free Sampin)",
            gambar: "gambar/produk/baju-melayu-1.jpg",
            ulasan: "Free handkerchief siap",
            link: "https://s.shopee.com.my/2gDIwIkuZs",
          },
          {
            nama: "Baju Melayu Megat Cekak Musang (Modern Slim Fit)",
            gambar: "gambar/produk/baju-melayu-2.jpg",
            ulasan: "Tak mudah berkedut",
            link: "https://s.shopee.com.my/7fbytj0qp4",
          },
          {
            nama: "HAERA Khaleef Exclusive Baju Melayu",
            gambar: "gambar/produk/baju-melayu-3.jpg",
            ulasan: "Teal blue nampak menarik",
            link: "https://s.shopee.com.my/9pgTTua9Uq",
          },
          {
            nama: "CaryaMen Baju Melayu Yusoff",
            gambar: "gambar/produk/baju-melayu-4.jpg",
            ulasan: "Amacam warna pine green?",
            link: "https://s.shopee.com.my/3g5q8pZML6",
          },
          {
            nama: "Tema Biru Baju Melayu Slim Fit Bulan Bintang",
            gambar: "gambar/produk/baju-melayu-5.jpg",
            ulasan: "Kalau warna platinum blue okay tak?",
            link: "https://s.shopee.com.my/907MUrDwCy",
          },
          {
            nama: "Zuna Exclusive Kingsman Series (Stretchable Fabric)",
            gambar: "gambar/produk/baju-melayu-6.jpg?v=2",
            ulasan: "Ash blue not bad kan",
            link: "https://s.shopee.com.my/8AYFViPDjU",
          },
        ],
      },
      {
        lencana: "Teluk",
        tajuk: "6 Pilihan Terbaik Baju Melayu Teluk Belanga Bawah RM200",
        subtajuk: "Menarik. Kacak. Menawan.",
        kriteria: [
          "Product rating 4.9 ⭐ dan ke atas",
        ],
        produk: [
          {
            nama: "Baju Melayu Putra Teluk Belanga (Modern Slim Fit)",
            gambar: "gambar/produk/baju-melayu-7.jpg",
            ulasan: "Boleh go dengan teal blue",
            link: "https://s.shopee.com.my/6fjRjkfnXF",
          },
          {
            nama: "Elrah Exclusive Teluk Belanga Pesak",
            gambar: "gambar/produk/baju-melayu-8.jpg",
            ulasan: "Hitam pun dah menyala!",
            link: "https://s.shopee.com.my/8VB5vICujI",
          },
          {
            nama: "HAERA Tuah Teluk Belanga Premium Comfy Cotton",
            gambar: "gambar/produk/baju-melayu-9.jpg",
            ulasan: "Beige calon pilihan hati",
            link: "https://s.shopee.com.my/3B9ZZbXU2V",
          },
          {
            nama: "Harraz Teluk Belanga Pure Black (Premium Germany Cotton)",
            gambar: "gambar/produk/baju-melayu-10.jpg",
            ulasan: "Pure black!",
            link: "https://s.shopee.com.my/4B26lXaSsg",
          },
          {
            nama: "Zuna Exclusive Luxman Series (Premium Japanese Cotton)",
            gambar: "gambar/produk/baju-melayu-11.jpg",
            ulasan: "Ke dusty purple ya?",
            link: "https://s.shopee.com.my/1LhvOigiCx",
          },
          {
            nama: "Baju Melayu Teluk Belanga Mark III",
            gambar: "gambar/produk/baju-melayu-12.jpg",
            ulasan: "Nak go simple, boleh pilih yellow pastel",
            link: "https://s.shopee.com.my/1qeBzhuvfY",
          },
        ],
      },
      {
        lencana: "Cekak",
        tajuk: "6 Pilihan Terbaik Baju Melayu Cekak Musang Bawah RM100",
        subtajuk: "Santun. Tenang. Karisma.",
        kriteria: [
          "Product rating 4.9 ⭐ dan ke atas",
        ],
        produk: [
          {
            nama: "BENTOP Baju Melayu Modern Fit Satin Matte",
            gambar: "gambar/produk/baju-melayu-13.jpg",
            ulasan: "Mustard gold ini ada potensi",
            link: "https://s.shopee.com.my/5VXURsxas6",
          },
          {
            nama: "Baju Melayu Daytona Catalogue Ultimate 2.0 (Slim Fit)",
            gambar: "gambar/produk/baju-melayu-14.jpg",
            ulasan: "Boleh cuba bright red",
            link: "https://s.shopee.com.my/9KkD11Yfc9",
          },
          {
            nama: "Nuh Baju Melayu Dewasa (Free Butang & Logo Metal)",
            gambar: "gambar/produk/baju-melayu-15.jpg",
            ulasan: "Beige sand ada gaya",
            link: "https://s.shopee.com.my/8AYFd56ZJJ",
          },
          {
            nama: "Pahlawanku Cekak Musang Super Fine Satin (S-7XL)",
            gambar: "gambar/produk/baju-melayu-16.jpg",
            ulasan: "Milo green kalau nak rare sikit",
            link: "https://s.shopee.com.my/40igfWPZjj",
          },
          {
            nama: "Croda Textile Baju Melayu Exclusive",
            gambar: "gambar/produk/baju-melayu-17.jpg",
            ulasan: "Brown ini ke yang kamu cari?",
            link: "https://s.shopee.com.my/50bDrRRitA",
          },
          {
            nama: "Gio Fabrics Baju Melayu Andeeka",
            gambar: "gambar/produk/baju-melayu-18.jpg",
            ulasan: "Black tak pernah kalah",
            link: "https://s.shopee.com.my/gSEhYFWiI",
          },
        ],
      },
      {
        lencana: "Teluk",
        tajuk: "6 Pilihan Terbaik Baju Melayu Teluk Belanga Bawah RM100",
        subtajuk: "Tegap. Beradab. Berwibawa.",
        kriteria: [
          "Product rating 4.9 ⭐ dan ke atas",
        ],
        produk: [
          {
            nama: "RAF Noah Baju Melayu Teluk Belanga (Premium Cotton Osaka)",
            gambar: "gambar/produk/baju-melayu-19.jpg",
            ulasan: "Warna caramel okay kan?",
            link: "https://s.shopee.com.my/2BH2V5YUch",
          },
          {
            nama: "Hellas Exclusive Baju Melayu Slim Fit Teluk Belanga",
            gambar: "gambar/produk/baju-melayu-20.jpg",
            ulasan: "Memang teal blue lah jawapannya",
            link: "https://s.shopee.com.my/7AfiSOz1l6",
          },
          {
            nama: "Baju Melayu Qafee Teluk Belanga (Japanese Cotton, Tailored Fit)",
            gambar: "gambar/produk/baju-melayu-21.jpg",
            ulasan: "Light grey ada kaliber",
            link: "https://s.shopee.com.my/3LSztQm1ln",
          },
          {
            nama: "Baju Melayu Warisan Teluk Belanga Cotton",
            gambar: "gambar/produk/baju-melayu-22.jpg",
            ulasan: "Rich brown ada gaya",
            link: "https://s.shopee.com.my/7pvPFmEe88",
          },
          {
            nama: "Baju Melayu Teluk Belanga YB",
            gambar: "gambar/produk/baju-melayu-23.jpg",
            ulasan: "Mungkin pilih emerald green",
            link: "https://s.shopee.com.my/2LaShykblQ",
          },
          {
            nama: "Baju Melayu Teluk Belanga Pearl Skin (S-3XL)",
            gambar: "gambar/produk/baju-melayu-24.jpg",
            ulasan: "Navy blue tak kosong",
            link: "https://s.shopee.com.my/3VmQ5ziR6v",
          },
        ],
      },
    ],
  },

  // Bentuk ringkas: senarai produk sahaja
};
