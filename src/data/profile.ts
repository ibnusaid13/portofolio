import type { Certificate, Project } from "@/types/database";

export interface ProjectBlueprint {
  architecture: string;
  tables: string[];
  highlights: string[];
}

export interface PolaroidMoment {
  id: string;
  imageUrl: string;
  caption: string;
  locationTag: string;
  year: string;
  rotation: number;
}

/**
 * PUSAT KONFIGURASI PROFIL, MOMEN POLAROID, & DATA AWAL PORTOFOLIO
 */
export const PROFILE_DATA = {
  name: "Ibnu Said",
  shortName: "IBNU.",
  initials: "IS",

  avatarUrl: "/images/ibn.jpeg",
  activityPhotoUrl: "/images/ibnu.jpeg",

  availabilityBadge: "OPEN FOR INTERNSHIP, FREELANCE & COLLABORATION",

  kineticVerbs: ["ARCHITECTING", "CRAFTING", "ENGINEERING", "ANALYZING"],
  serifConnector: "digital",
  outlinedDisplayWord: "SOLUTIONS",

  headline: "Full-Stack Web Developer & Business Intelligence Enthusiast",
  rotatingRoles: [
    "Full-Stack Laravel & Next.js Developer",
    "Business Intelligence & SQL Enthusiast",
    "E-Commerce & CMS System Builder",
    "UI/UX Minded Web Engineer",
  ],

  heroBio:
    "Merancang aplikasi web full-stack yang presisi—mulai dari platform pelaporan warga berbasis AI, katalog B2B industri, e-commerce UMKM, hingga sistem transaksi multi-role yang cepat dan responsif.",

  aboutParagraphs: [
    "Saya Ibnu Said, mahasiswa Sistem Informasi dan Full-Stack Web Developer yang fokus membangun produk digital fungsional dengan arsitektur bersih serta antarmuka modern yang nyaman dipandang.",
    "Berpengalaman mengembangkan berbagai sistem nyata menggunakan ekosistem Laravel, Next.js, Tailwind CSS, MySQL, dan Supabase/PostgreSQL—serta mengolah data operasional menjadi dashboard statistik yang mendukung keputusan bisnis.",
  ],

  // Tumpukan Foto Polaroid Interaktif (Shuffle Deck di bagian About)
  polaroidMoments: [
    {
      id: "pol-1",
      imageUrl: "/images/ibnu.jpeg",
      caption: "Menjelajahi kaldera Bromo — mencari inspirasi segar di luar baris kode.",
      locationTag: "Tengger Caldera",
      year: "2026",
      rotation: -4,
    },
    {
      id: "pol-2",
      imageUrl: "/images/ibn.jpeg",
      caption: "Sesi santai merancang skema database & arsitektur web baru.",
      locationTag: "Focus Session",
      year: "2026",
      rotation: 3.5,
    },
    {
      id: "pol-3",
      imageUrl: "/projects/warkop-samba.png",
      caption: "Membangun identitas digital & CMS untuk brand kuliner lokal.",
      locationTag: "UMKM Digitalization",
      year: "2026",
      rotation: -2.5,
    },
    {
      id: "pol-4",
      imageUrl: "/projects/is-motors.jpg",
      caption: "Eksplorasi UI showroom otomotif modern bergaya dark glassmorphism.",
      locationTag: "UI Craftsmanship",
      year: "2025",
      rotation: 4.5,
    },
  ] as PolaroidMoment[],

  metrics: [
    { value: "6+", label: "Full-Stack Web Apps", detail: "Dibangun di ekosistem Laravel & Next.js" },
    { value: "100%", label: "Responsive UI/UX", detail: "Pendekatan mobile-first & aksesibel" },
    { value: "SQL & BI", label: "Data-Driven Mindset", detail: "Analitik, statistik & laporan terstruktur" },
  ],

  educationTimeline: [
    {
      period: "2024 – Sekarang",
      title: "S1 Sistem Informasi",
      institution: "Mahasiswa Aktif • NIM 241011700906",
      tag: "Undergraduate",
      description:
        "Mendalami rekayasa perangkat lunak web, perancangan basis data relasional, sistem informasi manajemen, dan Business Intelligence.",
    },
    {
      period: "2024 – Sekarang",
      title: "Full-Stack & Cloud Web Engineering",
      institution: "Eksplorasi Mandiri & Proyek Terapan",
      tag: "Self-Directed",
      description:
        "Membangun arsitektur aplikasi full-stack modern menggunakan Laravel 12/13, Next.js App Router, Supabase RLS, dan deployment cloud Vercel.",
    },
  ],

  experienceTimeline: [
    {
      period: "2026",
      title: "EcoLapor — Civic Reporting & AI Triage",
      role: "Full-Stack Web Developer",
      tag: "Civic-Tech",
      description:
        "Merancang sistem pelaporan lingkungan berbasis peta interaktif dengan klasifikasi AI, dashboard statistik PDF, dan gamifikasi penukaran poin.",
    },
    {
      period: "2026",
      title: "Lestari Drilling & Ruang Rasa",
      role: "E-Commerce & B2B Platform Developer",
      tag: "B2B & UMKM",
      description:
        "Mengembangkan katalog peralatan pengeboran industri berfitur RFQ serta platform e-commerce dessert UMKM lengkap dengan payment webhook.",
    },
    {
      period: "2025 – 2026",
      title: "Warkop Samba, IS.Motors & SmartPOS",
      role: "Web Developer & UI/UX Designer",
      tag: "CMS & Showroom",
      description:
        "Membangun CMS kuliner Warkop Samba, showroom otomotif premium Garasi Ibnu Said, dan sistem kasir inventaris multi-role.",
    },
  ],

  // `keywords` dipakai untuk mencocokkan skill dengan tech_stack project
  skills: [
    { name: "Laravel 12/13", group: "Backend", level: "95%", keywords: ["laravel"] },
    { name: "PHP", group: "Language", level: "92%", keywords: ["laravel", "php"] },
    { name: "Next.js", group: "Frontend", level: "88%", keywords: ["next.js"] },
    { name: "React & TypeScript", group: "Frontend", level: "86%", keywords: ["react", "typescript", "next.js"] },
    { name: "Tailwind CSS", group: "UI Styling", level: "95%", keywords: ["tailwind"] },
    { name: "Supabase & PostgreSQL", group: "Database & Cloud", level: "88%", keywords: ["supabase", "postgres"] },
    { name: "MySQL & SQL Query", group: "Data & BI", level: "92%", keywords: ["mysql", "sql"] },
    { name: "Alpine.js & Vite", group: "Frontend Tooling", level: "88%", keywords: ["alpine", "vite"] },
    { name: "Bootstrap 5", group: "UI Styling", level: "90%", keywords: ["bootstrap"] },
    { name: "Microsoft Excel & BI", group: "Data & BI", level: "89%", keywords: ["dashboard", "excel", "pdf"] },
    { name: "REST API & Webhook", group: "Integration", level: "87%", keywords: ["webhook", "api", "map"] },
    { name: "Git, Laragon & Vercel", group: "Workflow", level: "90%", keywords: ["laravel", "vercel"] },
  ] as { name: string; group: string; level: string; keywords: string[] }[],

  softSkills: [
    "System Architecture",
    "Database Modeling",
    "UI/UX Craftsmanship",
    "Business Data Analysis",
    "Problem Solving",
    "Clean Code Practice",
  ],

  defaultCategories: [
    "Semua",
    "E-Commerce",
    "Civic & Data",
    "Company Profile",
    "Data/Dashboard",
  ],

  contact: {
    email: "ibnusaid0613@gmail.com",
    linkedin: "https://www.linkedin.com/in/ibnu-said/",
    github: "https://github.com/ibnusaid13",
    instagram: "https://instagram.com/skynuu_",
    instagramHandle: "@skynuu_",
    location: "Indonesia",
  },
};

