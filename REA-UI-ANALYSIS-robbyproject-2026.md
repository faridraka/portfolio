# Reverse Engineering — UI & Komponen UI
## Target: `github.com/Robbyproject/robbyproject-2026`

| Item | Nilai |
|---|---|
| Repo | https://github.com/Robbyproject/robbyproject-2026 |
| Commit yang dianalisis | `d84cb2c` — *Update Form* (2026-07-06), branch `main` |
| Metode | Static source analysis (source lengkap tersedia → tanpa engine REA biner, sesuai routing skill) |
| Jumlah file TS/TSX | 66 file, ± 8.514 baris |
| Stack inti | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion 12 · anime.js 3 · Supabase |
| Tanggal analisis | 28 Nov 2026 |
| Output | Dokumen ini (`REA-UI-ANALYSIS-robbyproject-2026.md`) — tidak ada folder/repo target yang diubah |

> Catatan metodologi: semua temuan di bawah berasal dari **kode sumber** (bukan rekaman runtime). Klaim dibedakan menjadi **Observasi** (terlihat langsung di kode + sitasi `file:line`), **Inferensi** (kesimpulan desain dari pola kode), dan **Tidak diketahui** (butuh runtime/visual capture, mis. kontras hasil render akhir, perilaku browser tertentu).

---

## 1. Ringkasan Eksekutif

Proyek ini adalah **personal portfolio satu orang (Robby Fabian)** yang dibangun sebagai *"OS / desktop-like personal workspace"*, bukan landing page biasa. Ciri paling menonjol:

1. **Boot sequence sinematik.** Sebelum konten muncul, user disuguhi layar ASCII-art bergaya terminal (`system_init.exe`) dengan efek glitch, CRT scanline, progress bar, dan status `INITIALIZING SYSTEM...` (`components/layout/LoadingScreen.tsx:178-273`). Gate-nya `sessionStorage.isVisited`, jadi hanya tampil sekali per sesi (`components/layout/SystemLayout.tsx:110-139`).
2. **Navigasi bergaya aplikasi desktop.** Sidebar kiri `w-64` permanen (drawer di mobile), dengan profil user, theme toggle, language toggle, indikator *rolling pill* aktif, dropdown "Entertainment", dan badge status "Available for work" (`components/layout/Sidebar.tsx`).
3. **Homepage = Bento Grid dashboard.** 9 kartu modular (Projects, About, Store, Achievements, Services, Dashboard, Anime, Waifu, Contact) dengan animasi *credits roll*, cursor-glow, shine sweep, dan grayscale→color (`components/sections/Hero.tsx:324-631`).
4. **Design system "zinc + emerald"**, dark-first (`#0a0a0a`), hairline border `white/5`, radius 12–24px, dan satu bahasa gerak yang konsisten (fade + blur + slide, easing `[0.16, 1, 0.3, 1]`).
5. **Bilingual EN/ID** lewat Context + `data/locales.ts` (344 key), bukan `next-intl`.

Kekuatan: identitas visual kuat, konsistensi pola kartu yang tinggi, detail mikro-interaksi kaya.
Kelemahan utama: **akurasi eksekusi** (beberapa kelas Tailwind tidak valid sehingga fitur UI mati diam-diam), **aksesibilitas** (banyak `role="link"` tanpa dukungan keyboard penuh, fokus tidak konsisten, animasi tanpa `prefers-reduced-motion`), dan **technical debt** (komponen mati ± 10 file, config ganda, dependency tak terpakai, string terjemahan yang bocor sebagai literal).

---

## 2. Profil Teknis

### 2.1 Stack & library yang benar-benar dipakai

| Area | Library | Bukti |
|---|---|---|
| Framework | `next@^16.2.4`, `react@^19.2.5` | `package.json:22-29` |
| Styling | `tailwindcss@^3.4.17`, `clsx`, `tailwind-merge` | `package.json:55`, `lib/utils.ts:1-6` |
| Animasi | `framer-motion@^12`, `animejs@^3` | `package.json:18-19` |
| Ikon | `lucide-react` + `react-icons` (Simple Icons/FontAwesome) | `Sidebar.tsx:10-14`, `Hero.tsx:8-20` |
| Data | `@supabase/supabase-js` | `lib/supabase.ts` |
| Chart | `recharts` | `app/dashboard/page.tsx:13-16` |
| 3D tilt | `react-parallax-tilt` | `app/store/page.tsx:16` |
| Toast | `sonner` | `app/layout.tsx:8`, `NotificationPopup.tsx` |
| PDF | `@react-pdf/renderer` | `components/pdf/ResumePDF.tsx` |
| Email | `resend` | `app/api/chat/send/route.ts:2` |
| Smooth scroll | `lenis` | `globals.css:61-80`, `SmoothScroll.tsx` |
| Progress bar | `nextjs-toploader` | `app/layout.tsx:4,44` |

**Dependency tidak terpakai** (tidak ada impor di seluruh source): `bcrypt`, `mysql2`, `next-auth`, `@google/generative-ai`, `tsparticles` + `react-tsparticles`, `react-masonry-css`, `react-syntax-highlighter`, `react-tooltip`.

### 2.2 Struktur folder (yang relevan ke UI)

```
app/
  layout.tsx              # root: font, provider, toploader, SystemLayout
  page.tsx                # "/" → hanya <Hero />
  globals.css             # reset, scrollbar, lenis fix
  loading.tsx             # skeleton route-level
  not-found.tsx           # 404
  about|services|projects|store|achievements|anime|waifu|contact|dashboard|music/
  projects/[id]|store/[id]|store/order|achievements/[id]|anime/[id]|waifu/[id]/
components/
  layout/    SystemLayout, Sidebar, LoadingScreen, FrozenRoute, ContentWrapper (+ mati: Navbar, ClientLayout, SplashScreen)
  sections/  Hero, MusicRoom (+ mati: About, Achievements, AnimeList, Gallery, Skills)
  features/  ChatBot*, LockScreen*, InteractiveIntro*, BackgroundMusic*, NotificationPopup, AnalyticsTracker, detail/*
  ui/        CardSpotlight, ImageLightbox, Spotlight*, TextEffects*, text-generate-effect, ScrollToTop*, LoadingScreen*
  providers/ AppProviders, SmoothScroll
data/        index.ts (dummy gallery + bot data), locales.ts (344 key)
```
`*` = komponen yang tidak dirender oleh route mana pun (lihat §12).

---

