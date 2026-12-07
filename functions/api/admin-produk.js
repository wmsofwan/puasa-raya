import { json, semakAdmin } from "../_jadual.js";

// Urus senarai & produk dari halaman admin (tanpa perlu ubah produk.js)
const t = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
const kunciSah = (k) => /^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(k);
const linkSah = (l) => /^https:\/\/[^\s]+$/i.test(l);

function bacaGambar(b64) {
  // "data:image/jpeg;base64,...." → Uint8Array (JPEG/PNG sahaja, maks 1.5 MB)
  const m = String(b64 || "").match(/^data:image\/(jpeg|png);base64,([A-Za-z0-9+/=]+)$/);
  if (!m) return null;
  const bin = atob(m[2]);
  if (bin.length > 1.5 * 1024 * 1024) return null;
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  const jpeg = u[0] === 0xff && u[1] === 0xd8, png = u[0] === 0x89 && u[1] === 0x50;
  return jpeg || png ? u : null;
}
async function simpanGambar(db, b64, jenis) {
  const u = bacaGambar(b64);
  if (!u) return null;
  const r = await db.prepare("INSERT INTO gambar (jenis, data, dicipta) VALUES (?, ?, ?)").bind(jenis, u.buffer, new Date().toISOString()).run();
  return r.meta.last_row_id;
}
const padamGambar = (db, id) => (id ? db.prepare("DELETE FROM gambar WHERE id = ?").bind(id).run() : null);

function medanSenarai(d) {
  const kriteria = (Array.isArray(d.kriteria) ? d.kriteria : String(d.kriteria || "").split("\n")).map((x) => t(x, 200)).filter(Boolean).slice(0, 10);
  return { label: t(d.label, 60), lencana: t(d.lencana, 8), tajuk: t(d.tajuk, 160), subtajuk: t(d.subtajuk, 160), kriteria: JSON.stringify(kriteria) };
}

