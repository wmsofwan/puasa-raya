// Paparan website. Anda tidak perlu edit fail ini:
// kategori -> struktur.js, produk -> produk.js
(function () {
  const app = document.getElementById("app");
  const header = document.getElementById("header");
  const NAMA_LAMAN = "Puasa & Raya";
  const UJIAN = typeof TUNJUK_KATEGORI_KOSONG === "undefined" ? true : !!TUNJUK_KATEGORI_KOSONG;
  const kedudukanScroll = {};

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Perkataan bersengkang (cth. "Al-Quran") tidak dipecah ke baris baru
  const escTajuk = (s) => esc(s).replace(/(\S+-\S+)/g, '<span class="satu">$1</span>');
  const adaIsi = (p) => p && p.nama && p.link;
  const linkSelamat = (url) => /^https?:\/\//i.test(url) ? url : "#";

  // "Moden/Slim Fit" -> "moden-slim-fit", "Iqra' & Muqaddam" -> "iqra-dan-muqaddam"
  const slug = (nama) => String(nama).toLowerCase()
    .replace(/&/g, " dan ").replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  // ---------- Bina pokok kategori ----------
  const kunciDipakai = new Set();
  function bina(senarai, induk) {
    return senarai.map((item) => {
      const asal = typeof item === "string" ? { nama: item } : item;
      const nod = { nama: asal.nama, ikon: asal.ikon, id: slug(asal.nama), induk };
      nod.kunci = induk ? `${induk.kunci}/${nod.id}` : nod.id;
      if (asal.anak && asal.anak.length) {
        nod.anak = bina(asal.anak, nod);
        nod.bilProduk = nod.anak.reduce((a, n) => a + n.bilProduk, 0);
      } else {
        kunciDipakai.add(nod.kunci);
        // Entri boleh jadi: senarai produk, { tajuk, subtajuk, kriteria, produk },
        // atau { seksyen: [ { label, tajuk, subtajuk, kriteria, produk }, ... ] }
        const entri = PRODUK[nod.kunci];
        const sek = !entri ? [] : Array.isArray(entri) ? [{ produk: entri }] : entri.seksyen || [entri];
        nod.seksyen = sek.map((x) => ({ ...x, produk: (x.produk || []).filter(adaIsi) }));
        nod.info = nod.seksyen.length === 1 ? nod.seksyen[0] : {};
        nod.produk = nod.seksyen.flatMap((x) => x.produk);
        nod.bilProduk = nod.produk.length;
      }
      return nod;
    });
  }
  const POKOK = bina(STRUKTUR, null);
  const nampak = (nod) => UJIAN || nod.bilProduk > 0;
  const href = (nod) => `#/${nod.kunci}`;

  // Kunci dalam produk.js yang tidak sepadan dengan mana-mana kategori (salah taip)
  const kunciSesat = Object.keys(PRODUK).filter((k) => !kunciDipakai.has(k));
  if (kunciSesat.length) console.warn("Kunci produk.js tidak sepadan dengan kategori:", kunciSesat);

  function rantai(nod) {
    const r = [];
    for (let n = nod; n; n = n.induk) r.unshift(n);
    return r;
  }

  // ---------- Komponen ----------
  function nav(nod) {
    const r = rantai(nod);
    let jejak = [{ nama: "Utama", href: "#/" }, ...r.map((n) => ({ nama: n.nama, href: href(n) }))];
    if (jejak.length > 4) jejak = [jejak[0], { nama: "…", href: href(r[r.length - 3]) }, ...jejak.slice(-2)];
    const bc = jejak.map((j, i) =>
      i < jejak.length - 1 ? `<a href="${j.href}">${esc(j.nama)}</a><span>›</span>` : `<b>${esc(j.nama)}</b>`
    ).join("");
    const kembali = nod.induk ? href(nod.induk) : "#/";
    return `<div class="nav">
      <a class="kembali" href="${kembali}" aria-label="Kembali">←</a>
      <div class="breadcrumb">${bc}</div>
    </div>`;
  }

  function tajuk(nod, sub) {
    const khas = nod.info && nod.info.tajuk;
    const label = khas ? rantai(nod).slice(-2).map((n) => n.nama).join(" · ") : nod.induk && nod.induk.nama;
    const atas = label ? `<span class="label-induk">${esc(label)}</span>` : "";
    return `<div class="tajuk">${atas}<h1>${nod.ikon ? nod.ikon + " " : ""}${escTajuk(khas || nod.nama)}</h1>${sub ? `<p>${sub}</p>` : ""}</div>`;
  }

  function keterangan(nod) {
    if (nod.anak) {
      const n = nod.anak.filter(nampak).length;
      return `${n} kategori${nod.bilProduk ? ` · ${nod.bilProduk} produk` : ""}`;
    }
    return nod.bilProduk ? `${nod.bilProduk} produk` : "Akan dikemas kini";
  }

  function kadProduk(p) {
    const gambar = p.gambar
      ? `<img src="${esc(p.gambar)}" alt="${esc(p.nama)}" loading="lazy" decoding="async" onload="this.classList.add('siap')" onerror="this.remove()">`
      : "";
    return `<article class="produk">
      <div class="gambar">${gambar}</div>
      <div class="isi">
        <h3>${esc(p.nama)}</h3>
        ${p.ulasan ? `<p>${esc(p.ulasan)}</p>` : ""}
        <a class="butang" href="${esc(linkSelamat(p.link))}" target="_blank" rel="sponsored nofollow noopener">Lihat produk ↗</a>
      </div>
    </article>`;
  }

  // ---------- Halaman ----------
  function halamanUtama() {
    const kad = POKOK.filter(nampak).map((n) => `
      <a class="kad" href="${href(n)}">
        <div class="ikon" aria-hidden="true">${n.ikon || "✨"}</div>
        <div><h2>${esc(n.nama)}</h2><small>${keterangan(n)}</small></div>
      </a>`).join("");
    const amaran = UJIAN && kunciSesat.length
      ? `<div class="amaran"><b>Mod ujian:</b> kunci dalam produk.js ini tidak sepadan dengan mana-mana kategori:<br><code>${kunciSesat.map(esc).join("</code><br><code>")}</code></div>`
      : "";
    return {
      tajuk: `${NAMA_LAMAN} — Menyambut dengan erti`,
      html: `${amaran}<section class="intro">
          <h1>Pilihan Terbaik untuk Ramadhan dan Syawal</h1>
          <p>Semua pilihan dalam satu tempat, disusun ikut kategori.</p>
        </section>
        <div class="grid">${kad || `<p class="tiada">Akan dikemas kini.</p>`}</div>`,
    };
  }

  function halamanCabang(nod) {
    const baris = nod.anak.filter(nampak).map((n) => `
      <a class="baris" href="${href(n)}">
        <div class="teks"><h2>${esc(n.nama)}</h2><small>${keterangan(n)}</small></div>
        <div class="anak" aria-hidden="true">›</div>
      </a>`).join("");
    return {
      tajuk: `${rantai(nod).map((n) => n.nama).join(" › ")} — ${NAMA_LAMAN}`,
      html: `${nav(nod)}${tajuk(nod, "Pilih kategori")}<div class="senarai">${baris}</div>`,
    };
  }

  const kotakKriteria = (k) => k && k.length
    ? `<div class="kriteria"><h2>Kriteria pilihan saya</h2><ul>${k.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`
    : "";
  const senaraiProduk = (p) => p.length
    ? `<div class="produk-senarai">${p.map(kadProduk).join("")}</div>`
    : `<div class="kosong-kotak"><div aria-hidden="true">🛍️</div><p>Akan dikemas kini</p><small>Produk untuk kategori ini sedang dipilih.</small></div>`;

  function halamanHujung(nod) {
    const kunci = UJIAN ? `<div class="kunci">Kunci untuk produk.js: <code>"${esc(nod.kunci)}"</code></div>` : "";
    if (nod.seksyen.length > 1) {
      // Beberapa senarai dalam satu kategori: setiap satu jadi dropdown (tertutup asalnya)
      const bahagian = nod.seksyen.map((x, i) => {
        // Lencana di kiri: "lencana" jika ada, jika tidak perkataan akhir label (cth. "Saiz A4" → "A4")
        const lencana = x.lencana || (x.label ? String(x.label).trim().split(/\s+/).pop() : String(i + 1));
        // Intai: gambar kecil produk bertindih + bilangan produk
        const tumb = x.produk.filter((p) => p.gambar).slice(0, 4)
          .map((p) => `<img src="${esc(p.gambar)}" alt="" loading="lazy">`).join("");
        return `
        <section class="seksyen">
          <button type="button" class="seksyen-kepala" aria-expanded="false" aria-controls="s-${i}">
            <span class="lencana${lencana.length > 3 ? " panjang" : ""}" aria-hidden="true">${esc(lencana)}</span>
            <span class="teks">
              <h2>${escTajuk(x.tajuk || x.label || `Senarai ${i + 1}`)}</h2>
              ${x.subtajuk ? `<small>${esc(x.subtajuk)}</small>` : ""}
              <span class="intai">${tumb ? `<span class="tumb">${tumb}</span>` : ""}<span class="bil">${x.produk.length} produk</span></span>
            </span>
            <span class="panah" aria-hidden="true"></span>
          </button>
          <div class="seksyen-isi" id="s-${i}"><div class="dalam">
            ${kotakKriteria(x.kriteria)}
            ${senaraiProduk(x.produk)}
          </div></div>
        </section>`;
      }).join("");
      return {
        tajuk: `${rantai(nod).slice(-2).map((n) => n.nama).join(" › ")} — ${NAMA_LAMAN}`,
        html: `${nav(nod)}${tajuk(nod, "Tekan senarai untuk lihat pilihan")}<div class="seksyen-senarai">${bahagian}</div>${kunci}`,
      };
    }
    const isi = senaraiProduk(nod.produk);
    const kriteria = kotakKriteria(nod.info.kriteria);
    return {
      tajuk: `${nod.info.tajuk || rantai(nod).map((n) => n.nama).join(" › ")} — ${NAMA_LAMAN}`,
      html: `${nav(nod)}${tajuk(nod, nod.info.subtajuk ? esc(nod.info.subtajuk) : nod.produk.length ? `${nod.produk.length} pilihan saya` : "")}${kriteria}${isi}${kunci}`,
    };
  }

  function tiadaHalaman() {
    return {
      tajuk: `Tidak dijumpai — ${NAMA_LAMAN}`,
      html: `<div class="tiada"><p>Halaman ini tidak dijumpai.</p><a href="#/">Ke halaman utama</a></div>`,
    };
  }

  function laluan() {
    const ids = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!ids.length) return halamanUtama();
    let senarai = POKOK, nod = null;
    for (const id of ids) {
      nod = (senarai || []).find((n) => n.id === id && nampak(n));
      if (!nod) return tiadaHalaman();
      senarai = nod.anak;
    }
    return nod.anak ? halamanCabang(nod) : halamanHujung(nod);
  }

  // ---------- Paparan & kelancaran ----------
  let hashSemasa = location.hash;
  function papar() {
    const h = laluan();
    header.classList.toggle("utama", !location.hash.replace(/^#\/?/, ""));
    app.innerHTML = h.html;
    document.title = h.tajuk;
    app.classList.remove("masuk");
    void app.offsetWidth; // mula semula animasi
    app.classList.add("masuk");
    hashSemasa = location.hash;
    window.scrollTo(0, kedudukanScroll[hashSemasa] || 0);
    semakBar();
  }

  // Buka / tutup dropdown senarai
  app.addEventListener("click", (e) => {
    const b = e.target.closest(".seksyen-kepala");
    if (!b) return;
    const buka = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(buka));
    b.parentElement.classList.toggle("buka", buka);
    if (buka) {
      // Bila dibuka, bawa tajuk senarai ke atas skrin (bawah header)
      setTimeout(() => {
        const atas = b.getBoundingClientRect().top;
        if (atas < 70 || atas > window.innerHeight * 0.35) b.parentElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 260);
    }
  });

  window.addEventListener("hashchange", () => {
    kedudukanScroll[hashSemasa] = window.scrollY;
    if (!(location.hash in kedudukanScroll)) kedudukanScroll[location.hash] = 0;
    papar();
  });

  // Bar kecil muncul bila banner sudah lepas skrin (hanya tukar kelas, animasi transform)
  const bar = document.getElementById("bar");
  let menunggu = false;
  const semakBar = () => bar.classList.toggle("nampak", window.scrollY > header.offsetHeight - 20);
  window.addEventListener("scroll", () => {
    if (menunggu) return;
    menunggu = true;
    requestAnimationFrame(() => { semakBar(); menunggu = false; });
  }, { passive: true });

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  document.getElementById("tahun").textContent = new Date().getFullYear();
  papar();
})();
