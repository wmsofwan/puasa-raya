import { sediaJadual, bacaKatalog } from "../_jadual.js";

// Pautan kongsi senarai: /s/<kategori>?b=<senarai ke-n>
// Pelayar terus dibawa ke halaman senarai; WhatsApp/Facebook membaca gambar pratonton khas senarai itu.
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function onRequestGet({ request, env, params }) {
  const url = new URL(request.url);
  const jalan = [].concat(params.jalan || []).join("/");
  const kunci = /^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(jalan) ? jalan : "";
  const b = Math.max(0, parseInt(url.searchParams.get("b")) || 0);
  let info = null;

  if (kunci) {
    // Senarai dalam produk.js: gambar dijana lebih awal ke /gambar/og/
    let statik = { bil: 0, senarai: [] };
    try {
      const r = await env.ASSETS.fetch(new URL("/gambar/og/senarai.json", url));
      if (r.ok) statik = (await r.json())[kunci] || statik;
    } catch (e) {}
    const i = b ? b - 1 : 0;
    if (i < statik.bil) info = statik.senarai[i] || null;
    else if (env.DB) {
      // Senarai dari halaman admin
      try {
        await sediaJadual(env.DB);
        const s = ((await bacaKatalog(env.DB, kunci))[kunci] || [])[i - statik.bil];
        if (s) info = { tajuk: s.tajuk || s.label, sub: s.subtajuk, gambar: s.og || (s.produk[0] && s.produk[0].gambar) || "" };
      } catch (e) {}
    }
  }

  const tujuan = `/#/${kunci}${b ? `?buka=${b}` : ""}`;
  const tajuk = info ? info.tajuk : "Puasa & Raya";
  const sub = (info && info.sub) || "Pilihan terbaik untuk Ramadhan dan Syawal.";
  const gambar = new URL((info && info.gambar) || "/gambar/og.jpg", url).href;
  const html = `<!DOCTYPE html>
<html lang="ms"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tajuk)} — Puasa &amp; Raya</title>
<meta name="description" content="${esc(sub)}">
<meta property="og:site_name" content="Puasa &amp; Raya">
<meta property="og:title" content="${esc(tajuk)}">
<meta property="og:description" content="${esc(sub)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ms_MY">
<meta property="og:url" content="${esc(url.href)}">
<meta property="og:image" content="${esc(gambar)}">
${info && info.gambar && !/\/api\/gambar\//.test(info.gambar) ? `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a0a0a">
<link rel="canonical" href="${esc(new URL(tujuan, url).href)}">
<meta http-equiv="refresh" content="0;url=${esc(tujuan)}">
<script>location.replace(${JSON.stringify(tujuan)});</script>
</head><body style="background:#0a0a0a;color:#fff;font-family:system-ui;text-align:center;padding:40px">
<p><a href="${esc(tujuan)}" style="color:#6ee05a">Buka senarai ${esc(tajuk)}</a></p>
</body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" } });
}
