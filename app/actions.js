"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { query } from "@/lib/db";

export async function addProduct(formData) {
  const pass = String(formData.get("password") || "");
  if (!process.env.ADMIN_PASSWORD || pass !== process.env.ADMIN_PASSWORD) {
    redirect("/?pesan=salah#tambah");
  }
  const name = String(formData.get("name") || "").trim();
  const price = parseInt(formData.get("price"), 10);
  const category = String(formData.get("category") || "").trim() || "Umum";
  const description = String(formData.get("description") || "").trim();
  const image = String(formData.get("image_url") || "").trim();

  if (!name || !Number.isFinite(price) || price < 0) return;

  await query(
    "INSERT INTO products (name, price, category, description, image_url) VALUES ($1,$2,$3,$4,$5)",
    [name, price, category, description || null, image || null]
  );
  revalidatePath("/");
  redirect("/?pesan=ok#tambah");
}

export async function addCustomOrder(formData) {
  const nama = String(formData.get("nama") || "").trim();
  const tema = String(formData.get("tema") || "").trim();
  const warna = String(formData.get("warna") || "").trim();
  const budget = parseInt(formData.get("budget"), 10);
  const catatan = String(formData.get("catatan") || "").trim();

  if (!nama || !tema) redirect("/?pesan=custom-gagal#pesan-custom");

  const { rows } = await query(
    "INSERT INTO custom_orders (nama, tema, warna, budget, catatan) VALUES ($1,$2,$3,$4,$5) RETURNING id",
    [nama, tema, warna || null, Number.isFinite(budget) ? budget : null, catatan || null]
  );

  const wa = (process.env.WHATSAPP_NUMBER || "").replace(/\D/g, "");
  if (!wa) redirect("/?pesan=custom-ok#pesan-custom");

  const teks = [
    "Halo Winnibloom, saya mau pesan buket custom (Pesanan #" + rows[0].id + ").",
    "Nama: " + nama,
    "Tema: " + tema,
    warna && "Warna: " + warna,
    Number.isFinite(budget) && "Budget: Rp" + budget.toLocaleString("id-ID"),
    catatan && "Catatan: " + catatan,
  ].filter(Boolean).join("\n");

  redirect("https://wa.me/" + wa + "?text=" + encodeURIComponent(teks));
}
