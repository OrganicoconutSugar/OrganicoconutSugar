#!/usr/bin/env node
/**
 * Neo-Brutalist Bento GitHub Profile README & SVG Generator
 * For: Fairuz Addailamy Harits (@OrganicoconutSugar)
 *
 * Generates dark/light adaptive SVG cards in profile/dist/cards/
 * and compiles README.md + preview.html.
 *
 * Usage:
 *   node profile/generate.mjs
 *   GITHUB_TOKEN=ghp_xxx node profile/generate.mjs  (fetches live GitHub stats)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CARDS_DIR = path.join(ROOT, "profile", "dist", "cards");
const ICONS = JSON.parse(fs.readFileSync(path.join(__dirname, "icons.json"), "utf8"));

fs.mkdirSync(CARDS_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// 1. Profile Configuration (Real Data for @OrganicoconutSugar)
// ---------------------------------------------------------------------------
const USERNAME = "OrganicoconutSugar";

const PROFILE = {
  username: USERNAME,
  firstName: "Fairuz Addailamy",
  lastName: "Harits",
  role: "Network Engineer & Fullstack Web Tinkerer",
  tagline: "Ngulik jaringan dari CLI Cisco & MikroTik sampai bikin aplikasi web & mobile fullstack.",
  status: "OPEN TO COLLABORATION",
  location: "Palembang, Indonesia",
  campus: "ITB PalComTech",
  website: "https://haritsjsx.pages.dev",
  websiteLabel: "haritsjsx.pages.dev",
  githubUrl: `https://github.com/${USERNAME}`,
  email: "mailto:fairuzharits@gmail.com", // ganti dengan email asli kamu
  badges: [
    "MTCNA + MTCRE Certified",
    "Network & Fullstack Builder",
  ],
  now: {
    focus: "Ngulik infrastruktur MikroTik/Cisco sambil ship aplikasi web Laravel, React & Flutter.",
    latestPushRepo: "RumahIjo",
    latestPushDesc: "Portal kost & manajemen penyewa berbasis Laravel 13 + React 19 + Inertia.js",
    latestPushDate: "18 Dec 2026",
    flagshipRepo: "99FOODS",
    flagshipDesc: "Website resmi + POS kasir, Pre-Order, dapur & laporan keuangan kuliner",
  },
  tracks: [
    {
      dot: "#C8F542",
      title: "Fullstack Web Development",
      org: "Laravel 13 · React 19 · TypeScript · Node.js",
      period: "2024 — PRESENT",
      desc: "Bangun POS, portal kost, agenda kuliah & PWA modern.",
    },
    {
      dot: "#6D28D9",
      title: "Mobile App Development",
      org: "Flutter · Dart · Supabase · Firebase",
      period: "2025 — PRESENT",
      desc: "Aplikasi Android & Web lintas platform: LINAKAN & JejakTim.",
    },
    {
      dot: "#FF5E36",
      title: "Network Engineering",
      org: "MikroTik RouterOS · Cisco CLI · Routing",
      period: "2023 — PRESENT",
      desc: "Konfigurasi routing, switching, firewall & jaringan.",
    },
  ],
  education: [
    {
      dot: "#14B8A6",
      school: "ITB PalComTech",
      degree: "Informatika / Jaringan & Rekayasa Web",
      period: "Indonesia · Active",
    },
  ],
  certifications: [
    { code: "MTCNA", name: "MikroTik Certified Network Associate", accent: "#C8F542" },
    { code: "MTCRE", name: "MikroTik Certified Routing Engineer", accent: "#FF6B9D" },
    { code: "CISCO", name: "Cisco CLI Switching & Routing Practice", accent: "#14B8A6" },
  ],
  featuredProjects: [
    {
      slug: "99foods",
      name: "99Foods POS",
      monogram: "9",
      desc1: "Website resmi & dashboard POS kuliner:",
      desc2: "kasir, Pre-Order, dapur & keuangan.",
      lang: "JavaScript · Laravel",
      stars: 2,
      live: true,
      url: "https://99foods.my.id",
      repoUrl: `https://github.com/${USERNAME}/99FOODS`,
      accent: "#C8F542",
      accentInk: "#0B0B0F",
      pattern: "circles",
    },
    {
      slug: "rumahijo",
      name: "RumahIjo",
      monogram: "R",
      desc1: "Portal digital kost & penyewa: cari kamar,",
      desc2: "kelola sewa, tagihan & bukti bayar.",
      lang: "PHP · Laravel 13 · React",
      stars: 2,
      live: false,
      url: `https://github.com/${USERNAME}/RumahIjo`,
      repoUrl: `https://github.com/${USERNAME}/RumahIjo`,
      accent: "#5B3DF5",
      accentInk: "#FFFFFF",
      pattern: "rings",
    },
    {
      slug: "linakan",
      name: "LINAKAN",
      monogram: "L",
      desc1: "Marketplace limbah pangan untuk peternak",
      desc2: "dengan matching & dompet digital.",
      lang: "Dart · Flutter",
      stars: 0,
      live: true,
      url: "https://linakan.vercel.app",
      repoUrl: `https://github.com/${USERNAME}/Linakan`,
      accent: "#14B8A6",
      accentInk: "#0B0B0F",
      pattern: "grid",
    },
    {
      slug: "jejaktim",
      name: "JejakTim",
      monogram: "J",
      desc1: "Ruang kerja tugas kelompok mahasiswa:",
      desc2: "catat tugas, progres, review & jejak tim.",
      lang: "Dart · Flutter · Supabase",
      stars: 0,
      live: false,
      url: `https://github.com/${USERNAME}/JejakTim`,
      repoUrl: `https://github.com/${USERNAME}/JejakTim`,
      accent: "#FF5E36",
      accentInk: "#FFFFFF",
      pattern: "wave",
    },
    {
      slug: "kuliahku",
      name: "KuliahKu",
      monogram: "K",
      desc1: "Agenda kuliah pribadi neo-brutalism untuk",
      desc2: "jadwal kelas, materi, modul & tenggat PR.",
      lang: "TypeScript · React · Docker",
      stars: 0,
      live: false,
      url: `https://github.com/${USERNAME}/Kuliahku`,
      repoUrl: `https://github.com/${USERNAME}/Kuliahku`,
      accent: "#FF6B9D",
      accentInk: "#0B0B0F",
      pattern: "dots",
    },
    {
      slug: "kaskos",
      name: "KasKos",
      monogram: "K",
      desc1: "Keuangan anak kos & split bill PWA offline",
      desc2: "dengan estimasi saldo & Money Mood.",
      lang: "JavaScript · Node.js · PWA",
      stars: 0,
      live: false,
      url: `https://github.com/${USERNAME}/Kaskos`,
      repoUrl: `https://github.com/${USERNAME}/Kaskos`,
      accent: "#C8F542",
      accentInk: "#0B0B0F",
      pattern: "diagonal",
    },
    {
      slug: "photobooth",
      name: "PhotoBooth",
      monogram: "P",
      desc1: "Web app photobooth interaktif dengan",
      desc2: "filter estetik & backend Python.",
      lang: "HTML · CSS · Python",
      stars: 0,
      live: true,
      url: "https://photo-booth-mu-five.vercel.app",
      repoUrl: `https://github.com/${USERNAME}/PhotoBooth`,
      accent: "#5B3DF5",
      accentInk: "#FFFFFF",
      pattern: "circles",
    },
    {
      slug: "portfolio",
      name: "FairuzPortfolio",
      monogram: "F",
      desc1: "Website portofolio pribadi interaktif",
      desc2: "dibangun dengan React, Vite & Tailwind.",
      lang: "JavaScript · React · Vite",
      stars: 0,
      live: true,
      url: "https://fairuzportfolio.vercel.app",
      repoUrl: `https://github.com/${USERNAME}/FairuzPortfolio`,
      accent: "#FF5E36",
      accentInk: "#FFFFFF",
      pattern: "rings",
    },
    {
      slug: "codingclub",
      name: "CodingClub",
      monogram: "C",
      desc1: "Platform web komunitas & latihan ngoding",
      desc2: "berbasis HTML, CSS & vanilla JavaScript.",
      lang: "HTML · JavaScript · CSS",
      stars: 0,
      live: false,
      url: `https://github.com/${USERNAME}/CodingClub`,
      repoUrl: `https://github.com/${USERNAME}/CodingClub`,
      accent: "#14B8A6",
      accentInk: "#0B0B0F",
      pattern: "grid",
    },
  ],
  recentPushes: [
    {
      slug: "recent-1",
      name: "RumahIjo",
      desc: "Portal kost Laravel 13 + React 19",
      lang: "PHP",
      langColor: "#777BB4",
      stars: 2,
      date: "18 Dec 2026",
      url: `https://github.com/${USERNAME}/RumahIjo`,
    },
    {
      slug: "recent-2",
      name: "99FOODS",
      desc: "Website & Dashboard POS 99Foods",
      lang: "JavaScript",
      langColor: "#F7DF1E",
      stars: 2,
      date: "13 Dec 2026",
      url: `https://github.com/${USERNAME}/99FOODS`,
    },
    {
      slug: "recent-3",
      name: "CodingClub",
      desc: "Web komunitas & modul latihan ngoding",
      lang: "HTML",
      langColor: "#E34F26",
      stars: 0,
      date: "02 Dec 2026",
      url: `https://github.com/${USERNAME}/CodingClub`,
    },
  ],
  stack: [
    {
      label: "NETWORKING",
      count: 5,
      color: "#C8F542",
      items: [
        { name: "MikroTik", icon: "mikrotik", color: "#111115", darkColor: "#FFFFFF" },
        { name: "Cisco", icon: "cisco", color: "#1BA0D7" },
        { name: "Linux", icon: "linux", color: "#111115", darkColor: "#FCC624" },
        { name: "Ubuntu", icon: "ubuntu", color: "#E95420" },
        { name: "Docker", icon: "docker", color: "#2496ED" },
      ],
    },
    {
      label: "WEB & MOBILE",
      count: 12,
      color: "#5B3DF5",
      items: [
        { name: "React", icon: "react", color: "#0EA5E9", darkColor: "#61DAFB" },
        { name: "Laravel", icon: "laravel", color: "#FF2D20" },
        { name: "Flutter", icon: "flutter", color: "#02569B", darkColor: "#54C5F8" },
        { name: "Dart", icon: "dart", color: "#0175C2", darkColor: "#38BDF8" },
        { name: "TypeScript", icon: "typescript", color: "#3178C6" },
        { name: "JavaScript", icon: "javascript", color: "#D97706", darkColor: "#F7DF1E" },
        { name: "PHP", icon: "php", color: "#777BB4", darkColor: "#A5B4FC" },
        { name: "Node.js", icon: "nodedotjs", color: "#339933", darkColor: "#5FA04E" },
        { name: "Tailwind CSS", icon: "tailwindcss", color: "#06B6D4" },
        { name: "Vite", icon: "vite", color: "#646CFF", darkColor: "#818CF8" },
        { name: "HTML5", icon: "html5", color: "#E34F26" },
        { name: "CSS", icon: "css", color: "#663399", darkColor: "#A855F7" },
      ],
    },
    {
      label: "DATA & TOOLS",
      count: 7,
      color: "#FF5E36",
      items: [
        { name: "Supabase", icon: "supabase", color: "#16A34A", darkColor: "#3ECF8E" },
        { name: "MySQL", icon: "mysql", color: "#4479A1", darkColor: "#60A5FA" },
        { name: "PostgreSQL", icon: "postgresql", color: "#4169E1", darkColor: "#60A5FA" },
        { name: "Git", icon: "git", color: "#F05032" },
        { name: "GitHub", icon: "github", color: "#111115", darkColor: "#FFFFFF" },
        { name: "Vercel", icon: "vercel", color: "#111115", darkColor: "#FFFFFF" },
        { name: "Figma", icon: "figma", color: "#F24E1E" },
      ],
    },
  ],
  socials: [
    { slug: "github", icon: "github", label: "GitHub", handle: "@OrganicoconutSugar", accent: "#C8F542", url: `https://github.com/${USERNAME}` },
    { slug: "portfolio", icon: "globe", label: "Portfolio", handle: "haritsjsx.pages.dev", accent: "#5B3DF5", url: "https://haritsjsx.pages.dev" },
    { slug: "linkedin", icon: "linkedin", label: "LinkedIn", handle: "Fairuz Addailamy", accent: "#0A66C2", url: "https://linkedin.com/in/addailamy" },
    { slug: "instagram", icon: "instagram", label: "Instagram", handle: "@__addailamy", accent: "#FF6B9D", url: "https://instagram.com/__addailamy" },
    { slug: "whatsapp", icon: "whatsapp", label: "WhatsApp", handle: "Say hi on WA", accent: "#25D366", url: "https://wa.me/6285117473635" },
    { slug: "discord", icon: "discord", label: "Discord", handle: "Let's hang out", accent: "#5865F2", url: "https://discord.com/" },
    { slug: "vercel", icon: "vercel", label: "Vercel", handle: "Live deployments", accent: "#14B8A6", url: "https://haritsjsx.pages.dev" },
    { slug: "email", icon: "gmail", label: "Email", handle: "fairuzharits@gmail", accent: "#FF5E36", url: "mailto:fairuzharits@gmail.com" },
  ],
};

// Default real stats (updated dynamically if GITHUB_TOKEN is available)
let STATS = {
  publicRepos: 20,
  totalStars: 5,
  followers: 4,
  following: 1,
  liveApps: 5,
  sinceYear: 2023,
  languages: [
    { name: "JavaScript", pct: 31, color: "#C8F542" },
    { name: "Dart", pct: 27, color: "#2DD4BF" },
    { name: "PHP", pct: 18, color: "#FF6B9D" },
    { name: "TypeScript", pct: 10, color: "#60A5FA" },
    { name: "CSS", pct: 8, color: "#FBBF24" },
    { name: "Other", pct: 6, color: "#FB923C" },
  ],
};

// ---------------------------------------------------------------------------
// 2. Optional Live GitHub Fetch (runs in GitHub Actions with GITHUB_TOKEN)
// ---------------------------------------------------------------------------
async function maybeFetchLiveGitHubData() {
  const token = process.env.GITHUB_TOKEN;
  const headers = {
    "User-Agent": "OrganicoconutSugar-Profile-Generator",
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, { headers }),
      fetch(`https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=50`, { headers }),
    ]);

    if (!uRes.ok || !rRes.ok) {
      console.log("[info] Using built-in snapshot stats (GitHub API status:", uRes.status, rRes.status, ")");
      return;
    }

    const user = await uRes.json();
    const repos = await rRes.json();
    if (!Array.isArray(repos)) return;

    const nonForks = repos.filter((r) => !r.fork && r.name !== USERNAME);
    STATS.publicRepos = user.public_repos ?? STATS.publicRepos;
    STATS.followers = user.followers ?? STATS.followers;
    STATS.following = user.following ?? STATS.following;
    STATS.totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
    STATS.liveApps = nonForks.filter((r) => Boolean(r.homepage)).length || STATS.liveApps;

    // Update star counts on featured projects
    const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
    for (const proj of PROFILE.featuredProjects) {
      const repoName = proj.repoUrl.split("/").pop().toLowerCase();
      const match = byName.get(repoName);
      if (match) {
        proj.stars = match.stargazers_count || 0;
      }
    }

    // Update recently shipped from latest pushed non-fork repos
    const latest3 = nonForks.slice(0, 3);
    const langColors = {
      JavaScript: "#F7DF1E",
      TypeScript: "#3178C6",
      PHP: "#777BB4",
      Dart: "#00B4AB",
      HTML: "#E34F26",
      CSS: "#563D7C",
      Python: "#3572A5",
    };
    if (latest3.length === 3) {
      PROFILE.recentPushes = latest3.map((r, i) => {
        const d = new Date(r.pushed_at);
        const dateStr = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
        return {
          slug: `recent-${i + 1}`,
          name: r.name,
          desc: (r.description || `Latest update on ${r.name}`).slice(0, 42),
          lang: r.language || "Code",
          langColor: langColors[r.language] || "#C8F542",
          stars: r.stargazers_count || 0,
          date: dateStr,
          url: r.html_url,
        };
      });
      PROFILE.now.latestPushRepo = latest3[0].name;
      PROFILE.now.latestPushDate = PROFILE.recentPushes[0].date;
    }

    console.log("[ok] Synced live GitHub data:", {
      repos: STATS.publicRepos,
      stars: STATS.totalStars,
      followers: STATS.followers,
    });
  } catch (err) {
    console.log("[info] Offline or fetch skipped, using real snapshot stats:", err.message);
  }
}

// ---------------------------------------------------------------------------
// 3. SVG Helpers & Theme Tokens
// ---------------------------------------------------------------------------
const FONT_SANS = "'Inter', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'SFMono-Regular', ui-monospace, Consolas, monospace";

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function themeTokens(mode) {
  if (mode === "dark") {
    return {
      bg: "#141419",
      bgSub: "#1C1C24",
      border: "#2E2E3A",
      shadow: "#000000",
      text: "#F5F5F7",
      muted: "#9CA3AF",
      faint: "#6B7280",
      pillBg: "#20202A",
      pillBorder: "#343444",
    };
  }
  return {
    bg: "#FFFFFF",
    bgSub: "#F4F4F7",
    border: "#111115",
    shadow: "#111115",
    text: "#111115",
    muted: "#52525B",
    faint: "#71717A",
    pillBg: "#F4F4F7",
    pillBorder: "#111115",
  };
}

function writeSvg(filename, content) {
  fs.writeFileSync(path.join(CARDS_DIR, filename), content.trim() + "\n", "utf8");
}

function neoCardShell({ w, h, pad = 6, r = 20, fill, stroke, shadow, strokeWidth = 2.2, shadowOffset = 4 }) {
  const cw = w - pad * 2 - shadowOffset;
  const ch = h - pad * 2 - shadowOffset;
  return `
    <rect x="${pad + shadowOffset}" y="${pad + shadowOffset}" width="${cw}" height="${ch}" rx="${r}" fill="${shadow}" />
    <rect x="${pad}" y="${pad}" width="${cw}" height="${ch}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />
  `;
}

// ---------------------------------------------------------------------------
// 4. Card Generators
// ---------------------------------------------------------------------------

// A. HERO BANNER (900 x 320)
function genHero() {
  const w = 900;
  const h = 320;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(PROFILE.firstName)} ${esc(PROFILE.lastName)}">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#17122B"/>
      <stop offset="55%" stop-color="#111118"/>
      <stop offset="100%" stop-color="#1E1338"/>
    </linearGradient>
    <clipPath id="heroClip">
      <rect x="6" y="6" width="884" height="304" rx="22"/>
    </clipPath>
  </defs>

  <!-- Neo-Brutalist Hard Shadow + Frame -->
  <rect x="10" y="10" width="884" height="304" rx="22" fill="#09090B"/>
  <rect x="6" y="6" width="884" height="304" rx="22" fill="url(#heroBg)" stroke="#C8F542" stroke-width="2.5"/>

  <!-- Geometric Bauhaus / Neo-Brutalist Shapes (Right Side) -->
  <g clip-path="url(#heroClip)">
    <!-- Subtle dot grid -->
    <g opacity="0.16" fill="#FFFFFF">
      ${Array.from({ length: 8 }, (_, r) =>
        Array.from({ length: 10 }, (_, c) => `<circle cx="${580 + c * 32}" cy="${40 + r * 34}" r="1.6"/>`).join("")
      ).join("")}
    </g>

    <!-- Concentric rings -->
    <circle cx="810" cy="240" r="115" fill="none" stroke="#5B3DF5" stroke-width="2" opacity="0.5"/>
    <circle cx="810" cy="240" r="85" fill="none" stroke="#C8F542" stroke-width="2" opacity="0.35"/>

    <!-- Violet rounded square -->
    <rect x="650" y="120" width="118" height="118" rx="24" fill="#5B3DF5" stroke="#09090B" stroke-width="3" transform="rotate(-8 709 179)"/>

    <!-- Acid Lime circle -->
    <circle cx="775" cy="148" r="56" fill="#C8F542" stroke="#09090B" stroke-width="3"/>

    <!-- Hot Pink quarter-circle with 4-point sparkle -->
    <circle cx="848" cy="268" r="68" fill="#FF6B9D" stroke="#09090B" stroke-width="3"/>
    <path d="M812 224 L817 239 L832 244 L817 249 L812 264 L807 249 L792 244 L807 239 Z" fill="#FFFFFF"/>

    <!-- Coral squiggle accent -->
    <path d="M615 268 Q630 250 645 268 T675 268 T705 268" fill="none" stroke="#FF5E36" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- Status Pill (Top Right) -->
  <g transform="translate(656, 30)">
    <rect x="3" y="3" width="210" height="32" rx="16" fill="#09090B"/>
    <rect x="0" y="0" width="210" height="32" rx="16" fill="#C8F542" stroke="#09090B" stroke-width="2"/>
    <circle cx="18" cy="16" r="4.5" fill="#0B0B0F"/>
    <text x="31" y="20" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="#0B0B0F" letter-spacing="0.8">${esc(PROFILE.status)}</text>
  </g>

  <!-- Left Content -->
  <text x="42" y="52" font-family="${FONT_MONO}" font-size="12" font-weight="700" fill="#A5B4FC" letter-spacing="1.6">GITHUB.COM/${esc(PROFILE.username.toUpperCase())}</text>

  <text x="40" y="108" font-family="${FONT_SANS}" font-size="44" font-weight="900" fill="#FFFFFF" letter-spacing="-1.2">${esc(PROFILE.firstName)}</text>
  <text x="40" y="156" font-family="${FONT_SANS}" font-size="44" font-weight="900" fill="#C8F542" letter-spacing="-1.2">${esc(PROFILE.lastName)}.</text>

  <text x="42" y="190" font-family="${FONT_SANS}" font-size="16" font-weight="700" fill="#E5E7EB">${esc(PROFILE.role)}</text>
  <text x="42" y="214" font-family="${FONT_SANS}" font-size="13.5" font-weight="400" fill="#9CA3AF">${esc(PROFILE.tagline)}</text>

  <!-- Role Pills -->
  <g transform="translate(42, 232)">
    <rect x="0" y="0" width="214" height="30" rx="15" fill="#231E3E" stroke="#5B3DF5" stroke-width="1.5"/>
    <text x="16" y="19.5" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="#E0E7FF">⚡ ${esc(PROFILE.badges[0])}</text>

    <rect x="226" y="0" width="246" height="30" rx="15" fill="#1F2421" stroke="#C8F542" stroke-width="1.5"/>
    <text x="242" y="19.5" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="#ECFCCB">🛠 ${esc(PROFILE.badges[1])}</text>
  </g>

  <!-- Bottom Meta -->
  <text x="42" y="290" font-family="${FONT_MONO}" font-size="11.5" font-weight="600" fill="#9CA3AF">${esc(PROFILE.campus)} · ${esc(PROFILE.location)} · ${esc(PROFILE.websiteLabel)}</text>
</svg>`;
  writeSvg("hero.svg", svg);
}

// B. STATS CARD (444 x 260, Electric Violet)
function genStats() {
  const w = 444;
  const h = 260;
  const bars = [22, 34, 28, 48, 40, 62, 54, 72, 66, 84, 76, 92];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="GitHub Stats">
  <defs>
    <linearGradient id="statsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#6D28D9"/>
    </linearGradient>
  </defs>

  ${neoCardShell({ w, h, fill: "url(#statsGrad)", stroke: "#09090B", shadow: "#09090B" })}

  <text x="28" y="38" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="#C7D2FE" letter-spacing="1.4">GITHUB · SINCE ${STATS.sinceYear}</text>

  <text x="28" y="96" font-family="${FONT_SANS}" font-size="54" font-weight="900" fill="#FFFFFF" letter-spacing="-2">${STATS.publicRepos}</text>
  <text x="102" y="80" font-family="${FONT_SANS}" font-size="15" font-weight="800" fill="#FFFFFF">public repos</text>
  <text x="102" y="98" font-family="${FONT_MONO}" font-size="11.5" font-weight="600" fill="#C8F542">9 featured · ${STATS.liveApps} live apps</text>

  <!-- Mini Activity Bar Chart (Top Right) -->
  <g transform="translate(274, 34)">
    ${bars
      .map((bh, i) => {
        const x = i * 11;
        const barH = Math.round(bh * 0.65);
        const y = 62 - barH;
        const fill = i >= 10 ? "#C8F542" : "rgba(255,255,255,0.28)";
        return `<rect x="${x}" y="${y}" width="7" height="${barH}" rx="3.5" fill="${fill}"/>`;
      })
      .join("")}
  </g>

  <!-- 2x2 Metric Sub-Grid -->
  <g transform="translate(28, 124)">
    <rect x="0" y="0" width="184" height="50" rx="12" fill="rgba(9,9,11,0.28)" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
    <text x="14" y="20" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#C7D2FE" letter-spacing="1">STARS EARNED</text>
    <text x="14" y="40" font-family="${FONT_SANS}" font-size="20" font-weight="900" fill="#FFFFFF">${STATS.totalStars}</text>

    <rect x="196" y="0" width="184" height="50" rx="12" fill="rgba(9,9,11,0.28)" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
    <text x="210" y="20" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#C7D2FE" letter-spacing="1">FOLLOWERS</text>
    <text x="210" y="40" font-family="${FONT_SANS}" font-size="20" font-weight="900" fill="#FFFFFF">${STATS.followers}</text>

    <rect x="0" y="60" width="184" height="50" rx="12" fill="rgba(9,9,11,0.28)" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
    <text x="14" y="80" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#C7D2FE" letter-spacing="1">LIVE DEPLOYMENTS</text>
    <text x="14" y="100" font-family="${FONT_SANS}" font-size="20" font-weight="900" fill="#C8F542">${STATS.liveApps} Vercel</text>

    <rect x="196" y="60" width="184" height="50" rx="12" fill="rgba(9,9,11,0.28)" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
    <text x="210" y="80" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="#C7D2FE" letter-spacing="1">CERTIFICATIONS</text>
    <text x="210" y="100" font-family="${FONT_SANS}" font-size="20" font-weight="900" fill="#FFFFFF">MTCNA+RE</text>
  </g>
</svg>`;
  writeSvg("stats.svg", svg);
}

// C. ACTIVITY / PERSONALITY CARD (444 x 260, Acid Lime)
function genActivity() {
  const w = 444;
  const h = 260;
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const heights = [28, 46, 52, 64, 72, 58, 44];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Builder Personality">
  ${neoCardShell({ w, h, fill: "#C8F542", stroke: "#09090B", shadow: "#09090B" })}

  <text x="28" y="38" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="#0B0B0F" letter-spacing="1.4">BUILDER MODE · DUAL STACK</text>

  <!-- Big Headline -->
  <text x="28" y="86" font-family="${FONT_SANS}" font-size="36" font-weight="900" fill="#0B0B0F" letter-spacing="-1.2">Layer 1 → UI</text>

  <!-- Black Personality Pill -->
  <rect x="28" y="100" width="212" height="30" rx="15" fill="#0B0B0F"/>
  <text x="42" y="119.5" font-family="${FONT_MONO}" font-size="11.5" font-weight="800" fill="#C8F542">⚡ Networking &amp; Shipping</text>

  <!-- Circular Progress Ring (Top Right) -->
  <g transform="translate(362, 74)">
    <circle cx="0" cy="0" r="36" fill="none" stroke="rgba(11,11,15,0.16)" stroke-width="8"/>
    <circle cx="0" cy="0" r="36" fill="none" stroke="#0B0B0F" stroke-width="8" stroke-dasharray="192 226" stroke-linecap="round" transform="rotate(-90)"/>
    <text x="0" y="2" text-anchor="middle" font-family="${FONT_SANS}" font-size="16" font-weight="900" fill="#0B0B0F">100%</text>
    <text x="0" y="15" text-anchor="middle" font-family="${FONT_MONO}" font-size="7.5" font-weight="800" fill="#0B0B0F">HANDS-ON</text>
  </g>

  <!-- Dot Matrix Strip -->
  <g transform="translate(28, 146)">
    ${Array.from({ length: 3 }, (_, r) =>
      Array.from({ length: 24 }, (_, c) => {
        const active = (r * 7 + c * 3) % 5 !== 0;
        return `<circle cx="${c * 16 + 4}" cy="${r * 12 + 4}" r="3.2" fill="#0B0B0F" opacity="${active ? "0.85" : "0.18"}"/>`;
      }).join("")
    ).join("")}
  </g>

  <!-- Sun-Sat Bar Chart -->
  <g transform="translate(28, 194)">
    ${days
      .map((d, i) => {
        const x = i * 54;
        const bh = Math.round(heights[i] * 0.48);
        const y = 34 - bh;
        const isPeak = i === 4;
        return `
          <rect x="${x}" y="${y}" width="38" height="${bh}" rx="6" fill="${isPeak ? "#0B0B0F" : "rgba(11,11,15,0.2)"}" stroke="#0B0B0F" stroke-width="${isPeak ? "0" : "1.5"}"/>
          <text x="${x + 19}" y="48" text-anchor="middle" font-family="${FONT_MONO}" font-size="10" font-weight="800" fill="#0B0B0F">${d}</text>
        `;
      })
      .join("")}
  </g>
</svg>`;
  writeSvg("activity.svg", svg);
}

// D. LANGUAGES BAR (900 x 146, Electric Indigo-Violet)
function genLanguages() {
  const w = 900;
  const h = 146;
  const totalBarW = 836;
  let cursor = 0;

  const segments = STATS.languages.map((l) => {
    const segW = Math.max(24, Math.round((l.pct / 100) * totalBarW));
    const x = cursor;
    cursor += segW;
    return { ...l, x, segW };
  });
  // Snap last segment cleanly to totalBarW
  if (segments.length > 0) {
    const last = segments[segments.length - 1];
    last.segW = Math.max(20, totalBarW - last.x);
  }

  const topLang = STATS.languages[0];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Top Languages">
  <defs>
    <linearGradient id="langGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3730A3"/>
      <stop offset="50%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#6D28D9"/>
    </linearGradient>
    <clipPath id="barClip">
      <rect x="0" y="0" width="${totalBarW}" height="18" rx="9"/>
    </clipPath>
  </defs>

  ${neoCardShell({ w, h, fill: "url(#langGrad)", stroke: "#09090B", shadow: "#09090B" })}

  <text x="30" y="36" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="#C7D2FE" letter-spacing="1.4">TOP LANGUAGES · ACROSS REAL REPOSITORIES</text>
  <text x="30" y="72" font-family="${FONT_SANS}" font-size="30" font-weight="900" fill="#FFFFFF" letter-spacing="-0.8">${esc(topLang.name)} <tspan fill="#C8F542">${topLang.pct}%</tspan></text>
  <text x="862" y="68" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="#E0E7FF">Web · Mobile · Backend</text>

  <!-- Stacked Bar -->
  <g transform="translate(30, 86)">
    <rect x="0" y="0" width="${totalBarW}" height="18" rx="9" fill="#09090B"/>
    <g clip-path="url(#barClip)">
      ${segments
        .map((s) => `<rect x="${s.x}" y="0" width="${s.segW}" height="18" fill="${s.color}" stroke="#09090B" stroke-width="2"/>`)
        .join("")}
    </g>
  </g>

  <!-- Legend -->
  <g transform="translate(30, 124)">
    ${STATS.languages
      .map((l, i) => {
        const x = i * 138;
        return `
          <circle cx="${x + 5}" cy="-4" r="5" fill="${l.color}" stroke="#09090B" stroke-width="1.4"/>
          <text x="${x + 16}" y="0" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="#FFFFFF">${esc(l.name)} <tspan fill="#C7D2FE">${l.pct}%</tspan></text>
        `;
      })
      .join("")}
  </g>
</svg>`;
  writeSvg("languages.svg", svg);
}

// E. CURRENTLY / NOW CARD (900 x 154, Dark & Light)
function genNow(mode) {
  const t = themeTokens(mode);
  const w = 900;
  const h = 154;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Currently">
  ${neoCardShell({ w, h, fill: t.bg, stroke: t.border, shadow: t.shadow })}

  <!-- Acid Lime Vertical Accent Bar -->
  <rect x="26" y="26" width="6" height="98" rx="3" fill="#C8F542" stroke="#09090B" stroke-width="1.2"/>

  <text x="46" y="40" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="${t.muted}" letter-spacing="1.4">NOW</text>
  <text x="46" y="68" font-family="${FONT_SANS}" font-size="24" font-weight="900" fill="${t.text}" letter-spacing="-0.6">currently</text>

  <!-- 3 Columns -->
  <g transform="translate(190, 32)">
    <text x="0" y="10" font-family="${FONT_MONO}" font-size="10.5" font-weight="800" fill="#5B3DF5" letter-spacing="1.2">FOCUS</text>
    <text x="0" y="34" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${t.text}">MikroTik/Cisco &amp; Fullstack</text>
    <text x="0" y="54" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Ngulik jaringan sambil ship web</text>
    <text x="0" y="72" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Laravel, React &amp; Flutter.</text>

    <line x1="226" y1="0" x2="226" y2="86" stroke="${t.border}" stroke-width="1.5" opacity="0.5"/>

    <text x="246" y="10" font-family="${FONT_MONO}" font-size="10.5" font-weight="800" fill="#FF5E36" letter-spacing="1.2">LATEST PUSH</text>
    <text x="246" y="34" font-family="${FONT_SANS}" font-size="13.5" font-weight="800" fill="${t.text}">${esc(PROFILE.now.latestPushRepo)}</text>
    <text x="246" y="54" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">Portal kost Laravel 13 + React 19</text>
    <text x="246" y="74" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${t.faint}">Updated ${esc(PROFILE.now.latestPushDate)}</text>

    <line x1="468" y1="0" x2="468" y2="86" stroke="${t.border}" stroke-width="1.5" opacity="0.5"/>

    <text x="488" y="10" font-family="${FONT_MONO}" font-size="10.5" font-weight="800" fill="#14B8A6" letter-spacing="1.2">FLAGSHIP BUILD</text>
    <text x="488" y="34" font-family="${FONT_SANS}" font-size="13.5" font-weight="800" fill="${t.text}">${esc(PROFILE.now.flagshipRepo)}</text>
    <text x="488" y="54" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">POS Kasir, Pre-Order &amp; Dapur</text>
    <text x="488" y="74" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="#14B8A6">● LIVE at 99foods.vercel.app</text>
  </g>
</svg>`;
  writeSvg(`now-${mode}.svg`, svg);
}

// F. FOCUS & TRACKS (444 x 310, Dark & Light)
function genTracks(mode) {
  const t = themeTokens(mode);
  const w = 444;
  const h = 310;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Experience and Tracks">
  ${neoCardShell({ w, h, fill: t.bg, stroke: t.border, shadow: t.shadow })}

  <text x="28" y="38" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="${t.muted}" letter-spacing="1.4">WHAT I BUILD · 3 TRACKS</text>

  <!-- Timeline Vertical Line -->
  <line x1="36" y1="68" x2="36" y2="254" stroke="${t.border}" stroke-width="2" stroke-dasharray="4 4"/>

  ${PROFILE.tracks
    .map((tr, i) => {
      const y = 68 + i * 80;
      return `
        <circle cx="36" cy="${y}" r="7" fill="${tr.dot}" stroke="#09090B" stroke-width="2"/>
        <text x="56" y="${y + 4}" font-family="${FONT_SANS}" font-size="15" font-weight="800" fill="${t.text}">${esc(tr.title)}</text>
        <text x="408" y="${y + 3}" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${t.faint}">${esc(tr.period)}</text>
        <text x="56" y="${y + 23}" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="#5B3DF5">${esc(tr.org)}</text>
        <text x="56" y="${y + 42}" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">${esc(tr.desc)}</text>
      `;
    })
    .join("")}
</svg>`;
  writeSvg(`tracks-${mode}.svg`, svg);
}

// G. EDUCATION & CERTIFICATIONS (444 x 310, Dark & Light)
function genEduCert(mode) {
  const t = themeTokens(mode);
  const w = 444;
  const h = 310;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Education and Certifications">
  ${neoCardShell({ w, h, fill: t.bg, stroke: t.border, shadow: t.shadow })}

  <!-- Education -->
  <text x="28" y="38" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="${t.muted}" letter-spacing="1.4">EDUCATION</text>
  <rect x="28" y="50" width="380" height="66" rx="14" fill="${t.bgSub}" stroke="${t.border}" stroke-width="1.5"/>
  <circle cx="48" cy="74" r="6" fill="#14B8A6" stroke="#09090B" stroke-width="1.8"/>
  <text x="64" y="78" font-family="${FONT_SANS}" font-size="15" font-weight="800" fill="${t.text}">${esc(PROFILE.education[0].school)}</text>
  <text x="64" y="99" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">${esc(PROFILE.education[0].degree)}</text>

  <!-- Certifications -->
  <text x="28" y="144" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="${t.muted}" letter-spacing="1.4">CERTIFICATIONS &amp; NETWORKING</text>
  ${PROFILE.certifications
    .map((c, i) => {
      const y = 158 + i * 44;
      return `
        <rect x="28" y="${y}" width="380" height="36" rx="10" fill="${t.bgSub}" stroke="${t.border}" stroke-width="1.5"/>
        <rect x="36" y="${y + 7}" width="60" height="22" rx="6" fill="${c.accent}" stroke="#09090B" stroke-width="1.5"/>
        <text x="66" y="${y + 22}" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.5" font-weight="900" fill="#0B0B0F">${esc(c.code)}</text>
        <text x="108" y="${y + 22.5}" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="${t.text}">${esc(c.name)}</text>
      `;
    })
    .join("")}
</svg>`;
  writeSvg(`educert-${mode}.svg`, svg);
}

// H. SECTION HEADERS (900 x 54, Dark & Light)
function genSectionHeader(slug, title, subtitle, mode) {
  const t = themeTokens(mode);
  const w = 900;
  const h = 54;
  const sparkleColor = mode === "dark" ? "#C8F542" : "#5B3DF5";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
  <text x="10" y="36" font-family="${FONT_SANS}" font-size="22" font-weight="900" fill="${t.text}" letter-spacing="-0.5"><tspan fill="${sparkleColor}">✦</tspan> ${esc(title)}</text>
  <text x="890" y="34" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${t.muted}">${esc(subtitle)}</text>
</svg>`;
  writeSvg(`h-${slug}-${mode}.svg`, svg);
}

// I. SPLIT-TONE FEATURED PROJECT CARDS (296 x 244, Dark & Light)
function projectPattern(pattern, ink) {
  const op = ink === "#FFFFFF" ? "0.18" : "0.14";
  if (pattern === "circles") {
    return `<circle cx="235" cy="84" r="46" fill="none" stroke="${ink}" stroke-width="2" opacity="${op}"/><circle cx="235" cy="84" r="24" fill="none" stroke="${ink}" stroke-width="2" opacity="${op}"/>`;
  }
  if (pattern === "rings") {
    return `<rect x="196" y="24" width="66" height="66" rx="14" fill="none" stroke="${ink}" stroke-width="2" opacity="${op}" transform="rotate(12 229 57)"/>`;
  }
  if (pattern === "grid") {
    return `<path d="M180 20 V110 M210 20 V110 M240 20 V110 M160 50 H280 M160 80 H280" stroke="${ink}" stroke-width="1.5" opacity="${op}"/>`;
  }
  if (pattern === "wave") {
    return `<path d="M160 82 Q180 58 200 82 T240 82 T280 82" fill="none" stroke="${ink}" stroke-width="4" opacity="${op}" stroke-linecap="round"/>`;
  }
  if (pattern === "dots") {
    return Array.from({ length: 3 }, (_, r) =>
      Array.from({ length: 5 }, (_, c) => `<circle cx="${182 + c * 20}" cy="${36 + r * 20}" r="3" fill="${ink}" opacity="${op}"/>`).join("")
    ).join("");
  }
  return `<path d="M170 110 L260 20 M200 110 L290 20 M140 110 L230 20" stroke="${ink}" stroke-width="2" opacity="${op}"/>`;
}

function genProjectCard(proj, mode) {
  const t = themeTokens(mode);
  const w = 296;
  const h = 244;
  const cw = w - 16;
  const ch = h - 16;
  const clipId = `clip-${proj.slug}-${mode}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(proj.name)}">
  <defs>
    <clipPath id="${clipId}">
      <rect x="6" y="6" width="${cw}" height="${ch}" rx="18"/>
    </clipPath>
  </defs>

  <!-- Neo-Brutalist Hard Shadow -->
  <rect x="10" y="10" width="${cw}" height="${ch}" rx="18" fill="${t.shadow}"/>

  <!-- Split-Tone Card Body -->
  <g clip-path="url(#${clipId})">
    <!-- Top Vivid Banner -->
    <rect x="6" y="6" width="${cw}" height="104" fill="${proj.accent}"/>
    ${projectPattern(proj.pattern, proj.accentInk)}
    <text x="26" y="88" font-family="${FONT_SANS}" font-size="68" font-weight="900" fill="${proj.accentInk}" letter-spacing="-3">${esc(proj.monogram)}</text>

    <!-- Circular Arrow Button -->
    <circle cx="256" cy="36" r="16" fill="#0B0B0F"/>
    <text x="256" y="41" text-anchor="middle" font-family="${FONT_SANS}" font-size="14" font-weight="900" fill="#FFFFFF">↗</text>

    <!-- Divider -->
    <line x1="6" y1="110" x2="${6 + cw}" y2="110" stroke="#09090B" stroke-width="2.2"/>

    <!-- Lower Neutral Surface -->
    <rect x="6" y="110" width="${cw}" height="${ch - 104}" fill="${t.bg}"/>
  </g>

  <!-- Outer Crisp Border -->
  <rect x="6" y="6" width="${cw}" height="${ch}" rx="18" fill="none" stroke="${t.border}" stroke-width="2.2"/>

  <!-- Card Text -->
  <text x="22" y="138" font-family="${FONT_SANS}" font-size="17" font-weight="900" fill="${t.text}" letter-spacing="-0.3">${esc(proj.name)}</text>
  <text x="22" y="160" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">${esc(proj.desc1)}</text>
  <text x="22" y="177" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">${esc(proj.desc2)}</text>

  <!-- Footer Metadata -->
  <text x="22" y="214" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${t.faint}">${proj.stars > 0 ? `★ ${proj.stars} · ` : ""}${esc(proj.lang)}</text>
  ${
    proj.live
      ? `<rect x="226" y="198" width="46" height="22" rx="11" fill="#C8F542" stroke="#09090B" stroke-width="1.6"/>
         <text x="249" y="213" text-anchor="middle" font-family="${FONT_MONO}" font-size="10" font-weight="900" fill="#0B0B0F">LIVE</text>`
      : `<rect x="222" y="198" width="50" height="22" rx="11" fill="${t.bgSub}" stroke="${t.border}" stroke-width="1.4"/>
         <text x="247" y="213" text-anchor="middle" font-family="${FONT_MONO}" font-size="10" font-weight="800" fill="${t.muted}">REPO</text>`
  }
</svg>`;
  writeSvg(`proj-${proj.slug}-${mode}.svg`, svg);
}

// J. RECENTLY SHIPPED CARDS (296 x 122, Dark & Light)
function genRecentCard(item, mode) {
  const t = themeTokens(mode);
  const w = 296;
  const h = 122;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(item.name)}">
  ${neoCardShell({ w, h, r: 16, fill: t.bg, stroke: t.border, shadow: t.shadow })}

  <text x="22" y="34" font-family="${FONT_SANS}" font-size="16" font-weight="900" fill="${t.text}">${esc(item.name)}</text>
  <text x="270" y="33" text-anchor="end" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="${t.faint}">${esc(item.date)}</text>

  <text x="22" y="58" font-family="${FONT_SANS}" font-size="12" fill="${t.muted}">${esc(item.desc)}</text>

  <circle cx="27" cy="90" r="5" fill="${item.langColor}" stroke="#09090B" stroke-width="1.2"/>
  <text x="38" y="94" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${t.text}">${esc(item.lang)}</text>
  ${item.stars > 0 ? `<text x="270" y="94" text-anchor="end" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="#F59E0B">★ ${item.stars}</text>` : `<text x="270" y="94" text-anchor="end" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${t.faint}">public ↗</text>`}
</svg>`;
  writeSvg(`${item.slug}-${mode}.svg`, svg);
}

function renderIcon(slug, x, y, size, fill) {
  const d = ICONS[slug];
  if (!d) return "";
  const scale = (size / 24).toFixed(4);
  return `<g transform="translate(${x}, ${y}) scale(${scale})"><path d="${d}" fill="${fill}"/></g>`;
}

// K. TECH STACK BENTO CARD (900 x 268, Dark & Light — Logo Tiles Only)
function genTechStack(mode) {
  const t = themeTokens(mode);
  const w = 900;
  const h = 268;
  const clipId = `stackClip-${mode}`;
  const totalTools = PROFILE.stack.reduce((acc, g) => acc + g.items.length, 0);

  const rowsSvg = PROFILE.stack
    .map((group, gi) => {
      const y = 70 + gi * 60;
      const tileSize = 42;
      const gap = 10;
      const startX = 194;

      const tiles = group.items
        .map((item, ii) => {
          const x = startX + ii * (tileSize + gap);
          const iconFill = mode === "dark" && item.darkColor ? item.darkColor : item.color;
          return `
            <g>
              <title>${esc(item.name)}</title>
              <rect x="${x + 2}" y="${y + 2}" width="${tileSize}" height="${tileSize}" rx="11" fill="${t.shadow}"/>
              <rect x="${x}" y="${y}" width="${tileSize}" height="${tileSize}" rx="11" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1.6"/>
              ${renderIcon(item.icon, x + 10, y + 10, 22, iconFill)}
            </g>
          `;
        })
        .join("");

      return `
        <rect x="28" y="${y + 9}" width="8" height="24" rx="4" fill="${group.color}" stroke="#09090B" stroke-width="1.2"/>
        <text x="44" y="${y + 25}" font-family="${FONT_MONO}" font-size="11" font-weight="900" fill="${t.text}" letter-spacing="0.8">${esc(group.label)}</text>
        <text x="174" y="${y + 25}" text-anchor="end" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${t.faint}">${group.count}</text>
        ${tiles}
      `;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Tech Stack">
  <defs>
    <clipPath id="${clipId}">
      <rect x="6" y="6" width="884" height="252" rx="20"/>
    </clipPath>
  </defs>

  ${neoCardShell({ w, h, fill: t.bg, stroke: t.border, shadow: t.shadow })}

  <!-- Coral Decorative Corner Arc (signature reference touch) -->
  <g clip-path="url(#${clipId})">
    <circle cx="888" cy="24" r="64" fill="#FF5E36" stroke="#09090B" stroke-width="2.5"/>
    <circle cx="888" cy="24" r="34" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.5"/>
  </g>

  <text x="28" y="40" font-family="${FONT_SANS}" font-size="20" font-weight="900" fill="${t.text}" letter-spacing="-0.4">Tech stack</text>
  <text x="148" y="39" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${t.muted}">${totalTools} tools · daily drivers</text>

  ${rowsSvg}
</svg>`;
  writeSvg(`stack-${mode}.svg`, svg);
}

// L. SOCIAL CONNECT PILLS (222 x 76, Dark & Light — Official Brand Logos)
function genSocialCard(s, mode) {
  const t = themeTokens(mode);
  const w = 222;
  const h = 76;
  const lightAccent = ["#C8F542", "#14B8A6", "#FF6B9D", "#25D366"].includes(s.accent);
  const iconInk = lightAccent ? "#0B0B0F" : "#FFFFFF";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(s.label)}">
  ${neoCardShell({ w, h, r: 14, fill: t.bg, stroke: t.border, shadow: t.shadow, shadowOffset: 3 })}

  <rect x="17" y="19" width="34" height="34" rx="9" fill="${s.accent}" stroke="#09090B" stroke-width="1.8"/>
  ${renderIcon(s.icon, 25, 27, 18, iconInk)}

  <text x="61" y="34" font-family="${FONT_SANS}" font-size="14" font-weight="800" fill="${t.text}">${esc(s.label)}</text>
  <text x="61" y="51" font-family="${FONT_MONO}" font-size="10" font-weight="600" fill="${t.muted}">${esc(s.handle)}</text>

  <text x="198" y="42" text-anchor="end" font-family="${FONT_SANS}" font-size="14" font-weight="900" fill="${t.faint}">↗</text>
</svg>`;
  writeSvg(`social-${s.slug}-${mode}.svg`, svg);
}

// M. FOOTER CTA BANNER (900 x 170) + 3 CTA PILLS (296 x 64)
function genFooterAndCtas() {
  const w = 900;
  const h = 170;
  const footerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Let's build something together">
  <defs>
    <linearGradient id="footGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#17122B"/>
      <stop offset="60%" stop-color="#111118"/>
      <stop offset="100%" stop-color="#231442"/>
    </linearGradient>
    <clipPath id="footClip">
      <rect x="6" y="6" width="884" height="154" rx="20"/>
    </clipPath>
  </defs>

  <rect x="10" y="10" width="884" height="154" rx="20" fill="#09090B"/>
  <rect x="6" y="6" width="884" height="154" rx="20" fill="url(#footGrad)" stroke="#5B3DF5" stroke-width="2.5"/>

  <g clip-path="url(#footClip)">
    <circle cx="834" cy="86" r="54" fill="#C8F542" stroke="#09090B" stroke-width="3"/>
    <rect x="742" y="108" width="90" height="30" rx="15" fill="#FF6B9D" stroke="#09090B" stroke-width="2.5" transform="rotate(-10 787 123)"/>
    <path d="M664 42 Q678 26 692 42 T720 42 T748 42" fill="none" stroke="#FF5E36" stroke-width="4.5" stroke-linecap="round"/>
  </g>

  <text x="38" y="42" font-family="${FONT_MONO}" font-size="11" font-weight="800" fill="#C8F542" letter-spacing="1.6">LET'S TALK</text>
  <text x="38" y="88" font-family="${FONT_SANS}" font-size="34" font-weight="900" fill="#FFFFFF" letter-spacing="-1">Let's build something together.</text>
  <text x="38" y="122" font-family="${FONT_MONO}" font-size="12" font-weight="600" fill="#9CA3AF">${esc(PROFILE.websiteLabel)} · Auto-updated via GitHub Actions</text>
</svg>`;
  writeSvg("footer.svg", footerSvg);

  const ctas = [
    { slug: "cta-portfolio", label: "Visit Portfolio", fill: "#C8F542", ink: "#0B0B0F", pillFill: "#0B0B0F", pillInk: "#C8F542" },
    { slug: "cta-github", label: "Explore Repositories", fill: "#181820", ink: "#FFFFFF", pillFill: "#C8F542", pillInk: "#0B0B0F" },
    { slug: "cta-email", label: "Get in Touch", fill: "#181820", ink: "#FFFFFF", pillFill: "#FF6B9D", pillInk: "#0B0B0F" },
  ];

  for (const c of ctas) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="296" height="64" viewBox="0 0 296 64" role="img" aria-label="${esc(c.label)}">
  ${neoCardShell({ w: 296, h: 64, r: 16, fill: c.fill, stroke: "#09090B", shadow: "#09090B", shadowOffset: 3 })}
  <text x="24" y="37" font-family="${FONT_SANS}" font-size="15" font-weight="900" fill="${c.ink}">${esc(c.label)}</text>
  <circle cx="262" cy="31" r="14" fill="${c.pillFill}"/>
  <text x="262" y="36" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="900" fill="${c.pillInk}">↗</text>
</svg>`;
    writeSvg(`${c.slug}.svg`, svg);
  }
}

// ---------------------------------------------------------------------------
// 5. README.md & Local Preview HTML Generators
// ---------------------------------------------------------------------------
function pic(baseName, width, alt) {
  return `<picture><source media="(prefers-color-scheme: dark)" srcset="profile/dist/cards/${baseName}-dark.svg"><img src="profile/dist/cards/${baseName}-light.svg" width="${width}" alt="${esc(alt)}"></picture>`;
}

function genReadme() {
  const projectLinks = PROFILE.featuredProjects
    .map((p) => `<a href="${p.url}">${pic(`proj-${p.slug}`, "33.33%", `${p.name} — ${p.desc1}`)}</a>`)
    .join("");

  const recentLinks = PROFILE.recentPushes
    .map((r) => `<a href="${r.url}">${pic(r.slug, "33.33%", `${r.name} — ${r.desc}`)}</a>`)
    .join("");

  const socialLinks = PROFILE.socials
    .map((s) => `<a href="${s.url}">${pic(`social-${s.slug}`, "25%", s.label)}</a>`)
    .join("");

  const md = `<!-- GENERATED by profile/generate.mjs. Edit profile/generate.mjs and run \`node profile/generate.mjs\`. -->

<div align="center"><a href="${PROFILE.website}"><img src="profile/dist/cards/hero.svg" width="100%" alt="${esc(PROFILE.firstName)} ${esc(PROFILE.lastName)} — ${esc(PROFILE.role)}"></a></div>

<p align="center"><a href="${PROFILE.githubUrl}"><img src="https://komarev.com/ghpvc/?username=${USERNAME}&label=PROFILE%20VIEWS&color=C8F542&labelColor=0B0B0F&style=flat-square" alt="Profile views"></a></p>

<div align="center"><a href="${PROFILE.githubUrl}"><img src="profile/dist/cards/stats.svg" width="50%" alt="GitHub Stats"></a><a href="${PROFILE.githubUrl}"><img src="profile/dist/cards/activity.svg" width="50%" alt="Builder Mode"></a><a href="${PROFILE.githubUrl}?tab=repositories"><img src="profile/dist/cards/languages.svg" width="100%" alt="Top Languages"></a>${pic("now", "100%", "What I am working on now")}${pic("tracks", "50%", "Focus & Tracks")}${pic("educert", "50%", "Education & Certifications")}${pic("h-projects", "100%", "Featured Projects")}${projectLinks}${pic("h-recent", "100%", "Recently Shipped")}${recentLinks}${pic("stack", "100%", "Tech Stack")}${pic("h-connect", "100%", "Connect")}${socialLinks}</div>

<br>

<details>
<summary><b>More GitHub stats &amp; Contribution Snake</b></summary>
<br>
<div align="center">
  <img src="https://streak-stats.demolab.com/?user=${USERNAME}&theme=radical&hide_border=true" alt="GitHub Streak" />
  <br><br>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/${USERNAME}/${USERNAME}/output/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/${USERNAME}/${USERNAME}/output/github-snake.svg" />
    <img alt="github contribution snake" src="https://raw.githubusercontent.com/${USERNAME}/${USERNAME}/output/github-snake.svg" width="100%" />
  </picture>
</div>
</details>

<br>

<div align="center"><a href="${PROFILE.website}"><img src="profile/dist/cards/footer.svg" width="100%" alt="Let's build something together"></a><a href="${PROFILE.website}"><img src="profile/dist/cards/cta-portfolio.svg" width="33.33%" alt="Visit Portfolio"></a><a href="${PROFILE.githubUrl}?tab=repositories"><img src="profile/dist/cards/cta-github.svg" width="33.33%" alt="Explore Repositories"></a><a href="${PROFILE.email}"><img src="profile/dist/cards/cta-email.svg" width="33.33%" alt="Get in Touch"></a></div>
`;

  fs.writeFileSync(path.join(ROOT, "README.md"), md, "utf8");
}

function genPreviewHtml() {
  const html = `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>OrganicoconutSugar — GitHub Profile README Preview</title>
  <style>
    :root { --bg: #0d1117; --border: #30363d; --text: #e6edf3; }
    [data-theme="light"] { --bg: #ffffff; --border: #d0d7de; --text: #1f2328; }
    body { margin: 0; padding: 24px; background: var(--bg); color: var(--text); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; transition: background 0.2s; }
    .bar { max-width: 900px; margin: 0 auto 16px; display: flex; justify-content: space-between; align-items: center; }
    .btn { background: #C8F542; color: #0B0B0F; border: 2px solid #09090B; border-radius: 10px; padding: 8px 16px; font-weight: 800; cursor: pointer; box-shadow: 3px 3px 0 #09090B; }
    .readme { max-width: 900px; margin: 0 auto; border: 1px solid var(--border); border-radius: 12px; padding: 24px; font-size: 0; line-height: 0; }
    .readme img { vertical-align: top; }
    .readme .views { text-align: center; margin: 12px 0; }
    .readme .spacer { height: 12px; }
  </style>
</head>
<body>
  <div class="bar">
    <strong>OrganicoconutSugar / README.md Preview</strong>
    <button class="btn" id="toggle">Switch to Light Mode</button>
  </div>
  <div class="readme" id="canvas"></div>
  <script>
    const projects = ${JSON.stringify(PROFILE.featuredProjects.map((p) => p.slug))};
    const recents = ${JSON.stringify(PROFILE.recentPushes.map((r) => r.slug))};
    const socials = ${JSON.stringify(PROFILE.socials.map((s) => s.slug))};

    function render(mode) {
      document.documentElement.setAttribute("data-theme", mode);
      document.getElementById("toggle").textContent = mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
      const c = (name, w) => \`<img src="profile/dist/cards/\${name}.svg" style="width:\${w}">\`;
      const m = (name, w) => c(\`\${name}-\${mode}\`, w);

      document.getElementById("canvas").innerHTML = [
        c("hero", "100%"),
        \`<div class="views"><img src="https://komarev.com/ghpvc/?username=${USERNAME}&label=PROFILE%20VIEWS&color=C8F542&labelColor=0B0B0F&style=flat-square"></div>\`,
        c("stats", "50%"),
        c("activity", "50%"),
        c("languages", "100%"),
        m("now", "100%"),
        m("tracks", "50%"),
        m("educert", "50%"),
        m("h-projects", "100%"),
        ...projects.map((s) => m("proj-" + s, "33.333%")),
        m("h-recent", "100%"),
        ...recents.map((s) => m(s, "33.333%")),
        m("stack", "100%"),
        m("h-connect", "100%"),
        ...socials.map((s) => m("social-" + s, "25%")),
        \`<div class="spacer"></div>\`,
        c("footer", "100%"),
        c("cta-portfolio", "33.333%"),
        c("cta-github", "33.333%"),
        c("cta-email", "33.333%"),
      ].join("");
    }

    let current = "dark";
    render(current);
    document.getElementById("toggle").addEventListener("click", () => {
      current = current === "dark" ? "light" : "dark";
      render(current);
    });
  </script>
</body>
</html>`;
  fs.writeFileSync(path.join(ROOT, "preview.html"), html, "utf8");
}

// ---------------------------------------------------------------------------
// 6. Main Entrypoint
// ---------------------------------------------------------------------------
async function main() {
  await maybeFetchLiveGitHubData();

  genHero();
  genStats();
  genActivity();
  genLanguages();
  genFooterAndCtas();

  for (const mode of ["dark", "light"]) {
    genNow(mode);
    genTracks(mode);
    genEduCert(mode);
    genSectionHeader("projects", "Featured projects", "9 real builds · click a card to open", mode);
    genSectionHeader("recent", "Recently shipped", "latest pushes · public repos", mode);
    genSectionHeader("connect", "Connect", "say hi anywhere", mode);
    genTechStack(mode);

    for (const proj of PROFILE.featuredProjects) {
      genProjectCard(proj, mode);
    }
    for (const item of PROFILE.recentPushes) {
      genRecentCard(item, mode);
    }
    for (const social of PROFILE.socials) {
      genSocialCard(social, mode);
    }
  }

  genReadme();
  genPreviewHtml();

  const count = fs.readdirSync(CARDS_DIR).filter((f) => f.endsWith(".svg")).length;
  console.log(`[done] Generated ${count} SVG cards, README.md, and preview.html`);
}

main();
