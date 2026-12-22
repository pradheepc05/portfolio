/**
 * Generates every raster brand asset from code so the repository contains no
 * fabricated photos or screenshots:
 *
 *   public/images/profile.webp            (900 × 1125 monogram poster)
 *   public/images/projects/*.webp         (1280 × 800 project cover art)
 *   public/og-image.png                   (1200 × 630 social share card)
 *   src/app/apple-icon.png                (180 × 180 touch icon)
 *
 * Run with: npm run assets
 * Replace the generated placeholder files with real artwork whenever it exists.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const projectsDir = path.join(publicDir, "images", "projects");

const SANS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const MONO = "Consolas, 'Courier New', monospace";
const SERIF = "Georgia, 'Times New Roman', serif";

const ACCENTS = {
  blue: { a: "#6ea0ff", b: "#9b7bff", c: "#5fe7f4", deep: "#1a2a6b" },
  cyan: { a: "#5fe7f4", b: "#4aa8ff", c: "#6ea0ff", deep: "#0d3a55" },
  violet: { a: "#a688ff", b: "#e07bff", c: "#6ea0ff", deep: "#2f1d68" },
};

const esc = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ------------------------------------------------------------------ */
/*  Project covers (1280 × 800)                                        */
/* ------------------------------------------------------------------ */

