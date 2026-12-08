"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import {
  ArrowLeft,
  Award,
  FolderKanban,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Moon,
  Pencil,
  Plus,
  RefreshCw,
  Sun,
  Trash2,
  Upload,
} from "lucide-react";
import {
  isSupabaseConfigured,
  supabase,
  uploadPortfolioImage,
} from "@/lib/supabase";
import type { Certificate, ContactMessage, Project } from "@/types/database";
import { useTheme } from "@/components/ThemeProvider";
import { useToast } from "@/components/Toast";

type AdminTab = "projects" | "certificates" | "messages";

export default function AdminPage() {
  const { theme, toggleTheme, mounted } = useTheme();
  const { showToast } = useToast();

  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Login State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard Tab & Data State
  const [activeTab, setActiveTab] = useState<AdminTab>("projects");
  const [dataLoading, setDataLoading] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Project Form State
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState("");
  const [projCategory, setProjCategory] = useState("Web App");
  const [projDescription, setProjDescription] = useState("");
  const [projTechStack, setProjTechStack] = useState("");
  const [projDemoUrl, setProjDemoUrl] = useState("");
  const [projGithubUrl, setProjGithubUrl] = useState("");
  const [projImageUrl, setProjImageUrl] = useState("");
  const [projImageFile, setProjImageFile] = useState<File | null>(null);
  const [savingProject, setSavingProject] = useState(false);

  // Certificate Form State
  const [certTitle, setCertTitle] = useState("");
  const [certOrganizer, setCertOrganizer] = useState("");
  const [certYear, setCertYear] = useState(new Date().getFullYear().toString());
  const [certImageUrl, setCertImageUrl] = useState("");
  const [certImageFile, setCertImageFile] = useState<File | null>(null);
  const [savingCertificate, setSavingCertificate] = useState(false);

  // Cek sesi login Supabase Auth
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Ambil semua data secara paralel (Promise.all)
  const fetchAllAdminData = useCallback(async () => {
    if (!isSupabaseConfigured || !session) return;
    setDataLoading(true);
    try {
      const [projRes, certRes, msgRes] = await Promise.all([
        supabase.from("projects").select("*").order("created_at", { ascending: false }),
        supabase.from("certificates").select("*").order("created_at", { ascending: false }),
        supabase.from("messages").select("*").order("created_at", { ascending: false }),
      ]);

      if (projRes.data) setProjects(projRes.data as Project[]);
      if (certRes.data) setCertificates(certRes.data as Certificate[]);
      if (msgRes.data) setMessages(msgRes.data as ContactMessage[]);
    } catch (err) {
      showToast({
        type: "error",
        title: "Gagal memuat data",
        description: err instanceof Error ? err.message : "Periksa koneksi Supabase.",
      });
    } finally {
      setDataLoading(false);
    }
  }, [session, showToast]);

  useEffect(() => {
    if (session) {
      fetchAllAdminData();
    }
  }, [session, fetchAllAdminData]);

  // --- AUTH HANDLERS ---
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      if (error) throw error;
      showToast({
        type: "success",
        title: "Login berhasil",
        description: "Selamat datang di Panel Admin Portofolio.",
      });
    } catch (err) {
      showToast({
        type: "error",
        title: "Login gagal",
        description:
          err instanceof Error ? err.message : "Periksa kembali email dan password Anda.",
      });
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    showToast({
      type: "success",
      title: "Berhasil keluar",
      description: "Sesi admin telah diakhiri.",
    });
  }

  // --- PROJECT CRUD HANDLERS ---
  function resetProjectForm() {
    setEditingProjectId(null);
    setProjTitle("");
    setProjCategory("Web App");
    setProjDescription("");
    setProjTechStack("");
    setProjDemoUrl("");
    setProjGithubUrl("");
    setProjImageUrl("");
    setProjImageFile(null);
  }

  function startEditProject(project: Project) {
    setEditingProjectId(project.id);
    setProjTitle(project.title);
    setProjCategory(project.category);
    setProjDescription(project.description);
    setProjTechStack((project.tech_stack ?? []).join(", "));
    setProjDemoUrl(project.demo_url ?? "");
    setProjGithubUrl(project.github_url ?? "");
    setProjImageUrl(project.image_url ?? "");
    setProjImageFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    setSavingProject(true);
    try {
      let finalImageUrl = projImageUrl.trim() || null;

      if (projImageFile) {
        finalImageUrl = await uploadPortfolioImage(projImageFile, "projects");
      }

      const techArray = projTechStack
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      const payload = {
        title: projTitle.trim(),
        category: projCategory.trim() || "Web App",
        description: projDescription.trim(),
        tech_stack: techArray,
        image_url: finalImageUrl,
        demo_url: projDemoUrl.trim() || null,
        github_url: projGithubUrl.trim() || null,
      };

      if (editingProjectId) {
        const { error } = await supabase
          .from("projects")
          .update(payload)
          .eq("id", editingProjectId);
        if (error) throw error;
        showToast({ type: "success", title: "Project berhasil diperbarui!" });
      } else {
        const { error } = await supabase.from("projects").insert([payload]);
        if (error) throw error;
        showToast({ type: "success", title: "Project baru berhasil ditambahkan!" });
      }

      resetProjectForm();
      await fetchAllAdminData();
    } catch (err) {
      showToast({
        type: "error",
        title: "Gagal menyimpan project",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSavingProject(false);
    }
  }

  async function handleDeleteProject(id: string) {
    if (!window.confirm("Yakin ingin menghapus project ini?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      showToast({ type: "error", title: "Gagal menghapus", description: error.message });
      return;
    }
    showToast({ type: "success", title: "Project dihapus" });
    setProjects((prev) => prev.filter((item) => item.id !== id));
  }

  // --- CERTIFICATE CRUD HANDLERS ---
  async function handleAddCertificate(e: React.FormEvent) {
    e.preventDefault();
    if (!certImageFile && !certImageUrl.trim()) {
      showToast({
        type: "error",
        title: "Gambar sertifikat wajib diisi",
        description: "Unggah file gambar atau masukkan URL gambar sertifikat.",
      });
      return;
    }

    setSavingCertificate(true);
    try {
      let finalImageUrl = certImageUrl.trim();
      if (certImageFile) {
        finalImageUrl = await uploadPortfolioImage(certImageFile, "certificates");
      }

      const { error } = await supabase.from("certificates").insert([
        {
          title: certTitle.trim(),
          organizer: certOrganizer.trim(),
          year: certYear.trim(),
          image_url: finalImageUrl,
        },
      ]);

      if (error) throw error;

      showToast({ type: "success", title: "Sertifikat berhasil ditambahkan!" });
      setCertTitle("");
      setCertOrganizer("");
      setCertYear(new Date().getFullYear().toString());
      setCertImageUrl("");
      setCertImageFile(null);
      await fetchAllAdminData();
    } catch (err) {
      showToast({
        type: "error",
        title: "Gagal menyimpan sertifikat",
        description: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSavingCertificate(false);
    }
  }

  async function handleDeleteCertificate(id: string) {
    if (!window.confirm("Yakin ingin menghapus sertifikat ini?")) return;
    const { error } = await supabase.from("certificates").delete().eq("id", id);
    if (error) {
      showToast({ type: "error", title: "Gagal menghapus", description: error.message });
      return;
    }
    showToast({ type: "success", title: "Sertifikat dihapus" });
    setCertificates((prev) => prev.filter((item) => item.id !== id));
  }

  // --- MESSAGE HANDLERS ---
  async function handleDeleteMessage(id: string) {
    if (!window.confirm("Hapus pesan masuk ini?")) return;
    const { error } = await supabase.from("messages").delete().eq("id", id);
    if (error) {
      showToast({ type: "error", title: "Gagal menghapus pesan", description: error.message });
      return;
    }
    showToast({ type: "success", title: "Pesan dihapus" });
    setMessages((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-indigo-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Beranda</span>
            </Link>
            <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              Admin Portofolio
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ganti tema"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              {mounted ? (
                theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )
              ) : null}
            </button>

            {session ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 transition-colors hover:bg-rose-500/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Keluar</span>
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Kondisi 1: Supabase belum dikonfigurasi */}
        {!isSupabaseConfigured ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-amber-300/70 dark:border-amber-500/40 bg-amber-50/80 dark:bg-amber-950/30 p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-amber-900 dark:text-amber-200">
              Konfigurasi Supabase Diperlukan
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-amber-800 dark:text-amber-300/90">
              Untuk menggunakan halaman Admin (Login Auth, CRUD Database, & Upload Supabase Storage), silakan:
            </p>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-xs sm:text-sm text-amber-900 dark:text-amber-200/90">
              <li>
                Salin file <code className="rounded bg-amber-200/60 dark:bg-amber-900/60 px-1.5 py-0.5">.env.local.example</code> menjadi{" "}
                <code className="rounded bg-amber-200/60 dark:bg-amber-900/60 px-1.5 py-0.5">.env.local</code> dan isi URL serta Anon Key Supabase Anda.
              </li>
              <li>
                Jalankan script <code className="rounded bg-amber-200/60 dark:bg-amber-900/60 px-1.5 py-0.5">supabase/schema.sql</code> di SQL Editor Supabase.
              </li>
              <li>
                Buat akun user Admin melalui <strong>Supabase Dashboard → Authentication → Users → Add User</strong>.
              </li>
            </ol>
          </div>
        ) : authLoading ? (
          <div className="flex min-h-[50vh] items-center justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-indigo-500" />
          </div>
        ) : !session ? (
          /* Kondisi 2: Form Login Supabase Auth */
          <div className="mx-auto mt-8 max-w-md rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/85 dark:bg-slate-900/80 p-6 sm:p-8 shadow-xl backdrop-blur-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 text-white shadow-md">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              Login Admin
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Masuk menggunakan akun Supabase Auth untuk mengelola project, sertifikat, dan pesan.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Email Admin
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@domain.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 disabled:opacity-60"
              >
                {loggingIn ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Memverifikasi...</span>
                  </>
                ) : (
                  <span>Masuk ke Dashboard</span>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Kondisi 3: Dashboard Admin Terautentikasi */
          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Login sebagai{" "}
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {session.user.email}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={fetchAllAdminData}
                  disabled={dataLoading}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${dataLoading ? "animate-spin" : ""}`} />
                  <span>Muat Ulang</span>
                </button>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="mt-4 flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
              <button
                type="button"
                onClick={() => setActiveTab("projects")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === "projects"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                }`}
              >
                <FolderKanban className="h-4 w-4" />
                <span>Projects ({projects.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("certificates")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === "certificates"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                }`}
              >
                <Award className="h-4 w-4" />
                <span>Sertifikat ({certificates.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("messages")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === "messages"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                }`}
              >
                <Inbox className="h-4 w-4" />
                <span>Pesan Masuk ({messages.length})</span>
              </button>
            </div>

            {/* TAB 1: MANAJEMEN PROJECTS */}
            {activeTab === "projects" ? (
              <div className="mt-6 grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleSaveProject}
                  className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm lg:col-span-5 h-fit"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {editingProjectId ? "Edit Project" : "Tambah Project Baru"}
                    </h2>
                    {editingProjectId ? (
                      <button
                        type="button"
                        onClick={resetProjectForm}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                      >
                        Batal Edit
                      </button>
                    ) : null}
                  </div>

                  <div className="mt-4 space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Judul Project *
                      </label>
                      <input
                        type="text"
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="Contoh: Executive Sales Dashboard"
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Kategori *
                      </label>
                      <input
                        type="text"
                        required
                        value={projCategory}
                        onChange={(e) => setProjCategory(e.target.value)}
                        placeholder="Web App / Data/Dashboard / UI/UX"
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Deskripsi *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={projDescription}
                        onChange={(e) => setProjDescription(e.target.value)}
                        placeholder="Jelaskan fitur utama dan dampak project..."
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Tech Stack (pisahkan dengan koma)
                      </label>
                      <input
                        type="text"
                        value={projTechStack}
                        onChange={(e) => setProjTechStack(e.target.value)}
                        placeholder="Next.js, Tailwind CSS, Supabase, SQL"
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                          URL Live Demo
                        </label>
                        <input
                          type="url"
                          value={projDemoUrl}
                          onChange={(e) => setProjDemoUrl(e.target.value)}
                          placeholder="https://..."
                          className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                          URL GitHub
                        </label>
                        <input
                          type="url"
                          value={projGithubUrl}
                          onChange={(e) => setProjGithubUrl(e.target.value)}
                          placeholder="https://github.com/..."
                          className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Upload Thumbnail (Supabase Storage)
                      </label>
                      <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300 hover:border-indigo-400">
                        <Upload className="h-4 w-4 shrink-0 text-indigo-500" />
                        <span className="truncate">
                          {projImageFile ? projImageFile.name : "Pilih gambar thumbnail (JPG/PNG/WebP)"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setProjImageFile(e.target.files?.[0] ?? null)}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Atau URL Gambar Manual
                      </label>
                      <input
                        type="url"
                        value={projImageUrl}
                        onChange={(e) => setProjImageUrl(e.target.value)}
                        placeholder="https://..."
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={savingProject}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
                    >
                      {savingProject ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Menyimpan...</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span>{editingProjectId ? "Simpan Perubahan" : "Tambah Project"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Daftar Project */}
                <div className="space-y-4 lg:col-span-7">
                  {projects.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
                      Belum ada project tersimpan.
                    </div>
                  ) : (
                    projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="h-24 w-full sm:w-36 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                          {proj.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={proj.image_url}
                              alt={proj.title}
                              className="h-full w-full object-cover"
                            />
                          ) : null}
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-md bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-sky-400">
                            {proj.category}
                          </span>
                          <h3 className="mt-1 truncate text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            {proj.title}
                          </h3>
                          <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                            {proj.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => startEditProject(proj)}
                            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(proj.id)}
                            className="inline-flex items-center gap-1 rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : null}

            {/* TAB 2: MANAJEMEN SERTIFIKAT */}
            {activeTab === "certificates" ? (
              <div className="mt-6 grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleAddCertificate}
                  className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm lg:col-span-5 h-fit"
                >
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Tambah Sertifikat / Pencapaian Lomba
                  </h2>

                  <div className="mt-4 space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Nama Lomba / Sertifikat *
                      </label>
                      <input
                        type="text"
                        required
                        value={certTitle}
                        onChange={(e) => setCertTitle(e.target.value)}
                        placeholder="Contoh: Juara 1 Business Case & BI Competition"
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Penyelenggara *
                      </label>
                      <input
                        type="text"
                        required
                        value={certOrganizer}
                        onChange={(e) => setCertOrganizer(e.target.value)}
                        placeholder="Contoh: Kemendikbud / Dicoding"
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Tahun *
                      </label>
                      <input
                        type="text"
                        required
                        value={certYear}
                        onChange={(e) => setCertYear(e.target.value)}
                        placeholder="2025"
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Upload Gambar Sertifikat (Supabase Storage)
                      </label>
                      <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300 hover:border-emerald-400">
                        <Upload className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span className="truncate">
                          {certImageFile ? certImageFile.name : "Pilih foto/scan sertifikat"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setCertImageFile(e.target.files?.[0] ?? null)}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Atau URL Gambar Manual
                      </label>
                      <input
                        type="url"
                        value={certImageUrl}
                        onChange={(e) => setCertImageUrl(e.target.value)}
                        placeholder="https://..."
                        className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={savingCertificate}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
                    >
                      {savingCertificate ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Mengunggah & Menyimpan...</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span>Tambah Sertifikat</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Daftar Sertifikat */}
                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 h-fit">
                  {certificates.length === 0 ? (
                    <div className="col-span-full rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
                      Belum ada sertifikat tersimpan.
                    </div>
                  ) : (
                    certificates.map((cert) => (
                      <div
                        key={cert.id}
                        className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5"
                      >
                        <div>
                          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={cert.image_url}
                              alt={cert.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <h3 className="mt-3 line-clamp-2 text-sm font-bold text-slate-900 dark:text-white">
                            {cert.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {cert.organizer} • {cert.year}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteCertificate(cert.id)}
                          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-rose-500/10 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus Sertifikat</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : null}

            {/* TAB 3: PESAN MASUK */}
            {activeTab === "messages" ? (
              <div className="mt-6 space-y-4">
                {messages.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center text-sm text-slate-500">
                    Belum ada pesan masuk dari form kontak.
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {msg.name}
                          </h3>
                          <p className="text-xs font-medium text-indigo-600 dark:text-sky-400">
                            {msg.email}
                          </p>
                        </div>
                        <span className="text-xs text-slate-400">
                          {new Date(msg.created_at).toLocaleString("id-ID", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </span>
                      </div>

                      <p className="mt-3 whitespace-pre-line rounded-xl bg-slate-50 dark:bg-slate-950 p-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {msg.message}
                      </p>

                      <div className="mt-3 flex items-center justify-end gap-2">
                        <a
                          href={`mailto:${msg.email}?subject=${encodeURIComponent(
                            `Balasan Portofolio — Halo ${msg.name}`
                          )}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Balas Email</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : null}
          </div>
        )}
      </main>
    </div>
  );
}
