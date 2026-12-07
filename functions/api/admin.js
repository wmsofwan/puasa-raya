import { sediaJadual, json } from "../_jadual.js";

async function samaRata(a, b) {
  // Banding kata laluan tanpa bocor masa
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([a, b].map((v) => crypto.subtle.digest("SHA-256", enc.encode(v))));
  const p = new Uint8Array(x), q = new Uint8Array(y);
  let beza = 0; for (let i = 0; i < p.length; i++) beza |= p[i] ^ q[i];
  return beza === 0;
}

export async function onRequest({ request, env }) {
  if (!env.ADMIN_KEY) return json({ ralat: "ADMIN_KEY belum ditetapkan di Cloudflare." }, 503);
  if (!env.DB) return json({ ralat: "Pangkalan data belum diikat (binding DB)." }, 503);
  const kunci = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!kunci || !(await samaRata(kunci, env.ADMIN_KEY))) return json({ ralat: "Kata laluan salah." }, 401);
  await sediaJadual(env.DB);

  if (request.method === "GET") {
    if (new URL(request.url).searchParams.get("jenis") === "statistik") {
      const hari = (n) => new Date(Date.now() + 8 * 3600e3 - n * 864e5).toISOString().slice(0, 10);
      const jumlah = async (jenis, dari) => (await env.DB.prepare("SELECT COALESCE(SUM(bilangan),0) AS n FROM statistik WHERE jenis = ? AND tarikh >= ?").bind(jenis, dari).first()).n;
      const [l1, l7, l30, k7, k30, halaman, produk, harian] = await Promise.all([
        jumlah("lawat", hari(0)), jumlah("lawat", hari(6)), jumlah("lawat", hari(29)),
        jumlah("klik", hari(6)), jumlah("klik", hari(29)),
        env.DB.prepare("SELECT kunci, SUM(bilangan) AS n FROM statistik WHERE jenis = 'lawat' AND tarikh >= ? GROUP BY kunci ORDER BY n DESC LIMIT 15").bind(hari(29)).all(),
        env.DB.prepare("SELECT nama, kunci, bilangan, terakhir FROM klik ORDER BY bilangan DESC LIMIT 20").all(),
        env.DB.prepare("SELECT tarikh, SUM(CASE WHEN jenis='lawat' THEN bilangan ELSE 0 END) AS lawat, SUM(CASE WHEN jenis='klik' THEN bilangan ELSE 0 END) AS klik FROM statistik WHERE tarikh >= ? GROUP BY tarikh ORDER BY tarikh").bind(hari(13)).all(),
      ]);
      return json({ ringkas: { lawatHariIni: l1, lawat7: l7, lawat30: l30, klik7: k7, klik30: k30 }, halaman: halaman.results, produk: produk.results, harian: harian.results });
    }
    const { results } = await env.DB.prepare("SELECT id, dibuat, produk, cara, platform, username, catatan, status FROM permintaan ORDER BY id DESC LIMIT 500").all();
    return json({ senarai: results });
  }
  let d = {};
  try { d = await request.json(); } catch {}
  const id = Number(d.id);
  if (!Number.isInteger(id)) return json({ ralat: "id tidak sah." }, 400);
  if (request.method === "PATCH") {
    if (!["baru", "siap"].includes(d.status)) return json({ ralat: "status tidak sah." }, 400);
    await env.DB.prepare("UPDATE permintaan SET status = ? WHERE id = ?").bind(d.status, id).run();
    return json({ ok: true });
  }
  if (request.method === "DELETE") {
    await env.DB.prepare("DELETE FROM permintaan WHERE id = ?").bind(id).run();
    return json({ ok: true });
  }
  return json({ ralat: "Kaedah tidak disokong." }, 405);
}