## 3. Arsitektur Layout & Navigasi

### 3.1 Hierarki render (observasi)

```
<html class="dark">
 └ body  (bg-zinc-50 / dark:bg-[#0a0a0a], font Plus Jakarta Sans)
    ├ AnalyticsTracker        → insert ke Supabase app_visits
    ├ AppProviders            → ThemeProvider (class, default dark) + LanguageContext
    │   ├ NextTopLoader       → #06b6d4, height 3, glow
    │   └ SystemLayout
    │       ├ stage="init"    → LoadingScreen (ASCII boot) → sessionStorage.isVisited
    │       └ stage="content" → DashboardLayout
    │            ├ Sidebar (fixed, w-64, z-70)
    │            └ div.lg:ml-64 → scroll container (overflow-y-auto, no-scrollbar)
    │                 ├ progress bar sticky (3px, emerald, scaleX spring)
    │                 ├ AnimatePresence key=pathname → motion.div (opacity+y+blur)
    │                 │    └ FrozenRoute → ContentWrapper → {children}
    │                 └ floating ScrollToTop (muncul > 300px)
    └ Toaster (sonner) + NotificationPopup
```
Bukti: `app/layout.tsx:29-59`, `SystemLayout.tsx:52-108`, `ContentWrapper.tsx:12`.

### 3.2 Model navigasi (observasi)

`Sidebar.tsx:40-57` mendefinisikan 9 item top-level, 11 leaf:

| Label | Tipe | Target |
|---|---|---|
| Home | `scroll` | `#hero` |
| About | `page` | `/about` |
| Services | `page` | `/services` |
| Projects | `page` | `/projects` |
| Achievements | `page` | `/achievements` |
| Store | `page` | `/store` (hard-coded, tidak diterjemahkan) |
| Entertainment ▾ | `dropdown` | Anime (`/anime`), Waifu (`/waifu`) |
| Dashboard | `page` | `/dashboard` |
| Contact | `page` | `/contact` |

Tiga jenis perilaku: `page` → `router.push`, `scroll` → `scrollToId` (fallback `router.push('/#id')`), `dropdown` → accordion.

**Cacat navigasi (observasi):** item Home memanggil `scrollToId("hero")`, tetapi tidak ada elemen dengan `id="hero"` di seluruh source (grep `id="hero"` = 0 hasil; root Hero adalah `<div className="w-full">`, `Hero.tsx:238`). Akibatnya klik "Home" saat berada di `/` tidak melakukan apa pun.

### 3.3 Breakpoint & responsivitas

- Mobile: header tipis `lg:hidden` (avatar + nama + hamburger) `Sidebar.tsx:163-173`; sidebar jadi drawer `-translate-x-full` dengan overlay `bg-black/40 backdrop-blur-sm`.
- Desktop: sidebar permanen, konten `lg:ml-64`, padding konten `pt-24 px-4 → lg:pt-14 lg:px-16` (`ContentWrapper.tsx:12`), `max-w-[1920px]`.
- Grid responsif: `columns-2 md:columns-3/4 lg:columns-4/5` (masonry CSS) dan `grid-cols-1 md:grid-cols-3` (bento).
- **Temuan:** dipakai breakpoint `xs:` di 5 halaman (`hidden xs:inline` pada label tombol filter), padahal `tailwind.config.js` tidak mendefinisikan `screens.xs`. Kelas `xs:inline` tidak pernah aktif → label filter **selalu tersembunyi** (hanya ikon). Bukti: `app/projects/page.tsx:190`, `app/store/page.tsx:173`, `app/achievements/page.tsx:165`, `app/anime/page.tsx:170`, `app/waifu/page.tsx:168`; config `tailwind.config.js:11-17`.

---

## 4. Design System (hasil ekstraksi token)

### 4.1 Palet warna

| Peran | Light | Dark | Bukti |
|---|---|---|---|
| Surface dasar | `zinc-50` | `#0a0a0a` | `layout.tsx:35`, `globals.css:19-22` |
| Surface kartu | `white` | `#111` / `#121212` / `zinc-900/40` | `Hero.tsx:104`, `projects:338`, `store:346` |
| Teks utama | `zinc-900` | `white` / `zinc-100` | `layout.tsx:36` |
| Teks sekunder | `zinc-500` | `zinc-400` | pola berulang di semua halaman |
| Teks tersier/meta | `zinc-400` | `zinc-600` | `Hero.tsx:278` |
| Aksen utama | `emerald-500 #10b981` | idem (opacity turun) | `Sidebar.tsx:193-207`, `Hero.tsx:247` |
| Aksen sekunder | `cyan-500/600` | idem | `layout.tsx:37,44`, `LockScreen.tsx:158`, `contact/page.tsx:90` |
| Semantik status | `green/emerald` (online), `amber` (plan/loading), `rose/red` (dropped/error) | | `about/page.tsx:130-134`, `anime/page.tsx:303-310` |
| Border hairline | `zinc-200` | `white/5`, `white/10` | `Hero.tsx:104`, `Sidebar.tsx:181` |

**Temuan inkonsistensi aksen (observasi):** `CLAUDE.md:47` menyatakan aksen primer `cyan-500`, tetapi implementasi dominan memakai **emerald** (`SystemLayout` progress bar, Sidebar, Hero, kartu, tombol). Cyan hanya muncul di: selection text + NextTopLoader (`layout.tsx:37,44`), LockScreen, dan halaman Contact. Ini menciptakan dua "brand accent" yang bersaing — pada Contact, judul ber-ikon cyan berdampingan dengan kartu-kartu ber-glow emerald.

**Opasitas tidak valid (observasi):** `dark:bg-white/05` (`Hero.tsx:365`) — Tailwind hanya mengenal `/5`, bukan `/05`.

### 4.2 Tipografi

- Font: **Plus Jakarta Sans**, di-load `next/font/google` dengan `variable: "--font-jakarta"`, `display: swap` (`layout.tsx:12-16`), dipetakan ke `font-sans` (`tailwind.config.js:14`).
- Skala judul: `text-3xl md:text-4xl lg:text-5xl` untuk H1 hero; `text-3xl md:text-4xl` untuk H1 halaman lain (pola seragam); seksi `text-lg`; body `text-sm`; meta `text-[10px]`/`text-[9px]`.
- Tracking: `tracking-tight` pada H1, `tracking-widest`/`[0.2em]` untuk label uppercase mono.
- `font-mono` dipakai sebagai "aksen teknis": jam LockScreen, breadcrumb, angka progress, path dashboard, label versi.
- Token mati: `font-pixel: ['var(--font-pixel)']` (`tailwind.config.js:15`) — variabel `--font-pixel` tidak pernah didefinisikan, dan kelas `font-pixel` tidak dipakai.

