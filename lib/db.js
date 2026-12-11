import { Pool } from "pg";

const url =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.WINNIBLOOM_DB_DATABASE_URL ||
  process.env.WINNIBLOOM_DB_POSTGRES_URL;

const pool = globalThis._pool || new Pool({
  connectionString: url,
ssl: /sslmode=require|neon\.tech|supabase/.test(url || "") ? { rejectUnauthorized: false } : false,
  max: 3,
});
globalThis._pool = pool;

let ready;
export function ensureTable() {
  ready ||= pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      category TEXT NOT NULL DEFAULT 'Umum',
      description TEXT,
      image_url TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS custom_orders (
      id SERIAL PRIMARY KEY,
      nama TEXT NOT NULL,
      tema TEXT NOT NULL,
      warna TEXT,
      budget INTEGER,
      catatan TEXT,
      status TEXT NOT NULL DEFAULT 'baru',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    ALTER TABLE custom_orders DROP COLUMN IF EXISTS kontak`);
  return ready;
}

export async function query(text, params) {
  await ensureTable();
  return pool.query(text, params);
}
