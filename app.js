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
  // Ikon kategori (garisan, gaya doodle). Nilai lain di struktur.js dipapar terus (cth. emoji).
  const IKON = {
    rohani: `<path d="M12 7.2C10 5.6 7 5 3.5 5.4v12.2c3.5-.4 6.5.2 8.5 1.8 2-1.6 5-2.2 8.5-1.8V5.4C17 5 14 5.6 12 7.2Z"/><path d="M12 7.2v12.2"/><path d="M5 21.2 19 16.6M19 21.2 5 16.6" opacity=".55"/><path d="M16.6 8.2a1.9 1.9 0 1 0 1.2 3.1 1.6 1.6 0 1 1-1.2-3.1Z"/>`,
    pakaian: `<path d="M9 3.5h6l5 2.6-1.8 4.2-2.2-.9V20.5H8V9.4l-2.2.9L4 6.1l5-2.6Z"/><path d="M9 3.5c0 1.3 1.3 2.2 3 2.2s3-.9 3-2.2"/><path d="M12 5.7v5.3"/><circle cx="12" cy="7.8" r=".5" fill="currentColor"/><circle cx="12" cy="9.8" r=".5" fill="currentColor"/><path d="M8 15.5h8" opacity=".55"/>`,
    rumah: `<path d="M12 2.5v2.2"/><path d="M9.2 4.7h5.6l1.2 2.1H8l1.2-2.1Z"/><path d="M8 6.8h8l-.8 11.4H8.8L8 6.8Z"/><path d="M12 9.6c-1 1.2-1.3 2.2-1.3 3a1.3 1.3 0 0 0 2.6 0c0-.8-.3-1.8-1.3-3Z"/><path d="M8.8 18.2 7.6 21h8.8l-1.2-2.8"/>`,
    persiapan: `<path d="M12 4.5 19.5 12 12 19.5 4.5 12 12 4.5Z"/><path d="M8.3 8.3l7.4 7.4M15.7 8.3l-7.4 7.4"/><path d="M10.1 6.4l7.5 7.5M6.4 10.1l7.5 7.5" opacity=".55"/><path d="M12 4.5c-.6-1.2-1.6-2-2.8-2.1M12 4.5c.6-1.2 1.6-2 2.8-2.1"/>`,
    dapur: `<path d="M4 11h16"/><path d="M5 11v4.5A4.5 4.5 0 0 0 9.5 20h5a4.5 4.5 0 0 0 4.5-4.5V11"/><path d="M2 11h2M20 11h2"/><path d="M9.5 11c0-1.4 1.1-2.3 2.5-2.3s2.5.9 2.5 2.3"/><path d="M9 6c-.6-.8-.6-1.6 0-2.4M12 6c-.6-.8-.6-1.6 0-2.4M15 6c-.6-.8-.6-1.6 0-2.4" opacity=".7"/>`,
    makanan: `<path d="M8.5 2.8h7v2.6h-7z"/><path d="M7.5 5.4h9A2.5 2.5 0 0 1 19 7.9v10.6a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5V7.9a2.5 2.5 0 0 1 2.5-2.5Z"/><circle cx="10" cy="12" r="2"/><circle cx="14.5" cy="16.2" r="2"/><path d="M5 9.2h14" opacity=".55"/>`,
  };
  const ikonHtml = (k) => IKON[k]
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[k]}</svg>`
    : esc(k || "✨");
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
    return `<div class="tajuk">${atas}<h1>${nod.ikon ? `<span class="ikon-tajuk">${ikonHtml(nod.ikon)}</span>` : ""}${escTajuk(khas || nod.nama)}</h1>${sub ? `<p>${sub}</p>` : ""}</div>`;
  }

  function keterangan(nod) {
    if (nod.anak) {
      const n = nod.anak.filter(nampak).length;
      return `<span class="satu">${n} kategori</span>${nod.bilProduk ? `<span class="titik"> · </span><span class="satu">${nod.bilProduk} produk</span>` : ""}`;
    }
    return nod.bilProduk ? `${nod.bilProduk} produk` : "Akan dikemas kini";
  }

  // Kolaj gambar kecil untuk kad kategori: ambil gambar dari setiap sub-kategori secara bergilir
  function gambarDalam(nod, max) {
    const daun = [];
    (function jalan(n) { if (n.anak) n.anak.forEach(jalan); else daun.push(n.produk.map((p) => p.gambar).filter(Boolean)); })(nod);
    const out = [];
    for (let i = 0; out.length < max && daun.some((d) => d.length > i); i++)
      for (const d of daun) if (d[i] && !out.includes(d[i]) && out.length < max) out.push(d[i]);
    return out;
  }
  const kolaj = (nod, max) => {
    const g = gambarDalam(nod, max);
    return g.length ? `<div class="kolaj" aria-hidden="true">${g.map((src) => `<span class="kilau"><img src="${esc(src)}" alt="" loading="lazy" decoding="async" onload="this.classList.add('siap')" onerror="this.remove()"></span>`).join("")}</div>` : "";
  };

  function kadProduk(p) {
    const gambar = p.gambar
      ? `<img src="${esc(p.gambar)}" alt="${esc(p.nama)}" loading="lazy" decoding="async" onload="this.classList.add('siap')" onerror="this.remove()">`
      : "";
    return `<article class="produk">
      <div class="gambar kilau">${gambar}</div>
      <div class="isi">
        <h3>${esc(p.nama)}</h3>
        ${p.ulasan ? `<p>${esc(p.ulasan)}</p>` : ""}
        <a class="butang" href="${esc(linkSelamat(p.link))}" target="_blank" rel="sponsored nofollow noopener">Lihat produk ↗</a>
      </div>
    </article>`;
  }

  // ---------- Kira detik Ramadhan / Syawal ----------
  const hariKL = () => {
    // Tarikh hari ini di Malaysia, sebagai bilangan hari
    const t = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kuala_Lumpur" }).format(new Date());
    return Date.parse(t + "T00:00:00Z") / 864e5;
  };
  const hariTarikh = (s) => (s ? Date.parse(s + "T00:00:00Z") / 864e5 : NaN);
  const tarikhPenuh = (s) => new Date(s + "T00:00:00Z").toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  // Detik sasaran: jam 12:00 tengah malam (waktu Malaysia) pada tarikh itu
  const masaKL = (t) => Date.parse(t + "T00:00:00+08:00");
  const dua = (n) => String(n).padStart(2, "0");
  function pecah(ms) {
    const j = Math.max(0, Math.floor(ms / 1000));
    return { hari: Math.floor(j / 86400), jam: Math.floor(j / 3600) % 24, minit: Math.floor(j / 60) % 60, saat: j % 60 };
  }
  function kiraDetik() {
    const R = typeof TARIKH_RAMADHAN === "string" ? TARIKH_RAMADHAN : "";
    const S = typeof TARIKH_SYAWAL === "string" ? TARIKH_SYAWAL : "";
    const kini = hariKL(), r = hariTarikh(R), s = hariTarikh(S);
    if (isNaN(r) || isNaN(s)) return "";
    const ajak = "Jom bersiap awal. Pilihan terbaik untuk Ramadhan & Syawal ada di Puasa & Raya 👇";
    const kongsi = (teks) => pautanKongsi({ teks, url: `${location.origin}/`, label: "Ingatkan keluarga dan kawan-kawan di WhatsApp", kelas: "detik-kongsi" });
    const jam = (sasaran, tajuk, kecil, kongsiTeks) => {
      const b = pecah(sasaran - Date.now());
      const sel = (k, v, label) => `<div class="detik-sel"><b data-detik="${k}">${v}</b><span>${label}</span></div>`;
      return `<div class="detik" data-sasaran="${sasaran}">
        <div class="detik-atas"><b>${tajuk}</b><small>${kecil}</small></div>
        <div class="detik-jam">${sel("hari", b.hari, "Hari")}${sel("jam", dua(b.jam), "Jam")}${sel("minit", dua(b.minit), "Minit")}${sel("saat", dua(b.saat), "Saat")}</div>
        ${kongsi(kongsiTeks)}
      </div>`;
    };
    if (Date.now() < masaKL(R)) {
      const n = r - kini;
      return jam(masaKL(R), "Menjelang Ramadhan", `1 Ramadhan 1448H dijangka ${tarikhPenuh(R)}`,
        n <= 1 ? `Esok mula Ramadhan! 🌙\n${ajak}` : `${n} hari menjelang Ramadhan 🌙\n${ajak}`);
    }
    if (Date.now() < masaKL(S)) {
      return jam(masaKL(S), "Menjelang Syawal", `Ramadhan hari ke-${kini - r + 1} · Hari Raya dijangka ${tarikhPenuh(S)}`,
        `${s - kini} hari menjelang Syawal ✨\n${ajak}`);
    }
    if (kini < s + 30) return `<div class="detik detik-raya">
        <div class="detik-atas"><b>Selamat Hari Raya Aidilfitri</b><small>Syawal hari ke-${kini - s + 1} · Maaf zahir dan batin</small></div>
        ${kongsi("Selamat Hari Raya Aidilfitri, maaf zahir dan batin ✨\nPilihan terbaik untuk Syawal ada di Puasa & Raya 👇")}
      </div>`;
    return "";
  }
  // ---------- Animasi muncul bila skrol ----------
  const kurangGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pemerhatiMuncul = !kurangGerak && "IntersectionObserver" in window
    ? new IntersectionObserver((en) => en.forEach((x) => {
        if (x.isIntersecting) { x.target.classList.add("nampak"); pemerhatiMuncul.unobserve(x.target); }
      }), { rootMargin: "0px 0px -6% 0px" })
    : null;
  function sediaMuncul() {
    if (!pemerhatiMuncul) return;
    pemerhatiMuncul.disconnect();
    const el = app.querySelectorAll(".grid > .kad, .senarai > .baris, .produk-senarai > .produk, .seksyen-senarai > .seksyen, .detik, .pilihan-minggu, .kad-request, .kriteria, .kongsi");
    el.forEach((e) => {
      const adik = e.parentElement ? [...e.parentElement.children].indexOf(e) : 0;
      e.style.setProperty("--tunda", `${Math.min(adik, 6) * 60}ms`);
      e.classList.add("muncul");
      pemerhatiMuncul.observe(e);
    });
  }

  // Kemas kini setiap saat (hanya bila kira detik ada di skrin)
  setInterval(() => {
    const el = document.querySelector(".detik[data-sasaran]");
    if (!el) return;
    const baki = +el.dataset.sasaran - Date.now();
    if (baki <= 0) { papar(); return; }
    const b = pecah(baki);
    for (const k of ["hari", "jam", "minit", "saat"]) {
      const n = el.querySelector(`[data-detik="${k}"]`), v = k === "hari" ? String(b[k]) : dua(b[k]);
      if (n.textContent !== v) { n.textContent = v; n.classList.remove("tukar"); void n.offsetWidth; n.classList.add("tukar"); }
    }
  }, 1000);

  // ---------- Kongsi ke WhatsApp ----------
  const IKON_WA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.05c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.28-.68-2.78-1.1-4.54-3.95-4.68-4.13-.13-.18-1.12-1.49-1.12-2.84 0-1.35.71-2.02.96-2.29.25-.27.55-.34.73-.34h.52c.17 0 .39-.06.61.47.24.55.79 1.9.86 2.04.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z"/></svg>`;
  // Di telefon: buka menu kongsi telefon (pengguna pilih WhatsApp / WhatsApp Business / lain-lain).
  // Di komputer: terus ke WhatsApp.
  function pautanKongsi({ teks, url, label, sub, kelas }) {
    const penuh = `${teks}\n${url}`;
    return `<a class="${kelas}" href="https://wa.me/?text=${encodeURIComponent(penuh)}" target="_blank" rel="noopener"
        data-kongsi-teks="${esc(teks)}" data-kongsi-url="${esc(url)}">
      ${IKON_WA}<span><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</span></a>`;
  }
  function butangKongsi(tajukSenarai, nod) {
    return pautanKongsi({
      teks: `${tajukSenarai}\n\nPilihan terbaik untuk Ramadhan & Syawal 👇`,
      url: `${location.origin}/#/${nod.kunci}`,
      label: "Kongsi senarai ini di WhatsApp", sub: "untuk keluarga dan kawan-kawan", kelas: "kongsi",
    });
  }
  const telefon = () => matchMedia("(pointer: coarse)").matches;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-kongsi-teks]");
    if (!a || !navigator.share || !telefon()) return;
    e.preventDefault();
    navigator.share({ text: a.dataset.kongsiTeks, url: a.dataset.kongsiUrl }).catch(() => {});
  });

  // ---------- Pilihan Minggu Ini (carousel) ----------
  function pilihanMingguIni() {
    const senarai = typeof PILIHAN_MINGGU_INI !== "undefined" ? PILIHAN_MINGGU_INI : [];
    const indeks = new Map();
    (function jalan(l) { for (const n of l) { if (n.anak) jalan(n.anak); else n.produk.forEach((p) => indeks.has(p.link) || indeks.set(p.link, { p, n })); } })(POKOK);
    const kad = senarai.map((l) => indeks.get(l)).filter(Boolean).map(({ p, n }, i) => `
      <article class="pilihan-kad produk" style="--i:${i}">
        <a class="pilihan-gambar kilau" href="${href(n)}" aria-label="${esc(n.nama)}: ${esc(p.nama)}">
          ${p.gambar ? `<img src="${esc(p.gambar)}" alt="" loading="lazy" decoding="async" onload="this.classList.add('siap')" onerror="this.remove()">` : ""}
          <span class="pilihan-label">${esc(n.nama)}</span>
        </a>
        <div class="pilihan-isi">
          <h3>${esc(p.nama)}</h3>
          ${p.ulasan ? `<p>${esc(p.ulasan)}</p>` : ""}
          <a class="butang" href="${esc(linkSelamat(p.link))}" target="_blank" rel="sponsored nofollow noopener">Lihat produk ↗</a>
        </div>
      </article>`).join("");
    if (!kad) return "";
    return `<section class="pilihan-minggu">
        <div class="pilihan-kepala"><h2>Pilihan Minggu Ini</h2><span>Leret ke tepi →</span></div>
        <div class="pilihan-trek">${kad}</div>
      </section>`;
  }

  // ---------- Halaman ----------
  function halamanUtama() {
    const kad = POKOK.filter(nampak).map((n) => `
      <a class="kad" href="${href(n)}">
        <div class="kad-atas"><div class="ikon" aria-hidden="true">${ikonHtml(n.ikon)}</div>${kolaj(n, 3)}</div>
        <div><h2>${esc(n.nama)}</h2><small>${keterangan(n)}</small></div>
      </a>`).join("");
    const amaran = UJIAN && kunciSesat.length
      ? `<div class="amaran"><b>Mod ujian:</b> kunci dalam produk.js ini tidak sepadan dengan mana-mana kategori:<br><code>${kunciSesat.map(esc).join("</code><br><code>")}</code></div>`
      : "";
    return {
      tajuk: `${NAMA_LAMAN} — Menyambut dengan erti`,
      html: `${amaran}<section class="intro">
          <h1>Pilihan Terbaik untuk <span class="sorot">Ramadhan dan Syawal</span></h1>
          <p>Semua pilihan dalam satu tempat, disusun ikut kategori.</p>
        </section>
        ${kiraDetik()}
        ${pilihanMingguIni()}
        <div class="grid">${kad || `<p class="tiada">Akan dikemas kini.</p>`}</div>`,
    };
  }

  // ---------- Permintaan Carian Barang ----------
  // Kad ajakan di bawah setiap halaman (kecuali halaman borang itu sendiri)
  const KAD_REQUEST = `
    <a class="kad-request" href="#/request">
      <span class="ikon" aria-hidden="true">🔎</span>
      <span class="teks"><b>Tak jumpa apa yang dicari?</b><small>Saya boleh carikan barang Ramadhan &amp; Syawal untuk anda.</small></span>
      <span class="butang-kecil">Permintaan Carian Barang</span>
    </a>`;
  const PLATFORM = {
    instagram: { nama: "Instagram", akaun: "@puasadanraya", label: "Username Instagram anda", contoh: "cth. @namaanda" },
    threads: { nama: "Threads", akaun: "@puasadanraya", label: "Username Threads anda", contoh: "cth. @namaanda" },
    facebook: { nama: "Facebook", akaun: "Puasa & Raya", label: "Nama profil Facebook anda", contoh: "cth. Aminah Ahmad" },
  };
  const pil = (nama, nilai, teks, sub) => `
    <label class="pilihan"><input type="radio" name="${nama}" value="${nilai}" required>
      <span><b>${teks}</b>${sub ? `<small>${sub}</small>` : ""}</span></label>`;

  function halamanRequest() {
    return {
      tajuk: `Permintaan Carian Barang — ${NAMA_LAMAN}`,
      html: `<div class="nav"><a class="kembali" href="#/" aria-label="Kembali">←</a>
          <div class="breadcrumb"><a href="#/">Utama</a><span>›</span><b>Permintaan Carian Barang</b></div></div>
        <div class="tajuk"><span class="label-induk">Permintaan Carian Barang</span>
          <h1>Nak saya carikan barang?</h1>
          <p>Beritahu barang yang anda cari untuk Ramadhan &amp; Syawal. Saya akan senaraikan <b><span class="satu">sekurang-kurangnya</span> 3 pilihan terbaik</b> mengikut permintaan anda.</p></div>
        <form class="borang" id="borang-request" novalidate>
          <div class="medan">
            <label for="r-produk">Barang apa yang anda nak saya carikan?</label>
            <input id="r-produk" name="produk" maxlength="200" placeholder="cth. capal raya bawah RM50" autocomplete="off" required>
          </div>
          <fieldset class="medan">
            <legend>Nak terima hasil carian macam mana?</legend>
            <div class="pilihan-grid">
              ${pil("cara", "dm", "DM saya", "Saya hantar hasil carian terus ke DM anda")}
              ${pil("cara", "tag", "Tag saya", "Saya tag username anda dalam public post Puasa &amp; Raya")}
            </div>
          </fieldset>
          <fieldset class="medan">
            <legend>Di platform mana?</legend>
            <div class="pil-baris">
              ${Object.entries(PLATFORM).map(([k, v]) => `<label class="pil"><input type="radio" name="platform" value="${k}" required><span>${v.nama}</span></label>`).join("")}
            </div>
          </fieldset>
          <div class="medan">
            <label for="r-username" id="r-username-label">Username anda</label>
            <input id="r-username" name="username" maxlength="60" placeholder="cth. @namaanda" autocomplete="off" autocapitalize="off" required>
          </div>
          <p class="nota" id="r-nota" hidden></p>
          <div class="medan">
            <label for="r-catatan">Catatan tambahan <span class="pilihan-teks">(pilihan)</span></label>
            <textarea id="r-catatan" name="catatan" maxlength="300" rows="3" placeholder="cth. warna gelap, kulit tulen"></textarea>
          </div>
          <input class="perangkap" name="laman" tabindex="-1" autocomplete="off" aria-hidden="true">
          <p class="ralat" id="r-ralat" role="alert" hidden></p>
          <button type="submit" class="butang" id="r-hantar">Hantar permintaan</button>
          <p class="privasi">Username anda hanya digunakan untuk hantar hasil carian ini dan tidak dikongsi dengan sesiapa.</p>
        </form>`,
    };
  }

  function kemasNotaRequest(f) {
    const cara = f.cara.value, pf = PLATFORM[f.platform.value];
    const label = document.getElementById("r-username-label"), nota = document.getElementById("r-nota");
    if (pf) { label.textContent = pf.label; f.username.placeholder = pf.contoh; }
    if (!cara || !pf) { nota.hidden = true; return; }
    nota.hidden = false;
    nota.innerHTML = cara === "dm"
      ? `Follow <b>${esc(pf.akaun)}</b> di ${pf.nama} supaya DM saya tak tersorok dalam folder <i>Message requests</i>.`
      : `Saya akan tag anda dalam public post <b>${esc(pf.akaun)}</b> di ${pf.nama}. Follow supaya anda tak terlepas.`;
  }

  async function hantarRequest(f) {
    const ralat = document.getElementById("r-ralat"), btn = document.getElementById("r-hantar");
    const salah = (m) => { ralat.textContent = m; ralat.hidden = false; };
    ralat.hidden = true;
    const d = Object.fromEntries(new FormData(f));
    if ((d.produk || "").trim().length < 3) return salah("Tulis barang yang anda nak saya carikan.");
    if (!d.cara) return salah("Pilih cara nak terima hasil carian: DM atau tag.");
    if (!d.platform) return salah("Pilih platform: Instagram, Threads atau Facebook.");
    if ((d.username || "").replace(/^@+/, "").trim().length < 2) return salah("Tulis username atau nama profil anda.");
    btn.disabled = true; btn.textContent = "Menghantar…";
    try {
      const r = await fetch("/api/request", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.ralat || "Tak dapat hantar sekarang. Cuba lagi sekejap lagi.");
      const pf = PLATFORM[d.platform];
      f.outerHTML = `<div class="berjaya">
          <div class="tanda" aria-hidden="true">✓</div>
          <h2>Permintaan diterima!</h2>
          <p>Terima kasih. Saya akan carikan <b>${esc(d.produk.trim())}</b> dan ${d.cara === "dm" ? "DM" : "tag"} anda di ${pf.nama}.</p>
          <a class="butang" href="#/">Kembali ke halaman utama</a>
          ${pautanKongsi({ teks: "Ada barang raya yang susah nak cari? Puasa & Raya boleh tolong carikan, percuma 👇", url: `${location.origin}/#/request`, label: "Ajak kawan buat permintaan juga", kelas: "kongsi" })}
        </div>`;
      window.scrollTo(0, 0);
    } catch (e) {
      salah(e.message === "Failed to fetch" ? "Tiada sambungan internet. Cuba lagi." : e.message);
      btn.disabled = false; btn.textContent = "Hantar permintaan";
    }
  }

  app.addEventListener("change", (e) => { const f = e.target.form; if (f && f.id === "borang-request") kemasNotaRequest(f); });
  app.addEventListener("input", (e) => { const f = e.target.form; if (f && f.id === "borang-request") document.getElementById("r-ralat").hidden = true; });
  app.addEventListener("submit", (e) => { if (e.target.id !== "borang-request") return; e.preventDefault(); hantarRequest(e.target); });

  function halamanCabang(nod) {
    const baris = nod.anak.filter(nampak).map((n) => `
      <a class="baris" href="${href(n)}">
        <div class="teks"><h2>${esc(n.nama)}</h2><small>${keterangan(n)}</small></div>
        ${kolaj(n, 3)}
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
    if (nod.seksyen.length > 1) {
      // Beberapa senarai dalam satu kategori: setiap satu jadi dropdown (tertutup asalnya)
      const bahagian = nod.seksyen.map((x, i) => {
        // Lencana di kiri: "lencana" jika ada, jika tidak perkataan akhir label (cth. "Saiz A4" → "A4")
        const lencana = x.lencana || (x.label ? String(x.label).trim().split(/\s+/).pop() : String(i + 1));
        // Intai: gambar kecil produk bertindih + bilangan produk
        const tumb = x.produk.filter((p) => p.gambar).slice(0, 4)
          .map((p) => `<img class="kilau" src="${esc(p.gambar)}" alt="" loading="lazy" onload="this.classList.add('siap')">`).join("");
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
            ${x.produk.length ? butangKongsi(x.tajuk || x.label || nod.nama, nod) : ""}
          </div></div>
        </section>`;
      }).join("");
      return {
        tajuk: `${rantai(nod).slice(-2).map((n) => n.nama).join(" › ")} — ${NAMA_LAMAN}`,
        html: `${nav(nod)}${tajuk(nod, "Tekan senarai untuk lihat pilihan")}<div class="seksyen-senarai">${bahagian}</div>`,
      };
    }
    const isi = senaraiProduk(nod.produk);
    const kriteria = kotakKriteria(nod.info.kriteria);
    return {
      tajuk: `${nod.info.tajuk || rantai(nod).map((n) => n.nama).join(" › ")} — ${NAMA_LAMAN}`,
      html: `${nav(nod)}${tajuk(nod, nod.info.subtajuk ? esc(nod.info.subtajuk) : nod.produk.length ? `${nod.produk.length} pilihan saya` : "")}${kriteria}${isi}${nod.produk.length ? butangKongsi(nod.info.tajuk || nod.nama, nod) : ""}`,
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
    if (ids.length === 1 && ids[0] === "request") return halamanRequest();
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
    const diRequest = /^#\/request\/?$/.test(location.hash);
    document.body.classList.toggle("di-request", diRequest);
    app.innerHTML = h.html + (diRequest ? "" : KAD_REQUEST);
    document.title = h.tajuk;
    app.classList.remove("masuk");
    void app.offsetWidth; // mula semula animasi
    app.classList.add("masuk");
    hashSemasa = location.hash;
    hantarStat("/api/lawat", { kunci: location.hash.replace(/^#\/?/, "") || "utama" });
    window.scrollTo(0, kedudukanScroll[hashSemasa] || 0);
    semakBar();
    kadNampak = false; terapung.classList.remove("sorok"); yLepas = window.scrollY;
    perhatiKad();
    sediaMuncul();
  }

  // ---------- Statistik ringkas (tanpa data peribadi) ----------
  const hantarStat = (jalan, data) => {
    if (location.hostname === "localhost" || location.protocol === "file:") return;
    try {
      const b = new Blob([JSON.stringify(data)], { type: "application/json" });
      if (!(navigator.sendBeacon && navigator.sendBeacon(jalan, b))) fetch(jalan, { method: "POST", body: b, keepalive: true });
    } catch (e) {}
  };
  app.addEventListener("click", (e) => {
    const a = e.target.closest(".produk a.butang");
    if (!a) return;
    hantarStat("/api/klik", {
      link: a.href,
      nama: a.closest(".produk").querySelector("h3").textContent,
      kunci: location.hash.replace(/^#\/?/, ""),
    });
  });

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

  // Butang terapung: sorok bila skrol ke bawah (supaya tak tutup kandungan),
  // muncul semula bila skrol ke atas; sorok juga bila kad request / footer kelihatan
  const terapung = document.getElementById("terapung");
  let yLepas = window.scrollY, kadNampak = false;
  const semakTerapung = () => {
    const y = window.scrollY, beza = y - yLepas;
    if (Math.abs(beza) > 6) {
      terapung.classList.toggle("sorok", (beza > 0 && y > 120) || kadNampak);
      yLepas = y;
    }
    if (kadNampak) terapung.classList.add("sorok");
  };
  const pemerhati = "IntersectionObserver" in window ? new IntersectionObserver(() => {
    kadNampak = [...document.querySelectorAll(".kad-request, .footer")].some((el) => {
      const b = el.getBoundingClientRect(); return b.top < window.innerHeight && b.bottom > 0;
    });
    terapung.classList.toggle("sorok", kadNampak);
  }, { threshold: 0 }) : null;
  const perhatiKad = () => {
    if (!pemerhati) return;
    pemerhati.disconnect();
    document.querySelectorAll(".kad-request, .footer").forEach((el) => pemerhati.observe(el));
  };

  window.addEventListener("scroll", () => {
    if (menunggu) return;
    menunggu = true;
    requestAnimationFrame(() => { semakBar(); semakTerapung(); menunggu = false; });
  }, { passive: true });

  // ---------- Mod musim (automatik ikut tarikh; pratonton: ?musim=ramadhan / ?musim=raya) ----------
  const reduksi = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const musim = (() => {
    const q = new URLSearchParams(location.search).get("musim");
    if (q === "ramadhan" || q === "raya" || q === "biasa") return q;
    const R = typeof TARIKH_RAMADHAN === "string" ? masaKL(TARIKH_RAMADHAN) : NaN;
    const S = typeof TARIKH_SYAWAL === "string" ? masaKL(TARIKH_SYAWAL) : NaN;
    const t = Date.now();
    if (t >= R && t < S) return "ramadhan";
    if (t >= S && t < S + 3 * 864e5) return "raya";
    return "biasa";
  })();
  document.body.classList.add(`musim-${musim}`);
  if (musim === "ramadhan") {
    const langit = document.createElement("div");
    langit.className = "langit"; langit.setAttribute("aria-hidden", "true");
    let bintang = "";
    for (let i = 0; i < 34; i++) {
      const x = (i * 37.3 + (i % 5) * 11) % 100, y = (i * 53.7 + (i % 3) * 17) % 100;
      const sz = 1 + (i % 3) * .7;
      bintang += `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${sz}px;height:${sz}px;animation-delay:${((i * .37) % 4).toFixed(2)}s;animation-duration:${(2.6 + (i % 4) * .7).toFixed(1)}s"></i>`;
    }
    langit.innerHTML = `${bintang}<svg class="sabit" viewBox="0 0 64 64"><path d="M40 6a26 26 0 1 0 18 44A22 22 0 1 1 40 6Z"/></svg>`;
    header.prepend(langit);
  }
  if (musim === "raya" && !reduksi) {
    const kunci = "ketupat-" + new Date().toISOString().slice(0, 10);
    let dah = false;
    try { dah = localStorage.getItem(kunci); localStorage.setItem(kunci, "1"); } catch (e) {}
    if (!dah || /musim=raya/.test(location.search)) setTimeout(hujanKetupat, 600);
  }
  function hujanKetupat() {
    const c = document.createElement("canvas");
    c.className = "konfeti"; c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    const x = c.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = innerWidth, H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; x.scale(dpr, dpr);
    const warna = ["#6ee05a", "#3fae2f", "#e8c547", "#ffffff"];
    const k = Array.from({ length: Math.min(46, Math.round(W / 9)) }, (_, i) => ({
      x: Math.random() * W, y: -20 - Math.random() * H * .6, s: 10 + Math.random() * 10,
      vy: 1.6 + Math.random() * 2.2, vx: -.6 + Math.random() * 1.2, r: Math.random() * 6, vr: -.05 + Math.random() * .1,
      w: warna[i % warna.length], g: Math.random() * 6,
    }));
    const lukis = (p) => {
      x.save(); x.translate(p.x, p.y); x.rotate(p.r);
      const s = p.s / 2;
      x.beginPath(); x.moveTo(0, -s); x.lineTo(s, 0); x.lineTo(0, s); x.lineTo(-s, 0); x.closePath();
      x.fillStyle = p.w; x.fill();
      x.strokeStyle = "rgba(10,10,10,.35)"; x.lineWidth = 1;
      x.beginPath(); x.moveTo(-s / 2, -s / 2); x.lineTo(s / 2, s / 2); x.moveTo(s / 2, -s / 2); x.lineTo(-s / 2, s / 2); x.stroke();
      x.strokeStyle = p.w; x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(0, -s); x.quadraticCurveTo(-s * .4, -s * 1.5, -s * .7, -s * 1.7); x.stroke();
      x.restore();
    };
    const mula = performance.now();
    (function bingkai(t) {
      const lama = t - mula;
      x.clearRect(0, 0, W, H);
      c.style.opacity = lama > 4200 ? Math.max(0, 1 - (lama - 4200) / 800) : 1;
      for (const p of k) { p.g += .04; p.x += p.vx + Math.sin(p.g) * .6; p.y += p.vy; p.r += p.vr; lukis(p); }
      if (lama < 5000) requestAnimationFrame(bingkai); else c.remove();
    })(mula);
  }

  // ---------- Pasang sebagai aplikasi (PWA) ----------
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
  const btnPasang = document.getElementById("pasang");
  const nota = document.getElementById("pasang-nota");
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let promptPasang = null;
  if (btnPasang && !standalone) {
    window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); promptPasang = e; btnPasang.hidden = false; });
    if (ios) btnPasang.hidden = false;
    btnPasang.addEventListener("click", async () => {
      if (promptPasang) {
        promptPasang.prompt();
        const r = await promptPasang.userChoice.catch(() => ({}));
        if (r.outcome === "accepted") btnPasang.hidden = true;
        promptPasang = null;
      } else if (ios) nota.hidden = !nota.hidden;
    });
    window.addEventListener("appinstalled", () => { btnPasang.hidden = true; nota.hidden = true; });
  }

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  document.getElementById("tahun").textContent = new Date().getFullYear();
  papar();
})();
