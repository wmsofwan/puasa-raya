import { sediaJadual, json, hariIni } from "../_jadual.js";

// Waktu imsak & maghrib ikut zon JAKIM. Data sebulan disimpan dalam D1 supaya
// sumber luar hanya dihubungi sekali sebulan bagi setiap zon.
const BULAN = { jan: "01", feb: "02", mar: "03", apr: "04", may: "05", mei: "05", jun: "06", jul: "07", aug: "08", ogo: "08", sep: "09", oct: "10", okt: "10", nov: "11", dec: "12", dis: "12" };
const hhmm = (s) => { const m = String(s || "").match(/(\d{1,2}):(\d{2})/); return m ? `${m[1].padStart(2, "0")}:${m[2]}` : ""; };
const dariUnix = (t) => new Date((Number(t) + 8 * 3600) * 1000).toISOString().slice(11, 16);
const tolakMinit = (h, n) => { const [a, b] = h.split(":").map(Number); const m = (a * 60 + b - n + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };

// e-Solat JAKIM: { prayerTime: [{ date: "01-Dec-2026", imsak: "05:51:00", fajr, maghrib, isha, ... }] }
export function hurai_jakim(j) {
  const out = [];
  for (const x of (j && j.prayerTime) || []) {
    const m = String(x.date || "").match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/);
    if (!m || !BULAN[m[2].toLowerCase()]) continue;
    const subuh = hhmm(x.fajr), maghrib = hhmm(x.maghrib);
    if (!subuh || !maghrib) continue;
    out.push({ tarikh: `${m[3]}-${BULAN[m[2].toLowerCase()]}-${m[1].padStart(2, "0")}`, imsak: hhmm(x.imsak) || tolakMinit(subuh, 10), subuh, maghrib, isyak: hhmm(x.isha) });
  }
  return out;
}
// api.waktusolat.app v2: { prayers: [{ day: 1, fajr: <unix>, maghrib: <unix>, isha: <unix> }] }
export function hurai_waktusolat(j, tahun, bulan) {
  const out = [];
  for (const x of (j && j.prayers) || []) {
    const hari = Number(x.day);
    if (!hari) continue;
    const masa = (v) => (typeof v === "number" || /^\d{9,}$/.test(String(v)) ? dariUnix(v) : hhmm(v));
    const subuh = masa(x.fajr), maghrib = masa(x.maghrib);
    if (!subuh || !maghrib) continue;
    out.push({ tarikh: `${tahun}-${bulan}-${String(hari).padStart(2, "0")}`, imsak: x.imsak ? masa(x.imsak) : tolakMinit(subuh, 10), subuh, maghrib, isyak: masa(x.isha) });
  }
  return out;
}

async function ambil(zon, tahun, bulan) {
  const kepala = { "user-agent": "Mozilla/5.0 (compatible; PuasaRaya/1.0)", accept: "application/json" };
  try {
    const r = await fetch(`https://www.e-solat.gov.my/index.php?r=esolatApi/TakwimSolat&period=month&zone=${zon}`, { headers: kepala });
    if (r.ok) {
      const d = hurai_jakim(await r.json()).filter((x) => x.tarikh.startsWith(`${tahun}-${bulan}`));
      if (d.length >= 28) return d;
    }
  } catch (e) {}
  try {
    const r = await fetch(`https://api.waktusolat.app/v2/solat/${zon}?year=${tahun}&month=${Number(bulan)}`, { headers: kepala });
    if (r.ok) {
      const d = hurai_waktusolat(await r.json(), tahun, bulan);
      if (d.length >= 28) return d;
    }
  } catch (e) {}
  return null;
}

export async function onRequestGet({ request, env }) {
  const zon = (new URL(request.url).searchParams.get("zon") || "").toUpperCase();
  if (!/^[A-Z]{3}\d{2}$/.test(zon)) return json({ ralat: "Zon tidak sah." }, 400);
  const kini = hariIni(), esok = hariIni(1);
  const bulanDiperlukan = [...new Set([kini.slice(0, 7), esok.slice(0, 7)])];
  const hari = [];
  if (env.DB) await sediaJadual(env.DB);
  for (const b of bulanDiperlukan) {
    let data = null;
    if (env.DB) {
      const r = await env.DB.prepare("SELECT data FROM waktu WHERE zon = ? AND bulan = ?").bind(zon, b).first();
      if (r) try { data = JSON.parse(r.data); } catch (e) {}
    }
    if (!data) {
      data = await ambil(zon, b.slice(0, 4), b.slice(5, 7));
      if (data && env.DB) await env.DB.prepare("INSERT OR REPLACE INTO waktu (zon, bulan, data, dikemas) VALUES (?, ?, ?, ?)").bind(zon, b, JSON.stringify(data), new Date().toISOString()).run();
    }
    if (data) hari.push(...data.filter((x) => x.tarikh === kini || x.tarikh === esok));
  }
  if (!hari.some((x) => x.tarikh === kini)) return json({ ralat: "Waktu tidak dapat dimuatkan sekarang." }, 502);
  return json({ zon, hari }, 200, "public, max-age=1800");
}
