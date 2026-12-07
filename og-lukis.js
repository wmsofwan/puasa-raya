// Lukis gambar pratonton pautan (1200 × 630) untuk sesuatu senarai.
// Dipakai oleh halaman admin (senarai baru) dan alat/jana-og.html (senarai dalam produk.js).
(function () {
  const W = 1200, H = 630;
  const muat = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  let logo = null, corak = null;

  async function sedia() {
    [logo, corak] = await Promise.all([muat("/gambar/logo.png"), muat("/gambar/doodle-banner.svg")]);
    await Promise.race([
      Promise.all([document.fonts.load('700 60px "Poppins"'), document.fonts.load('600 24px "Poppins"'), document.fonts.load('400 26px "Poppins"')]).catch(() => {}),
      new Promise((ok) => setTimeout(ok, 3000)),
    ]);
  }

  function balut(ctx, teks, maks, had) {
    const kata = String(teks || "").split(/\s+/).filter(Boolean), baris = [];
    let kini = "";
    for (const k of kata) {
      const cuba = kini ? `${kini} ${k}` : k;
      if (ctx.measureText(cuba).width > maks && kini) { baris.push(kini); kini = k; } else kini = cuba;
    }
    if (kini) baris.push(kini);
    if (baris.length > had) { baris.length = had; baris[had - 1] = baris[had - 1].replace(/\s*\S*$/, "") + "…"; }
    return baris;
  }

  function petak(ctx, x, y, s, r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, s, s, r); else ctx.rect(x, y, s, s);
  }

  // gambar: senarai src (maks 4 dipakai)
  async function lukis(kanvas, { label, tajuk, sub, gambar }) {
    kanvas.width = W; kanvas.height = H;
    const ctx = kanvas.getContext("2d");
    const imej = (await Promise.all((gambar || []).slice(0, 4).map(muat))).filter(Boolean);

    ctx.fillStyle = "#0a0a0a"; ctx.fillRect(0, 0, W, H);
    if (corak) { ctx.globalAlpha = 0.16; for (let y = 0; y < H; y += 340) for (let x = 0; x < W; x += 340) ctx.drawImage(corak, x, y, 340, 340); ctx.globalAlpha = 1; }
    const g = ctx.createRadialGradient(330, 330, 20, 330, 330, 520);
    g.addColorStop(0, "rgba(10,10,10,.97)"); g.addColorStop(0.75, "rgba(10,10,10,.8)"); g.addColorStop(1, "rgba(10,10,10,.35)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const cahaya = ctx.createRadialGradient(900, 315, 40, 900, 315, 420);
    cahaya.addColorStop(0, "rgba(110,224,90,.22)"); cahaya.addColorStop(1, "rgba(110,224,90,0)");
    ctx.fillStyle = cahaya; ctx.fillRect(0, 0, W, H);

    // Gambar produk di kanan
    const kanan = 640, kotak = 500, x0 = kanan + (W - kanan - kotak) / 2, y0 = (H - kotak) / 2;
    const susun = imej.length >= 4 ? [[0, 0, 0.5], [1, 0, 0.5], [0, 1, 0.5], [1, 1, 0.5]]
      : imej.length === 3 ? [[0, 0, 0.5], [1, 0, 0.5], [0.5, 1, 0.5]]
      : imej.length === 2 ? [[0, 0.5, 0.5], [1, 0.5, 0.5]]
      : imej.length === 1 ? [[0, 0, 1]] : [];
    const jarak = 14;
    imej.forEach((im, i) => {
      const [cx, cy, sk] = susun[i];
      const s = sk === 1 ? kotak : (kotak - jarak) / 2;
      const x = x0 + cx * (s + jarak), y = y0 + cy * (s + jarak);
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
      ctx.fillStyle = "#ffffff"; petak(ctx, x, y, s, 22); ctx.fill();
      ctx.restore();
      ctx.save(); petak(ctx, x, y, s, 22); ctx.clip();
      const n = Math.min(im.width, im.height);
      ctx.drawImage(im, (im.width - n) / 2, (im.height - n) / 2, n, n, x, y, s, s);
      ctx.restore();
    });

    // Teks di kiri
    const kiri = 64, lebar = 540;
    if (logo) { const lw = 150, lh = lw * logo.height / logo.width; ctx.drawImage(logo, kiri - 6, 46, lw, lh); }
    // Susun label + tajuk + subtajuk di tengah ruang antara logo dan alamat laman
    const atas = 190, ruang = 345;
    ctx.font = '400 26px "Poppins", sans-serif';
    const subBaris = sub ? balut(ctx, sub, lebar, 2) : [];
    let saiz = 54, baris, tinggi, jumlah;
    do {
      ctx.font = `700 ${saiz}px "Poppins", sans-serif`;
      baris = balut(ctx, tajuk, lebar, 4);
      tinggi = Math.round(saiz * 1.2);
      jumlah = (label ? 66 : 0) + baris.length * tinggi + (subBaris.length ? 14 + subBaris.length * 36 : 0);
      saiz -= 2;
    } while (jumlah > ruang && saiz > 28);
    let y = atas + Math.max(0, (ruang - jumlah) / 2);
    if (label) {
      ctx.font = '600 22px "Poppins", sans-serif';
      const lb = String(label).toUpperCase(), w = Math.min(lebar, ctx.measureText(lb).width + 34);
      ctx.fillStyle = "#6ee05a";
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(kiri, y, w, 46, 23); else ctx.rect(kiri, y, w, 46); ctx.fill();
      ctx.fillStyle = "#0a0a0a"; ctx.fillText(lb, kiri + 17, y + 31, lebar - 34);
      y += 66;
    }
    ctx.font = `700 ${saiz + 2}px "Poppins", sans-serif`; ctx.fillStyle = "#ffffff";
    for (const l of baris) { y += tinggi; ctx.fillText(l, kiri, y - tinggi * 0.2); }
    if (subBaris.length) {
      y += 14;
      ctx.font = '400 26px "Poppins", sans-serif'; ctx.fillStyle = "#bdbdbd";
      for (const l of subBaris) { y += 36; ctx.fillText(l, kiri, y - 8); }
    }
    ctx.font = '500 22px "Poppins", sans-serif'; ctx.fillStyle = "#6ee05a";
    ctx.fillText("puasaraya.pages.dev", kiri, H - 50);
    return kanvas;
  }

  window.OgLukis = { sedia, lukis };
})();