const covers = [
  {
    id: "nila-ai",
    accent: "blue",
    line1: "Nila",
    line2: "AI",
    subtitle: "Personal AI companion & OS interface",
    kicker: "IN DEVELOPMENT",
    index: "01",
    motif: (p) => `
      <g transform="translate(942 392)">
        <circle r="268" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="2"/>
        <circle r="214" fill="none" stroke="${p.a}" stroke-opacity="0.55" stroke-width="3" stroke-dasharray="4 16" stroke-linecap="round"/>
        <circle r="160" fill="none" stroke="${p.b}" stroke-opacity="0.45" stroke-width="2"/>
        <circle r="118" fill="url(#orb)" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
        <ellipse cx="0" cy="0" rx="118" ry="38" fill="none" stroke="${p.c}" stroke-opacity="0.55" stroke-width="2" transform="rotate(-22)"/>
        <ellipse cx="0" cy="0" rx="118" ry="38" fill="none" stroke="${p.a}" stroke-opacity="0.45" stroke-width="2" transform="rotate(38)"/>
        <circle cx="0" cy="-168" r="12" fill="${p.c}"/>
        <circle cx="0" cy="-168" r="26" fill="${p.c}" fill-opacity="0.18"/>
        <circle cx="186" cy="106" r="9" fill="${p.b}"/>
        <circle cx="186" cy="106" r="20" fill="${p.b}" fill-opacity="0.18"/>
        <circle cx="-152" cy="150" r="7" fill="${p.a}"/>
        <path d="M-44 -6 C-44 -34, 44 -34, 44 -6 C44 14, 22 20, 8 20 L-14 36 L-12 18 C-28 16, -44 10, -44 -6Z" fill="rgba(255,255,255,0.9)" fill-opacity="0.14" stroke="rgba(255,255,255,0.65)" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="-16" cy="-4" r="4.5" fill="${p.c}"/>
        <circle cx="0" cy="-4" r="4.5" fill="${p.c}"/>
        <circle cx="16" cy="-4" r="4.5" fill="${p.c}"/>
      </g>`,
  },
  {
    id: "seafood-store",
    accent: "cyan",
    line1: "7 Brothers",
    line2: "Sea Foods",
    subtitle: "Full-stack e-commerce platform",
    kicker: "FULL-STACK WEBSITE",
    index: "02",
    motif: (p) => `
      <g>
        <circle cx="968" cy="318" r="148" fill="url(#sun)"/>
        <circle cx="968" cy="318" r="196" fill="none" stroke="${p.a}" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="3 14"/>
        <path d="M0 606 C 160 556, 320 644, 500 608 S 800 552, 970 590 S 1190 626, 1280 572 L1280 800 L0 800 Z" fill="${p.a}" fill-opacity="0.1"/>
        <path d="M0 656 C 180 612, 330 694, 520 660 S 830 614, 1000 652 S 1200 682, 1280 638 L1280 800 L0 800 Z" fill="${p.b}" fill-opacity="0.13"/>
        <path d="M0 706 C 200 670, 360 740, 560 712 S 860 674, 1040 706 S 1210 730, 1280 696 L1280 800 L0 800 Z" fill="${p.deep}" fill-opacity="0.82"/>
        <path d="M0 606 C 160 556, 320 644, 500 608 S 800 552, 970 590 S 1190 626, 1280 572" fill="none" stroke="${p.a}" stroke-opacity="0.62" stroke-width="3" stroke-linecap="round"/>
        <path d="M0 706 C 200 670, 360 740, 560 712 S 860 674, 1040 706 S 1210 730, 1280 696" fill="none" stroke="${p.c}" stroke-opacity="0.4" stroke-width="3" stroke-linecap="round"/>
      </g>`,
  },
  {
    id: "ai-interview",
    accent: "violet",
    line1: "AI Interview",
    line2: "Practice",
    subtitle: "AI-powered interview preparation",
    kicker: "INTERVIEW PREP PLATFORM",
    index: "03",
    motif: (p) => {
      const bars = [34, 72, 118, 158, 104, 208, 150, 252, 186, 296, 232, 284, 172, 198, 128, 142, 84, 62, 36];
      const bw = 16;
      const gap = 13;
      const total = bars.length * bw + (bars.length - 1) * gap;
      const startX = 946 - total / 2;
      const rects = bars
        .map((h, i) => {
          const x = startX + i * (bw + gap);
          const y = 392 - h / 2;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h}" rx="${bw / 2}" fill="url(#bar)" fill-opacity="${(0.55 + (h / 296) * 0.45).toFixed(2)}"/>`;
        })
        .join("");
      return `
      <g>
        <circle cx="946" cy="392" r="286" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
        <circle cx="946" cy="392" r="222" fill="url(#halo)"/>
        ${rects}
        <g transform="translate(946 392)">
          <circle r="46" fill="rgba(5,6,11,0.72)" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
          <rect x="-11" y="-24" width="22" height="34" rx="11" fill="${p.c}"/>
          <path d="M-21 -2 A21 21 0 0 0 21 -2" fill="none" stroke="${p.c}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M0 20 V30 M-10 30 H10" fill="none" stroke="${p.c}" stroke-width="3.5" stroke-linecap="round"/>
        </g>
      </g>`;
    },
  },
  {
    id: "smartmart",
    accent: "blue",
    line1: "Smart",
    line2: "Mart",
    subtitle: "Billing & inventory management",
    kicker: "SUPERMARKET SYSTEM",
    index: "04",
    motif: (p) => `
      <g transform="translate(948 392)">
        <circle r="282" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
        <circle r="220" fill="url(#halo)"/>
        <g transform="rotate(-7) translate(-16 -10)">
          <rect x="-150" y="-190" width="300" height="392" rx="26" fill="rgba(9,13,28,0.86)" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
          <rect x="-150" y="-190" width="300" height="70" rx="26" fill="${p.a}" fill-opacity="0.16"/>
          <circle cx="-104" cy="-155" r="15" fill="${p.c}" fill-opacity="0.85"/>
          <rect x="-78" y="-164" width="120" height="8" rx="4" fill="rgba(255,255,255,0.55)"/>
          <rect x="-78" y="-148" width="74" height="7" rx="3.5" fill="rgba(255,255,255,0.25)"/>
          <g>
            ${Array.from({ length: 18 }, (_, i) => {
              const widths = [5, 2, 7, 3, 2, 8, 4, 2, 6, 3, 9, 2, 4, 7, 2, 5, 3, 8];
              const w = widths[i % widths.length];
              const x = -112 + i * 12.6;
              return `<rect x="${x}" y="-84" width="${w}" height="96" rx="1.5" fill="rgba(255,255,255,0.82)"/>`;
            }).join("")}
          </g>
          <rect x="-112" y="34" width="224" height="2" fill="rgba(255,255,255,0.16)"/>
          <rect x="-112" y="58" width="112" height="9" rx="4.5" fill="rgba(255,255,255,0.34)"/>
          <rect x="-112" y="82" width="156" height="8" rx="4" fill="rgba(255,255,255,0.18)"/>
          <rect x="-112" y="128" width="84" height="30" rx="15" fill="rgba(95,231,244,0.24)" stroke="${p.c}" stroke-opacity="0.6" stroke-width="1.5"/>
        </g>
        <g transform="translate(120 148)">
          <circle r="62" fill="rgba(5,6,11,0.86)" stroke="${p.c}" stroke-opacity="0.55" stroke-width="2"/>
          <path d="M-22 -10 H22 L15 20 H-15 Z" fill="none" stroke="${p.c}" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M-11 -10 C -11 -28, 11 -28, 11 -10" fill="none" stroke="${p.c}" stroke-width="3.5" stroke-linecap="round"/>
        </g>
      </g>`,
  },
  {
    id: "student-management",
    accent: "cyan",
    line1: "Student",
    line2: "Management",
    subtitle: "Academic information management",
    kicker: "RECORDS SYSTEM",
    index: "05",
    motif: (p) => `
      <g transform="translate(950 392)">
        <circle r="278" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
        <circle r="212" fill="url(#halo)"/>
        <g transform="rotate(-5)">
          <rect x="-186" y="-228" width="186" height="456" rx="26" fill="rgba(8,11,24,0.8)" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
          <rect x="-40" y="-128" width="236" height="330" rx="28" fill="rgba(12,18,38,0.94)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
          <rect x="0" y="-96" width="156" height="30" rx="15" fill="${p.a}" fill-opacity="0.22" stroke="${p.a}" stroke-opacity="0.58" stroke-width="1.5"/>
          <circle cx="30" cy="-8" r="42" fill="rgba(255,255,255,0.07)" stroke="${p.a}" stroke-opacity="0.75" stroke-width="3"/>
          <circle cx="30" cy="-21" r="14" fill="${p.c}" fill-opacity="0.85"/>
          <path d="M2 22 C4 2, 56 2, 58 22" fill="${p.c}" fill-opacity="0.7"/>
          <rect x="-108" y="60" width="128" height="10" rx="5" fill="rgba(255,255,255,0.6)"/>
          <rect x="-108" y="84" width="84" height="9" rx="4.5" fill="rgba(255,255,255,0.28)"/>
          <rect x="-108" y="114" width="168" height="8" rx="4" fill="rgba(255,255,255,0.18)"/>
          <rect x="-108" y="138" width="132" height="8" rx="4" fill="rgba(255,255,255,0.14)"/>
          <rect x="-108" y="166" width="44" height="9" rx="4.5" fill="${p.a}" fill-opacity="0.55"/>
        </g>
      </g>`,
  },
  {
    id: "library-management",
    accent: "violet",
    line1: "Library",
    line2: "Management",
    subtitle: "Library operations management",
    kicker: "CATALOGUE SYSTEM",
    index: "06",
    motif: (p) => {
      const spines = [
        { x: 760, w: 42, h: 300, c: p.b },
        { x: 810, w: 34, h: 250, c: p.a },
        { x: 852, w: 52, h: 340, c: p.c },
        { x: 912, w: 38, h: 280, c: p.b },
        { x: 958, w: 46, h: 362, c: p.a },
        { x: 1012, w: 36, h: 262, c: p.c },
        { x: 1056, w: 54, h: 318, c: p.b },
        { x: 1118, w: 40, h: 290, c: p.a },
      ];
      const base = 592;
      const rects = spines
        .map(
          (s, i) => `
            <rect x="${s.x}" y="${base - s.h}" width="${s.w}" height="${s.h}" rx="9" fill="${s.c}" fill-opacity="${i % 2 === 0 ? 0.78 : 0.46}" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
            <rect x="${s.x + 8}" y="${base - s.h + 26}" width="${s.w - 16}" height="5" rx="2.5" fill="rgba(5,6,11,0.5)"/>
            <rect x="${s.x + 8}" y="${base - 44}" width="${s.w - 16}" height="5" rx="2.5" fill="rgba(5,6,11,0.42)"/>`,
        )
        .join("");
      return `
      <g>
        <circle cx="968" cy="352" r="272" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
        <circle cx="968" cy="352" r="206" fill="url(#halo)"/>
        ${rects}
        <g transform="rotate(14 1184 592)">
          <rect x="1164" y="300" width="42" height="292" rx="9" fill="${p.c}" fill-opacity="0.6" stroke="rgba(255,255,255,0.24)" stroke-width="2"/>
        </g>
        <rect x="724" y="${base}" width="462" height="16" rx="8" fill="rgba(255,255,255,0.2)"/>
        <rect x="748" y="${base + 30}" width="414" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
      </g>`;
    },
  },
  {
    id: "smart-queue",
    accent: "cyan",
    line1: "Smart",
    line2: "Queue",
    subtitle: "Intelligent queue management",
    kicker: "CONCEPT · PYTHON · REACT",
    index: "07",
    motif: (p) => {
      const tokens = [
        { x: -252, y: 64, c: p.b },
        { x: -152, y: 42, c: p.a },
        { x: -52, y: 20, c: p.c },
      ]
        .map(
          (t) => `
        <g transform="translate(${t.x} ${t.y})">
          <rect x="-40" y="-54" width="80" height="108" rx="24" fill="rgba(9,13,28,0.84)" stroke="${t.c}" stroke-opacity="0.5" stroke-width="2"/>
          <circle cx="0" cy="-14" r="14" fill="${t.c}" fill-opacity="0.82"/>
          <path d="M-23 30 C-21 8, 21 8, 23 30 Z" fill="${t.c}" fill-opacity="0.55"/>
        </g>`,
        )
        .join("");
      return `
      <g>
        <circle cx="950" cy="392" r="286" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
        <circle cx="950" cy="392" r="220" fill="url(#halo)"/>
        <g transform="translate(950 392)">
          <path d="M-170 60 H-112" stroke="${p.c}" stroke-opacity="0.4" stroke-width="2.5" stroke-dasharray="3 11" stroke-linecap="round"/>
          <path d="M-70 38 H-24" stroke="${p.c}" stroke-opacity="0.4" stroke-width="2.5" stroke-dasharray="3 11" stroke-linecap="round"/>
          <path d="M30 16 H78" stroke="${p.c}" stroke-opacity="0.4" stroke-width="2.5" stroke-dasharray="3 11" stroke-linecap="round"/>
          ${tokens}
          <g transform="translate(158 0)">
            <rect x="-74" y="-152" width="164" height="304" rx="34" fill="rgba(9,13,28,0.88)" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
            <rect x="-48" y="-122" width="112" height="38" rx="19" fill="${p.a}" fill-opacity="0.2" stroke="${p.a}" stroke-opacity="0.6" stroke-width="1.5"/>
            <circle cx="8" cy="4" r="46" fill="rgba(5,6,11,0.55)" stroke="${p.c}" stroke-opacity="0.7" stroke-width="3"/>
            <path d="M8 -26 V4 L32 18" fill="none" stroke="${p.c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="-48" y="78" width="112" height="10" rx="5" fill="rgba(255,255,255,0.26)"/>
            <rect x="-48" y="104" width="70" height="9" rx="4.5" fill="rgba(255,255,255,0.14)"/>
          </g>
        </g>
      </g>`;
    },
  },
];