/**
 * BLUEPRINT X-RAY ARSITEKTUR NYATA DARI MODEL DATABASE DI C:\laragon\www
 * Digunakan saat tombol X-RAY pada bingkai Browser MacOS ditekan!
 */
export const PROJECT_BLUEPRINTS: Record<string, ProjectBlueprint> = {
  ecolapor: {
    architecture: "MVC + AI Classification Triage + Geo-Map JSON Feed",
    tables: ["users", "reports", "upvotes", "comments", "rewards", "redemptions"],
    highlights: [
      "Klasifikasi kategori laporan otomatis beserta persentase ai_confidence",
      "Endpoint /map-data real-time dengan filter status (dilaporkan -> selesai)",
      "Validasi poin warga (+10 pts), penukaran hadiah & ekspor PDF admin",
    ],
  },
  "lestari drilling": {
    architecture: "Modular B2B Catalog + RFQ Quotation Engine + Admin Suite",
    tables: ["users", "categories", "products", "orders", "order_items", "messages"],
    highlights: [
      "Alur Request for Quotation (RFQ) terintegrasi langsung ke inbox admin",
      "Katalog peralatan pengeboran berstruktur kategori multi-level",
      "Manajemen siklus pesanan B2B & kontrol stok terpusat",
    ],
  },
  "ruang rasa": {
    architecture: "Slug-Driven Storefront + Session Cart + Payment Webhook",
    tables: ["categories", "products", "carts", "cart_items", "orders", "payments"],
    highlights: [
      "Routing produk SEO-friendly berbasis slug & kurasi Best Seller dinamis",
      "Pipeline checkout terstruktur dengan PaymentWebhookController",
      "Panel admin terpadu untuk pesanan, rekonsiliasi pembayaran & pengaturan toko",
    ],
  },
  "warkop samba": {
    architecture: "Public Brand Experience + Role-Protected Admin CMS",
    tables: ["users", "menus", "galleries", "contacts"],
    highlights: [
      "Pemisahan bersih antara PublicController & Admin CMS Dashboard",
      "CRUD katalog menu kuliner dan galeri foto ruang nongkrong",
      "Pencatatan pesan pelanggan langsung dari halaman kontak publik",
    ],
  },
  "is.motors": {
    architecture: "Curated Showroom + Member Session + Digital Receipt Generator",
    tables: ["users", "products", "carts", "receipts"],
    highlights: [
      "Autentikasi member khusus untuk reservasi unit kendaraan premium",
      "Manajemen keranjang unit & kalkulasi ringkasan pemesanan",
      "Pembuatan halaman bukti transaksi digital (receipt) siap cetak",
    ],
  },
  smartpos: {
    architecture: "Multi-Role Middleware Guard + Relational POS Ledger",
    tables: ["users", "products", "carts", "cart_items", "transactions", "transaction_items"],
    highlights: [
      "Proteksi aksi CRUD produk berbasis role middleware (Admin vs User)",
      "Relasi tabel transaksi master-detail untuk akurasi histori penjualan",
      "Fitur cetak struk transaksi (/transactions/print) langsung dari browser",
    ],
  },
};

