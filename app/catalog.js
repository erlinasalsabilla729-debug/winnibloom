"use client";
import { useMemo, useState } from "react";

const rupiah = (n) => "Rp" + Number(n).toLocaleString("id-ID");

export default function Catalog({ products }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");
  const [sort, setSort] = useState("terbaru");

  const cats = ["Semua", ...new Set(products.map((p) => p.category))];

  const shown = useMemo(() => {
    let list = products.filter(
      (p) =>
        (cat === "Semua" || p.category === cat) &&
        (p.name + " " + p.category + " " + (p.description || ""))
          .toLowerCase()
          .includes(q.toLowerCase())
    );
    if (sort === "murah") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "mahal") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, q, cat, sort]);

  return (
    <section className="card" id="katalog">
      <div className="row-between">
        <h2>Katalog</h2>
        <span className="muted">{products.length} produk</span>
      </div>

      <div className="tools">
        <input
          className="search"
          type="search"
          placeholder="Cari buket, flower box, snack..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Urutkan">
          <option value="terbaru">Terbaru</option>
          <option value="murah">Termurah</option>
          <option value="mahal">Termahal</option>
        </select>
      </div>

      <div className="chips">
        {cats.map((c) => (
          <button
            key={c}
            className={"chip" + (c === cat ? " on" : "")}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="muted empty">
          {products.length === 0
            ? "Belum ada produk. Tambahkan produk pertama lewat formulir di bawah."
            : "Tidak ada produk yang cocok. Coba kata kunci lain."}
        </p>
      ) : (
        <ul className="grid">
          {shown.map((p) => (
            <li key={p.id} className="item">
              <div className="photo">
                {p.image_url ? (
                  <img src={p.image_url} alt={p.name} loading="lazy" />
                ) : (
                  <span aria-hidden>✿</span>
                )}
              </div>
              <div className="info">
                <h3>{p.name}</h3>
                <p className="muted small">{p.category}</p>
                {p.description && <p className="desc">{p.description}</p>}
              </div>
              <div className="price">
                <strong>{rupiah(p.price)}</strong>
                <span className="muted small">Tersedia</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
