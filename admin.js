(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PF = { instagram: "Instagram", threads: "Threads", facebook: "Facebook" };
  const profil = (pf, u) => {
    const n = encodeURIComponent(u.replace(/^@+/, ""));
    if (pf === "instagram" && /^[\w.]+$/.test(u.replace(/^@+/, ""))) return `https://www.instagram.com/${n}/`;
    if (pf === "threads" && /^[\w.]+$/.test(u.replace(/^@+/, ""))) return `https://www.threads.com/@${n}`;
    return "";
  };
  let kunci = sessionStorage.getItem("adminKunci") || "";
  let data = [];

  async function api(method, body) {
    const r = await fetch("/api/admin", {
      method, headers: { authorization: "Bearer " + kunci, ...(body ? { "content-type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { keluar(); throw new Error(j.ralat || "Kata laluan salah."); }
    if (!r.ok) throw new Error(j.ralat || "Ralat pelayan.");
    return j;
  }

  function masa(iso) {
    return new Date(iso).toLocaleString("ms-MY", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  function papar() {
    const t = document.querySelector("input[name=tapis]:checked").value;
    const s = data.filter((x) => t === "semua" || x.status === t);
    const baru = data.filter((x) => x.status === "baru").length;
    $("ringkas").textContent = `${baru} baru · ${data.length} semua`;
    $("senarai").innerHTML = s.length ? s.map((x) => {
      const link = profil(x.platform, x.username);
      const nama = (x.platform === "facebook" ? "" : "@") + x.username;
      return `<article class="adm-kad${x.status === "siap" ? " siap" : ""}">
        <h2>${esc(x.produk)}</h2>
        <div class="adm-meta"><span class="cara">${x.cara === "dm" ? "DM" : "Tag di post"}</span><span>${PF[x.platform] || esc(x.platform)}</span></div>
        <div class="adm-user">${link ? `<a href="${link}" target="_blank" rel="noopener">${esc(nama)}</a>` : esc(nama)}</div>
        ${x.catatan ? `<div class="adm-catatan">${esc(x.catatan)}</div>` : ""}
        <div class="adm-masa">${masa(x.dibuat)}</div>
        <div class="adm-aksi">
          <button type="button" class="utama" data-id="${x.id}" data-status="${x.status === "siap" ? "baru" : "siap"}">${x.status === "siap" ? "Tanda belum siap" : "Tanda siap"}</button>
          <button type="button" class="padam" data-padam="${x.id}">Padam</button>
        </div>
      </article>`;
    }).join("") : `<p class="adm-kosong">${t === "baru" ? "Tiada permintaan baru." : "Tiada permintaan."}</p>`;
  }

  async function muat() {
    $("senarai").innerHTML = `<p class="adm-kosong">Memuatkan…</p>`;
    try { data = (await api("GET")).senarai; papar(); }
    catch (e) { $("senarai").innerHTML = `<p class="ralat">${esc(e.message)}</p>`; }
  }

  // ---------- Statistik ----------
  const NAMA_HALAMAN = (k) => k === "utama" ? "Halaman utama" : k === "request" ? "Borang permintaan"
    : k.split("/").map((x) => x.replace(/-dan-/g, " & ").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())).join(" › ");
  async function muatStat() {
    const el = $("stat");
    el.innerHTML = `<p class="adm-kosong">Memuatkan…</p>`;
    try {
      const r = await fetch("/api/admin?jenis=statistik", { headers: { authorization: "Bearer " + kunci } });
      const d = await r.json();
      if (r.status === 401) { keluar(); throw new Error(d.ralat); }
      if (!r.ok) throw new Error(d.ralat || "Ralat pelayan.");
      const s = d.ringkas;
      const maks = Math.max(1, ...d.harian.map((x) => x.lawat));
      const hariLabel = (t) => new Date(t + "T00:00:00Z").toLocaleDateString("ms-MY", { day: "numeric", month: "short", timeZone: "UTC" });
      el.innerHTML = `
        <div class="stat-grid">
          <div class="stat-kad"><b>${s.lawatHariIni}</b><span>Lawatan hari ini</span></div>
          <div class="stat-kad"><b>${s.lawat7}</b><span>Lawatan 7 hari</span></div>
          <div class="stat-kad"><b>${s.lawat30}</b><span>Lawatan 30 hari</span></div>
          <div class="stat-kad hijau"><b>${s.klik7}</b><span>Klik produk 7 hari</span></div>
        </div>
        ${d.harian.length ? `<div class="stat-blok"><h2>14 hari terakhir</h2><div class="carta">${d.harian.map((x) => `
          <div class="carta-bar" title="${hariLabel(x.tarikh)}: ${x.lawat} lawatan, ${x.klik} klik">
            <span class="nilai">${x.lawat}</span><i style="height:${Math.max(4, (x.lawat / maks) * 100)}%"></i><small>${hariLabel(x.tarikh)}</small>
          </div>`).join("")}</div></div>` : ""}
        <div class="stat-blok"><h2>Halaman paling dilawati (30 hari)</h2>
          ${d.halaman.length ? `<ol class="stat-senarai">${d.halaman.map((x) => `<li><span>${esc(NAMA_HALAMAN(x.kunci))}</span><b>${x.n}</b></li>`).join("")}</ol>` : `<p class="adm-kosong">Belum ada data.</p>`}</div>
        <div class="stat-blok"><h2>Produk paling banyak diklik (sepanjang masa)</h2>
          ${d.produk.length ? `<ol class="stat-senarai">${d.produk.map((x) => `<li><span>${esc(x.nama)}<small>${esc(NAMA_HALAMAN(x.kunci))}</small></span><b>${x.bilangan}</b></li>`).join("")}</ol>` : `<p class="adm-kosong">Belum ada klik.</p>`}</div>
        <div class="stat-blok"><h2>Apa yang orang cari (30 hari)</h2>
          ${d.carian && d.carian.length ? `<ol class="stat-senarai">${d.carian.map((x) => `<li><span>${esc(x.q)}${x.hasil ? "" : `<small>tiada hasil</small>`}</span><b>${x.n}</b></li>`).join("")}</ol>` : `<p class="adm-kosong">Belum ada carian.</p>`}</div>
        <div class="stat-blok"><h2>Dicari tapi tiada hasil (30 hari)</h2>
          ${d.carianTiada && d.carianTiada.length ? `<ol class="stat-senarai">${d.carianTiada.map((x) => `<li><span>${esc(x.q)}</span><b>${x.n}</b></li>`).join("")}</ol><p class="stat-nota">Idea produk seterusnya: barang yang orang cari tetapi belum ada di laman.</p>` : `<p class="adm-kosong">Tiada.</p>`}</div>
        <p class="stat-nota">Statistik dikira sendiri oleh laman ini tanpa sebarang data peribadi. Satu lawatan = satu kali halaman dibuka.</p>`;
    } catch (e) { el.innerHTML = `<p class="ralat">${esc(e.message)}</p>`; }
  }
  $("tab").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $("tab").querySelectorAll("button").forEach((x) => x.classList.toggle("aktif", x === b));
    for (const t of ["panel", "stat", "produk"]) $(t).hidden = b.dataset.tab !== t;
    if (b.dataset.tab === "stat") muatStat();
    if (b.dataset.tab === "produk") window.AdminProduk.buka();
  });

  function masuk() { $("masuk").hidden = true; $("tab").hidden = false; $("panel").hidden = false; $("stat").hidden = true; $("produk").hidden = true; $("keluar").hidden = false;
    $("tab").querySelectorAll("button").forEach((x, i) => x.classList.toggle("aktif", i === 0)); muat(); }
  function keluar() {
    kunci = ""; sessionStorage.removeItem("adminKunci");
    $("masuk").hidden = false; $("panel").hidden = true; $("tab").hidden = true; $("stat").hidden = true; $("produk").hidden = true; $("keluar").hidden = true; $("ringkas").textContent = "Admin";
  }

  $("masuk").addEventListener("submit", async (e) => {
    e.preventDefault();
    kunci = $("kunci").value; $("ralat-masuk").hidden = true;
    try { data = (await api("GET")).senarai; sessionStorage.setItem("adminKunci", kunci); $("kunci").value = ""; masuk(); }
    catch (err) { $("ralat-masuk").textContent = err.message; $("ralat-masuk").hidden = false; }
  });
  $("keluar").addEventListener("click", keluar);
  $("muat").addEventListener("click", muat);
  $("tapis").addEventListener("change", papar);
  $("senarai").addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    try {
      if (b.dataset.status) {
        await api("PATCH", { id: +b.dataset.id, status: b.dataset.status });
        data.find((x) => x.id === +b.dataset.id).status = b.dataset.status;
      } else if (b.dataset.padam) {
        if (!confirm("Padam permintaan ini?")) return;
        await api("DELETE", { id: +b.dataset.padam });
        data = data.filter((x) => x.id !== +b.dataset.padam);
      }
      papar();
    } catch (err) { alert(err.message); }
  });

  if (kunci) masuk();
})();
