import { sediaJadual, json } from "../_jadual.js";

// Kira klik "Lihat produk" (tiada data peribadi disimpan)
export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false }, 503);
  let d; try { d = JSON.parse(await request.text()); } catch { return json({ ok: false }, 400); }
  const t = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  const link = t(d.link, 300), nama = t(d.nama, 200), kunci = t(d.kunci, 200);
  if (!/^https:\/\/([a-z0-9-]+\.)*shopee\.com\.my\//i.test(link)) return json({ ok: false }, 400);
  await sediaJadual(env.DB);
  const kini = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO klik (link, nama, kunci, bilangan, terakhir) VALUES (?, ?, ?, 1, ?)
      ON CONFLICT(link) DO UPDATE SET bilangan = bilangan + 1, nama = excluded.nama, kunci = excluded.kunci, terakhir = excluded.terakhir`).bind(link, nama, kunci, kini),
    env.DB.prepare(`INSERT INTO statistik (tarikh, jenis, kunci, bilangan) VALUES (?, 'klik', ?, 1)
      ON CONFLICT(tarikh, jenis, kunci) DO UPDATE SET bilangan = bilangan + 1`).bind(new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10), kunci),
  ]);
  return json({ ok: true });
}
