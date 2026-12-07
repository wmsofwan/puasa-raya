import { sediaJadual, json } from "../_jadual.js";

// Kira lawatan halaman ikut hari (tiada data peribadi disimpan)
export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false }, 503);
  let d; try { d = JSON.parse(await request.text()); } catch { return json({ ok: false }, 400); }
  const kunci = String(d.kunci ?? "").trim().slice(0, 200);
  if (!/^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(kunci)) return json({ ok: false }, 400);
  await sediaJadual(env.DB);
  const tarikh = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
  await env.DB.prepare(`INSERT INTO statistik (tarikh, jenis, kunci, bilangan) VALUES (?, 'lawat', ?, 1)
    ON CONFLICT(tarikh, jenis, kunci) DO UPDATE SET bilangan = bilangan + 1`).bind(tarikh, kunci).run();
  return json({ ok: true });
}
