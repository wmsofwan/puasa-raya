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

  function masuk() { $("masuk").hidden = true; $("panel").hidden = false; $("keluar").hidden = false; muat(); }
  function keluar() {
    kunci = ""; sessionStorage.removeItem("adminKunci");
    $("masuk").hidden = false; $("panel").hidden = true; $("keluar").hidden = true; $("ringkas").textContent = "Admin";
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