function coverSvg(project) {
  const p = ACCENTS[project.accent];
  const titleSize = project.line1.length > 10 ? 92 : 106;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800" viewBox="0 0 1280 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0c1226"/>
      <stop offset="0.55" stop-color="#070a16"/>
      <stop offset="1" stop-color="#04050b"/>
    </linearGradient>
    <radialGradient id="glowA" cx="0.76" cy="0.46" r="0.56">
      <stop offset="0" stop-color="${p.a}" stop-opacity="0.36"/>
      <stop offset="0.55" stop-color="${p.b}" stop-opacity="0.12"/>
      <stop offset="1" stop-color="${p.b}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0.04" cy="1" r="0.55">
      <stop offset="0" stop-color="${p.b}" stop-opacity="0.24"/>
      <stop offset="1" stop-color="${p.b}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ink" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.55" stop-color="#dbe4ff"/>
      <stop offset="1" stop-color="${p.a}"/>
    </linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#04050b" stop-opacity="0"/>
      <stop offset="1" stop-color="#04050b" stop-opacity="0.82"/>
    </linearGradient>
    <linearGradient id="accentLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${p.a}"/>
      <stop offset="1" stop-color="${p.c}"/>
    </linearGradient>
    <radialGradient id="orb" cx="0.36" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#dfe8ff"/>
      <stop offset="0.28" stop-color="${p.a}"/>
      <stop offset="0.66" stop-color="${p.deep}"/>
      <stop offset="1" stop-color="#05060b"/>
    </radialGradient>
    <radialGradient id="sun" cx="0.42" cy="0.36" r="0.75">
      <stop offset="0" stop-color="#f3fdff"/>
      <stop offset="0.35" stop-color="${p.a}" stop-opacity="0.92"/>
      <stop offset="1" stop-color="${p.b}" stop-opacity="0.12"/>
    </radialGradient>
    <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${p.a}" stop-opacity="0.24"/>
      <stop offset="1" stop-color="${p.a}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.c}"/>
      <stop offset="0.5" stop-color="${p.a}"/>
      <stop offset="1" stop-color="${p.b}"/>
    </linearGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" fill="none" stroke="rgba(255,255,255,0.042)" stroke-width="1"/>
    </pattern>
    <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.78">
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.5"/>
    </radialGradient>
  </defs>

  <rect width="1280" height="800" fill="url(#bg)"/>
  <rect width="1280" height="800" fill="url(#grid)"/>
  <rect width="1280" height="800" fill="url(#glowA)"/>
  <rect width="1280" height="800" fill="url(#glowB)"/>

  ${project.motif(p)}

  <rect y="520" width="1280" height="280" fill="url(#fade)"/>
  <rect width="1280" height="800" fill="url(#vignette)"/>

  <!-- Top meta -->
  <text x="72" y="88" font-family="${MONO}" font-size="17" letter-spacing="3.5" fill="#8691b0">PLACEHOLDER COVER · REPLACE WITH REAL SCREENSHOT</text>
  <text x="1208" y="88" text-anchor="end" font-family="${MONO}" font-size="17" letter-spacing="3.5" fill="#8691b0">PRADHEEP C · ${project.index}/07</text>
  <line x1="72" y1="116" x2="1208" y2="116" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>

  <!-- Wordmark -->
  <rect x="72" y="266" width="64" height="5" rx="2.5" fill="url(#accentLine)"/>
  <text x="68" y="398" font-family="${SANS}" font-weight="700" font-size="${titleSize}" letter-spacing="-4" fill="url(#ink)">${esc(project.line1)}</text>
  <text x="68" y="502" font-family="${SANS}" font-weight="700" font-size="${titleSize}" letter-spacing="-4" fill="url(#ink)">${esc(project.line2)}</text>
  <text x="72" y="566" font-family="${SANS}" font-size="27" fill="#a7b1cd">${esc(project.subtitle)}</text>

  <!-- Bottom meta -->
  <line x1="72" y1="706" x2="1208" y2="706" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
  <text x="72" y="750" font-family="${MONO}" font-size="18" letter-spacing="3.5" fill="${p.a}">${esc(project.kicker)}</text>
  <text x="1208" y="750" text-anchor="end" font-family="${MONO}" font-size="18" letter-spacing="3.5" fill="#7f8aad">PROJECT ${project.index} / 07</text>
</svg>`;
}

/* ------------------------------------------------------------------ */
/*  Profile poster (900 × 1125)                                        */
/* ------------------------------------------------------------------ */

function profileSvg() {
  const p = ACCENTS.blue;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1125" viewBox="0 0 900 1125">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#0d1530"/>
      <stop offset="0.5" stop-color="#070b18"/>
      <stop offset="1" stop-color="#04050b"/>
    </linearGradient>
    <radialGradient id="glowA" cx="0.72" cy="0.3" r="0.62">
      <stop offset="0" stop-color="${p.a}" stop-opacity="0.42"/>
      <stop offset="0.55" stop-color="${p.b}" stop-opacity="0.16"/>
      <stop offset="1" stop-color="${p.b}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0.1" cy="0.96" r="0.6">
      <stop offset="0" stop-color="${p.b}" stop-opacity="0.32"/>
      <stop offset="1" stop-color="${p.b}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ink" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9dc0ff"/>
      <stop offset="0.5" stop-color="#c0a9ff"/>
      <stop offset="1" stop-color="#6fe9f5"/>
    </linearGradient>
    <radialGradient id="orb" cx="0.36" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#dfe8ff"/>
      <stop offset="0.3" stop-color="${p.a}"/>
      <stop offset="0.68" stop-color="${p.deep}"/>
      <stop offset="1" stop-color="#05060b"/>
    </radialGradient>
    <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M56 0H0V56" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1"/>
    </pattern>
    <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.8">
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.52"/>
    </radialGradient>
  </defs>

  <rect width="900" height="1125" fill="url(#bg)"/>
  <rect width="900" height="1125" fill="url(#grid)"/>
  <rect width="900" height="1125" fill="url(#glowA)"/>
  <rect width="900" height="1125" fill="url(#glowB)"/>

  <!-- Orbit artwork -->
  <g transform="translate(450 470)">
    <circle r="318" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="2"/>
    <circle r="250" fill="none" stroke="${p.a}" stroke-opacity="0.5" stroke-width="3" stroke-dasharray="5 18" stroke-linecap="round"/>
    <circle r="190" fill="none" stroke="${p.b}" stroke-opacity="0.4" stroke-width="2"/>
    <ellipse cx="0" cy="0" rx="300" ry="96" fill="none" stroke="${p.c}" stroke-opacity="0.4" stroke-width="2.5" transform="rotate(-24)"/>
    <ellipse cx="0" cy="0" rx="270" ry="84" fill="none" stroke="${p.a}" stroke-opacity="0.38" stroke-width="2.5" transform="rotate(34)"/>
    <circle cx="-238" cy="-150" r="11" fill="${p.c}"/>
    <circle cx="252" cy="128" r="13" fill="${p.b}"/>
    <circle cx="252" cy="128" r="30" fill="${p.b}" fill-opacity="0.2"/>
    <path d="M0 -208 L182 -104 L182 104 L0 208 L-182 104 L-182 -104 Z" fill="url(#orb)" fill-opacity="0.16" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
    <text x="0" y="74" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="236" letter-spacing="-12" fill="url(#ink)">PC</text>
  </g>

  <rect width="900" height="1125" fill="url(#vignette)"/>

  <!-- Top meta -->
  <text x="64" y="84" font-family="${MONO}" font-size="17" letter-spacing="4" fill="#8b96b4">PORTFOLIO · 2026</text>
  <text x="836" y="84" text-anchor="end" font-family="${MONO}" font-size="17" letter-spacing="4" fill="#8b96b4">PLACEHOLDER PORTRAIT</text>
  <line x1="64" y1="110" x2="836" y2="110" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>

  <!-- Bottom identity -->
  <text x="64" y="918" font-family="${SANS}" font-weight="700" font-size="74" letter-spacing="-3.5" fill="#f2f5fc">Pradheep C</text>
  <text x="66" y="968" font-family="${SANS}" font-size="26" fill="#a7b1cd">Software Engineer · AI Builder</text>
  <text x="66" y="1006" font-family="${SANS}" font-size="24" fill="#7f8aad">Integrated M.Sc. Software Engineering · 2022–2027</text>
  <line x1="64" y1="1040" x2="836" y2="1040" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
  <text x="64" y="1080" font-family="${MONO}" font-size="17" letter-spacing="3.5" fill="#8b96b4">ANNAMALAI UNIVERSITY</text>
  <text x="836" y="1080" text-anchor="end" font-family="${MONO}" font-size="17" letter-spacing="3.5" fill="#8b96b4">TAMIL NADU, INDIA</text>
</svg>`;
}

