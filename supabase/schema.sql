-- ============================================================================
-- SUPABASE PORTFOLIO SCHEMA, ROW LEVEL SECURITY (RLS), & STORAGE BUCKET
-- Jalankan seluruh script ini langsung di Supabase Dashboard -> SQL Editor
-- ============================================================================

create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. TABEL PROJECTS
-- ============================================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null default 'Web App',
  tech_stack text[] not null default '{}',
  image_url text,
  demo_url text,
  github_url text,
  created_at timestamptz not null default now()
);

create index if not exists idx_projects_category on public.projects (category);
create index if not exists idx_projects_created_at on public.projects (created_at desc);

-- ============================================================================
-- 2. TABEL CERTIFICATES
-- ============================================================================
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organizer text not null,
  year text not null,
  image_url text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_certificates_created_at on public.certificates (created_at desc);

-- ============================================================================
-- 3. TABEL MESSAGES (FORM KONTAK)
-- ============================================================================
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) >= 2),
  email text not null check (position('@' in email) > 1),
  message text not null check (char_length(trim(message)) >= 5),
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_created_at on public.messages (created_at desc);

-- ============================================================================
-- 4. KONFIGURASI ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.projects enable row level security;
alter table public.certificates enable row level security;
alter table public.messages enable row level security;

drop policy if exists "Publik dapat melihat projects" on public.projects;
drop policy if exists "Admin dapat menambah projects" on public.projects;
drop policy if exists "Admin dapat mengubah projects" on public.projects;
drop policy if exists "Admin dapat menghapus projects" on public.projects;

drop policy if exists "Publik dapat melihat certificates" on public.certificates;
drop policy if exists "Admin dapat menambah certificates" on public.certificates;
drop policy if exists "Admin dapat mengubah certificates" on public.certificates;
drop policy if exists "Admin dapat menghapus certificates" on public.certificates;

drop policy if exists "Publik dapat mengirim pesan kontak" on public.messages;
drop policy if exists "Admin dapat membaca pesan masuk" on public.messages;
drop policy if exists "Admin dapat menghapus pesan masuk" on public.messages;

-- --- POLICIES: PROJECTS ---
create policy "Publik dapat melihat projects"
  on public.projects for select to anon, authenticated using (true);

create policy "Admin dapat menambah projects"
  on public.projects for insert to authenticated with check (true);

create policy "Admin dapat mengubah projects"
  on public.projects for update to authenticated using (true) with check (true);

create policy "Admin dapat menghapus projects"
  on public.projects for delete to authenticated using (true);

-- --- POLICIES: CERTIFICATES ---
create policy "Publik dapat melihat certificates"
  on public.certificates for select to anon, authenticated using (true);

create policy "Admin dapat menambah certificates"
  on public.certificates for insert to authenticated with check (true);

create policy "Admin dapat mengubah certificates"
  on public.certificates for update to authenticated using (true) with check (true);

create policy "Admin dapat menghapus certificates"
  on public.certificates for delete to authenticated using (true);

-- --- POLICIES: MESSAGES ---
create policy "Publik dapat mengirim pesan kontak"
  on public.messages for insert to anon, authenticated with check (true);

create policy "Admin dapat membaca pesan masuk"
  on public.messages for select to authenticated using (true);

create policy "Admin dapat menghapus pesan masuk"
  on public.messages for delete to authenticated using (true);

-- ============================================================================
-- 5. SUPABASE STORAGE BUCKET & STORAGE RLS POLICIES
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio',
  'portfolio',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Publik dapat melihat gambar portfolio" on storage.objects;
drop policy if exists "Admin dapat upload gambar portfolio" on storage.objects;
drop policy if exists "Admin dapat update gambar portfolio" on storage.objects;
drop policy if exists "Admin dapat hapus gambar portfolio" on storage.objects;

create policy "Publik dapat melihat gambar portfolio"
  on storage.objects for select to anon, authenticated using (bucket_id = 'portfolio');

create policy "Admin dapat upload gambar portfolio"
  on storage.objects for insert to authenticated with check (bucket_id = 'portfolio');

create policy "Admin dapat update gambar portfolio"
  on storage.objects for update to authenticated using (bucket_id = 'portfolio') with check (bucket_id = 'portfolio');

create policy "Admin dapat hapus gambar portfolio"
  on storage.objects for delete to authenticated using (bucket_id = 'portfolio');