/**
 * Helper cerdas untuk mencocokkan blueprint X-Ray berdasarkan judul project
 * (termasuk fallback otomatis untuk project baru yang ditambah lewat /admin Supabase!)
 */
export function resolveProjectBlueprint(project: Project): ProjectBlueprint {
  const lowerTitle = project.title.toLowerCase();
  for (const [key, blueprint] of Object.entries(PROJECT_BLUEPRINTS)) {
    if (lowerTitle.includes(key)) {
      return blueprint;
    }
  }

  return {
    architecture: `${project.category} Full-Stack Architecture`,
    tables: ["users", "records", "categories", "analytics_logs"],
    highlights: [
      `Dibangun menggunakan stack ${(project.tech_stack ?? []).slice(0, 3).join(", ") || "Modern Web"}`,
      "Desain responsif mobile-first dengan validasi input terstruktur",
      "Pemisahan layer antarmuka pengguna dan pengelolaan data backend",
    ],
  };
}

/** Cek apakah sebuah project memakai skill tertentu (berdasar tech_stack & judul). */
export function projectUsesSkill(project: Project, keywords: string[]): boolean {
  const haystack = [...(project.tech_stack ?? []), project.title, project.category]
    .join(" ")
    .toLowerCase();
  return keywords.some((kw) => haystack.includes(kw.toLowerCase()));
}

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: "laragon-ecolapor",
    title: "EcoLapor — Civic Environmental Reporting & AI Triage",
    description:
      "Platform pelaporan masalah lingkungan warga berbasis peta interaktif dengan klasifikasi kategori berbantuan AI (confidence score), pelacakan status tindak lanjut, upvote komunitas, ekspor laporan PDF admin, serta sistem gamifikasi poin & penukaran reward.",
    category: "Civic & Data",
    tech_stack: ["Laravel 13", "Tailwind CSS", "Alpine.js", "MySQL", "AI Triage", "Interactive Map"],
    image_url: "/projects/ecolapor.jpg",
    demo_url: null,
    github_url: "https://github.com/ibnusaid13",
    created_at: "2026-06-15T08:00:00.000Z",
  },
  {
    id: "laragon-lestaridrilling",
    title: "Lestari Drilling — B2B Industrial Equipment & RFQ",
    description:
      "Platform katalog peralatan pengeboran industri dan e-commerce B2B bergaya industrial blueprint. Dilengkapi fitur Request for Quotation (RFQ), manajemen kategori produk teknik, pemrosesan pesanan pelanggan, dan dashboard admin komprehensif.",
    category: "E-Commerce",
    tech_stack: ["Laravel 13", "Tailwind CSS", "MySQL", "Vite", "B2B RFQ"],
    image_url: "/projects/lestaridrilling.jpg",
    demo_url: null,
    github_url: "https://github.com/ibnusaid13",
    created_at: "2026-05-20T08:00:00.000Z",
  },
  {
    id: "laragon-ruang-rasa",
    title: "Ruang Rasa — Artisan Dessert UMKM E-Commerce",
    description:
      "Toko online dessert UMKM (cake, pudding, cookies) dengan pengalaman belanja hangat, slider produk Best Seller otomatis, keranjang belanja dinamis, alur checkout terstruktur, integrasi payment webhook, serta panel admin penjualan.",
    category: "E-Commerce",
    tech_stack: ["Laravel 13", "Tailwind CSS", "MySQL", "Payment Webhook", "Vite"],
    image_url: "/projects/ruang-rasa.png",
    demo_url: null,
    github_url: "https://github.com/ibnusaid13",
    created_at: "2026-04-18T08:00:00.000Z",
  },
  {
    id: "laragon-warkop-samba",
    title: "Warkop Samba — Modern Coffee Shop Brand & CMS",
    description:
      "Website profil brand kuliner & ruang nongkrong Warkop Samba dengan desain hangat-estetis, daftar menu interaktif, galeri suasana ruang, formulir kontak pengunjung, serta CMS dashboard admin untuk mengelola menu dan galeri foto.",
    category: "Company Profile",
    tech_stack: ["Laravel 13", "Tailwind CSS", "MySQL", "CMS Admin", "Vite"],
    image_url: "/projects/warkop-samba.png",
    demo_url: null,
    github_url: "https://github.com/ibnusaid13",
    created_at: "2026-03-10T08:00:00.000Z",
  },
  {
    id: "laragon-is-motors",
    title: "IS.Motors (Garasi Ibnu Said) — Premium Auto Showroom",
    description:
      "Platform kurasi dan showroom kendaraan premium (sport & SUV) dengan antarmuka dark glassmorphism modern, sistem autentikasi member, katalog unit terkurasi, keranjang reservasi, dan cetak bukti transaksi digital.",
    category: "E-Commerce",
    tech_stack: ["Laravel 12", "Tailwind CSS", "Bootstrap 5", "MySQL", "Digital Receipt"],
    image_url: "/projects/is-motors.jpg",
    demo_url: null,
    github_url: "https://github.com/ibnusaid13",
    created_at: "2026-02-05T08:00:00.000Z",
  },
  {
    id: "laragon-smartpos",
    title: "SmartPOS — Multi-Role Product & Transaction Manager",
    description:
      "Aplikasi manajemen produk, keranjang belanja, dan pencatatan transaksi dengan pembagian hak akses berbasis middleware multi-role (Admin & Member), autentikasi akun terverifikasi, serta fitur cetak laporan/struk transaksi.",
    category: "Data/Dashboard",
    tech_stack: ["Laravel 12", "Tailwind CSS", "Alpine.js", "MySQL", "Role Middleware"],
    image_url: "/projects/smartpos.jpg",
    demo_url: null,
    github_url: "https://github.com/ibnusaid13",
    created_at: "2026-01-12T08:00:00.000Z",
  },
];

export const FALLBACK_CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "Cloud Computing & Modern Web Deployment on Vercel",
    organizer: "Cloud & Web Engineering Track",
    year: "2026",
    image_url:
      "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=1200&q=80",
    created_at: "2026-04-15T08:00:00.000Z",
  },
  {
    id: "cert-2",
    title: "Full-Stack Laravel & Relational Database Architecture",
    organizer: "Rekayasa Web & Sistem Informasi",
    year: "2025",
    image_url:
      "https://images.unsplash.com/photo-1523289333742-be1143f6b766?auto=format&fit=crop&w=1200&q=80",
    created_at: "2025-11-20T08:00:00.000Z",
  },
  {
    id: "cert-3",
    title: "Business Intelligence, SQL Analytics & Data Visualization",
    organizer: "Data & Information Systems Workshop",
    year: "2025",
    image_url:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
    created_at: "2025-08-05T08:00:00.000Z",
  },
];

