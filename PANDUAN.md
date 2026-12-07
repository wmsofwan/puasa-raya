# Panduan Website Puasa & Raya

## Struktur fail
| Fail | Fungsi | Perlu edit? |
|---|---|---|
| `struktur.js` | Susunan kategori (sehingga 4 tingkat) | Bila nak tambah, buang atau tukar nama kategori |
| `produk.js` | Semua produk, dan suis mod ujian | **Ya, untuk tambah produk** |
| `gambar/produk/` | Letak gambar produk di sini | Ya (tambah gambar) |
| `index.html`, `style.css`, `app.js` | Rupa dan fungsi website | Tidak |

## Cara tambah produk
1. Buka kategori itu di website. Kuncinya ialah alamat halaman selepas `#/`, contohnya `puasaraya.pages.dev/#/pakaian/lelaki/kurta` → `"pakaian/lelaki/kurta"`.
2. Simpan gambar produk dalam `gambar/produk/`. Guna nama ringkas tanpa jarak, contohnya `kurta-labuh-1.jpg`. Gambar segi empat sama (contohnya 800×800) paling cantik.
3. Dalam `produk.js`, tambah kunci itu bersama senarai produknya:

```js
const PRODUK = {
  "pakaian/lelaki/baju-melayu/moden-slim-fit": [ ... ],   // yang sedia ada

  "pakaian/lelaki/kurta/kurta-labuh": [
    { nama: "Nama produk", gambar: "gambar/produk/kurta-labuh-1.jpg", ulasan: "Kenapa saya pilih.", link: "https://link-affiliate-anda" },
    { nama: "Produk kedua", gambar: "gambar/produk/kurta-labuh-2.jpg", ulasan: "...", link: "https://..." },
  ],
};
```

**Bentuk lengkap**: kategori dengan tajuk, subtajuk dan kriteria sendiri:

```js
  "santapan-rohani/al-quran/mushaf/saiz-kecil": {
    tajuk: "4 Pilihan Al-Quran Saiz A7 Bawah RM30",
    subtajuk: "Muat masuk poket Baju Melayu",
    kriteria: ["Al-Quran berzip", "Terjual 250+ naskhah", "Rating 4.9 ke atas"],
    produk: [
      { nama: "...", gambar: "...", ulasan: "...", link: "..." },
    ],
  },
```

**Beberapa senarai dalam satu kategori** (contohnya A6 dan A7 dalam "Saiz Kecil"). Setiap senarai dipaparkan sebagai **dropdown**: pelawat nampak tajuk senarai dulu, dan tekan untuk lihat kriteria dan produk. Susunan dalam fail ini sama dengan susunan di halaman. `label` hanya nama dalaman dan tidak dipaparkan.

```js
  "santapan-rohani/al-quran/mushaf/saiz-kecil": {
    seksyen: [
      { label: "Saiz A6", tajuk: "...", subtajuk: "...", kriteria: [...], produk: [...] },
      { label: "Saiz A7", tajuk: "...", subtajuk: "...", kriteria: [...], produk: [...] },
    ],
  },
```

- Bilangan produk setiap kategori tiada had.
- Produk yang tiada `nama` atau `link` tidak dipaparkan.
- Perhatikan tanda koma (`,`) dan tanda petik (`"`). Kalau satu tertinggal, website akan kosong.
- Kalau kunci salah taip, halaman utama akan tunjuk kotak amaran kuning (hanya semasa mod ujian).

## Mod ujian dan mod lancar
Di atas `produk.js`:
- `const TUNJUK_KATEGORI_KOSONG = true;` = **mod ujian**: semua kategori dipaparkan; yang kosong tertulis "Akan dikemas kini".
- `const TUNJUK_KATEGORI_KOSONG = false;` = **mod lancar**: kategori yang belum ada produk disembunyikan.

## Cara ubah kategori (`struktur.js`)
- Teks biasa `"Kad Raya"` = kategori hujung (tempat produk).
- `{ nama: "Kurta", anak: ["Kurta Pendek", "Kurta Labuh"] }` = kategori yang ada sub-kategori.
- **Menukar nama kategori juga menukar link dan kuncinya.** Kalau kategori itu dah ada produk, kemas kini kunci dalam `produk.js` sekali.

## Link untuk dikongsi
Setiap kategori ada link sendiri, contohnya:
- Halaman utama: `https://puasa-raya.pages.dev/`
- Kategori: `https://puasa-raya.pages.dev/#/pakaian/lelaki/baju-melayu/moden-slim-fit`

