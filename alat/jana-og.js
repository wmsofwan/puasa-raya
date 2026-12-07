// Jana gambar pratonton pautan kongsi untuk setiap senarai dalam produk.js.
// Jalankan dari folder laman (perlu Node + Playwright):
//   python3 -m http.server 8765 &   (dalam folder laman)
//   node alat/jana-og.js
// Hasil: gambar/og/*.jpg dan gambar/og/senarai.json
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
(async () => {
  const akar = path.join(__dirname, "..");
  const asas = process.argv[2] || "http://127.0.0.1:8765";
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto(`${asas}/alat/jana-og.html`);
  const hasil = await p.evaluate(() => window.jana());
  await b.close();
  const folder = path.join(akar, "gambar/og");
  fs.mkdirSync(folder, { recursive: true });
  for (const f of fs.readdirSync(folder)) if (f.endsWith(".jpg")) fs.unlinkSync(path.join(folder, f));
  const peta = {};
  for (const s of hasil) {
    const nama = `${s.kunci.replace(/\//g, "--")}${s.bil > 1 ? `-${s.i + 1}` : ""}.jpg`;
    fs.writeFileSync(path.join(folder, nama), Buffer.from(s.data.split(",")[1], "base64"));
    (peta[s.kunci] ||= { bil: s.bil, senarai: [] }).senarai[s.i] = { tajuk: s.tajuk, sub: s.sub, gambar: `/gambar/og/${nama}` };
  }
  fs.writeFileSync(path.join(folder, "senarai.json"), JSON.stringify(peta, null, 1));
  console.log(`${hasil.length} gambar pratonton dijana.`);
})();
