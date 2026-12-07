// Lukis kad ucapan (1080 × 1350) dalam <canvas>. Dimuatkan hanya di halaman #/kad-ucapan.
(function () {
  const W = 1080, H = 1350;
  const TAHUN = "1448H";
  const KANDUNGAN = {
    // Menjelang Ramadhan: teks bertukar ikut fasa (semua dari Al-Quran / hadis sahih)
    rejab: {
      kecil: `MENJELANG RAMADHAN ${TAHUN}`,
      arab: "مِنْهَا أَرْبَعَةٌ حُرُمٌ",
      petikan: "“Sesungguhnya bilangan bulan di sisi Allah ialah dua belas bulan… di antaranya empat bulan haram (yang dimuliakan).”",
      sumber: "Surah At-Taubah: 36",
      ucap: "Rejab, antara bulan yang dimuliakan Allah. Jom mula bersiap menyambut Ramadhan.",
      hiasan: "bulan",
    },
    syaban: {
      kecil: `MENJELANG RAMADHAN ${TAHUN}`,
      arab: "مَا رَأَيْتُ رَسُولَ اللَّهِ ﷺ اسْتَكْمَلَ صِيَامَ شَهْرٍ إِلَّا رَمَضَانَ، وَمَا رَأَيْتُهُ أَكْثَرَ صِيَامًا مِنْهُ فِي شَعْبَانَ",
      petikan: "“Aku tidak pernah melihat Rasulullah ﷺ berpuasa sebulan penuh kecuali Ramadhan, dan aku tidak melihat baginda lebih banyak berpuasa dalam sesuatu bulan berbanding Sya'ban.”",
      sumber: "Aisyah RA · Riwayat Bukhari & Muslim",
      ucap: "Sya'ban, bulan persediaan menuju Ramadhan.",
      hiasan: "bulan",
    },
    dekat: {
      kecil: `RAMADHAN ${TAHUN} HAMPIR TIBA`,
      arab: "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
      petikan: "“Sesiapa yang berpuasa Ramadhan kerana iman dan mengharapkan pahala, diampunkan dosa-dosanya yang telah lalu.”",
      sumber: "Riwayat Bukhari & Muslim",
      ucap: "Semoga kita dipertemukan dengan Ramadhan dalam keadaan sihat dan penuh keimanan.",
      hiasan: "bulan",
    },
    ramadhan: {
      kecil: `RAMADHAN ${TAHUN}`,
      arab: "رَمَضَانُ مُبَارَكٌ",
      tajuk: "Salam Ramadhan Al-Mubarak",
      ucap: "Semoga Ramadhan kali ini membawa keberkatan, keampunan dan ketenangan buat kita sekeluarga.",
      hiasan: "bulan",
    },
    raya: {
      kecil: `1 SYAWAL ${TAHUN}`,
      arab: "تَقَبَّلَ اللهُ مِنَّا وَمِنْكُمْ",
      tajuk: "Selamat Hari Raya Aidilfitri",
      ucap: "Maaf zahir & batin",
      rumi: "Taqabbalallahu minna wa minkum",
      hiasan: "ketupat",
    },
  };
  const GAYA = {
    hitam: { latar: "#0a0a0a", teks: "#ffffff", lembut: "#cfcfcf", aksen: "#6ee05a", corak: "gambar/doodle-banner.svg", corakAlfa: 0.22, url: "#8a8a8a" },
    malam: { latar: "malam", teks: "#ffffff", lembut: "#d3dbe6", aksen: "#6ee05a", corak: null, url: "#8b95a3" },
    putih: { latar: "#fafaf8", teks: "#0a0a0a", lembut: "#4a4a4a", aksen: "#23801a", corak: "gambar/doodle-latar.svg", corakAlfa: 0.55, url: "#8a8a8a" },
  };

  const gambar = {};
  const muat = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  async function sedia() {
    if (!document.querySelector('link[data-fon-arab]')) {
      const l = document.createElement("link");
      l.rel = "stylesheet"; l.dataset.fonArab = "1";
      l.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap";
      document.head.appendChild(l);
    }
    const fon = Promise.all([
      document.fonts.load('700 72px "Amiri"', "بَارِكْ"),
      document.fonts.load('700 80px "Poppins"'), document.fonts.load('600 40px "Poppins"'), document.fonts.load('400 40px "Poppins"'),
    ]).catch(() => {});
    const [logo, d1, d2] = await Promise.all([muat("gambar/logo.png"), muat("gambar/doodle-banner.svg"), muat("gambar/doodle-latar.svg")]);
    Object.assign(gambar, { logo, "gambar/doodle-banner.svg": d1, "gambar/doodle-latar.svg": d2 });
    await Promise.race([fon, new Promise((ok) => setTimeout(ok, 2500))]);
  }

  function balut(ctx, teks, maks) {
    const kata = teks.split(/\s+/), baris = [];
    let kini = "";
    for (const k of kata) {
      const cuba = kini ? `${kini} ${k}` : k;
      if (ctx.measureText(cuba).width > maks && kini) { baris.push(kini); kini = k; } else kini = cuba;
    }
    if (kini) baris.push(kini);
    return baris;
  }

  function bintang(ctx, warna) {
    let s = 7;
    const rawak = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 70; i++) {
      const x = rawak() * W, y = rawak() * H * 0.8, r = 0.8 + rawak() * 2.4;
      ctx.globalAlpha = 0.25 + rawak() * 0.6;
      ctx.fillStyle = i % 5 === 0 ? "#6ee05a" : warna;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function bulan(ctx, x, y, r, warna, cahaya) {
    // Sabit: bulatan penuh, kemudian "potong" dengan bulatan kedua yang dianjak
    const k = document.createElement("canvas"), sz = Math.ceil(r * 4);
    k.width = k.height = sz;
    const c = k.getContext("2d"), m = sz / 2;
    c.fillStyle = warna; c.beginPath(); c.arc(m, m, r, 0, Math.PI * 2); c.fill();
    c.globalCompositeOperation = "destination-out";
    c.beginPath(); c.arc(m + r * 0.5, m - r * 0.32, r * 0.88, 0, Math.PI * 2); c.fill();
    ctx.save(); ctx.shadowColor = cahaya; ctx.shadowBlur = r * 0.8;
    ctx.drawImage(k, x - m, y - m); ctx.restore();
  }

  function ketupat(ctx, x, y, s, sudut, warna, garis) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(sudut);
    ctx.fillStyle = warna;
    ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s, 0); ctx.lineTo(0, s); ctx.lineTo(-s, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = garis; ctx.lineWidth = s * 0.09;
    ctx.beginPath();
    ctx.moveTo(-s / 2, -s / 2); ctx.lineTo(s / 2, s / 2);
    ctx.moveTo(s / 2, -s / 2); ctx.lineTo(-s / 2, s / 2);
    ctx.stroke();
    ctx.strokeStyle = warna; ctx.lineWidth = s * 0.1; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(-s * 0.35, -s * 1.5, -s * 0.75, -s * 1.75);
    ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.25, -s * 1.45, s * 0.1, -s * 1.85); ctx.stroke();
    ctx.restore();
  }

  // Rejab → Sya'ban → 15 hari terakhir sebelum Ramadhan (tarikh dari produk.js)
  function fasaMenjelang() {
    const kl = (t) => Date.parse(t + "T00:00:00+08:00");
    const kini = Date.now();
    const R = typeof TARIKH_RAMADHAN === "string" ? kl(TARIKH_RAMADHAN) : NaN;
    const S = typeof TARIKH_SYABAN === "string" ? kl(TARIKH_SYABAN) : R - 29 * 864e5;
    if (kini >= R - 15 * 864e5) return "dekat";
    if (kini >= S) return "syaban";
    return "rejab";
  }

  function lukis(kanvas, { jenis, gaya, nama, fasa }) {
    const k = KANDUNGAN[jenis === "menjelang" || !KANDUNGAN[jenis] ? (KANDUNGAN[fasa] ? fasa : fasaMenjelang()) : jenis], g = GAYA[gaya] || GAYA.hitam;
    const ctx = kanvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.textBaseline = "alphabetic";

    // Latar
    if (g.latar === "malam") {
      const gr = ctx.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, "#050b14"); gr.addColorStop(0.55, "#0a1622"); gr.addColorStop(1, "#0a0a0a");
      ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      bintang(ctx, "#ffffff");
    } else {
      ctx.fillStyle = g.latar; ctx.fillRect(0, 0, W, H);
      const c = gambar[g.corak];
      if (c) {
        ctx.globalAlpha = g.corakAlfa;
        const t = 420;
        for (let y = 0; y < H; y += t) for (let x = 0; x < W; x += t) ctx.drawImage(c, x, y, t, t);
        ctx.globalAlpha = 1;
      }
    }
    // Cahaya lembut di tengah
    const cahaya = ctx.createRadialGradient(W / 2, H * 0.47, 40, W / 2, H * 0.47, W * 0.62);
    if (g.latar === "#fafaf8") { cahaya.addColorStop(0, "rgba(250,250,248,.96)"); cahaya.addColorStop(1, "rgba(250,250,248,.55)"); }
    else { cahaya.addColorStop(0, "rgba(10,10,10,.82)"); cahaya.addColorStop(0.7, "rgba(10,10,10,.35)"); cahaya.addColorStop(1, "rgba(10,10,10,0)"); }
    ctx.fillStyle = cahaya; ctx.fillRect(0, 0, W, H);

    // Bingkai
    ctx.strokeStyle = g.aksen; ctx.globalAlpha = 0.55; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(36, 36, W - 72, H - 72, 36) : ctx.rect(36, 36, W - 72, H - 72); ctx.stroke();
    ctx.globalAlpha = 1;

    // Hiasan
    if (k.hiasan === "bulan") {
      bulan(ctx, W - 170, 190, 62, g.latar === "#fafaf8" ? "#0a0a0a" : "#f3f9e6", "rgba(110,224,90,.8)");
      if (g.latar !== "malam") { ctx.save(); ctx.fillStyle = g.aksen; for (const [x, y, r] of [[160, 170, 5], [215, 250, 3], [W - 270, 120, 4], [W - 110, 300, 3], [130, 330, 3]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.restore(); }
    } else {
      const garis = g.latar === "#fafaf8" ? "rgba(255,255,255,.7)" : "rgba(10,10,10,.45)";
      ketupat(ctx, 150, 210, 46, -0.3, "#6ee05a", garis);
      ketupat(ctx, W - 150, 190, 38, 0.35, "#e8c547", garis);
      ketupat(ctx, W - 230, 290, 24, -0.2, "#3fae2f", garis);
      ketupat(ctx, 120, H - 330, 26, 0.25, "#e8c547", garis);
      ketupat(ctx, W - 120, H - 360, 30, -0.35, "#6ee05a", garis);
    }

    // Logo
    if (gambar.logo) { const lw = 230, lh = lw * gambar.logo.height / gambar.logo.width; ctx.drawImage(gambar.logo, (W - lw) / 2, 92, lw, lh); }

    // Susun kandungan tengah
    const atas = 330, bawah = nama ? 1080 : 1180;
    const maksW = 860;
    // Bina blok teks pada skala k; kecilkan sehingga muat dalam ruang
    const bina = (k2) => {
      const z = (n) => Math.round(n * k2);
      const blok = [];
      blok.push({ jenis: "kecil", baris: [k.kecil], fon: `600 ${z(30)}px "Poppins", sans-serif`, tinggi: z(44), warna: g.aksen, jarak: z(30) });
      let saizArab = z(74);
      do { ctx.font = `700 ${saizArab}px "Amiri", "Geeza Pro", "Noto Naskh Arabic", serif`; saizArab -= 4; }
      while (balut(ctx, k.arab, maksW).length > 2 && saizArab > z(48));
      const ab = balut(ctx, k.arab, maksW);
      blok.push({ jenis: "arab", baris: ab, fon: ctx.font, tinggi: Math.round((saizArab + 4) * 1.7), warna: g.teks, jarak: z(34) });
      if (k.tajuk) {
        ctx.font = `700 ${z(78)}px "Poppins", sans-serif`;
        blok.push({ baris: balut(ctx, k.tajuk, maksW), fon: ctx.font, tinggi: z(90), warna: g.teks, jarak: z(26) });
      }
      if (k.petikan) {
        ctx.font = `italic 500 ${z(36)}px "Poppins", sans-serif`;
        blok.push({ baris: balut(ctx, k.petikan, 830), fon: ctx.font, tinggi: z(52), warna: g.teks, jarak: k.sumber ? z(10) : z(30) });
      }
      if (k.sumber) {
        ctx.font = `600 ${z(26)}px "Poppins", sans-serif`;
        blok.push({ baris: [`— ${k.sumber}`], fon: ctx.font, tinggi: z(40), warna: g.aksen, jarak: z(26) });
      }
      if (k.rumi) {
        ctx.font = `italic 400 ${z(32)}px "Poppins", sans-serif`;
        blok.push({ baris: [k.rumi], fon: ctx.font, tinggi: z(46), warna: g.lembut, jarak: z(22) });
      }
      ctx.font = `${k.tajuk && !k.rumi ? "400 " + z(38) : k.rumi ? "600 " + z(44) : "400 " + z(32)}px "Poppins", sans-serif`;
      blok.push({ baris: balut(ctx, k.ucap, 800), fon: ctx.font, tinggi: z(k.rumi ? 60 : 48), warna: k.rumi ? g.aksen : g.lembut, jarak: 0 });
      return blok;
    };
    let skala = 1, blok, jumlah;
    do {
      blok = bina(skala);
      jumlah = blok.reduce((a, b) => a + b.baris.length * b.tinggi + b.jarak, 0);
      skala -= 0.05;
    } while (jumlah > bawah - atas && skala > 0.6);
    let y = atas + Math.max(0, (bawah - atas - jumlah) / 2);
    ctx.textAlign = "center";
    for (const b of blok) {
      ctx.font = b.fon; ctx.fillStyle = b.warna;
      ctx.direction = b.jenis === "arab" ? "rtl" : "ltr";
      if (b.jenis === "kecil" && "letterSpacing" in ctx) ctx.letterSpacing = "6px";
      for (const l of b.baris) { y += b.tinggi; ctx.fillText(l, W / 2, y - b.tinggi * 0.24); }
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      y += b.jarak;
    }
    ctx.direction = "ltr";

    // Garis pemisah kecil
    ctx.fillStyle = g.aksen; ctx.globalAlpha = 0.8;
    ctx.fillRect(W / 2 - 40, nama ? 1102 : 1200, 80, 4);
    ctx.globalAlpha = 1;

    if (nama) {
      ctx.font = '400 30px "Poppins", sans-serif'; ctx.fillStyle = g.lembut;
      ctx.fillText("Ikhlas daripada", W / 2, 1160);
      let saiz = 60;
      do { ctx.font = `700 ${saiz}px "Poppins", sans-serif`; saiz -= 4; } while (ctx.measureText(nama).width > 880 && saiz > 30);
      ctx.fillStyle = g.aksen === "#23801a" ? "#0a0a0a" : g.aksen;
      ctx.fillText(nama, W / 2, 1236);
    }
    ctx.font = '500 24px "Poppins", sans-serif'; ctx.fillStyle = g.url;
    if ("letterSpacing" in ctx) ctx.letterSpacing = "2px";
    ctx.fillText("puasaraya.pages.dev", W / 2, H - 66);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  }

  window.KadUcapan = { sedia, lukis };
})();