### 4.3 Spasial, radius, border

| Token | Nilai | Pemakaian |
|---|---|---|
| Radius kecil | `rounded-md/lg` (6/8px) | chip tag, badge |
| Radius standar | `rounded-xl` (12px) | input, tombol filter, kartu list |
| Radius kartu | `rounded-2xl` (16px) | bento, kartu store, galeri |
| Radius besar | `rounded-3xl` / `rounded-[2rem]` | kartu contact, panel profil about |
| Gap grid | `gap-3 sm:gap-4 lg:gap-6` | semua grid list |
| Padding kartu | `p-2.5 sm:p-4` (list) → `p-6/p-7` (bento) | |
| Hairline | `border` + `zinc-200`/`white/5` | konsisten di seluruh app |

Pola visual: **"kartu mengapung di atas kanvas gelap"** — tanpa drop shadow besar di dark mode (`hover:shadow-emerald-500/5`), kontras dibangun lewat border + perubahan background (`dark:hover:bg-[#161616]`).

### 4.4 Elevation & efek permukaan

Efek yang berulang di banyak komponen (bisa dianggap "signature"):

1. **Cursor glow** — radial-gradient 300–400px mengikuti kursor, emerald 7–8% (`Hero.tsx:108-117`, `projects:321-328`, `store:306-313`, `services:121-128`, `achievements:273-280`, `anime:284-291`).
2. **Shine sweep** — pita gradient `skewX(-15deg)` melintas saat hover, 0.6–0.8s (`Sidebar.tsx:276-282`, `Hero.tsx:636-662`, `projects:282-308`, `store:263-284`).
3. **Grayscale → color** — thumbnail proyek/achievement/anime/waifu abu-abu sampai kartu di-hover (`Hero.tsx:350,380,437`, `Sidebar.tsx:187`).
4. **Backdrop blur glass** — `bg-white/95 backdrop-blur-xl` (sidebar), `bg-black/60 backdrop-blur-xl` (LockScreen), `dark:backdrop-blur-md` (kartu store).
5. **Grid + curve overlay** untuk toast notifikasi (`NotificationPopup.tsx:66-91`) — grid 20px bermask radial + 2 kurva SVG + 3 lingkaran konsentris + 2 blob cahaya.

### 4.5 Bahasa gerak (motion)

| Pola | Parameter | Bukti |
|---|---|---|
| Page transition | `opacity 0→1`, `y 10→0`, `blur 4px→0`, 0.25s easeOut | `SystemLayout.tsx:77-80` |
| Stagger container | `staggerChildren 0.08–0.1`, `delayChildren 0.1` | `projects:19-25`, `about:20-29`, `Hero.tsx:161-164` |
| Item masuk | `opacity 0`, `y 20–50`, `blur 5px`, `scale 0.92`, 0.5–0.6s | `Hero.tsx:166-169`, `projects:27-40` |
| Easing khas | `[0.16, 1, 0.3, 1]` (≈ easeOutExpo) | 6+ file |
| Bento hover | `y: -4` + border emerald 20% | `Hero.tsx:98-104` |
| Rolling pill sidebar | anime.js keyframes `top-6 → top+3 → top`, 550ms | `Sidebar.tsx:67-77` |
| Dropdown | height `0→auto`, opacity, 0.3s `[0.04,0.62,0.23,0.98]` | `Sidebar.tsx:227` |
| Card entrance list | anime.js `translateY 40→0`, `scale .95→1`, stagger 60ms | `anime/page.tsx:107-121` |
| Hover lift | anime.js `translateY -5/-6`, 400ms easeOutCubic | `anime:293-301`, `achievements:282-300` |
| Lightbox | scale 0.92→1 + fade, ESC + scroll lock | `ImageLightbox.tsx:44-83` |
| Credits roll | keyframes `translateY 0 → -50%`, linear infinite, pause on hover | `Hero.tsx:665-696` |
| Text generate | per-kata `blur(10px)→0` + opacity, stagger 0.03 | `text-generate-effect.tsx:28-38` |

**Catatan:** tidak ada satu pun `prefers-reduced-motion` guard di seluruh source (grep negatif). Ini masalah aksesibilitas nyata untuk pengguna vestibular-sensitive, terutama karena ada 5 animasi `linear infinite` di homepage.

### 4.6 Ikonografi

- `lucide-react` sebagai ikon sistem (navigasi, aksi, status), ukuran 10–32px, `strokeWidth 2`.
- `react-icons/si` untuk brand (Next.js, React, Tailwind, Figma, GitHub, HTML5, JS, PHP, Python) dan sosial (Gmail, Instagram, WhatsApp, Behance).
- Pola konsisten: ikon dalam "chip" `w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20` (`Hero.tsx:338`, berulang 9x).
- Emoji dipakai sebagai ikon layanan (`🎨 💻 📐`, `Hero.tsx:184-188`).

---

## 5. Inventaris Komponen UI

### 5.1 Primitif reusable (`components/ui`, `components/features/detail`)

| Komponen | Fungsi | Catatan teknis | Status |
|---|---|---|---|
| `CardSpotlight` | Wrapper kartu dengan radial spotlight mengikuti kursor + state focus/blur | `useState` posisi, opacity 0→1; dipakai ChatBot & Contact | **Aktif** |
| `text-generate-effect` | Animasi kata per kata (blur→jelas) | Guard `hasAnimated` agar tidak re-animasi saat ganti bahasa | **Aktif** (Hero) |
| `ImageLightbox` | Lightbox fullscreen via `createPortal` ke `body` | Solusi tepat untuk ancestor ber-`transform`; ESC + body scroll lock + `100dvh` | **Aktif** |
| `DetailShell` | Kerangka halaman detail: breadcrumb + state loading/error/notFound | Skeleton 2 kolom saat loading | **Aktif** (5 detail page) |
| `DetailGallery` | Hero media (`object-contain`) + strip thumbnail + lightbox | Deteksi video via ekstensi | **Aktif** |
| `DetailBits` | `TagChips` + `ActionButton` (primary/secondary) | Tombol primary emerald solid | **Aktif** |
| `ViewDetailOverlay` | Overlay hover "View Details" di kartu list | Muncul dari parent `.group` | **Aktif** (5 halaman) |
| `useDetailItem` | Hook fetch 1 row Supabase by id | `maybeSingle`, guard `isMounted` | **Aktif** |
| `Spotlight` | Spotlight putih 650px, full-screen wrapper | Tidak diimpor siapa pun | **Mati** |
| `TextEffects` (`TextScramble`, `TypingEffect`) | Scramble karakter Katakana/angka + typing cursor | Hanya dipakai `ui/LoadingScreen` (juga mati) | **Mati** |
| `ScrollToTop` | Tombol naik | Duplikat fungsi dengan tombol di `SystemLayout` | **Mati** |
| `ui/LoadingScreen` | Layar loading alternatif | Hanya diimpor `ClientLayout` (mati) | **Mati** |

