import { sediaJadual, json, bacaKatalog } from "../_jadual.js";

// Produk yang ditambah melalui halaman admin (hanya senarai yang sudah ada produk)
export async function onRequestGet({ env }) {
  if (!env.DB) return json({ senarai: {} });
  await sediaJadual(env.DB);
  return json({ senarai: await bacaKatalog(env.DB) }, 200, "public, max-age=30");
}
