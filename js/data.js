/**
 * ============================================================================
 * DATA STATIS PORTOFOLIO (EDIT SEMUA DATA ANDA DI FILE INI SAJA)
 * ============================================================================
 * Setiap perubahan pada objek `PORTFOLIO_DATA` di bawah akan otomatis
 * memperbarui tampilan di index.html, page2.html, organisasi.html, page3.html,
 * dan kontak.html.
 */

const PORTFOLIO_DATA = {
  // 1. DATA PROFIL & DASHBOARD (index.html)
  profile: {
    brandTitle: "PORTFOLIO",
    unitId: "ID: 001",
    fullName: "Marsekal Markhe Rondonuwu",
    tagline: "IT Student | Web Developer | UI/UX Designer",
    // Isi photoUrl dengan path foto Anda (contoh: "assets/foto-profil.jpg")
    // Biarkan "" (kosong) jika masih ingin menampilkan kotak panduan placeholder
    photoUrl: "assets/foto-profil.jpg",
    photoPlaceholderLabel: "assets/foto-profil.jpg",
    location: "Jakarta, ID",
    education: "S1 IT Undergrad",
    status: "Mahasiswa Aktif",
    copyrightName: "Marsekal Markhe Rondonuwu",
    bioPrimary:
      "Halo, saya Marsekal Markhe Rondonuwu, 18 tahun, seorang mahasiswa Informatika dari Pradita University yang fokus dan bersemangat untuk berkontribusi dalam proyek-proyek pemrograman. ",
    bioSecondary:
      "Saya terbiasa mengerjakan proyek mulai dari perancangan UI/UX, pengembangan front-end, hingga integrasi sistem back-end, serta aktif berkolaborasi dalam berbagai kegiatan organisasi kampus.",
    highlight: {
      badge: "FEATURED PROJECT",
      title: "Developer — KawalUangKita (Pemantau Data APBD)",
      description:
        "Mengembangkan website transparansi publik untuk memantau data pengeluaran APBD yang dapat diakses oleh masyarakat dan pemerintah.",
      photoUrl: "assets/kawaluangkita.png",
      photoPlaceholderLabel: "assets/banner-aktivitas.jpg"
    }
  },

// 2. DATA PROYEK (page2.html - Horizontal Cards)
  projects: [
    {
      id: "proj-1",
      title: "KawalUangKita",
      category: "web",
      categoryLabel: "PUBLIC DATA WEB // DEVELOPER",
      status: "DALAM PROSES",
      statusColor: "var(--pgr-blue)",
      description:
        "Sebuah website untuk memantau data pengeluaran APBD negara yang ditujukan bagi masyarakat dan pemerintah guna mendorong transparansi anggaran.",
      photoUrl: "assets/kawaluangkita.png",
      photoPlaceholderLabel: "assets/kawaluangkita.png",
      techStack: ["Web Development", "Frontend", "Backend", "Database"],
      demoUrl: "", // Isi dengan link live demo jika ada, atau biarkan "" jika tidak ada
      repoUrl: "https://github.com/Markhe-Git/kawaluangkita.git" // Ganti dengan link repo GitHub Anda
    },
    {
      id: "proj-2",
      title: "Pintika (Sistem Peminjaman Barang HIMTIKA)",
      category: "web",
      categoryLabel: "ORGANIZATION SYSTEM // HIMTIKA",
      status: "SELESAI",
      statusColor: "var(--pgr-blue)",
      description:
        "Sebuah website untuk mendokumentasikan riwayat peminjaman barang serta mempermudah proses pengajuan peminjaman inventaris bagi organisasi HIMTIKA.",
      photoUrl: "assets/pintika.png",
      photoPlaceholderLabel: "assets/pintika.png",
      techStack: ["Web Application", "Inventory System", "CRUD", "HIMTIKA"],
      demoUrl: "",
      repoUrl: "https://github.com/Markhe-Git/pintika.git" // Ganti dengan link repo GitHub Anda
    },
    {
      id: "proj-3",
      title: "Blog Kewarganegaraan",
      category: "blog",
      categoryLabel: "CONTENT & EDUCATION WEB // 2025",
      status: "SELESAI",
      statusColor: "var(--pgr-blue)",
      description:
        "Sebuah website blog edukatif yang menyajikan artikel, opini, serta materi pembelajaran seputar pendidikan kewarganegaraan, demokrasi, dan isu kebangsaan.",
      photoUrl: "assets/blog-kewarganegaraan.png",
      photoPlaceholderLabel: "assets/blog-kewarganegaraan.png",
      techStack: ["HTML5", "CSS3", "JavaScript", "Blog CMS"],
      demoUrl: "",
      repoUrl: "https://kelompokkewarganegaraan1.blogspot.com/" // Ganti dengan link repo GitHub Anda
    },
    {
      id: "proj-4",
      title: "Blog Pancasila",
      category: "blog",
      categoryLabel: "CONTENT & EDUCATION WEB // 2025",
      status: "SELESAI",
      statusColor: "var(--pgr-blue)",
      description:
        "Sebuah website blog edukatif yang menyajikan artikel, opini, serta materi pembelajaran seputar pendidikan kewarganegaraan, demokrasi, dan isu kebangsaan.",
      photoUrl: "assets/pancasila.png",
      photoPlaceholderLabel: "assets/blog-pancasila.png",
      techStack: ["HTML5", "CSS3", "JavaScript", "Blog CMS"],
      demoUrl: "",
      repoUrl: "https://kelpandua.wordpress.com/2026/02/24/p/" // Ganti dengan link repo GitHub Anda
    },
    {
      id: "proj-5",
      title: "Blog Agama",
      category: "blog",
      categoryLabel: "CONTENT & EDUCATION WEB // 2025",
      status: "SELESAI",
      statusColor: "var(--pgr-blue)",
      description:
        "Sebuah website blog edukatif yang menyajikan artikel, opini, serta materi pembelajaran seputar pendidikan kewarganegaraan, demokrasi, dan isu kebangsaan.",
      photoUrl: "assets/agama.png",
      photoPlaceholderLabel: "assets/blog-pancasila.png",
      techStack: ["HTML5", "CSS3", "JavaScript", "Blog CMS"],
      demoUrl: "",
      repoUrl: "https://kelompok2agama.wordpress.com/2025/10/05/proposal-konflik-agama-kelompok-2/" // Ganti dengan link repo GitHub Anda
    }
  ],

  // 3. DATA ORGANISASI & GALERI (organisasi.html)
  organizations: [
    {
      name: "Himpunan Mahasiswa Informatika (HIMTIKA)",
      role: "ANGGOTA DIVISI RESEARCH & DEVELOPMENT",
      roleColor: "var(--pgr-blue)",
      period: "2025 — SEKARANG",
      description:
        "Berperan aktif dalam riset teknologi, pengembangan solusi digital internal organisasi, serta mendukung inovasi program kerja di lingkungan Himpunan Mahasiswa Informatika.",
      photoUrl: "assets/himtika.JPG",
      photoPlaceholderLabel: "assets/himtika.jpg",
      highlights: ["Research & Development", "Software Development", "HIMTIKA"]
    },
    {
      name: "Makrab Prodi IT Angkatan 2025",
      role: "Keamanan & Konsumsi",
      roleColor: "var(--pgr-yellow)",
      period: "2025",
      description:
        "Menyusun konsep rangkaian kegiatan Malam Keakraban (Makrab) mahasiswa Program Studi IT Angkatan 2025, mengatur rundown acara, serta memastikan kelancaran interaksi antar peserta.",
      photoUrl: "assets/makrab.jpg",
      photoPlaceholderLabel: "assets/makrab.jpg",
      highlights: ["Manajemen Acara", "Rundown & Teknis", "Kerja Sama Tim"]
    },
    {
      name: "PKKMB IT 2025",
      role: "Speaker 3 & Timekeeper",
      roleColor: "var(--pgr-yellow)",
      period: "2025",
      description:
        "Terlibat dalam perencanaan dan pelaksanaan Pengenalan Kehidupan Kampus bagi Mahasiswa Baru (PKKMB) 2025, mengoordinasikan alur kegiatan dan kedisiplinan waktu selama acara berlangsung.",
      photoUrl: "assets/pkkmb.JPG",
      photoPlaceholderLabel: "assets/pkkmb.jpg",
      highlights: ["Event Execution", "Koordinasi Lapangan", "Public Relations"]
    },
    {
      name: "Musyawarah Besar (Mubes) Ketua/Wakil Ketua HIMTIKA",
      role: "Registrasi",
      roleColor: "var(--pgr-red)",
      period: "2025",
      description:
        "Mengatur tata tertib persidangan, alur penyampaian visi-misi calon Ketua dan Wakil Ketua HIMTIKA, serta mendukung kelancaran forum pengambilan keputusan tertinggi organisasi.",
      photoUrl: "assets/mubes.JPG",
      photoPlaceholderLabel: "assets/org-4.jpg",
      highlights: ["Manajemen Forum", "Tata Tertib Sidang", "HIMTIKA"]
    }
  ],

  // 4. DATA SKILLS (page3.html)
  skills: {
    frontend: [
      { name: "HTML5 & Modern CSS3", level: 92, accent: "blue" },
      { name: "JavaScript (ES6+)", level: 85, accent: "blue" },
      { name: "Responsive Web Design", level: 88, accent: "blue" },
      { name: "UI/UX Prototyping", level: 80, accent: "blue" }
    ],
    backend: [
      { name: "Web Backend Development", level: 82, accent: "yellow" },
      { name: "Database Management (SQL)", level: 84, accent: "yellow" },
      { name: "REST API Integration", level: 80, accent: "yellow" },
      { name: "Git & GitHub Workflow", level: 88, accent: "yellow" }
    ],
    toolsAndSoftSkills: [
      "GitHub",
      "VS Code",
      "Research & Development",
      "Event Management",
      "Teamwork & Kolaborasi",
      "Problem Solving",
      "Komunikasi Publik"
    ]
  },

  // 5. DATA KONTAK (kontak.html)
  contact: {
    primaryEmail: "marsekal.markhe@student.pradita.ac.id",
    responseTime: "< 24 JAM KERJA",
    channels: [
      {
        platform: "EMAIL UTAMA",
        handle: "marsekal.markhe@student.pradita.ac.id",
        url: "mailto:marsekal.markhe@student.pradita.ac.id",
        accent: "blue",
        actionLabel: "KIRIM EMAIL"
      },
      {
        platform: "GITHUB",
        handle: "github.com/Markhe-Git",
        url: "https://github.com/Markhe-Git",
        accent: "yellow",
        actionLabel: "BUKA GITHUB"
      },
      {
        platform: "LINKEDIN",
        handle: "linkedin.com/in/nama-anda",
        url: "https://www.linkedin.com/in/mark-rondonuwu-90a056447/",
        accent: "blue",
        actionLabel: "TERHUBUNG"
      },
    ]
  }
};
function renderPhotoSlot(photoUrl, placeholderLabel, altText, extraClass = "", inlineStyle = "") {
  if (photoUrl && photoUrl.trim() !== "") {
    return `
      <div class="photo-slot has-image ${extraClass}" style="${inlineStyle}">
        <img src="${photoUrl}" alt="${altText}">
      </div>
    `;
  }
  return `
    <div class="photo-slot ${extraClass}" style="${inlineStyle}">
      <span class="photo-badge">${placeholderLabel}</span>
      <div style="padding: 0.85rem;">
        <strong class="mono" style="font-size: 0.8rem; color: var(--ink-dark);">[SLOT FOTO: ${altText.toUpperCase()}]</strong>
        <p style="font-size: 0.74rem; margin-top: 0.25rem;">Isi <code>photoUrl</code> di <code>js/data.js</code><br>(${placeholderLabel})</p>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const brandEl = document.getElementById("brand-title");
  if (brandEl) brandEl.textContent = PORTFOLIO_DATA.profile.brandTitle;

  const copyEl = document.getElementById("footer-copy");
  if (copyEl) copyEl.textContent = `© 2026 ${PORTFOLIO_DATA.profile.copyrightName}`;
});