export async function onRequest({ request, env }) {
  const tolak = await semakAdmin(request, env);
  if (tolak) return tolak;
  const db = env.DB;

  if (request.method === "GET") {
    const s = await db.prepare("SELECT id, kunci, label, lencana, tajuk, subtajuk, kriteria, susunan, og FROM senarai ORDER BY kunci, susunan, id").all();
    const p = await db.prepare("SELECT id, senarai_id, nama, ulasan, link, gambar, susunan FROM produk ORDER BY susunan, id").all();
    return json({
      senarai: s.results.map((x) => {
        let kriteria = []; try { kriteria = JSON.parse(x.kriteria || "[]"); } catch (e) {}
        return { ...x, kriteria, produk: p.results.filter((y) => y.senarai_id === x.id) };
      }),
    });
  }

  let d = {};
  try { d = await request.json(); } catch { return json({ ralat: "Data tidak sah." }, 400); }
  const kini = new Date().toISOString();

  if (request.method === "POST") {
    if (d.jenis === "senarai") {
      const kunci = t(d.kunci, 200);
      if (!kunciSah(kunci)) return json({ ralat: "Pilih kategori." }, 400);
      const m = medanSenarai(d);
      if (!m.tajuk && !m.label) return json({ ralat: "Tulis tajuk senarai." }, 400);
      const n = (await db.prepare("SELECT COALESCE(MAX(susunan), 0) + 1 AS n FROM senarai WHERE kunci = ?").bind(kunci).first()).n;
      const r = await db.prepare("INSERT INTO senarai (kunci, label, lencana, tajuk, subtajuk, kriteria, susunan, dicipta) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(kunci, m.label, m.lencana, m.tajuk, m.subtajuk, m.kriteria, n, kini).run();
      return json({ id: r.meta.last_row_id });
    }
    if (d.jenis === "produk") {
      const sid = Number(d.senarai_id);
      if (!(await db.prepare("SELECT id FROM senarai WHERE id = ?").bind(sid).first())) return json({ ralat: "Senarai tidak dijumpai." }, 404);
      const nama = t(d.nama, 200), link = t(d.link, 400);
      if (nama.length < 2) return json({ ralat: "Tulis nama produk." }, 400);
      if (!linkSah(link)) return json({ ralat: "Link mesti bermula dengan https://" }, 400);
      if (!d.gambar) return json({ ralat: "Pilih gambar produk." }, 400);
      const g = await simpanGambar(db, d.gambar, "produk");
      if (!g) return json({ ralat: "Gambar tidak sah atau terlalu besar." }, 400);
      const n = (await db.prepare("SELECT COALESCE(MAX(susunan), 0) + 1 AS n FROM produk WHERE senarai_id = ?").bind(sid).first()).n;
      const r = await db.prepare("INSERT INTO produk (senarai_id, nama, ulasan, link, gambar, susunan, dicipta) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(sid, nama, t(d.ulasan, 300), link, g, n, kini).run();
      return json({ id: r.meta.last_row_id, gambar: g });
    }
    if (d.jenis === "og") {
      // Gambar pratonton (1200×630) yang dilukis di halaman admin
      const sid = Number(d.senarai_id);
      const lama = await db.prepare("SELECT og FROM senarai WHERE id = ?").bind(sid).first();
      if (!lama) return json({ ralat: "Senarai tidak dijumpai." }, 404);
      const g = await simpanGambar(db, d.gambar, "og");
      if (!g) return json({ ralat: "Gambar tidak sah." }, 400);
      await db.prepare("UPDATE senarai SET og = ? WHERE id = ?").bind(g, sid).run();
      await padamGambar(db, lama.og);
      return json({ og: g });
    }
    return json({ ralat: "Jenis tidak sah." }, 400);
  }

  const id = Number(d.id);
  if (!Number.isInteger(id)) return json({ ralat: "id tidak sah." }, 400);
  const jadual = d.jenis === "senarai" ? "senarai" : d.jenis === "produk" ? "produk" : "";
  if (!jadual) return json({ ralat: "Jenis tidak sah." }, 400);

  if (request.method === "PATCH") {
    if (d.arah === -1 || d.arah === 1) {
      // Alih ke atas / bawah dalam kumpulan yang sama
      const induk = jadual === "senarai" ? "kunci" : "senarai_id";
      const x = await db.prepare(`SELECT ${induk} AS i FROM ${jadual} WHERE id = ?`).bind(id).first();
      if (!x) return json({ ralat: "Tidak dijumpai." }, 404);
      const semua = (await db.prepare(`SELECT id FROM ${jadual} WHERE ${induk} = ? ORDER BY susunan, id`).bind(x.i).all()).results.map((r) => r.id);
      const k = semua.indexOf(id), j = k + d.arah;
      if (j < 0 || j >= semua.length) return json({ ok: true });
      [semua[k], semua[j]] = [semua[j], semua[k]];
      await db.batch(semua.map((sid, n) => db.prepare(`UPDATE ${jadual} SET susunan = ? WHERE id = ?`).bind(n + 1, sid)));
      return json({ ok: true });
    }
    if (jadual === "senarai") {
      const m = medanSenarai(d);
      if (!m.tajuk && !m.label) return json({ ralat: "Tulis tajuk senarai." }, 400);
      await db.prepare("UPDATE senarai SET label = ?, lencana = ?, tajuk = ?, subtajuk = ?, kriteria = ? WHERE id = ?").bind(m.label, m.lencana, m.tajuk, m.subtajuk, m.kriteria, id).run();
      return json({ ok: true });
    }
    const lama = await db.prepare("SELECT gambar FROM produk WHERE id = ?").bind(id).first();
    if (!lama) return json({ ralat: "Tidak dijumpai." }, 404);
    const nama = t(d.nama, 200), link = t(d.link, 400);
    if (nama.length < 2) return json({ ralat: "Tulis nama produk." }, 400);
    if (!linkSah(link)) return json({ ralat: "Link mesti bermula dengan https://" }, 400);
    let g = lama.gambar;
    if (d.gambar) {
      g = await simpanGambar(db, d.gambar, "produk");
      if (!g) return json({ ralat: "Gambar tidak sah atau terlalu besar." }, 400);
    }
    await db.prepare("UPDATE produk SET nama = ?, ulasan = ?, link = ?, gambar = ? WHERE id = ?").bind(nama, t(d.ulasan, 300), link, g, id).run();
    if (g !== lama.gambar) await padamGambar(db, lama.gambar);
    return json({ ok: true, gambar: g });
  }

  if (request.method === "DELETE") {
    if (jadual === "produk") {
      const lama = await db.prepare("SELECT gambar FROM produk WHERE id = ?").bind(id).first();
      await db.prepare("DELETE FROM produk WHERE id = ?").bind(id).run();
      if (lama) await padamGambar(db, lama.gambar);
      return json({ ok: true });
    }
    const s = await db.prepare("SELECT og FROM senarai WHERE id = ?").bind(id).first();
    const g = (await db.prepare("SELECT gambar FROM produk WHERE senarai_id = ?").bind(id).all()).results.map((r) => r.gambar).filter(Boolean);
    if (s && s.og) g.push(s.og);
    await db.batch([
      db.prepare("DELETE FROM produk WHERE senarai_id = ?").bind(id),
      db.prepare("DELETE FROM senarai WHERE id = ?").bind(id),
      ...g.map((x) => db.prepare("DELETE FROM gambar WHERE id = ?").bind(x)),
    ]);
    return json({ ok: true });
  }
  return json({ ralat: "Kaedah tidak disokong." }, 405);
}
