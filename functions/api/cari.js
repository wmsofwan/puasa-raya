import { sediaJadual, json, hariIni } from "../_jadual.js";

// Catat perkataan yang dicari pelawat (tiada data peribadi)
export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false }, 503);
  let d; try { d = JSON.parse(await request.text()); } catch { return json({ ok: false }, 400); }
  const q = String(d.q ?? "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
  const hasil = Math.max(0, Math.min(9999, parseInt(d.hasil) || 0));
  if (q.length < 2) return json({ ok: false }, 400);
  await sediaJadual(env.DB);
  await env.DB.prepare(`INSERT INTO carian (tarikh, q, hasil, bilangan) VALUES (?, ?, ?, 1)
    ON CONFLICT(tarikh, q) DO UPDATE SET bilangan = bilangan + 1, hasil = excluded.hasil`).bind(hariIni(), q, hasil).run();
  return json({ ok: true });
}
