# PRD — Project Requirements Document

## Portofolio Interaktif Hasya: Paper Store — Jurnal Visual Desainer Canva

---

## 1. Overview

Portofolio digital standar seringkali terasa membosankan dan kurang menonjolkan kreativitas pembuatnya. Aplikasi ini adalah sebuah *landing page* portofolio berbahasa Indonesia yang dirancang khusus untuk **Hasya**, seorang desainer grafis dengan spesialisasi Canva.

Mengusung konsep **"Paper Store"** — sebuah toko buku sketsa digital — pengunjung dapat menjelajahi karya-karya Hasya yang ditampilkan sebagai **koleksi buku/notebook 3D**. Setiap "buku" mewakili satu kategori atau proyek desain. Saat diklik, buku tersebut **terbuka dengan animasi fan-out (kipas)**, memperlihatkan halaman-halaman berisi karya desain di dalamnya, layaknya membolak-balik buku fisik secara nyata.

### Konsep Visual (Berdasarkan Referensi)

- **State 1 — Rak Buku:** Deretan notebook/buku dengan cover unik ditampilkan dalam perspektif 3D miring dengan shadow realistis. Setiap buku mewakili satu koleksi/kategori karya.
- **State 2 — Buku Terpilih:** Saat satu buku diklik, buku tersebut menjadi fokus utama (single view).
- **State 3 — Buku Terbuka (Fan-out):** Halaman-halaman buku terbuka seperti kipas/accordion, menampilkan karya-karya desain di setiap "halaman" dengan perspektif 3D yang dramatis dan shadow realistis.

### Tujuan Bisnis

- Menarik calon klien dan kolaborator melalui presentasi karya yang memukau dan berbeda dari portofolio biasa.
- Memberikan kesan "wow" pada interaksi pertama — pengunjung merasa sedang masuk ke toko buku kreatif.
- Membuat pengunjung betah berlama-lama menjelajahi setiap "buku" dan "halaman" desain.
- Menyediakan jalur kontak yang mudah dan langsung.

### Target Pengguna

- **Pengunjung utama:** Calon klien (UMKM, content creator, brand) yang mencari jasa desain Canva.
- **Pengunjung sekunder:** Sesama desainer, recruiter, atau kolaborator kreatif.

---

## 2. Requirements

### 2.1 Persyaratan Fungsional

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| RF-01 | Halaman utama menampilkan "rak buku" — deretan notebook 3D dengan cover unik per kategori | Wajib |
| RF-02 | Klik pada buku → animasi buku terbuka fan-out (halaman mengipas keluar) menampilkan karya-karya di dalamnya | Wajib |
| RF-03 | Setiap "halaman" dalam buku terbuka menampilkan satu karya desain | Wajib |
| RF-04 | Navigasi antar halaman dalam buku yang terbuka (swipe/klik halaman) | Wajib |
| RF-05 | Tombol kembali ke "rak buku" dari tampilan buku terbuka | Wajib |
| RF-06 | Header dengan profil singkat Hasya dan nuansa Paper Store | Wajib |
| RF-07 | Tombol kontak (CTA) yang mengarah ke WhatsApp dan/atau Email | Wajib |
| RF-08 | Shadow dan perspektif 3D realistis pada buku dan halaman | Wajib |
| RF-09 | Background gelap (dark navy/slate) untuk kontras dramatis dengan buku | Wajib |
| RF-10 | Animasi entrance saat buku pertama kali muncul | Opsional |

### 2.2 Persyaratan Non-Fungsional

| ID | Requirement | Target |
|----|-------------|--------|
| RNF-01 | Bahasa utama: Bahasa Indonesia yang ramah dan profesional | — |
| RNF-02 | Desain mengusung estetika "Jurnal Visual" (tekstur kertas, tipografi serif/handwritten, border halaman) | — |
| RNF-03 | Responsif: tampilan sempurna di desktop (1920px), tablet (768px), dan mobile (375px) | — |
| RNF-04 | Performa: Lighthouse Performance Score ≥ 90 | ≥ 90 |
| RNF-05 | Largest Contentful Paint (LCP) < 2.5 detik | < 2.5s |
| RNF-06 | Animasi flip berjalan 60fps di perangkat mid-range | 60fps |
| RNF-07 | Total bundle size JavaScript < 150KB (gzipped) | < 150KB |
| RNF-08 | SEO: Meta tags, Open Graph, dan structured data lengkap | — |
| RNF-09 | Aksesibilitas: WCAG 2.1 Level AA (kontras, keyboard nav, alt text) | AA |
| RNF-10 | Gambar individual max 500KB sebelum optimasi, disajikan dalam format WebP/AVIF | — |