/* ------------------------------------------------------------------ */
/*  Open Graph card (1200 × 630)                                       */
/* ------------------------------------------------------------------ */

function ogSvg() {
  const p = ACCENTS.blue;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1124"/>
      <stop offset="0.55" stop-color="#060913"/>
      <stop offset="1" stop-color="#04050b"/>
    </linearGradient>
    <radialGradient id="glowA" cx="0.84" cy="0.42" r="0.58">
      <stop offset="0" stop-color="${p.a}" stop-opacity="0.4"/>
      <stop offset="0.55" stop-color="${p.b}" stop-opacity="0.14"/>
      <stop offset="1" stop-color="${p.b}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0.04" cy="1" r="0.55">
      <stop offset="0" stop-color="${p.b}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${p.b}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ink" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.6" stop-color="#dfe7ff"/>
      <stop offset="1" stop-color="${p.a}"/>
    </linearGradient>
    <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#6ea0ff"/>
      <stop offset="0.5" stop-color="#a688ff"/>
      <stop offset="1" stop-color="#5fe7f4"/>
    </linearGradient>
    <radialGradient id="orb" cx="0.36" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#dfe8ff"/>
      <stop offset="0.3" stop-color="${p.a}"/>
      <stop offset="0.68" stop-color="${p.deep}"/>
      <stop offset="1" stop-color="#05060b"/>
    </radialGradient>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glowA)"/>
  <rect width="1200" height="630" fill="url(#glowB)"/>

  <!-- Orbit artwork on the right -->
  <g transform="translate(1010 330)">
    <circle r="236" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="2"/>
    <circle r="186" fill="none" stroke="${p.a}" stroke-opacity="0.5" stroke-width="2.5" stroke-dasharray="4 15" stroke-linecap="round"/>
    <circle r="136" fill="none" stroke="${p.b}" stroke-opacity="0.4" stroke-width="2"/>
    <ellipse cx="0" cy="0" rx="226" ry="72" fill="none" stroke="${p.c}" stroke-opacity="0.42" stroke-width="2" transform="rotate(-24)"/>
    <ellipse cx="0" cy="0" rx="204" ry="64" fill="none" stroke="${p.a}" stroke-opacity="0.38" stroke-width="2" transform="rotate(34)"/>
    <circle cx="-152" cy="118" r="8" fill="${p.c}"/>
    <circle cx="184" cy="-104" r="10" fill="${p.b}"/>
    <circle cx="184" cy="-104" r="24" fill="${p.b}" fill-opacity="0.2"/>
    <path d="M0 -150 L132 -75 L132 75 L0 150 L-132 75 L-132 -75 Z" fill="url(#orb)" fill-opacity="0.2" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
    <text x="0" y="52" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="168" letter-spacing="-9" fill="url(#grad)">PC</text>
  </g>

  <!-- Copy -->
  <text x="72" y="92" font-family="${MONO}" font-size="17" letter-spacing="4.5" fill="#5fe7f4">PORTFOLIO · 2026</text>
  <line x1="72" y1="114" x2="652" y2="114" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>

  <text x="66" y="234" font-family="${SANS}" font-weight="700" font-size="112" letter-spacing="-6" fill="url(#ink)">Pradheep C</text>

  <text x="70" y="306" font-family="${SERIF}" font-style="italic" font-size="42" fill="#cfd9f5">Software Engineer.</text>
  <text x="70" y="356" font-family="${SANS}" font-weight="700" font-size="34" fill="#eef2fd">AI Builder.</text>

  <text x="72" y="424" font-family="${SANS}" font-size="19" fill="#98a3bd">I build intelligent software applications that combine</text>
  <text x="72" y="452" font-family="${SANS}" font-size="19" fill="#98a3bd">Artificial Intelligence, modern web technologies,</text>
  <text x="72" y="480" font-family="${SANS}" font-size="19" fill="#98a3bd">automation, and secure engineering to solve real-world problems.</text>

  <line x1="72" y1="522" x2="652" y2="522" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
  <text x="72" y="562" font-family="${MONO}" font-size="17" letter-spacing="2.5" fill="#8b96b4">pradheepc05@gmail.com</text>
  <text x="652" y="562" text-anchor="end" font-family="${MONO}" font-size="17" letter-spacing="2.5" fill="#8b96b4">TAMIL NADU, INDIA</text>
