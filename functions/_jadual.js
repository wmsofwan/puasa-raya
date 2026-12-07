// Dikongsi oleh fungsi API: pastikan jadual wujud
export async function sediaJadual(db) {
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS permintaan (id INTEGER PRIMARY KEY AUTOINCREMENT, dibuat TEXT NOT NULL, produk TEXT NOT NULL, cara TEXT NOT NULL, platform TEXT NOT NULL, username TEXT NOT NULL, catatan TEXT, status TEXT NOT NULL DEFAULT 'baru', ip TEXT)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_ip_masa ON permintaan(ip, dibuat)`),
  ]);
}
export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
