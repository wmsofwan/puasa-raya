// Tab "Produk" di halaman admin: tambah senarai & produk tanpa ubah produk.js
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (nama) => String(nama).toLowerCase().replace(/&/g, " dan ").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  // Semua kategori hujung: [{ kunci, laluan, nama, atas, statik }]
  const KATEGORI = [];
  (function jalan(senarai, induk, nama, atas) {
    for (const item of senarai) {
      const asal = typeof item === "string" ? { nama: item } : item;
      const kunci = induk ? `${induk}/${slug(asal.nama)}` : slug(asal.nama);
      const laluan = nama ? `${nama} › ${asal.nama}` : asal.nama;
      if (asal.anak) { jalan(asal.anak, kunci, laluan, atas || asal.nama); continue; }
      const e = PRODUK[kunci];
      const statik = !e ? 0 : Array.isArray(e) ? 1 : (e.seksyen || [e]).length;
      KATEGORI.push({ kunci, laluan, nama: asal.nama, atas: atas || asal.nama, statik });
    }
  })(STRUKTUR, "", "", "");

  let data = [], pilihan = localStorage.getItem("ap-kategori") || "";
  const kunciAdmin = () => sessionStorage.getItem("adminKunci") || "";

  async function api(method, body) {
    const r = await fetch("/api/admin-produk", {
      method, headers: { authorization: "Bearer " + kunciAdmin(), ...(body ? { "content-type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { sessionStorage.removeItem("adminKunci"); location.reload(); throw new Error("Sila masuk semula."); }
    if (!r.ok) throw new Error(j.ralat || "Ralat pelayan.");
    return j;
  }

  function paparPilihan() {
    const kumpulan = {};
    for (const k of KATEGORI) (kumpulan[k.atas] ||= []).push(k);
    const bil = (k) => k.statik + data.filter((s) => s.kunci === k.kunci).length;
    $("ap-kategori").innerHTML = `<option value="">— Pilih kategori —</option>` + Object.entries(kumpulan).map(([atas, senarai]) =>
      `<optgroup label="${esc(atas)}">${senarai.map((k) => `<option value="${k.kunci}"${k.kunci === pilihan ? " selected" : ""}>${esc(k.laluan.replace(/^[^›]+›\s*/, ""))}${bil(k) ? ` (${bil(k)} senarai)` : ""}</option>`).join("")}</optgroup>`).join("");
  }

  function paparIsi() {
    const el = $("ap-isi");
    const kat = KATEGORI.find((k) => k.kunci === pilihan);
    if (!kat) { el.innerHTML = `<p class="adm-kosong">Pilih kategori untuk tambah senarai produk.</p>`; return; }
    const milik = data.filter((s) => s.kunci === kat.kunci);
    el.innerHTML = `
      <p class="ap-laluan">${esc(kat.laluan)} · <a href="/#/${kat.kunci}" target="_blank" rel="noopener">Lihat di laman ↗</a></p>
      ${kat.statik ? `<p class="ap-nota">Kategori ini ada ${kat.statik} senarai dalam <code>produk.js</code> (diurus melalui kod). Senarai baru di bawah akan dipaparkan selepasnya.</p>` : ""}
      ${milik.map((s, i) => kadSenarai(s, i, milik.length)).join("")}
      <div id="ap-borang-senarai-tempat"></div>
      <button type="button" class="ap-tambah" data-aksi="senarai-baru">+ Senarai baru</button>`;
  }

  function kadSenarai(s, i, n) {
    return `<article class="ap-senarai" data-sid="${s.id}">
      <div class="ap-kepala">
        <div class="ap-tajuk">
          ${s.label ? `<span class="ap-label">${esc(s.label)}</span>` : ""}
          <h2>${esc(s.tajuk || s.label)}</h2>
          ${s.subtajuk ? `<small>${esc(s.subtajuk)}</small>` : ""}
          ${s.produk.length ? "" : `<span class="ap-draf">Belum dipaparkan (tiada produk)</span>`}
        </div>
        <div class="ap-butang">
          <button type="button" data-aksi="naik-senarai" ${i === 0 ? "disabled" : ""} aria-label="Alih ke atas">↑</button>
          <button type="button" data-aksi="turun-senarai" ${i === n - 1 ? "disabled" : ""} aria-label="Alih ke bawah">↓</button>
          <button type="button" data-aksi="sunting-senarai">Sunting</button>
          <button type="button" class="padam" data-aksi="padam-senarai">Padam</button>
        </div>
      </div>
      ${s.kriteria.length ? `<ul class="ap-kriteria">${s.kriteria.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
      <div class="ap-produk">${s.produk.map((p, j) => `
        <div class="ap-p" data-pid="${p.id}">
          <img src="/api/gambar/${p.gambar}" alt="" loading="lazy">
          <div class="ap-p-teks"><b>${esc(p.nama)}</b>${p.ulasan ? `<small>${esc(p.ulasan)}</small>` : ""}<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.link)}</a></div>
          <div class="ap-butang">
            <button type="button" data-aksi="naik-produk" ${j === 0 ? "disabled" : ""} aria-label="Alih ke atas">↑</button>
            <button type="button" data-aksi="turun-produk" ${j === s.produk.length - 1 ? "disabled" : ""} aria-label="Alih ke bawah">↓</button>
            <button type="button" data-aksi="sunting-produk">Sunting</button>
            <button type="button" class="padam" data-aksi="padam-produk">Padam</button>
          </div>
        </div>`).join("")}</div>
      <div class="ap-borang-produk-tempat"></div>
      <button type="button" class="ap-tambah kecil" data-aksi="produk-baru">+ Tambah produk</button>
    </article>`;
  }

  // ---------- Borang senarai ----------
  function borangSenarai(s) {
    return `<form class="borang ap-borang" data-borang="senarai" ${s ? `data-id="${s.id}"` : ""}>
      <h3>${s ? "Sunting senarai" : "Senarai baru"}</h3>
      <div class="medan"><label>Tajuk senarai</label><input name="tajuk" maxlength="160" value="${esc(s ? s.tajuk : "")}" placeholder="cth. 6 Pilihan Terbaik Baju Melayu Cekak Musang Bawah RM100" required></div>
      <div class="medan"><label>Subtajuk <span class="pilihan-teks">(pilihan)</span></label><input name="subtajuk" maxlength="160" value="${esc(s ? s.subtajuk : "")}" placeholder="cth. Kemas. Segak. Mendunia."></div>
      <div class="ap-dua">
        <div class="medan"><label>Label pendek <span class="pilihan-teks">(bila ada beberapa senarai)</span></label><input name="label" maxlength="60" value="${esc(s ? s.label : "")}" placeholder="cth. Cekak RM100"></div>
        <div class="medan"><label>Lencana <span class="pilihan-teks">(maks 8 huruf)</span></label><input name="lencana" maxlength="8" value="${esc(s ? s.lencana : "")}" placeholder="cth. Cekak"></div>
      </div>
      <div class="medan"><label>Kriteria pilihan <span class="pilihan-teks">(satu baris satu kriteria)</span></label><textarea name="kriteria" rows="3" placeholder="cth. Product rating 4.9 ⭐ dan ke atas">${esc(s ? s.kriteria.join("\n") : "")}</textarea></div>
      <p class="ralat" hidden></p>
      <div class="ap-aksi"><button type="submit" class="butang">Simpan senarai</button><button type="button" class="batal" data-aksi="batal">Batal</button></div>
    </form>`;
  }

  // ---------- Borang produk (dengan pemotong gambar) ----------
  function borangProduk(p) {
    return `<form class="borang ap-borang" data-borang="produk" ${p ? `data-id="${p.id}"` : ""}>
      <h3>${p ? "Sunting produk" : "Tambah produk"}</h3>
      <div class="medan"><label>Gambar produk</label>
        <div class="ap-gambar">
          <canvas class="ap-kanvas" width="800" height="800"></canvas>
          <div class="ap-gambar-kawal">
            <label class="ap-fail">Pilih gambar<input type="file" accept="image/*" name="fail"></label>
            <small>Seret gambar untuk alih. Besarkan untuk potong harga atau tulisan di tepi.</small>
            <label class="ap-zum">Besarkan <input type="range" name="zum" min="1" max="4" step="0.01" value="1"></label>
            <button type="button" class="batal" data-aksi="set-semula">Set semula</button>
          </div>
        </div>
      </div>
      <div class="medan"><label>Nama produk</label><input name="nama" maxlength="200" value="${esc(p ? p.nama : "")}" required></div>
      <div class="medan"><label>Sorotan <span class="pilihan-teks">(kenapa saya pilih)</span></label><textarea name="ulasan" rows="2" maxlength="300" placeholder="cth. Kain tak panas, sesuai untuk solat sunat raya">${esc(p ? p.ulasan : "")}</textarea></div>
      <div class="medan"><label>Link affiliate Shopee</label><input name="link" maxlength="400" inputmode="url" value="${esc(p ? p.link : "")}" placeholder="https://s.shopee.com.my/..." required></div>
      <p class="ap-nota kecil">Pastikan tiada harga dalam gambar. Gambar disimpan sebagai 800×800 berlatar putih.</p>
      <p class="ralat" hidden></p>
      <div class="ap-aksi"><button type="submit" class="butang">${p ? "Simpan perubahan" : "Tambah produk"}</button><button type="button" class="batal" data-aksi="batal">Batal</button></div>
    </form>`;
  }

  // Pemotong: gambar dilukis pada petak putih; seret untuk alih, slaid untuk besarkan
  function sediaPemotong(f, srcAsal) {
    const kanvas = f.querySelector(".ap-kanvas"), ctx = kanvas.getContext("2d");
    const st = { img: null, zum: 1, ox: 0, oy: 0, ubah: false };
    f._pemotong = st;
    const lukis = () => {
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 800, 800);
      if (!st.img) {
        ctx.fillStyle = "#9a9a9a"; ctx.font = "500 34px Poppins, sans-serif"; ctx.textAlign = "center";
        ctx.fillText("Pilih atau tampal gambar", 400, 410); return;
      }
      const w = st.img.naturalWidth, h = st.img.naturalHeight;
      const s = Math.min(800 / w, 800 / h) * st.zum;
      ctx.drawImage(st.img, 400 - (w * s) / 2 + st.ox, 400 - (h * s) / 2 + st.oy, w * s, h * s);
    };
    const muat = (src, ubah) => { const i = new Image(); i.onload = () => { st.img = i; st.zum = 1; st.ox = st.oy = 0; st.ubah = ubah; f.zum.value = 1; lukis(); }; i.src = src; };
    f.fail.addEventListener("change", () => { const x = f.fail.files[0]; if (x) muat(URL.createObjectURL(x), true); });
    f.zum.addEventListener("input", () => { st.zum = +f.zum.value; st.ubah = !!st.img; lukis(); });
    let seret = null;
    kanvas.addEventListener("pointerdown", (e) => { if (!st.img) return; seret = { x: e.clientX, y: e.clientY }; kanvas.setPointerCapture(e.pointerId); });
    kanvas.addEventListener("pointermove", (e) => {
      if (!seret) return;
      const k = 800 / kanvas.getBoundingClientRect().width;
      st.ox += (e.clientX - seret.x) * k; st.oy += (e.clientY - seret.y) * k; st.ubah = true;
      seret = { x: e.clientX, y: e.clientY }; lukis();
    });
    kanvas.addEventListener("pointerup", () => { seret = null; });
    f.addEventListener("paste", (e) => {
      const x = [...(e.clipboardData || {}).items || []].find((i) => i.type.startsWith("image/"));
      if (x) { e.preventDefault(); muat(URL.createObjectURL(x.getAsFile()), true); }
    });
    f._setSemula = () => { if (st.img) { st.zum = 1; st.ox = st.oy = 0; f.zum.value = 1; st.ubah = true; lukis(); } };
    f._hasil = () => (st.img && st.ubah ? kanvas.toDataURL("image/jpeg", 0.88) : "");
    if (srcAsal) muat(srcAsal, false); else lukis();
  }

  // ---------- Gambar pratonton pautan kongsi ----------
  async function janaOg(sid) {
    try {
      const s = data.find((x) => x.id === sid);
      if (!s || !s.produk.length || !window.OgLukis) return;
      const kat = KATEGORI.find((k) => k.kunci === s.kunci);
      await OgLukis.sedia();
      const k = document.createElement("canvas");
      await OgLukis.lukis(k, { label: kat ? kat.nama : "", tajuk: s.tajuk || s.label, sub: s.subtajuk, gambar: s.produk.slice(0, 4).map((p) => `/api/gambar/${p.gambar}`) });
      await api("POST", { jenis: "og", senarai_id: sid, gambar: k.toDataURL("image/jpeg", 0.86) });
    } catch (e) { console.warn("Gambar pratonton tidak dapat dijana:", e); }
  }

  async function muat() {
    $("ap-isi").innerHTML = `<p class="adm-kosong">Memuatkan…</p>`;
    try { data = (await api("GET")).senarai; paparPilihan(); paparIsi(); }
    catch (e) { $("ap-isi").innerHTML = `<p class="ralat">${esc(e.message)}</p>`; }
  }
  const tutupBorang = () => document.querySelectorAll(".ap-borang").forEach((f) => f.remove());

  function sediaAcara() {
    $("ap-kategori").addEventListener("change", (e) => { pilihan = e.target.value; localStorage.setItem("ap-kategori", pilihan); paparIsi(); });
    $("ap-isi").addEventListener("click", async (e) => {
      const b = e.target.closest("[data-aksi]"); if (!b) return;
      const aksi = b.dataset.aksi, kad = b.closest(".ap-senarai"), sid = kad ? +kad.dataset.sid : 0;
      const s = data.find((x) => x.id === sid);
      const baris = b.closest(".ap-p"), pid = baris ? +baris.dataset.pid : 0;
      const p = s && pid ? s.produk.find((x) => x.id === pid) : null;
      try {
        if (aksi === "batal") { b.closest(".ap-borang").remove(); return; }
        if (aksi === "set-semula") { b.closest(".ap-borang")._setSemula(); return; }
        if (aksi === "senarai-baru") { tutupBorang(); $("ap-borang-senarai-tempat").innerHTML = borangSenarai(null); $("ap-borang-senarai-tempat").querySelector("input").focus(); return; }
        if (aksi === "sunting-senarai") { tutupBorang(); kad.querySelector(".ap-kepala").insertAdjacentHTML("afterend", borangSenarai(s)); return; }
        if (aksi === "produk-baru" || aksi === "sunting-produk") {
          tutupBorang();
          const tempat = aksi === "produk-baru" ? kad.querySelector(".ap-borang-produk-tempat") : null;
          const html = borangProduk(p);
          if (tempat) tempat.innerHTML = html; else baris.insertAdjacentHTML("afterend", html);
          const f = kad.querySelector(".ap-borang");
          sediaPemotong(f, p ? `/api/gambar/${p.gambar}` : "");
          f.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (aksi === "padam-senarai") {
          if (!confirm(`Padam senarai "${s.tajuk || s.label}" berserta ${s.produk.length} produk?`)) return;
          await api("DELETE", { jenis: "senarai", id: sid });
        } else if (aksi === "padam-produk") {
          if (!confirm(`Padam produk "${p.nama}"?`)) return;
          await api("DELETE", { jenis: "produk", id: pid });
        } else if (aksi === "naik-senarai" || aksi === "turun-senarai") {
          await api("PATCH", { jenis: "senarai", id: sid, arah: aksi === "naik-senarai" ? -1 : 1 });
        } else if (aksi === "naik-produk" || aksi === "turun-produk") {
          await api("PATCH", { jenis: "produk", id: pid, arah: aksi === "naik-produk" ? -1 : 1 });
        } else return;
        await muat();
        if (aksi.endsWith("produk")) janaOg(sid);
      } catch (err) { alert(err.message); }
    });
    $("ap-isi").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target, ralat = f.querySelector(".ralat"), btn = f.querySelector("button[type=submit]");
      const salah = (m) => { ralat.textContent = m; ralat.hidden = false; };
      ralat.hidden = true;
      const id = f.dataset.id ? +f.dataset.id : 0;
      btn.disabled = true;
      try {
        let sid = 0;
        if (f.dataset.borang === "senarai") {
          const d = { jenis: "senarai", tajuk: f.tajuk.value, subtajuk: f.subtajuk.value, label: f.label.value, lencana: f.lencana.value, kriteria: f.kriteria.value };
          if (id) { await api("PATCH", { ...d, id }); sid = id; } else await api("POST", { ...d, kunci: pilihan });
        } else {
          sid = +f.closest(".ap-senarai").dataset.sid;
          const gambar = f._hasil();
          if (!id && !gambar) { btn.disabled = false; return salah("Pilih gambar produk."); }
          const d = { jenis: "produk", nama: f.nama.value, ulasan: f.ulasan.value, link: f.link.value.trim(), ...(gambar ? { gambar } : {}) };
          if (id) await api("PATCH", { ...d, id }); else await api("POST", { ...d, senarai_id: sid });
        }
        await muat();
        if (sid) janaOg(sid);
      } catch (err) { salah(err.message); btn.disabled = false; }
    });
  }

  let sudah = false;
  window.AdminProduk = { buka() { if (!sudah) { sudah = true; sediaAcara(); } muat(); } };
})();