</svg>`;
}

/* ------------------------------------------------------------------ */
/*  Apple touch icon (180 × 180)                                       */
/* ------------------------------------------------------------------ */

function appleIconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#151e44"/>
      <stop offset="1" stop-color="#05060b"/>
    </linearGradient>
    <linearGradient id="ink" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7ea8ff"/>
      <stop offset="0.5" stop-color="#b396ff"/>
      <stop offset="1" stop-color="#67e8f9"/>
    </linearGradient>
  </defs>
  <rect width="180" height="180" fill="url(#bg)"/>
  <rect x="8" y="8" width="164" height="164" rx="38" fill="none" stroke="url(#ink)" stroke-opacity="0.45" stroke-width="3"/>
  <text x="90" y="117" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="76" letter-spacing="-4" fill="url(#ink)">PC</text>
</svg>`;
}

/* ------------------------------------------------------------------ */
/*  Run                                                                */
/* ------------------------------------------------------------------ */

async function main() {
  await mkdir(projectsDir, { recursive: true });

  for (const project of covers) {
    const svg = Buffer.from(coverSvg(project));
    const out = path.join(projectsDir, `${project.id}.webp`);
    await sharp(svg).webp({ quality: 84, effort: 5 }).toFile(out);
    console.log(`cover  ${path.relative(root, out)}`);
  }

  await sharp(Buffer.from(profileSvg()))
    .webp({ quality: 86, effort: 5 })
    .toFile(path.join(publicDir, "images", "profile.webp"));
  console.log("profile public\\images\\profile.webp");

  await sharp(Buffer.from(ogSvg()))
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(publicDir, "og-image.png"));
  console.log("og      public\\og-image.png");

  await sharp(Buffer.from(appleIconSvg()))
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, "src", "app", "apple-icon.png"));
  console.log("icon    src\\app\\apple-icon.png");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