### 5.2 Layout & fitur

| Komponen | Peran UI | Status |
|---|---|---|
| `SystemLayout` | Gate boot + shell dashboard + progress bar + FAB | Aktif |
| `Sidebar` | Navigasi utama + profil + theme/lang + status | Aktif |
| `ContentWrapper` | Kontainer padding & max-width global | Aktif |
| `FrozenRoute` | Bekukan `LayoutRouterContext` saat exit animation | Aktif |
| `LoadingScreen` (layout) | Boot ASCII + CRT + progress | Aktif (sekali/sesi) |
| `NotificationPopup` | Toast kustom dari tabel `notifications` | Aktif |
| `AnalyticsTracker` | Insert visit (path + device) | Aktif |
| `SmoothScroll` | Lenis | Aktif (via AppProviders? cek §9) |
| `ChatBot` | Panel chat "AI Assistant" | **Mati** (tidak dirender) |
| `LockScreen` | Layar kunci + form login palsu | **Mati** |
| `InteractiveIntro` | Intro terminal + "Enter System" | **Mati** |
| `BackgroundMusic` | Tombol play/pause ambient | **Mati** |
| `Navbar` | Navbar atas lama | **Mati** |
| `ClientLayout` | Layout lama | **Mati** |
| `SplashScreen` | Splash logo 2s | **Mati** |

---

## 6. Analisis Halaman per Halaman

### 6.1 `/` — Hero + Bento Dashboard (`components/sections/Hero.tsx`)

Struktur (observasi, `Hero.tsx:237-632`):

1. **Hero heading** — `H1 "Hi, I'm Robby Fabian"` + ikon `BadgeCheck` emerald terisi 20%; baris meta `MapPin` + lokasi + status "Remote" berkedip (`animate-pulse`). Ukuran `text-3xl → lg:text-5xl`.
2. **Deskripsi** — `TextGenerateEffect` (kata muncul satu per satu dengan blur).
3. **Skills rail** — 9 chip ikon 48–56px, masing-masing dibungkus `Magnetic` (spring mengikuti kursor, faktor 0.3) → label 9px di bawah.
4. **Featured banner** — rasio lebar penuh, tinggi 380/420px, `Image fill opacity-60`, gradient `from-black via-black/40`, badge tag emerald glass, judul 4xl, deskripsi `line-clamp-2`, tombol bulat panah. Skeleton `animate-pulse` saat data null.
5. **Bento grid** — `grid-cols-1 md:grid-cols-3`, `auto-rows-[160px] sm:auto-rows-[200px]`, 9 kartu:

| Kartu | Span | Isi visual | Animasi khusus |
|---|---|---|---|
| Projects | `md:col-span-2` | 4 thumbnail 4:3 grid 2 kolom, rotasi 3° | rotate/grayscale→color saat hover |
| About | `md:row-span-2` | avatar besar + gradient overlay | grayscale→color, scale 105 |
| Store | 1 | daftar produk berjalan (harga) | credits roll 14s |
| Achievements | 1 | 3 sertifikat kecil, tengah `translate-y-2` | grayscale→color |
| Services | `md:col-span-2` | teks layanan besar rata kanan + `━━━ ✦ ━━━` | credits roll 12s |
| Dashboard | 1 | 3 stat + bar chart mini 10 bar | bar hover delay bertahap 30ms |
| Anime | 1 | list cover + rating bintang | credits roll 20s |
| Waifu | 1 | list avatar bulat + label pink | credits roll 16s |
| Contact | 1 | 4 baris jenis kontak | credits roll 10s |

Detail teknis penting: kartu memakai **overlay `<Link className="absolute inset-0 z-30">`** untuk seluruh area klik, sementara konten di `z-20` dengan `pointer-events-none` (`Hero.tsx:106,124`). Ini membuat hover effect tetap bekerja tanpa memblokir navigasi.

**Temuan bug konten (observasi):** kartu Achievements merender literal string karena template literal salah tempat:
```tsx
// Hero.tsx:433
{achievements.length > 0 ? `${achievements.length} {t.hero_ach_certs}` : '{t.hero_ach_milestones}'}
```
Hasil di UI: `3 {t.hero_ach_certs}` / `{t.hero_ach_milestones}` — bukan terjemahan.

**Inferensi desain:** Bento ini adalah "homepage sebagai dashboard" — setiap kartu adalah *teaser* ke route lain, dengan jumlah data live dari Supabase (jumlah project, produk, anime, waifu, total views). Pola ini efektif untuk portfolio yang ingin terasa seperti produk, bukan CV.

### 6.2 `/about` — Profil + timeline

- Header: H1 + ikon `User` + subtitle, `border-b` hairline (`about/page.tsx:104-111`).
- Grid `md:grid-cols-12`: sidebar `col-span-4` (foto `aspect-square` `rounded-[1.5rem]`, badge "Open to work" dengan `animate-ping` ganda, nama, role, lokasi, email, sosial), sticky `md:top-24`.
- Konten kanan: pendidikan & pengalaman dari Supabase, animasi `backOut` untuk gambar (`about:41-48`).
- Pola visual: kartu `rounded-[2rem] p-2` (bingkai) berisi gambar `rounded-[1.5rem]` — "foto dalam bingkai" yang konsisten dengan estetika kartu lain.

### 6.3 `/services` — 3 kartu layanan

Header + CTA "Let's Talk" (pill `rounded-xl`, `hover:-translate-y-0.5`), grid `1/2/3` kolom. Tiap kartu: chip ikon 48px emerald 10%, judul, deskripsi, daftar fitur dengan `CheckCircle2` 12px dalam bulatan 16px, footer "Learn more" + garis gradient bawah yang melebar `w-0 → w-full` saat hover (`services/page.tsx:191`). Pola glow + shine sweep yang sama.