-- ============================================================================
-- 6. SEED DATA OTOMATIS DARI PROJECT C:\laragon\www (Kecuali todo-api)
-- ============================================================================
insert into public.projects (title, description, category, tech_stack, image_url, demo_url, github_url)
select * from (values
  (
    'EcoLapor — Civic Environmental Reporting & AI Triage',
    'Platform pelaporan masalah lingkungan warga berbasis peta interaktif dengan klasifikasi kategori berbantuan AI (confidence score), pelacakan status tindak lanjut, upvote komunitas, ekspor laporan PDF admin, serta sistem gamifikasi poin & penukaran reward.',
    'Civic & Data',
    array['Laravel 13', 'Tailwind CSS', 'Alpine.js', 'MySQL', 'AI Triage', 'Interactive Map'],
    '/projects/ecolapor.jpg',
    null,
    'https://github.com/ibnusaid13'
  ),
  (
    'Lestari Drilling — B2B Industrial Equipment & RFQ',
    'Platform katalog peralatan pengeboran industri dan e-commerce B2B bergaya industrial blueprint. Dilengkapi fitur Request for Quotation (RFQ), manajemen kategori produk teknik, pemrosesan pesanan pelanggan, dan dashboard admin komprehensif.',
    'E-Commerce',
    array['Laravel 13', 'Tailwind CSS', 'MySQL', 'Vite', 'B2B RFQ'],
    '/projects/lestaridrilling.jpg',
    null,
    'https://github.com/ibnusaid13'
  ),
  (
    'Ruang Rasa — Artisan Dessert UMKM E-Commerce',
    'Toko online dessert UMKM (cake, pudding, cookies) dengan pengalaman belanja hangat, slider produk Best Seller otomatis, keranjang belanja dinamis, alur checkout terstruktur, integrasi payment webhook, serta panel admin penjualan.',
    'E-Commerce',
    array['Laravel 13', 'Tailwind CSS', 'MySQL', 'Payment Webhook', 'Vite'],
    '/projects/ruang-rasa.png',
    null,
    'https://github.com/ibnusaid13'
  ),
  (
    'Warkop Samba — Modern Coffee Shop Brand & CMS',
    'Website profil brand kuliner & ruang nongkrong Warkop Samba dengan desain hangat-estetis, daftar menu interaktif, galeri suasana ruang, formulir kontak pengunjung, serta CMS dashboard admin untuk mengelola menu dan galeri foto.',
    'Company Profile',
    array['Laravel 13', 'Tailwind CSS', 'MySQL', 'CMS Admin', 'Vite'],
    '/projects/warkop-samba.png',
    null,
    'https://github.com/ibnusaid13'
  ),
  (
    'IS.Motors (Garasi Ibnu Said) — Premium Auto Showroom',
    'Platform kurasi dan showroom kendaraan premium (sport & SUV) dengan antarmuka dark glassmorphism modern, sistem autentikasi member, katalog unit terkurasi, keranjang reservasi, dan cetak bukti transaksi digital.',
    'E-Commerce',
    array['Laravel 12', 'Tailwind CSS', 'Bootstrap 5', 'MySQL', 'Digital Receipt'],
    '/projects/is-motors.jpg',
    null,
    'https://github.com/ibnusaid13'
  ),
  (
    'SmartPOS — Multi-Role Product & Transaction Manager',
    'Aplikasi manajemen produk, keranjang belanja, dan pencatatan transaksi dengan pembagian hak akses berbasis middleware multi-role (Admin & Member), autentikasi akun terverifikasi, serta fitur cetak laporan/struk transaksi.',
    'Data/Dashboard',
    array['Laravel 12', 'Tailwind CSS', 'Alpine.js', 'MySQL', 'Role Middleware'],
    '/projects/smartpos.jpg',
    null,
    'https://github.com/ibnusaid13'
  )
) as seed(title, description, category, tech_stack, image_url, demo_url, github_url)
where not exists (select 1 from public.projects limit 1);

insert into public.certificates (title, organizer, year, image_url)
select * from (values
  (
    'Cloud Computing & Modern Web Deployment on Vercel',
    'Cloud & Web Engineering Track',
    '2026',
    'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Full-Stack Laravel & Relational Database Architecture',
    'Rekayasa Web & Sistem Informasi',
    '2025',
    'https://images.unsplash.com/photo-1523289333742-be1143f6b766?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Business Intelligence, SQL Analytics & Data Visualization',
    'Data & Information Systems Workshop',
    '2025',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80'
  )
) as seed(title, organizer, year, image_url)
where not exists (select 1 from public.certificates limit 1);


-- ============================================================================
-- 7. GUESTBOOK (DINDING UCAPAN) & LIVE REACTIONS
-- Jalankan bagian ini juga di SQL Editor (aman dijalankan ulang)
-- ============================================================================
create table if not exists public.guestbook (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 40),
  message text not null check (char_length(trim(message)) between 3 and 280),
  created_at timestamptz not null default now()
);

create index if not exists idx_guestbook_created_at on public.guestbook (created_at desc);

alter table public.guestbook enable row level security;

drop policy if exists "Publik dapat melihat guestbook" on public.guestbook;
drop policy if exists "Publik dapat menulis guestbook" on public.guestbook;
drop policy if exists "Admin dapat menghapus guestbook" on public.guestbook;

create policy "Publik dapat melihat guestbook"
  on public.guestbook for select to anon, authenticated using (true);

create policy "Publik dapat menulis guestbook"
  on public.guestbook for insert to anon, authenticated with check (true);

create policy "Admin dapat menghapus guestbook"
  on public.guestbook for delete to authenticated using (true);

-- Reaksi: publik hanya boleh membaca. Penambahan hitungan lewat fungsi RPC di bawah.
create table if not exists public.reactions (
  emoji text primary key check (emoji in ('fire', 'clap', 'rocket')),
  count bigint not null default 0
);

insert into public.reactions (emoji, count)
values ('fire', 0), ('clap', 0), ('rocket', 0)
on conflict (emoji) do nothing;

alter table public.reactions enable row level security;

drop policy if exists "Publik dapat melihat reactions" on public.reactions;
create policy "Publik dapat melihat reactions"
  on public.reactions for select to anon, authenticated using (true);

create or replace function public.increment_reaction(reaction_key text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count bigint;
begin
  update public.reactions
     set count = count + 1
   where emoji = reaction_key
  returning count into new_count;
  return new_count;
end;
$$;

revoke all on function public.increment_reaction(text) from public;
grant execute on function public.increment_reaction(text) to anon, authenticated;
