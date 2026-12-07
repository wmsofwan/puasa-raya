import { sediaJadual, json } from "../_jadual.js";

const CARA = ["dm", "tag"];
const PLATFORM = ["instagram", "threads", "facebook"];
const HAD_SEJAM = 5;

async function hash(teks) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(teks));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ralat: "Servis belum siap. Cuba lagi nanti." }, 503);
  let d;
  try { d = await request.json(); } catch { return json({ ralat: "Data tidak sah." }, 400); }
  const t = (v) => String(v ?? "").replace(/\s+/g, " ").trim();
  // Perangkap bot: medan tersembunyi mesti kosong (bot dapat "berjaya" palsu)
  if (t(d.laman)) return json({ ok: true });
  const produk = t(d.produk), cara = t(d.cara), platform = t(d.platform);
  const username = t(d.username).replace(/^@+/, ""), catatan = t(d.catatan);
  if (produk.length < 3 || produk.length > 200) return json({ ralat: "Tulis barang yang anda cari (3–200 aksara)." }, 400);
  if (!CARA.includes(cara)) return json({ ralat: "Pilih cara nak terima hasil research." }, 400);
  if (!PLATFORM.includes(platform)) return json({ ralat: "Pilih platform media sosial." }, 400);
  if (username.length < 2 || username.length > 60) return json({ ralat: "Tulis username atau nama profil anda." }, 400);
  if (catatan.length > 300) return json({ ralat: "Catatan terlalu panjang (maksimum 300 aksara)." }, 400);

  await sediaJadual(env.DB);
  const ip = await hash((request.headers.get("cf-connecting-ip") || "tiada") + "|puasaraya");
  const sejamLalu = new Date(Date.now() - 3600e3).toISOString();
  const { n } = await env.DB.prepare("SELECT COUNT(*) AS n FROM permintaan WHERE ip = ? AND dibuat > ?").bind(ip, sejamLalu).first();
  if (n >= HAD_SEJAM) return json({ ralat: "Banyak sangat permintaan dalam masa singkat. Cuba lagi sejam lagi ya." }, 429);

  await env.DB.prepare("INSERT INTO permintaan (dibuat, produk, cara, platform, username, catatan, ip) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(new Date().toISOString(), produk, cara, platform, username, catatan || null, ip).run();
  return json({ ok: true });
}