Catatan: daftar fitur di-split dari string terjemahan dengan `split(", ")` (`services:18,25,32`) — pola yang rapuh untuk lokalisasi (koma dalam frasa akan memecah item).

### 6.4 `/projects` — Masonry + filter

- Header 2 kolom: judul + jumlah pinned, lalu kontrol `search` (ikon di kiri, focus border emerald) + tombol filter dropdown.
- Dropdown: `absolute right-0 top-full mt-2 w-48`, `rounded-xl`, `shadow-xl`, header kecil "CATEGORIES" 10px uppercase, item aktif emerald + `Check`.
- Grid: **CSS multi-column masonry** `columns-2 md:columns-3 lg:columns-4`, kartu `break-inside-avoid mb-4`.
- Kartu: gambar `w-full h-auto` (rasio asli → masonry bervariasi), badge `Pinned` emerald solid 90%, overlay hover "View Details", chip kategori, judul 13–16px, deskripsi `line-clamp-2`, maksimal 3 chip tools + `+N`.
- Empty state: dashed border, bulatan ikon search, teks, link "Clear Filters".
- Aksesibilitas: kartu `role="link" tabIndex={0}` + Enter — tapi tidak ada `Space`, tidak ada `aria-label` yang menjelaskan tujuan.

### 6.5 `/store` — Grid produk + tilt 3D

- Grid `grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` (bukan masonry).
- Setiap kartu dibungkus `Tilt` (`react-parallax-tilt`): `tiltMaxAngle 6`, `glareEnable`, `glareMaxOpacity 0.12`, `scale 1.02`, `transitionSpeed 400`.
- Kartu: gambar 4:3 `fill`, badge harga di kanan-atas (`bg-white/90 dark:bg-black/80 backdrop-blur-md`), chip kategori emerald, judul `line-clamp-1`, deskripsi `line-clamp-2`, tombol "Order Now" full-width dengan shimmer (`store:263-284`) yang berubah `bg-zinc-900 → hover:bg-emerald-600` (light) / putih → emerald (dark).
- Harga diformat `Intl.NumberFormat("id-ID")`, `0 → "FREE"`.
- **Bug (observasi):** `group-hover:scale-115` (`store:364`) — `scale-115` bukan nilai default Tailwind (yang ada 110/125), jadi zoom gambar saat hover tidak terjadi.

### 6.6 `/store/order` — Checkout

Dua kolom `lg:grid-cols-12` (5/7): kiri ringkasan produk (badge "Selected Asset", judul, gambar `aspect-video`, total harga emerald), kanan form (label uppercase 12px + input `rounded-xl`). Sukses = layar terpusat dengan bulatan `CheckCircle2` 36px, judul, teks, tombol kembali. Data produk dikirim lewat query string (`title`, `price`, `image`) — bukan state/DB.

**Catatan UX/keamanan:** parameter harga dari URL ditampilkan sebagai "Total Investment" dan diteruskan ke email order; tidak ada verifikasi server terhadap harga.

### 6.7 `/achievements`, `/anime`, `/waifu` — tiga halaman "koleksi" dengan pola identik

Pola yang sama persis (kode hampir diduplikasi 3x):

- Header + search + dropdown filter.
- Grid masonry: achievements `columns-2 md:3 lg:4`; anime `columns-2 md:4 lg:5`; waifu `columns-2 md:3 lg:4`.
- Kartu `bg-white dark:bg-[#121212] border rounded-xl` + glow + shine + anime.js lift.
- Entrance: anime.js stagger 60ms dari `translateY 40, scale .95`.
- Badge status anime berwarna semantik (watching/completed emerald, dropped red, plan amber) + ikon 10px (`anime:303-317`).
- Achievements memakai `object-contain` (sertifikat tidak boleh terpotong) dan padding `p-2 sm:p-4` di area gambar — keputusan tepat untuk dokumen.
- Anime poster `aspect-[2/3]`, waifu portrait.
- Semua punya empty state dashed + "Clear Filters".

**Inferensi:** ketiganya adalah "template halaman koleksi" yang di-copy lalu disesuaikan. Kandidat kuat untuk abstraksi menjadi satu komponen `CollectionPage` (filter + masonry + card variants).

### 6.8 `/dashboard` — Analitik

- 4 `MetricCard` (Total Views, Desktop, Mobile, Unique Pages) dengan ikon, nilai besar, subtext persen.
- `SectionCard` (header ikon + judul, `rounded-xl bg-white dark:bg-[#121212]`).
- `recharts`: BarChart 30 hari terakhir (bar emerald, radius atas 4, grid dashed horizontal), PieChart donut (`innerRadius 55 outerRadius 80 paddingAngle 3`) untuk Desktop vs Mobile + legend.
- Kartu GitHub: avatar `ring-2`, nama, bio `line-clamp-2`, link `@login`, 3 stat (Repos/Followers/Following).
- Tabel "Most Visited Pages": header uppercase 10px, nomor urut, path `font-mono`, count `tabular-nums`.
- Timeline "Recent Visits": garis vertikal 1px + dot emerald `ring-4` (efek "node"), waktu relatif (`5m ago`).
- `CalendarWrapper` di-load dinamis (`ssr:false`) dengan skeleton — keputusan benar karena `react-github-calendar` butuh DOM.
- Warna chart theme-aware (`chartColors` memo pada `resolvedTheme`).

### 6.9 `/contact` — Bento sosial

- Header + ikon `Mail` **cyan** (satu-satunya halaman dengan aksen cyan dominan).
- Bento `grid-cols-1 md:2 lg:3`: kartu email `md:col-span-2 row-span-2` (hero card) + 5 kartu kecil.
- Setiap kartu: overlay `<a>` full-area, gradient brand saat hover (merah Gmail, gradient IG, biru LinkedIn/Behance, zinc GitHub, emerald WhatsApp), ikon besar, panah `ArrowUpRight` yang berputar 45° saat hover.
- Efek shine: `-inset-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine` — memakai `animate-shine` yang **tidak didefinisikan** di `tailwind.config.js` (tidak ada `keyframes.shine` / `animation.shine`). Jadi efek ini tidak berjalan (kelas tidak menghasilkan CSS).

### 6.10 Halaman detail (`/[id]`)

Seragam untuk projects, store, anime, waifu, achievements:

- Breadcrumb `Back / Section / Title` (chip bordered + separator `/`).
- Skeleton loading 2 kolom (`aspect-[16/10]` + 5 bar).
- Error state amber `AlertTriangle`, not-found `FileQuestion`, keduanya dashed.
- Galeri kiri (`object-contain`, tinggi 220/300/380 landscape atau 280/400/500 portrait), thumbnail `grid-cols-4 sm:5`, tombol maximize muncul saat hover.
- Kanan: chip kategori, tahun + ikon kalender, H1 + ikon, deskripsi, `long_description` dengan `whitespace-pre-line`, tools chips, tags, tombol aksi (`ActionButton` primary/secondary).
- Lightbox: portal ke body, `bg-black/95 backdrop-blur-xl`, gambar `max-h-[88dvh]`, klik area gelap = tutup (wrapper `inline-flex` agar area gelap benar-benar milik overlay — komentar kode menjelaskan bug mobile yang pernah terjadi, `ImageLightbox.tsx:53-63`).

### 6.11 `/music` — outlier arsitektural

`app/music/page.tsx` **tidak memakai `SystemLayout`**; ia merender `Sidebar` sendiri + `main lg:pl-72` dengan judul "Chill Zone" hard-coded putih (`text-white`) — di light mode teks ini nyaris tak terlihat. Juga tidak ada di menu navigasi. `MusicRoom` menampilkan 2 kartu playlist dummy dengan gradient merah/biru, search + select filter, dan referensi gambar `/hero-bg.gif` & `/p.jfif` yang **tidak ada di `public/`** (hanya ada `Kujou.gif`, `Kujou.mp4`, dsb.) → gambar rusak.

### 6.12 State layar: loading, 404, boot, lock

| Layar | Visual | Catatan |
|---|---|---|
| `app/loading.tsx` | Skeleton sidebar + judul + blok konten + 3 kartu | Lebar sidebar skeleton `w-72` sedangkan sidebar asli `w-64` → **layout shift** saat konten muncul |
| `app/not-found.tsx` | `404` raksasa `text-9xl` zinc-200/800, judul menumpuk `-mt-12`, tombol pill | Bahasa Indonesia hard-coded (tidak ikut locale) |
| `LoadingScreen` | Window 16:9 `system_init.exe`, ASCII art 88 baris, glitch tiap 70ms, reveal 2 baris/100ms, progress %, status `INITIALIZING SYSTEM… → INITIALIZATION COMPLETE`, `v2.0.26`, CRT scanline + vignette | ASCII di-scale otomatis (`calcScale`) agar pas container |
| `LockScreen` (mati) | Wallpaper video, jam `9rem` mono, tanggal, "Click to unlock", kartu login glass `rounded-3xl` | Login palsu: username/password apa pun diterima |
| `InteractiveIntro` (mati) | Typewriter `SYSTEM_READY…`, nama `text-8xl`, skill rail, tombol "Enter System" | Versi `v2.5.0` |

---

## 7. Pola UI yang Layak Diangkat Menjadi Komponen Bersama

Saat ini pola-pola berikut **diduplikasi manual** di 4–6 file (CSS `<style jsx global>` diulang dengan nama kelas berbeda: `shine-sweep`, `ach-shine-sweep`, `anime-shine-sweep`, `waifu-shine-sweep`, `shine-sweep-hero`):

1. **`SpotlightCard`** — gabungan glow + shine + lift + border emerald. Sudah ada `CardSpotlight`, tetapi 5 halaman memilih implementasi manual (`onMouseMove` + `glowRef`) alih-alih memakainya.
2. **`FilterBar`** — search + dropdown kategori (5 halaman, markup identik, termasuk bug `xs:`).
3. **`MasonryGrid`** — `columns-*` + `break-inside-avoid` + stagger entrance.
4. **`EmptyState`** — dashed card + ikon bulat + teks + "Clear Filters" (5 halaman).
5. **`PageHeader`** — H1 + ikon emerald + subtitle + `border-b` (9 halaman, konsisten hampir sempurna).
6. **`Chip`/`Badge`** — kategori (uppercase 9–10px), status (warna semantik), tag (netral).
7. **`CreditsRoll`** — list berjalan dengan duplikasi array + mask gradient + pause on hover (5 varian di Hero).

Rekomendasi konkret: pindahkan kelima CSS keyframes ke `globals.css`/`tailwind.config` sebagai utility (`.shine-sweep`), lalu buat `SpotlightCard` yang dipakai semua halaman. Ini menghapus ~300 baris duplikasi dan menyatukan perilaku hover.

---

## 8. Model Data yang Menggerakkan UI

| Tabel Supabase | Dipakai di | Field yang memengaruhi UI |
|---|---|---|
| `banners` | Hero | `image_url, title, tag, description, is_active` |
| `projects` | Hero, /projects, /projects/[id] | `title, image_url, description, category, tools[], is_pinned, gallery[], long_description, tags[], repo_url, year, link_url` |
| `products` | Hero, /store, /store/[id] | `name, image_url, price, category, description, gallery[], tags[], demo_url` |
| `achievements` | Hero, /achievements | `title, image_url, issuer, description, credential_id, gallery[], tags[]` |
| `anime_list` | Hero, /anime | `title, cover_url, rating, status, year, studio, gallery[], tags[]` |
| `waifu_list` | Hero, /waifu | `name, image_url, anime_source, gallery[], tags[]` |
| `education`, `experience` | /about | list kustom |
| `app_visits` | AnalyticsTracker, /dashboard, Hero (count) | `page_path, device_type, created_at` |
| `notifications` | NotificationPopup | `title, message, link_url, is_active` |

Migrasi `supabase/migrations/detail_pages.sql` menambahkan `gallery text[]`, `long_description`, `tags text[]` ke 5 tabel + field per-seksi — dan halaman detail merender secara kondisional, sehingga tetap aman bila kolom kosong.

**Caching:** beberapa halaman memakai module-level cache (`let cachedBanner`, `cachedProjects`, … di `Hero.tsx:71-77`; `cachedEducation/cachedExperience` di about; `cachedGithub` di dashboard). Efek UI: konten tampil instan saat navigasi ulang dalam sesi yang sama, tanpa skeleton. Konsekuensinya data bisa basi sampai hard refresh (dan navigasi `router.push` tidak menginvalidasi cache).

