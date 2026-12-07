// Dikongsi oleh fungsi API: pastikan jadual wujud (sekali bagi setiap proses pelayan)
let sedia = null;
export async function sediaJadual(db) {
  if (!sedia) sedia = db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS permintaan (id INTEGER PRIMARY KEY AUTOINCREMENT, dibuat TEXT NOT NULL, produk TEXT NOT NULL, cara TEXT NOT NULL, platform TEXT NOT NULL, username TEXT NOT NULL, catatan TEXT, status TEXT NOT NULL DEFAULT 'baru', ip TEXT)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_ip_masa ON permintaan(ip, dibuat)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS klik (link TEXT PRIMARY KEY, nama TEXT, kunci TEXT, bilangan INTEGER NOT NULL DEFAULT 0, terakhir TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS statistik (tarikh TEXT NOT NULL, jenis TEXT NOT NULL, kunci TEXT NOT NULL, bilangan INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (tarikh, jenis, kunci))`),
    // Produk yang ditambah melalui halaman admin
    db.prepare(`CREATE TABLE IF NOT EXISTS senarai (id INTEGER PRIMARY KEY AUTOINCREMENT, kunci TEXT NOT NULL, label TEXT, lencana TEXT, tajuk TEXT, subtajuk TEXT, kriteria TEXT, susunan INTEGER NOT NULL DEFAULT 0, og INTEGER, dicipta TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS produk (id INTEGER PRIMARY KEY AUTOINCREMENT, senarai_id INTEGER NOT NULL, nama TEXT NOT NULL, ulasan TEXT, link TEXT NOT NULL, gambar INTEGER, susunan INTEGER NOT NULL DEFAULT 0, dicipta TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS gambar (id INTEGER PRIMARY KEY AUTOINCREMENT, jenis TEXT NOT NULL, data BLOB NOT NULL, dicipta TEXT)`),
    // Apa yang dicari pelawat & simpanan waktu solat
    db.prepare(`CREATE TABLE IF NOT EXISTS carian (tarikh TEXT NOT NULL, q TEXT NOT NULL, hasil INTEGER NOT NULL DEFAULT 0, bilangan INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (tarikh, q))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS waktu (zon TEXT NOT NULL, bulan TEXT NOT NULL, data TEXT NOT NULL, dikemas TEXT, PRIMARY KEY (zon, bulan))`),
  ]).catch((e) => { sedia = null; throw e; });
  await sedia;
}
export const json = (data, status = 200, cache = "no-store") =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache } });

// Tarikh hari ini di Malaysia (YYYY-MM-DD)
export const hariIni = (tambah = 0) => new Date(Date.now() + 8 * 3600e3 + tambah * 864e5).toISOString().slice(0, 10);

async function samaRata(a, b) {
  // Banding kata laluan tanpa bocor masa
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([a, b].map((v) => crypto.subtle.digest("SHA-256", enc.encode(v))));
  const p = new Uint8Array(x), q = new Uint8Array(y);
  let beza = 0; for (let i = 0; i < p.length; i++) beza |= p[i] ^ q[i];
  return beza === 0;
}
// Pulangkan Response ralat jika bukan admin, atau null jika sah
export async function semakAdmin(request, env) {
  if (!env.ADMIN_KEY) return json({ ralat: "ADMIN_KEY belum ditetapkan di Cloudflare." }, 503);
  if (!env.DB) return json({ ralat: "Pangkalan data belum diikat (binding DB)." }, 503);
  const kunci = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!kunci || !(await samaRata(kunci, env.ADMIN_KEY))) return json({ ralat: "Kata laluan salah." }, 401);
  await sediaJadual(env.DB);
  return null;
}

// Senarai dari admin yang sudah ada produk, disusun ikut kategori
export async function bacaKatalog(db, hanyaKunci) {
  const s = hanyaKunci
    ? await db.prepare("SELECT * FROM senarai WHERE kunci = ? ORDER BY susunan, id").bind(hanyaKunci).all()
    : await db.prepare("SELECT * FROM senarai ORDER BY kunci, susunan, id").all();
  if (!s.results.length) return {};
  const p = await db.prepare(`SELECT id, senarai_id, nama, ulasan, link, gambar FROM produk WHERE senarai_id IN (${s.results.map(() => "?").join(",")}) ORDER BY susunan, id`).bind(...s.results.map((x) => x.id)).all();
  const out = {};
  for (const x of s.results) {
    const produk = p.results.filter((y) => y.senarai_id === x.id).map((y) => ({
      nama: y.nama, ulasan: y.ulasan || "", link: y.link, gambar: y.gambar ? `/api/gambar/${y.gambar}` : "",
    }));
    if (!produk.length) continue;
    let kriteria = [];
    try { kriteria = JSON.parse(x.kriteria || "[]"); } catch (e) {}
    (out[x.kunci] ||= []).push({
      id: x.id, label: x.label || "", lencana: x.lencana || "", tajuk: x.tajuk || "", subtajuk: x.subtajuk || "", kriteria,
      og: x.og ? `/api/gambar/${x.og}` : "", produk,
    });
  }
  return out;
}
