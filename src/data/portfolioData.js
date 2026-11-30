export const portfolioData = {
  profile: {
    name: "Adip Habibullah",
    tagline: "Here for the people side of growing up.",
    role: "Full Stack & Product Engineer",
    bio: "Passionate about building intuitive web applications, delightful user experiences, machine learning models, and products people love.",
    companies: [
      { name: "Politeknik Negeri Padang", logo: "/asset/icon/pnp.webp", role: "Mahasiswa" },
      { name: "SMAN 1 Padang Gelugur", logo: "/asset/icon/sman1pagel.png", role: "Siswa / Alumni" }
    ],
    skills: ["Web", "Product", "ML", "Tech"]
  },
  projects: [
    {
      id: "routina-landing-page",
      title: "Routina Landing Page",
      category: "Web",
      season: "Nov 2026",
      role: "Role — Web Design & Frontend",
      description:
        "Bilingual (EN/ID) static landing page for Routina, an offline-first daily planner for Android. Features interactive product previews, signed APK release distribution with SHA-256 verification, and full SEO optimization.",
      image: "/images/projects/routina-web/01-hero-showcase.webp",
      images: [
        "/images/projects/routina-web/01-hero-showcase.webp",
        "/images/projects/routina-web/02-angled-grid.webp",
        "/images/projects/routina-web/03-full-page-scroll.webp",
        "/images/projects/routina-web/04-design-system.webp"
      ],
      imageCount: 4,
      tags: ["Astro", "FigCraft", "UI/UX", "SEO", "Vercel"],
      link: "https://routina.web.id"
    },
    {
      id: "routina-mobile-app",
      title: "Routina — Offline Daily Planner",
      category: "Mobile",
      season: "Nov 2026",
      role: "Role — Mobile Dev & UI/UX",
      description:
        "Offline-first Android daily planner built with Flutter and SQLite. Combines a smart calendar, to-do lists with subtasks, routine duration timer, smart scheduling, productivity statistics, and encrypted local backups.",
      image: "/images/projects/routina-app/01-app-angled-showcase.webp",
      images: [
        "/images/projects/routina-app/01-app-angled-showcase.webp",
        "/images/projects/routina-app/02-app-three-screens.webp",
        "/images/projects/routina-app/03-app-routines-timer.webp",
        "/images/projects/routina-app/04-app-scheduling-stats.webp",
        "/images/projects/routina-app/05-app-design-system.webp"
      ],
      imageCount: 5,
      tags: ["Flutter", "SQLite", "Android", "FigCraft", "UI/UX"],
      link: "https://routina.web.id/id/"
    },
    {
      id: "tagihin-landing-page",
      title: "TagihIn Landing Page",
      category: "Web",
      season: "Nov 2026",
      role: "Role — Web Design & Frontend",
      description:
        "Product landing page for TagihIn, a shared bill and boarding-house dues manager. Built with Astro, GSAP, and Lenis smooth scroll featuring interactive app previews, workflow steps, and FAQ.",
      image: "/images/projects/tagihin-web/slide-3.webp",
      images: [
        "/images/projects/tagihin-web/slide-3.webp",
        "/images/projects/tagihin-web/slide-1.webp",
        "/images/projects/tagihin-web/slide-4.webp",
        "/images/projects/tagihin-web/slide-2.webp"
      ],
      imageCount: 4,
      tags: ["Astro", "GSAP", "Lenis", "Figma", "FigCraft"],
      link: "https://tagihin.my.id"
    },
    {
      id: "tagihin-web-app",
      title: "TagihIn — Shared Bill & Dues App",
      category: "Web App",
      season: "Nov 2026",
      role: "Role — Full Stack & UI/UX",
      description:
        "Mobile-first web application for managing boarding-house bills and group dues built with Next.js and Supabase. Create billing rooms, auto-split amounts per period, track payment checklists & history, and trigger WhatsApp reminders via wa.me.",
      image: "/images/projects/tagihin-app/01-app-angled-showcase.webp",
      images: [
        "/images/projects/tagihin-app/01-app-angled-showcase.webp",
        "/images/projects/tagihin-app/02-app-three-screens.webp",
        "/images/projects/tagihin-app/03-app-room-checklist.webp",
        "/images/projects/tagihin-app/04-app-history-account.webp",
        "/images/projects/tagihin-app/05-app-design-system.webp"
      ],
      imageCount: 5,
      tags: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Figma"],
      link: "https://tagihin.my.id"
    },
    {
      id: "apotek-digital-web",
      title: "Apotek Digital — Pharmacy Storefront",
      category: "Web",
      season: "Nov 2026",
      role: "Role — Web Design & Frontend",
      description:
        "Modern pharmacy storefront and real-time medicine stock checker built with React, Vite, Tailwind CSS, and GSAP. Features category browsing, prescription indicators, pharmacist WhatsApp consultation, and live inventory synchronization.",
      image: "/images/projects/apotek-digital-web/slide-01.webp",
      images: [
        "/images/projects/apotek-digital-web/slide-01.webp",
        "/images/projects/apotek-digital-web/slide-02.webp",
        "/images/projects/apotek-digital-web/slide-03.webp",
        "/images/projects/apotek-digital-web/slide-04.webp",
        "/images/projects/apotek-digital-web/slide-05.webp",
        "/images/projects/apotek-digital-web/slide-06.webp",
        "/images/projects/apotek-digital-web/slide-07.webp"
      ],
      imageCount: 7,
      tags: ["React", "Vite", "Tailwind CSS", "GSAP", "TypeScript"]
    },
    {
      id: "apotek-digital-dashboard",
      title: "Apotek Digital — POS & Management Dashboard",
      category: "Web App",
      season: "Nov 2026",
      role: "Role — Full Stack & UI/UX",
      description:
        "End-to-end pharmacy operations dashboard built with Laravel, Livewire, and Tailwind CSS. Includes real-time sales analytics, POS cashier, medicine & category inventory, stock mutation & opname tracking, transaction history, reports, and role-based user management.",
      image: "/images/projects/apotek-digital-dashboard/dashboard.webp",
      images: [
        "/images/projects/apotek-digital-dashboard/dashboard.webp",
        "/images/projects/apotek-digital-dashboard/pos.webp",
        "/images/projects/apotek-digital-dashboard/obat.webp",
        "/images/projects/apotek-digital-dashboard/kategori.webp",
        "/images/projects/apotek-digital-dashboard/mutasi.webp",
        "/images/projects/apotek-digital-dashboard/stok-opname.webp",
        "/images/projects/apotek-digital-dashboard/riwayat.webp",
        "/images/projects/apotek-digital-dashboard/laporan.webp",
        "/images/projects/apotek-digital-dashboard/users.webp",
        "/images/projects/apotek-digital-dashboard/login.webp"
      ],
      imageCount: 10,
      tags: ["Laravel", "Livewire", "Tailwind CSS", "Vite", "PHP"]
    }
  ],
  blogs: []
};