## Hosting percuma: GitHub + Cloudflare Pages
1. Daftar akaun di github.com, kemudian buat repo baharu (contohnya `puasa-raya`). Upload semua fail dalam folder ini (atau saya boleh push untuk anda).
2. Daftar akaun di dash.cloudflare.com.
3. Pergi ke **Workers & Pages**, tekan **Create**, pilih tab **Pages**, kemudian **Connect to Git**, dan pilih repo `puasa-raya`.
4. Untuk Framework preset pilih **None**, biarkan Build command **kosong**, dan isi Build output directory dengan **`/`**.
5. Tekan **Save and Deploy**. Website anda akan live di `puasa-raya.pages.dev`.
6. Setiap kali fail dikemas kini di GitHub, Cloudflare akan update website secara automatik.

## Uji di komputer sendiri (pilihan)
Buka terminal dalam folder ini, jalankan `python3 -m http.server`, kemudian buka `http://localhost:8000`.

## Request research (borang visitor)

- Visitor buka **Hantar request** di halaman utama (`#/request`), tulis produk yang dicari, pilih **DM** atau **Tag di post public**, pilih platform (Instagram / Threads / Facebook) dan tulis username.
- Request disimpan dalam pangkalan data Cloudflare D1 `puasa-raya-request` (diikat sebagai `DB` dalam `wrangler.toml`).
- Baca request di **/admin.html** (tiada pautan dari laman awam). Masuk dengan kata laluan `ADMIN_KEY`.
  - Tetapkan `ADMIN_KEY` sekali sahaja: Cloudflare Dashboard → Workers & Pages → projek ini → Settings → Variables and Secrets → Add → jenis **Secret**, nama `ADMIN_KEY`. Kemudian deploy semula (atau push apa-apa perubahan).
- Had spam: 5 request sejam bagi setiap visitor.

## Mod musim & aplikasi
- Mod musim bertukar sendiri ikut `TARIKH_RAMADHAN` dan `TARIKH_SYAWAL` dalam produk.js:
  - Sepanjang Ramadhan: banner langit malam berbintang dengan anak bulan.
  - 1 hingga 3 Syawal: hujan ketupat (sekali sehari bagi setiap pelawat).
- Pratonton bila-bila masa: `puasaraya.pages.dev/?musim=ramadhan` atau `/?musim=raya`.
- Laman boleh dipasang di skrin utama telefon (butang "Pasang" di footer). Ikon aplikasi ada dalam `gambar/ikon/`.

## Tambah produk melalui halaman admin
- Buka `puasaraya.pages.dev/admin.html`, masuk, kemudian pilih tab **Produk**.
- Langkah:
  1. Pilih kategori.
  2. Tekan **+ Senarai baru** dan isi tajuk, subtajuk dan kriteria.
  3. Tekan **+ Tambah produk** dan isi gambar, nama, sorotan dan link.
- Gambar disimpan sebagai 800×800 berlatar putih. Seret gambar untuk mengalihnya, dan besarkan untuk membuang harga atau tulisan di tepi.
- Senarai baru hanya dipaparkan di laman selepas ada sekurang-kurangnya satu produk.
- Gambar pratonton untuk pautan kongsi dijana secara automatik.
- Senarai yang sedia ada dalam `produk.js` masih diurus melalui kod.

## Gambar pratonton pautan kongsi (senarai dalam produk.js)
- Butang kongsi menggunakan pautan `/s/<kategori>`, jadi WhatsApp dan Facebook memaparkan gambar senarai itu.
- Selepas mengubah `produk.js`, jana semula gambar dengan:
  ```
  python3 -m http.server 8765
  node alat/jana-og.js
  ```
  Hasilnya disimpan dalam `gambar/og/`.

## Ciri pelawat
- **Carian:** di `#/cari`.
  - Ikon carian ada di header dan kotak carian ada di halaman utama.
  - Apa yang dicari, termasuk carian tanpa hasil, dipaparkan dalam admin › Statistik.
- **Senarai Puasa dan Raya Saya:** tekan ikon hati pada produk.
  - Senarai disimpan dalam telefon pelawat dan dibuka di `#/senarai-saya`.
- **Kad ucapan:** di `#/kad-ucapan`, dengan tiga jenis kad: Menjelang Ramadhan, Ramadhan dan Aidilfitri.
- **Waktu imsak & berbuka:**
  - Dipaparkan dalam kotak kira detik, ikut zon JAKIM.
  - Data diambil sekali sebulan bagi setiap zon dan disimpan dalam pangkalan data.
