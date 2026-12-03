// Paparan website. Anda tidak perlu edit fail ini untuk tambah produk — edit data.js.
(function () {
  const app = document.getElementById("app");
  const header = document.getElementById("header");
  const NAMA_LAMAN = "Puasa & Raya";
  const kedudukanScroll = {};

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const adaIsi = (p) => p && p.nama && p.link;
  const bilanganIsi = (kat) => kat.produk.filter(adaIsi).length;
  const linkSelamat = (url) => /^https?:\/\//i.test(url) ? url : "#";

  function nav(jejak, kembaliKe) {
    const bc = jejak.map((j, i) =>
      i < jejak.length - 1 ? `<a href="${j.href}">${esc(j.nama)}</a><span>›</span>` : `<b>${esc(j.nama)}</b>`
    ).join("");
    return `<div class="nav">
      <a class="kembali" href="${kembaliKe}" aria-label="Kembali">←</a>
      <div class="breadcrumb">${bc}</div>
    </div>`;
  }

  function halamanUtama() {
    const kad = KUMPULAN.map((k) => `
      <a class="kad" href="#/${k.id}">
        <div class="ikon" aria-hidden="true">${k.ikon || "✨"}</div>
        <div><h2>${esc(k.nama)}</h2><small>${k.kategori.length} kategori</small></div>
      </a>`).join("");
    return {
      tajuk: `${NAMA_LAMAN} — Menyambut dengan erti`,
      html: `<section class="intro">
          <h1>Pilihan 5 terbaik untuk Ramadhan &amp; Syawal</h1>
          <p>Semua pilihan dalam satu tempat, disusun ikut bajet.</p>
        </section>
        <div class="grid">${kad}</div>`,
    };
  }

  function halamanKumpulan(kump) {
    const baris = kump.kategori.map((kat) => {
      const n = bilanganIsi(kat);
      return `<a class="baris" href="#/${kump.id}/${kat.id}">
        <div class="nombor">5</div>
        <div class="teks"><h2>${esc(kat.nama)}</h2><small>${n ? `${n} pilihan` : "Akan dikemas kini"}</small></div>
        <div class="anak" aria-hidden="true">›</div>
      </a>`;
    }).join("");
    return {
      tajuk: `${kump.nama} — ${NAMA_LAMAN}`,
      html: `${nav([{ nama: "Utama", href: "#/" }, { nama: kump.nama }], "#/")}
        <div class="tajuk"><h1>${kump.ikon || ""} ${esc(kump.nama)}</h1><p>Pilih kategori</p></div>
        <div class="senarai">${baris}</div>`,
    };
  }

  function kadProduk(p, i) {
    if (!adaIsi(p)) {
      return `<article class="produk kosong">
        <div class="gambar" aria-hidden="true">🛍️</div>
        <div class="kedudukan">${i + 1}</div>
        <div class="isi"><h3>Akan dikemas kini</h3></div>
      </article>`;
    }
    const gambar = p.gambar
      ? `<img src="${esc(p.gambar)}" alt="${esc(p.nama)}" loading="lazy" decoding="async" onload="this.classList.add('siap')" onerror="this.remove()">`
      : "";
    return `<article class="produk">
      <div class="gambar">${gambar}</div>
      <div class="kedudukan">${i + 1}</div>
      <div class="isi">
        <h3>${esc(p.nama)}</h3>
        ${p.ulasan ? `<p>${esc(p.ulasan)}</p>` : ""}
        <a class="butang" href="${esc(linkSelamat(p.link))}" target="_blank" rel="sponsored nofollow noopener">Lihat produk ↗</a>
      </div>
    </article>`;
  }

  function halamanKategori(kump, kat) {
    return {
      tajuk: `5 ${kat.nama} — ${NAMA_LAMAN}`,
      html: `${nav([{ nama: "Utama", href: "#/" }, { nama: kump.nama, href: `#/${kump.id}` }, { nama: kat.nama }], `#/${kump.id}`)}
        <div class="tajuk"><h1>5 ${esc(kat.nama)}</h1><p>Pilihan saya, disusun 1 hingga 5</p></div>
        <div class="produk-senarai">${kat.produk.slice(0, 5).map(kadProduk).join("")}</div>`,
    };
  }

  function tiadaHalaman() {
    return {
      tajuk: `Tidak dijumpai — ${NAMA_LAMAN}`,
      html: `<div class="tiada"><p>Halaman ini tidak dijumpai.</p><a href="#/">Ke halaman utama</a></div>`,
    };
  }

  function laluan() {
    const [kId, katId] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!kId) return halamanUtama();
    const kump = KUMPULAN.find((k) => k.id === kId);
    if (!kump) return tiadaHalaman();
    if (!katId) return halamanKumpulan(kump);
    const kat = kump.kategori.find((k) => k.id === katId);
    return kat ? halamanKategori(kump, kat) : tiadaHalaman();
  }

  let hashSemasa = location.hash;
  function papar() {
    const h = laluan();
    app.innerHTML = h.html;
    document.title = h.tajuk;
    app.classList.remove("masuk");
    void app.offsetWidth; // mula semula animasi
    app.classList.add("masuk");
    hashSemasa = location.hash;
    window.scrollTo(0, kedudukanScroll[hashSemasa] || 0);
  }

  window.addEventListener("hashchange", () => {
    kedudukanScroll[hashSemasa] = window.scrollY;
    // Halaman baru mula dari atas; bila tekan kembali, ingat kedudukan scroll lama
    if (!(location.hash in kedudukanScroll)) kedudukanScroll[location.hash] = 0;
    papar();
  });

  // Header mengecil bila scroll
  let menunggu = false;
  window.addEventListener("scroll", () => {
    if (menunggu) return;
    menunggu = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y > 60) header.classList.add("kecil");
      else if (y < 10) header.classList.remove("kecil");
      menunggu = false;
    });
  }, { passive: true });

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  document.getElementById("tahun").textContent = new Date().getFullYear();
  papar();
})();