**Bilingual:** `LanguageContext` menyimpan `lang` di `sessionStorage`; `t` adalah objek datar 344 key. Konsekuensi UI: banyak halaman **tidak** memakai `t` sama sekali (`projects`, `store`, `dashboard`, `services` header, `not-found`) sehingga tetap Inggris/Indonesia campur saat bahasa diganti.

---

## 9. Audit Aksesibilitas (WCAG 2.2 — temuan berbasis kode)

| # | Severity | Temuan | Bukti |
|---|---|---|---|
| A1 | **Tinggi** | Kartu list memakai `div role="link" tabIndex=0` + handler Enter saja; tidak ada `Space`, tidak ada `aria-label` tujuan, dan seluruh kartu adalah satu target raksasa | `projects:334-338`, `store:340-342`, `achievements:306-310`, `anime:326-329`, `waifu` (pola sama) |
| A2 | **Tinggi** | Tidak ada `prefers-reduced-motion`; 5 animasi `linear infinite` + glitch 70ms di boot screen | `Hero.tsx:665-696`, `LoadingScreen.tsx:144-156` |
| A3 | **Tinggi** | Kontras rendah pada teks meta: `text-zinc-500` di `bg-white` (≈4.6:1, borderline) dan `text-[9px]`/`text-[10px]` di `zinc-600` dark | `Hero.tsx:278,500`, `Sidebar.tsx:264` |
| A4 | **Sedang** | `text-emerald-400` tanpa varian light dipakai di atas background terang (status "Remote") | `Hero.tsx:252` |
| A5 | **Sedang** | Fokus keyboard tidak konsisten: sebagian tombol punya `focus:ring`, mayoritas tidak; `outline-none` pada input tanpa pengganti ring | `Sidebar.tsx:193`, `projects:174`, `contact` |
| A6 | **Sedang** | Modal/lightbox tanpa `role="dialog"`, `aria-modal`, focus trap, dan tanpa mengembalikan fokus | `ImageLightbox.tsx:44-85` |
| A7 | **Sedang** | Teks `<video>` LockScreen/Intro tanpa `track`/deskripsi; video dekoratif tanpa `aria-hidden` | `LockScreen.tsx:51-59`, `InteractiveIntro.tsx:51-58` |
| A8 | **Rendah** | Ikon status (dot hijau, bintang, dsb.) tanpa teks alternatif; rating dibaca sebagai "8 /10" tanpa konteks | `Hero.tsx:544-546` |
| A9 | **Rendah** | `not-found` dan beberapa label hard-coded Bahasa Indonesia meski UI default EN | `not-found.tsx:26-30` |
| A10 | **Rendah** | `aria-expanded` sudah benar pada dropdown Entertainment, tetapi dropdown filter halaman tidak punya `aria-expanded`/`aria-haspopup` | `Sidebar.tsx:218` vs `projects:180` |

Yang **sudah baik**: `aria-label` pada tombol ikon sidebar, `alt` pada hampir semua gambar, `role="link"` + `tabIndex` (niat baik), `ESC` + scroll lock di lightbox, `100dvh` untuk mobile browser chrome, dan `suppressHydrationWarning` pada `<html>` untuk theme.

---

## 10. Temuan Performa & Teknis

| # | Dampak | Temuan | Bukti |
|---|---|---|---|
| P1 | Tinggi | **Semua halaman `"use client"`**; hanya `layout.tsx` server component. Tidak ada Server Component/streaming → JS bundle besar, SEO konten lemah | `CLAUDE.md:71`, header tiap page |
| P2 | Tinggi | **Hard navigation** (`window.location.href`) diklaim di CLAUDE.md, dan `router.push` di sidebar; beberapa tempat memakai `<Link>`. Model navigasi tidak seragam → state/prefetch tidak optimal | `CLAUDE.md:72`, `Sidebar.tsx:151` vs `Hero.tsx:106` |
| P3 | Sedang | Boot screen menahan konten ± 5–6 detik (88 baris / 2 baris per 100ms + 2s) tanpa skip; hanya sekali per sesi | `LoadingScreen.tsx:159-174` |
| P4 | Sedang | Gambar hero `priority` + banner `priority` + 4+ gambar lain di viewport awal; `quality={85}` pada banner lebar penuh | `Hero.tsx:307` |
| P5 | Sedang | 5 animasi `linear infinite` berjalan bersamaan di homepage (credits roll) + glow `onMouseMove` per kartu | `Hero.tsx:670-688` |
| P6 | Sedang | Skeleton `app/loading.tsx` memakai `w-72` vs sidebar `w-64` → layout shift | `loading.tsx:16` vs `Sidebar.tsx:181` |
| P7 | Rendah | `next.config.js` **dan** `next.config.mjs` ada bersamaan; `postcss.config.js` **dan** `.mjs` juga; `Hero.tsx.tmp` (11 KB) tersisa di repo | root repo |
| P8 | Rendah | `images.remotePatterns` hanya mengizinkan host Supabase + avatars GitHub; gambar eksternal lain akan gagal | `next.config.js:16-29` |
| P9 | Rendah | Tidak ada test, tidak ada Storybook/visual regression — perubahan UI tidak terverifikasi otomatis | `CLAUDE.md:18` |
| P10 | Rendah | `tsconfig strict: false` pada codebase 8.5k baris | `CLAUDE.md:70` |

**Catatan arsitektural:** `FrozenRoute` (membekukan `LayoutRouterContext` selama exit animation) adalah solusi cerdas untuk bug klasik Next App Router + AnimatePresence, dan layak dipertahankan.

---

## 11. Inkonsistensi & Bug UI (ringkas, terverifikasi)

1. **Label filter tak pernah tampil** — `hidden xs:inline`, `xs` tidak didefinisikan (§3.3).
2. **Kartu Achievements mencetak literal** `{t.hero_ach_certs}` (`Hero.tsx:433`).
3. **Zoom gambar store tidak berfungsi** — `scale-115` tidak ada di Tailwind (`store:364`).
4. **Efek shine Contact tidak berjalan** — `animate-shine` tidak didefinisikan (`contact:121`).
5. **Menu "Home" tidak menggulir** — `id="hero"` tidak ada (`Sidebar.tsx:41`).
6. **Aksen ganda** emerald vs cyan (Sidebar/Hero vs TopLoader/Contact/LockScreen).
7. **`bg-white/05`** tidak valid (`Hero.tsx:365`).
8. **`/music` rusak** — `text-white` di light mode, gambar `/hero-bg.gif` & `/p.jfif` tidak ada, tidak ada di navigasi.
9. **Splash → Boot ganda**: `SplashScreen` (2s) dan `LoadingScreen` (ASCII) sama-sama ada; hanya ASCII yang dipakai, splash jadi dead code yang membingungkan.
10. **`ChatBot` punya dua implementasi berbeda**: komponen klien rule-based (`ChatBot.tsx`) yang tidak dipakai, dan API `/api/chat` rule-based yang juga tidak dipanggil dari UI mana pun. Fitur "Mikoo" praktis tidak tersedia.

