# Website Portofolio Pribadi — Next.js + Tailwind CSS + Framer Motion + Supabase

Website portofolio modern, 100% mobile-friendly, dilengkapi animasi interaktif ringan (menghormati `prefers-reduced-motion`), Dark/Light Mode tanpa flicker, serta terintegrasi penuh dengan **Supabase** (PostgreSQL Database, Row Level Security, Storage, dan Auth Admin `/admin`).

## Cara Menjalankan Proyek

1. **Masuk ke folder proyek & instal dependensi:**
   ```bash
   npm install
   ```

2. **Siapkan Database & Storage Supabase:**
   - Buka **Supabase Dashboard → SQL Editor**.
   - Salin dan jalankan seluruh isi file [`supabase/schema.sql`](./supabase/schema.sql).
   - Buat akun Admin melalui **Authentication → Users → Add User** (Email & Password).

3. **Konfigurasi Environment Variable:**
   - Salin `.env.local.example` menjadi `.env.local`:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=https://project-id-kamu.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=anon-public-key-kamu
     ```

4. **Ubah Data Profil Pribadi:**
   - Edit file [`src/data/profile.ts`](./src/data/profile.ts) untuk mengganti nama, foto profil, headline/rotating roles, deskripsi tentang saya, daftar skills, dan link kontak.

5. **Jalankan Server Development:**
   ```bash
   npm run dev
   ```
   - Halaman Utama: `http://localhost:3000`
   - Halaman Admin: `http://localhost:3000/admin`
