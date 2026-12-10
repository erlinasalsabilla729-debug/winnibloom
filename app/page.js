import { query } from "@/lib/db";
import { addProduct, addCustomOrder } from "./actions";
import Catalog from "./catalog";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }) {
  const { pesan } = await searchParams;
  let products = [];
  let dbError = false;
  try {
    const { rows } = await query("SELECT * FROM products ORDER BY created_at DESC, id DESC");
    products = rows;
  } catch (e) {
    dbError = true;
  }

  return (
    <>
      <header className="topbar">
        <a href="#" className="brand">Winnibloom</a>
        <nav>
          <a href="#katalog">Katalog</a>
          <a href="#pesan-custom">Custom</a>
          <a href="#tambah">Admin</a>
        </nav>
      </header>

      <main className="wrap">
        <section className="hero">
          <div className="flowers" aria-hidden>
            <span>✿</span><span className="big">❀</span><span>✿</span>
          </div>
          <h1>Winnibloom</h1>
          <p className="muted">Bouquet by Winnibloom · artificial flowers</p>
        </section>

        <div className="duo">
          <section className="card">
            <h2>Info Toko</h2>
            <p>Buka: Senin-Sabtu, 08.00-20.00 (Minggu libur)</p>
            <p>
              Order atau tanya-tanya lewat{" "}
              <a className="link" href="https://instagram.com" target="_blank" rel="noreferrer">
                DM Instagram
              </a>
            </p>
          </section>

          <section className="card custom" id="custom">
            <h2>Mau bouquet custom?</h2>
            <p>Ceritakan tema, warna, dan budgetmu. Tim kami siapkan penawarannya.</p>
            <a className="btn" href="#pesan-custom">Pesan custom</a>
          </section>
        </div>

        {dbError && (
          <p className="alert">
            Database belum terhubung. Cek environment variable DATABASE_URL di Vercel.
          </p>
        )}

        <Catalog products={products} />

        <section className="card" id="pesan-custom">
          <h2>Pesan bouquet custom</h2>
          <p className="muted">Isi formulir ini. Pesananmu tercatat, lalu WhatsApp terbuka dengan pesan yang sudah terisi. Tinggal tekan kirim.</p>
          {pesan === "custom-ok" && <p className="ok">Pesanan custom tercatat. Kami segera memprosesnya.</p>}
          {pesan === "custom-gagal" && <p className="alert">Nama dan tema wajib diisi.</p>}
          <form action={addCustomOrder} className="form">
            <label>Nama
              <input name="nama" required placeholder="Nama kamu" />
            </label>
            <label>Tema
              <input name="tema" required placeholder="Contoh: wisuda, ulang tahun" />
            </label>
            <label>Warna
              <input name="warna" placeholder="Contoh: pink dan putih" />
            </label>
            <label>Budget (Rp)
              <input name="budget" type="number" min="0" placeholder="100000" />
            </label>
            <label className="full">Catatan
              <textarea name="catatan" rows="3" placeholder="Ceritakan ide buketmu" />
            </label>
            <button className="btn" type="submit">Kirim lewat WhatsApp</button>
          </form>
        </section>

        <section className="card" id="tambah">
          <h2>Area admin</h2>
          <p className="muted">Khusus pemilik toko. Masukkan password admin untuk menambah produk.</p>
          {pesan === "salah" && <p className="alert">Password admin salah. Produk belum disimpan.</p>}
          {pesan === "ok" && <p className="ok">Produk berhasil disimpan.</p>}
          <form action={addProduct} className="form">
            <label>Nama produk
              <input name="name" required placeholder="Contoh: Buket Mawar Mini" />
            </label>
            <label>Harga (Rp)
              <input name="price" type="number" min="0" required placeholder="50000" />
            </label>
            <label>Kategori
              <input name="category" defaultValue="Umum" />
            </label>
            <label>Link foto (opsional)
             <input name="image_url" type="text" placeholder="/produk/biasa-lily-besar.jpeg" />
            </label>
            <label>Password admin
              <input name="password" type="password" required autoComplete="off" />
            </label>
            <label className="full">Deskripsi
              <textarea name="description" rows="3" placeholder="Keterangan singkat produk" />
            </label>
            <button className="btn" type="submit">Simpan produk</button>
          </form>
        </section>
      </main>

      <footer className="foot">
        <p><strong>Erlina Salsabilla</strong> · NIM 241011701312</p>
        <p className="muted">Dibuat untuk tugas kuliah Cloud Computing</p>
      </footer>
    </>
  );
}