---

## 12. Rekomendasi Berprioritas

### P0 — perbaiki bug yang mematikan UI (estimasi 1–2 jam)
1. Definisikan `xs` screen (`screens: { xs: '400px' }`) **atau** ganti `hidden xs:inline` → `hidden sm:inline`.
2. Perbaiki template literal `Hero.tsx:433` → `${achievements.length} ${t.hero_ach_certs}`.
3. Ganti `scale-115` → `scale-110`; tambahkan `keyframes.shine` + `animation.shine` di `tailwind.config.js`.
4. Tambahkan `id="hero"` pada root Hero.
5. Hapus `next.config.mjs` / `postcss.config.mjs` (pilih satu), hapus `Hero.tsx.tmp`.

### P1 — aksesibilitas & konsistensi (1–2 hari)
6. Buat `<Link>` asli untuk kartu (bukan `div role="link"`), atau tambahkan `aria-label` + handler Space.
7. Tambahkan `@media (prefers-reduced-motion: reduce)` global yang mematikan `animation` dan memaksa transisi 0.01ms.
8. Naikkan kontras: `text-zinc-500` → `text-zinc-600` untuk teks kecil di light mode; hapus `text-[9px]` untuk konten informatif.
9. Standarkan aksen: pilih **emerald** sebagai satu-satunya brand color; ubah TopLoader `#06b6d4` → `#10b981`, ikon Contact, dan LockScreen.
10. Ekstrak `PageHeader`, `FilterBar`, `EmptyState`, `SpotlightCard`, `MasonryGrid` (§7) dan hapus 5 blok `<style jsx global>` duplikat.

### P2 — arsitektur & performa (1 minggu)
11. Konversi halaman yang datanya statis/SEO-relevan (`/about`, `/projects`, `/services`) menjadi Server Component + Client island untuk animasi.
12. Pindahkan data fetching ke Server Actions / route handler dengan `revalidate`, hapus module-level cache manual.
13. Tambahkan tombol "Skip intro" pada boot screen, atau turunkan durasi ke ≤ 2.5s.
14. Hapus 10 komponen mati + 9 dependency tak terpakai (mengurangi bundle & permukaan serangan).
15. Tambahkan Playwright visual regression untuk 6 halaman inti (desktop + mobile).

---

## 13. Penilaian Desain (ringkas)

| Aspek | Skor | Alasan |
|---|---|---|
| Identitas visual | 8/10 | Bahasa "dark workspace + emerald glass" konsisten dan berkarakter; boot ASCII jadi pembeda kuat |
| Konsistensi komponen | 7/10 | Pola kartu seragam, tapi diimplementasi ulang 4–6x dan sebagian efek tidak aktif |
| Hierarki & layout | 8/10 | Bento, masonry, dan `max-w` global bekerja baik; tipografi berjenjang jelas |
| Motion | 7/10 | Kaya dan halus, tapi tanpa reduced-motion dan beberapa animasi berlebih di homepage |
| Aksesibilitas | 4/10 | Fokus, semantik link, kontras kecil, dan modal perlu perbaikan menyeluruh |
| Kualitas eksekusi | 5/10 | 10 bug UI terverifikasi, komponen mati, config ganda |
| **Total (bobot setara)** | **6.5/10** | Desain di atas rata-rata; implementasi belum rapi |

---

## 14. Lampiran

### 14.1 Route map

```
/                     Hero + bento
/about                Profil + education + experience
/services             3 kartu layanan
/projects             Masonry + search + filter
/projects/[id]        Detail project
/store                Grid produk (tilt)
/store/[id]           Detail produk
/store/order          Checkout (query-string driven)
/achievements         Masonry sertifikat
/achievements/[id]    Detail
/anime                Masonry poster + status
/anime/[id]           Detail
/waifu                Masonry portrait
/waifu/[id]           Detail
/dashboard            Analitik (recharts + GitHub)
/contact              Bento sosial
/music                Chill Zone (layout terpisah, rusak)
404                   not-found.tsx
```

### 14.2 Token cheat-sheet (copy-paste)

```txt
Surface   light: zinc-50        dark: #0a0a0a
Card      light: white          dark: #111 / #121212 / zinc-900/40
Border    light: zinc-200       dark: white/5, white/10
Text      1: zinc-900/white  2: zinc-500/zinc-400  3: zinc-400/zinc-600
Accent    emerald-500 #10b981 (emerald-400 untuk teks di dark)
Danger    red-500/rose-500     Warning: amber-500
Radius    8 / 12 / 16 / 24 / 32
Ease      cubic-bezier(0.16, 1, 0.3, 1)
Duration  150 (micro) · 250 (page) · 300 (hover) · 600 (enter) · 700 (image)
Grid      gap-3 sm:gap-4 lg:gap-6
Hairline  border + border-zinc-200 / dark:border-white/5
```

### 14.3 Checklist pertanyaan investigasi

| Pertanyaan | Status | Bukti |
|---|---|---|
| Apa stack & arsitektur render? | Terjawab | §2, §3 |
| Bagaimana sistem warna/tipografi/radius? | Terjawab | §4 |
| Komponen UI apa saja yang ada & mana yang hidup? | Terjawab | §5 |
| Bagaimana tiap halaman disusun? | Terjawab | §6 |
| Pola apa yang diduplikasi? | Terjawab | §7 |
| Masalah aksesibilitas apa yang pasti? | Terjawab (statis) | §9 |
| Kontras hasil render akhir semua state? | **Tidak diketahui** — butuh screenshot/DOM computed style | — |
| Performa runtime (LCP/CLS nyata)? | **Tidak diketahui** — butuh Lighthouse/runtime capture | — |
| Perilaku animasi di perangkat low-end? | **Tidak diketahui** | — |

---

*Dokumen ini dihasilkan dari analisis statis source code pada commit `d84cb2c`. Tidak ada file/folder pada repo target maupun workspace yang diubah selain pembuatan file markdown ini.*
