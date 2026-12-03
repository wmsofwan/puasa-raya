# Panduan Website Puasa & Raya

## Struktur fail
| Fail | Fungsi | Perlu edit? |
|---|---|---|
| `data.js` | Semua kumpulan, kategori dan produk | **Ya — hanya fail ini** |
| `gambar/produk/` | Letak gambar produk di sini | Ya (tambah gambar) |
| `index.html`, `style.css`, `app.js` | Rupa dan fungsi website | Tidak |

## Cara tambah produk
1. Simpan gambar produk dalam `gambar/produk/`. Guna nama ringkas tanpa jarak, contohnya `baju-melayu-1.jpg`. Gambar segi empat sama (contohnya 800×800) paling cantik.
2. Buka `data.js` dan cari kategori, contohnya `Baju Melayu Bawah RM100`.
3. Tukar `produk: kosong()` kepada:

```js
produk: [
  { nama: "Nama produk 1", gambar: "gambar/produk/baju-melayu-1.jpg", ulasan: "Kenapa saya pilih.", link: "https://link-affiliate-anda" },
  { nama: "Nama produk 2", gambar: "gambar/produk/baju-melayu-2.jpg", ulasan: "...", link: "https://..." },
  { nama: "Nama produk 3", gambar: "gambar/produk/baju-melayu-3.jpg", ulasan: "...", link: "https://..." },
  { nama: "Nama produk 4", gambar: "gambar/produk/baju-melayu-4.jpg", ulasan: "...", link: "https://..." },
  { nama: "Nama produk 5", gambar: "gambar/produk/baju-melayu-5.jpg", ulasan: "...", link: "https://..." },
]
```

Produk yang tiada `nama` atau `link` akan dipaparkan sebagai "Akan dikemas kini".
Perhatikan tanda koma (`,`) dan tanda petik (`"`). Kalau satu tertinggal, website akan kosong.

## Link untuk dikongsi
Setiap kategori ada link sendiri yang boleh diletak di bio atau video. Contohnya:
- Halaman utama: `https://nama-anda.pages.dev/`
- Kumpulan: `https://nama-anda.pages.dev/#/lelaki`
- Kategori: `https://nama-anda.pages.dev/#/lelaki/baju-melayu-bawah-rm100`

## Hosting percuma: GitHub + Cloudflare Pages
1. Daftar akaun di github.com, kemudian buat repo baharu (contohnya `puasa-raya`). Upload semua fail dalam folder ini (atau saya boleh push untuk anda).
2. Daftar akaun di dash.cloudflare.com.
3. Pergi ke **Workers & Pages**, tekan **Create**, pilih tab **Pages**, kemudian **Connect to Git**, dan pilih repo `puasa-raya`.
4. Untuk Framework preset pilih **None**, biarkan Build command **kosong**, dan isi Build output directory dengan **`/`**.
5. Tekan **Save and Deploy**. Website anda akan live di `puasa-raya.pages.dev`.
6. Setiap kali `data.js` dikemas kini di GitHub, Cloudflare akan update website secara automatik.

## Uji di komputer sendiri (pilihan)
Buka terminal dalam folder ini, jalankan `python3 -m http.server`, kemudian buka `http://localhost:8000`.
