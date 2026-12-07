import { sediaJadual } from "../../_jadual.js";

// Gambar produk / pratonton yang dimuat naik melalui halaman admin
export async function onRequestGet({ params, env }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || !env.DB) return new Response("Tidak dijumpai", { status: 404 });
  await sediaJadual(env.DB);
  const r = await env.DB.prepare("SELECT data FROM gambar WHERE id = ?").bind(id).first();
  if (!r) return new Response("Tidak dijumpai", { status: 404 });
  const d = r.data;
  const bait = d instanceof ArrayBuffer ? new Uint8Array(d) : ArrayBuffer.isView(d) ? d : new Uint8Array(d);
  const jenis = bait[0] === 0x89 ? "image/png" : "image/jpeg";
  return new Response(bait, { headers: { "content-type": jenis, "cache-control": "public, max-age=31536000, immutable" } });
}
