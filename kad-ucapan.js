// Lukis kad ucapan (1080 × 1350) dalam <canvas>. Dimuatkan hanya di halaman #/kad-ucapan.
(function () {
  const W = 1080, H = 1350;
  const TAHUN = "1448H";
  const KANDUNGAN = {
    menjelang: {
      kecil: `MENJELANG RAMADHAN ${TAHUN}`,
      arab: "اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ",
      petikan: "“Ya Allah, berkatilah kami pada bulan Rejab dan Sya'ban, dan sampaikanlah kami ke bulan Ramadhan.”",
      ucap: "Semoga kita semua dipertemukan dengan Ramadhan dalam keadaan sihat dan penuh keimanan.",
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

  function lukis(kanvas, { jenis, gaya, nama }) {
    const k = KANDUNGAN[jenis] || KANDUNGAN.menjelang, g = GAYA[gaya] || GAYA.hitam;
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
    const blok = [];
    const maksW = 860;
    ctx.font = '600 30px "Poppins", sans-serif';
    blok.push({ jenis: "kecil", baris: [k.kecil], fon: '600 30px "Poppins", sans-serif', tinggi: 44, warna: g.aksen, jarak: 30 });
    ctx.font = '700 74px "Amiri", "Geeza Pro", "Noto Naskh Arabic", serif';
    blok.push({ jenis: "arab", baris: balut(ctx, k.arab, maksW), fon: ctx.font, tinggi: 128, warna: g.teks, jarak: 34 });
    if (k.tajuk) {
      ctx.font = '700 78px "Poppins", sans-serif';
      blok.push({ baris: balut(ctx, k.tajuk, maksW), fon: ctx.font, tinggi: 90, warna: g.teks, jarak: 26 });
    }
    if (k.petikan) {
      ctx.font = 'italic 500 38px "Poppins", sans-serif';
      blok.push({ baris: balut(ctx, k.petikan, 820), fon: ctx.font, tinggi: 56, warna: g.teks, jarak: 30 });
    }
    if (k.rumi) {
      ctx.font = 'italic 400 32px "Poppins", sans-serif';
      blok.push({ baris: [k.rumi], fon: ctx.font, tinggi: 46, warna: g.lembut, jarak: 22 });
    }
    ctx.font = `${k.tajuk && !k.rumi ? "400 38px" : k.rumi ? "600 44px" : "400 34px"} "Poppins", sans-serif`;
    blok.push({ baris: balut(ctx, k.ucap, 800), fon: ctx.font, tinggi: k.rumi ? 60 : 52, warna: k.rumi ? g.aksen : g.lembut, jarak: 0 });

    const jumlah = blok.reduce((a, b) => a + b.baris.length * b.tinggi + b.jarak, 0);
    const atas = 330, bawah = nama ? 1080 : 1180;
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