---

## 3. Core Features

### 3.1 Header — Paper Store

Bagian pembuka yang menceritakan siapa Hasya, didesain sebagai "etalase toko buku sketsa."

**Konten:**
- Nama toko: "Paper Store" atau nama custom Hasya
- Subtitle: jumlah proyek (contoh: "20 Pages")
- Navigasi minimalis (ikon grid view, search, menu)
- Background: dark navy/slate (#2D3748 atau serupa)

### 3.2 Rak Buku 3D (State 1 — Landing View)

Tampilan utama saat pengunjung pertama kali membuka halaman.

**Visual:**
- Deretan 4–6 notebook/buku ditampilkan berdiri dengan perspektif 3D miring (isometric-like).
- Setiap buku memiliki **cover unik** yang merepresentasikan kategori:
  - Cover berwarna solid dengan ilustrasi (branding)
  - Cover pattern geometris (social media)
  - Cover tekstur speckled/terrazzo (poster)
  - Cover minimalis garis-garis (presentasi)
- Shadow realistis di bawah setiap buku (drop shadow + ambient shadow).
- Buku sedikit berbeda ketinggian/kemiringan untuk kesan organik.

**Interaksi:**
- Hover pada buku → buku sedikit terangkat (translateY) + shadow membesar.
- Klik pada buku → transisi ke State 2/3 (buku terbuka).

### 3.3 Buku Terbuka Fan-Out (State 3 — Fitur Utama)

Saat buku diklik, halaman-halamannya terbuka dengan animasi **fan-out / accordion spread**.

**Visual:**
- Halaman-halaman tersebar seperti kipas dengan sudut berbeda-beda.
- Setiap halaman menampilkan satu karya desain Hasya.
- Perspektif 3D: halaman depan lebih besar, halaman belakang mengecil (depth).
- Shadow dramatis di bawah kumpulan halaman.
- Background tetap dark untuk kontras.

**Mekanik Interaksi:**

| Platform | Aksi | Hasil |
|----------|------|-------|
| Desktop | Klik buku di rak | Buku terbuka fan-out |
| Desktop | Klik halaman tertentu | Halaman tersebut menjadi fokus (zoom) |
| Desktop | Klik area kosong / tombol back | Kembali ke rak buku |
| Mobile | Tap buku di rak | Buku terbuka fan-out |
| Mobile | Swipe halaman | Navigasi antar halaman |
| Mobile | Tap tombol back | Kembali ke rak buku |

**Detail per Halaman:**
- Sisi depan: Gambar karya desain (full bleed atau dengan margin putih seperti kertas).
- Informasi tambahan muncul saat halaman di-hover/tap: judul + deskripsi singkat.

### 3.4 Tampilan Responsif

| Breakpoint | Layout Rak Buku | Layout Fan-Out |
|------------|----------------|----------------|
| Desktop (≥1024px) | 4–6 buku berdiri horizontal, perspektif penuh | Fan-out lebar, halaman tersebar dramatis |
| Tablet (≥768px) | 3–4 buku, perspektif sedang | Fan-out medium |
| Mobile (<768px) | 2–3 buku, tampilan lebih frontal | Fan-out vertikal / stack carousel |

### 3.5 Bagian Kontak (Call-to-Action)

Bagian penutup setelah pengunjung selesai menjelajahi buku-buku.

**Elemen:**
- Heading ajakan (contoh: "Mau bikin desain bareng?")
- Tombol utama: Link ke WhatsApp (pre-filled message)
- Tombol sekunder: Link ke Email (mailto)
- Ikon-ikon sosial di bagian bawah (chat, download, bookmark, tambah)

---

## 4. User Flow

```
┌─────────────────────────────────────────────────────────┐
│ 1. MENDARAT — "Paper Store"                             │
│    Pengunjung buka URL → disambut tampilan rak buku     │
│    3D dengan background gelap yang dramatis.            │
│    Terlihat 4-6 notebook dengan cover unik.             │
└──────────────────────────┬──────────────────────────────┘
                           │ hover buku
┌──────────────────────────▼──────────────────────────────┐
│ 2. CURIOSITY                                            │
│    Buku terangkat sedikit saat di-hover.                │
│    Pengunjung penasaran → klik salah satu buku.         │
└──────────────────────────┬──────────────────────────────┘
                           │ klik buku
┌──────────────────────────▼──────────────────────────────┐
│ 3. MOMEN EPIK — Buku Terbuka Fan-Out                   │
│    Halaman-halaman mengipas keluar dengan animasi 3D.   │
│    Setiap halaman menampilkan karya desain.             │
│    → Rasa takjub, ingin lihat semua halaman.           │
└──────────────────────────┬──────────────────────────────┘
                           │ klik halaman / swipe
┌──────────────────────────▼──────────────────────────────┐
│ 4. DEEP EXPLORATION                                     │
│    Pengunjung menjelajahi halaman-halaman,              │
│    melihat detail karya, cerita di baliknya.            │
│    Lalu kembali ke rak → buka buku lain.               │
└──────────────────────────┬──────────────────────────────┘
                           │ scroll ke bawah / tombol CTA
┌──────────────────────────▼──────────────────────────────┐
│ 5. KONVERSI                                             │
│    Terkesan → klik tombol WhatsApp/Email                │
│    → kirim pesan ke Hasya                              │
└─────────────────────────────────────────────────────────┘
```

---

## 5. Architecture

Pendekatan: **Static Site Generation (SSG)** dengan data dari file lokal. Seluruh halaman di-render saat build time untuk performa maksimal. Animasi 3D buku sepenuhnya berjalan di client-side.

```
┌─────────────────────────────────────────────────────┐
│                   BUILD TIME                          │
│                                                      │
│  content/                                            │
│  ├── books.json     ──→  Next.js SSG  ──→  HTML     │
│  ├── projects.json       (Static Gen)      CSS      │
│  └── profile.json                          JS       │
└─────────────────────────────────────────────────────┘
                           │
                           │ deploy
                           ▼
┌─────────────────────────────────────────────────────┐
│                   RUNTIME (Vercel CDN)                │
│                                                      │
│  Pengunjung ──→ CDN Edge ──→ Static HTML/CSS/JS     │
│                          ──→ Optimized Images        │
│                                                      │
│  [Animasi 3D buku & fan-out = client-side JS/CSS]   │
│  [State management: React state (rak ↔ buku buka)]  │
└─────────────────────────────────────────────────────┘
```

### State Management (Client-Side)

```
App State:
├── "shelf"     → Tampilkan rak buku (default)
├── "book-open" → Tampilkan buku terbuka fan-out (bookId: X)
└── "page-focus"→ Satu halaman di-zoom (opsional)
```

Transisi antar state menggunakan animasi CSS 3D transforms + Framer Motion untuk orchestration yang kompleks (stagger, spring physics).

### Mengapa Tanpa Database?

- Portofolio ini adalah aplikasi **baca-saja** (read-only) dari sisi pengunjung.
- Hasya menambah karya baru dengan frekuensi rendah (beberapa kali per bulan).
- Workflow: Edit file JSON → push ke GitHub → Vercel auto-deploy (< 1 menit).
- Menghilangkan kompleksitas: tidak perlu ORM, API routes, database hosting, atau biaya tambahan.
- Performa maksimal: halaman statis disajikan langsung dari CDN global.

### Alternatif Masa Depan

Jika ke depannya Hasya ingin menambah karya tanpa menyentuh kode sama sekali, migrasi ke salah satu opsi berikut bisa dilakukan tanpa mengubah frontend:
- **Sanity CMS** (free tier) — dashboard visual untuk kelola konten.
- **Turso** (LibSQL) + Drizzle ORM — database ringan kompatibel Vercel serverless.
- **Notion API** — gunakan Notion sebagai CMS.

---

## 6. Data Schema

Data disimpan dalam file JSON di folder `content/` pada repository.

### `content/profile.json`

```json
{
  "store_name": "Paper Store",
  "owner": "Hasya",
  "tagline": "Desainer Canva yang bikin visual kamu bercerita",
  "bio": "Halo! Aku Hasya, desainer grafis yang passionate bikin konten visual menarik pakai Canva. Dari poster, feed Instagram, sampai branding kit — semua aku kerjakan dengan cinta dan detail.",
  "foto_profil": "/images/profile/hasya.webp",
  "kontak": {
    "whatsapp_url": "https://wa.me/62812XXXXXXXX?text=Halo%20Hasya!",
    "email": "hasya@email.com"
  }
}
```

### `content/books.json` — Koleksi Buku (Kategori)

```json
[
  {
    "id": "branding",
    "title": "Branding & Logo",
    "cover_style": {
      "background": "#E53E3E",
      "pattern": "geometric",
      "illustration": "/images/covers/branding-cover.webp"
    },
    "order": 1
  },
  {
    "id": "social-media",
    "title": "Social Media",
    "cover_style": {
      "background": "#38B2AC",
      "pattern": "triangles",
      "illustration": "/images/covers/socmed-cover.webp"
    },
    "order": 2
  }
]
```

### `content/projects.json` — Karya Desain (Halaman Buku)

```json
[
  {
    "id": 1,
    "book_id": "branding",
    "title": "Branding Kit Kopi Nusantara",
    "description": "Identitas visual lengkap untuk kedai kopi lokal. Palet warna earthy dan tipografi modern yang hangat.",
    "tools_used": ["Canva Pro", "Brand Kit", "Custom Font"],
    "image": "/images/projects/kopi-nusantara.webp",
    "order": 1
  }
]
```

### Definisi Field — Books

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `id` | string | ✅ | Slug unik kategori (jadi foreign key untuk projects) |
| `title` | string | ✅ | Nama kategori yang ditampilkan |
| `cover_style` | object | ✅ | Styling cover buku (warna, pattern, ilustrasi) |
| `cover_style.background` | string | ✅ | Warna utama cover (hex) |
| `cover_style.pattern` | string | ❌ | Jenis pattern: `geometric`, `triangles`, `speckled`, `stripes`, `minimal` |
| `cover_style.illustration` | string | ❌ | Path ke gambar ilustrasi cover |
| `order` | number | ✅ | Urutan buku di rak (ascending) |

### Definisi Field — Projects

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `id` | number | ✅ | ID unik untuk setiap karya |
| `book_id` | string | ✅ | Referensi ke `books.id` (kategori mana) |
| `title` | string | ✅ | Judul karya (maks 60 karakter) |
| `description` | string | ✅ | Cerita di balik desain (maks 200 karakter) |
| `tools_used` | string[] | ✅ | Daftar tools/elemen Canva yang dipakai |
| `image` | string | ✅ | Path ke gambar karya (max 1200x900px) |
| `order` | number | ✅ | Urutan halaman dalam buku (ascending) |

### Relasi Data

```
books (kategori)          projects (karya)
┌──────────────┐          ┌──────────────────┐
│ id: "branding"│ ◄─────── │ book_id: "branding"│
│ title        │    1:N    │ title            │
│ cover_style  │          │ image            │
│ order        │          │ description      │
└──────────────┘          └──────────────────┘
```

---

## 7. Tech Stack

| Layer | Teknologi | Alasan |
|-------|-----------|--------|
| **Framework** | Next.js 14+ (App Router, SSG) | Performa optimal, image optimization bawaan, deploy instan di Vercel |
| **Styling** | Tailwind CSS | Utility-first, cepat develop, bundle size kecil |
| **UI Components** | shadcn/ui (selektif) | Komponen accessible, customizable |
| **Animasi 3D Buku** | Framer Motion + CSS 3D Transforms | Framer Motion untuk orchestration kompleks (stagger fan-out, spring physics, gesture). CSS transforms untuk perspektif dan rotasi dasar. |
| **Image Optimization** | `next/image` bawaan Next.js | Auto WebP/AVIF, lazy loading, responsive sizes, blur placeholder |
| **Data** | File JSON lokal (`content/*.json`) | Zero-backend, performa maksimal, mudah di-edit |
| **Deployment** | Vercel (Free Tier) | CDN global, auto-deploy dari GitHub, gratis |
| **Version Control** | GitHub | Backup, trigger auto-deploy |

### Keputusan Arsitektur

**Mengapa Framer Motion (bukan CSS-only)?**

Berbeda dari flip card sederhana, animasi Paper Store ini membutuhkan:
- **Staggered animation:** Halaman-halaman fan-out satu per satu dengan delay bertahap.
- **Spring physics:** Gerakan buku terbuka terasa organik dan fisik (bukan linear).
- **Gesture support:** Drag/swipe halaman di mobile.
- **Layout animation:** Transisi mulus dari rak buku → buku terbuka (AnimatePresence).
- **Orchestration:** Koordinasi banyak elemen bergerak bersamaan.

CSS-only tidak cukup untuk kompleksitas ini. Framer Motion (~30-50KB gzipped) justified karena animasi adalah fitur utama produk.

**Mengapa tanpa database?**
- Lihat penjelasan di bagian Architecture (Section 5).

---

## 8. Image Strategy

Gambar adalah aset terberat di portofolio ini. Strategi optimasi:

### Spesifikasi Upload

| Parameter | Nilai |
|-----------|-------|
| Format upload | PNG atau JPG (akan dikonversi otomatis) |
| Resolusi maksimal karya | 1200 x 900 px (rasio 4:3) |
| Resolusi cover buku | 400 x 560 px (rasio buku portrait) |
| Ukuran file maksimal | 500 KB sebelum optimasi |
| Lokasi karya | `/public/images/projects/` |
| Lokasi cover | `/public/images/covers/` |

### Optimasi Otomatis (Next.js)

- Konversi otomatis ke **WebP** (atau AVIF jika browser mendukung).
- **Lazy loading** — gambar hanya dimuat saat mendekati viewport.
- **Responsive sizes** — ukuran berbeda untuk mobile/tablet/desktop.
- **Blur placeholder** — efek blur saat gambar sedang loading (mengurangi CLS).
- **CDN caching** — gambar di-cache di edge Vercel secara global.
- **Priority loading** — gambar buku yang terlihat pertama kali di-load dengan priority.

### Penamaan File

- Karya: `[nama-proyek].[ext]` → Contoh: `kopi-nusantara.webp`
- Cover: `[kategori]-cover.[ext]` → Contoh: `branding-cover.webp`

---

## 9. SEO & Accessibility

### SEO

- **Title tag:** "Hasya — Portofolio Desainer Canva"
- **Meta description:** Deskripsi singkat tentang Hasya dan layanannya.
- **Open Graph:** Gambar preview (1200x630px) untuk share di social media.
- **Structured Data:** `Person` + `CreativeWork` schema (JSON-LD).
- **Sitemap:** Auto-generated oleh Next.js.
- **Robots.txt:** Allow all crawlers.

### Accessibility

- Semua gambar karya memiliki **alt text** deskriptif.
- Kartu flip dapat dioperasikan via **keyboard** (Enter/Space untuk flip, Escape untuk unflip).
- **Focus indicator** yang jelas pada elemen interaktif.
- Kontras warna minimum **4.5:1** untuk teks normal.
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- `prefers-reduced-motion`: animasi flip diganti transisi opacity sederhana.
- **ARIA labels** pada kartu untuk screen reader.

---

## 10. Konten Awal

Target peluncuran: **4–5 buku (kategori)** dengan total **16–24 halaman (karya desain)**.

Distribusi yang disarankan:

| Buku | Jumlah Halaman | Contoh Konten |
|------|---------------|---------------|
| Branding & Logo | 4–5 karya | Logo, brand kit, color palette |
| Social Media | 5–6 karya | Feed IG, story, carousel |
| Poster & Flyer | 4–5 karya | Event poster, promo flyer |
| Presentasi | 3–4 karya | Slide deck, pitch deck |

Setiap buku idealnya memiliki **minimal 3 halaman** agar efek fan-out terlihat dramatis.

---

## 11. Workflow Hasya (Menambah Karya Baru)

### Menambah karya ke buku yang sudah ada:
```
1. Siapkan gambar karya (max 1200x900px, < 500KB)
2. Rename file: nama-proyek.png
3. Taruh di folder: /public/images/projects/
4. Buka file: /content/projects.json
5. Tambah entry baru dengan book_id yang sesuai
6. Commit & push ke GitHub
7. Vercel otomatis deploy dalam < 1 menit
```

### Menambah buku (kategori) baru:
```
1. Siapkan gambar cover buku (400x560px)
2. Taruh di: /public/images/covers/
3. Tambah entry di: /content/books.json
4. Tambah karya-karya di: /content/projects.json dengan book_id baru
5. Commit & push ke GitHub
```

---

## 12. Milestones

| Fase | Deliverable | Estimasi |
|------|-------------|----------|
| **Fase 1: Setup** | Project scaffolding, Tailwind + Framer Motion config, deploy ke Vercel | 1 hari |
| **Fase 2: Rak Buku** | Komponen buku 3D, layout rak, perspektif & shadow, hover effect | 2–3 hari |
| **Fase 3: Fan-Out** | Animasi buku terbuka, halaman mengipas, navigasi halaman | 3–4 hari |
| **Fase 4: Detail & Polish** | Info karya, transisi antar state, responsif mobile | 2–3 hari |
| **Fase 5: Header & CTA** | Paper Store header, bagian kontak, footer | 1 hari |
| **Fase 6: SEO & A11y** | Meta tags, OG image, keyboard nav, accessibility | 1 hari |
| **Fase 7: Konten** | Upload karya Hasya, cover buku, testing final | 1–2 hari |

**Total estimasi: 11–15 hari kerja**

> ⚠️ Estimasi lebih panjang dari PRD sebelumnya karena animasi 3D buku fan-out jauh lebih kompleks dari flip card sederhana.

---

## 13. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| Animasi 3D fan-out lag di HP low-end | UX buruk, pengunjung pergi | Fallback: tampilkan grid biasa tanpa 3D; detect `prefers-reduced-motion` |
| Gambar terlalu besar/banyak | Loading lambat saat buku dibuka | Lazy load halaman; hanya load gambar buku yang sedang dibuka |
| Pengunjung tidak sadar buku bisa diklik | Fitur utama tidak terpakai | Hint visual: animasi subtle "buku bergoyang" + teks "klik untuk buka" |
| Kompleksitas animasi melebihi estimasi | Timeline molor | Mulai dari versi sederhana (2D fan-out), iterasi ke 3D penuh |
| Mobile gesture conflict (swipe vs scroll) | Navigasi membingungkan | Gunakan area gesture yang jelas; test intensif di mobile |
| Hasya kesulitan update konten via JSON | Konten jarang diperbarui | Buat template & dokumentasi; migrasi ke CMS jika perlu |

---

## 14. Out of Scope

- Admin panel / dashboard untuk kelola konten
- Multi-bahasa (English version)
- Blog atau halaman tambahan
- Animasi page-turn realistis (seperti ebook reader dengan page curl)
- E-commerce / pembayaran online
- Analytics dashboard (cukup pasang Vercel Analytics)
- Fitur search/pencarian karya
- Dark/light mode toggle (desain sudah fixed dark theme)

---

## 15. Visual Design Specification

Berdasarkan referensi visual "Paper Store":

### Color Palette

| Elemen | Warna | Hex |
|--------|-------|-----|
| Background utama | Dark Navy/Slate | `#2D3A4A` atau `#1E293B` |
| Surface (area konten) | Slightly lighter navy | `#334155` |
| Teks heading | White | `#FFFFFF` |
| Teks subtitle | Muted gray | `#94A3B8` |
| Aksen/ikon | Warm white | `#E2E8F0` |
| Shadow buku | Black 30-50% opacity | `rgba(0,0,0,0.3)` |

### Typography

| Elemen | Style |
|--------|-------|
| Heading "Sketches" / Store name | Serif bold (Playfair Display / Merriweather) |
| Subtitle (jumlah halaman) | Sans-serif light, small caps |
| Body text | Sans-serif regular (Inter / Plus Jakarta Sans) |

### 3D Visual Style

- **Perspektif:** Buku ditampilkan dengan sudut ~15-25° rotasi Y-axis, memberikan kesan kedalaman.
- **Shadow:** Multi-layer shadow — soft ambient shadow + harder drop shadow untuk kesan buku "mengambang" di atas permukaan.
- **Halaman fan-out:** Setiap halaman memiliki rotasi Y berbeda (spread ~10-15° antar halaman), menciptakan efek kipas.
- **Depth:** Halaman depan lebih besar/dekat, halaman belakang semakin kecil (perspective scaling).
- **Kertas:** Halaman berwarna putih/off-white dengan rounded corners halus.

### Ikon & UI Elements

- Ikon minimalis di bagian bawah (chat, download, bookmark, tambah) — menggunakan Lucide Icons atau Phosphor Icons.
- Navigation bar atas: logo kiri, ikon search + grid view + menu di kanan.
- Pill indicator di bawah (seperti mobile swipe indicator).

---

## 16. Success Metrics

| Metrik | Target | Cara Ukur |
|--------|--------|-----------|
| Lighthouse Performance | ≥ 90 | Chrome DevTools |
| Lighthouse Accessibility | ≥ 95 | Chrome DevTools |
| Bounce Rate | < 50% | Vercel Analytics |
| Avg. Time on Page | > 1 menit | Vercel Analytics |
| CTA Click Rate | > 5% pengunjung | Event tracking |
| Pesan masuk via WA/Email | Meningkat dari sebelumnya | Manual tracking |
