# ChaliceSMP Landing Page 🏆

Landing Page informatif, modern, dan sangat dioptimalkan untuk server Minecraft **ChaliceSMP**. Website ini dibuat menggunakan **React**, **Vite**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, dan **Lucide React**, serta dioptimalkan sepenuhnya untuk performa Lighthouses optimal (SEO, Aksesibilitas, Best Practice).

Website ini dikembangkan oleh **RAN DEV** (WhatsApp: `0895602592430`).

---

## 🚀 Fitur Utama

- **Single-Page Informative Design**: Menampilkan seluruh informasi faktual penting server ChaliceSMP dalam satu halaman interaktif.
- **Cross-Platform Connection Widget**: Detail koneksi server interaktif untuk platform **Java Edition** dan **Bedrock Edition (MCPE)** lengkap dengan tombol salin IP otomatis.
- **Kitab Pertempuran (Rules)**: Daftar peraturan resmi server yang disajikan dalam bentuk Modern Dark Cards yang estetik dengan efek hover berkilau.
- **Pusat Informasi Komunitas**: Integrasi tombol untuk langsung masuk ke saluran komunikasi utama yaitu **Discord Server** dan **Saluran WhatsApp**.
- **Aesthetic Glow Survival Theme**: Palet warna gelap yang terinspirasi dari logo resmi (Deep Velvet Black, Crimson Red, Sapphire Blue, dan Amethyst Purple Glow).
- **Watermark Pengembang (RAN DEV)**: Label promosi pengembang yang sangat elegan di header teratas dan bagian bawah footer.
- **Scroll Progress & Back to Top**: Navigasi scroll bar dinamis di bagian atas layar dan tombol floating interaktif untuk kembali ke atas.
- **Toast Notification**: Umpan balik sukses visual langsung saat pengguna berhasil menyalin alamat IP server.
- **SEO & PWA Optimized**: Dilengkapi file sitemap.xml, robots.txt, manifest, meta tag Open Graph lengkap, serta schema data terstruktur JSON-LD.

---

## 📂 Struktur Proyek

```bash
├── public/                 # Folder aset statis (logo, background, favicon)
│   ├── logo.png            # File logo resmi ChaliceSMP
│   ├── hero-bg.webp        # Background cinematic medan perang Minecraft
│   ├── manifest.webmanifest# File manifest PWA
│   ├── sitemap.xml         # Peta situs untuk Google Search Console
│   └── robots.txt          # Panduan crawl mesin pencari
├── src/
│   ├── components/         # Komponen UI modular
│   │   ├── Hero.tsx              # Bagian hero utama dengan slogan & CTA
│   │   ├── ConnectionWidget.tsx  # Grid detail koneksi Java & Bedrock
│   │   ├── RulesSection.tsx      # Grid kartu peraturan resmi
│   │   └── CommunitySection.tsx  # Link Discord dan WhatsApp resmi
│   ├── config/
│   │   └── site.ts         # Konfigurasi data statis terpusat (IP, Versi, Tautan, Developer)
│   ├── App.tsx             # Manajemen tata letak, watermark, navbar, dan footer
│   ├── index.css           # Styling global dan registrasi font Tailwind v4
│   ├── main.tsx            # Entry point React
│   └── types.ts            # Tipe TypeScript (opsional)
├── index.html              # Template HTML dengan integrasi tag SEO dan JSON-LD
├── vite.config.ts          # Konfigurasi bundler Vite
├── package.json            # Daftar dependensi dan script npm
└── tsconfig.json           # Konfigurasi aturan compiler TypeScript
```

---

## 🛠️ Panduan Instalasi Lokal

Ikuti langkah-langkah di bawah untuk menjalankan website di komputer lokal Anda:

1. **Persyaratan**: Pastikan komputer Anda telah terpasang [Node.js](https://nodejs.org/) (versi 18 ke atas disarankan).
2. **Kloning Proyek**: Unduh berkas ZIP atau kloning repositori ini.
3. **Masuk ke Direktori**:
   ```bash
   cd chalicesmp-landing-page
   ```
4. **Instal Dependensi**:
   ```bash
   npm install
   ```
5. **Jalankan Dev Server**:
   ```bash
   npm run dev
   ```
6. **Buka di Browser**: Buka tautan yang tertera di terminal, biasanya `http://localhost:3000` atau `http://localhost:5173`.

---

## 🎨 Panduan Kustomisasi & Tema Tailwind v4

### 1. Mengubah Data Server & Media Sosial
Semua data server Minecraft, nomor kontak WhatsApp, serta tautan Discord dipusatkan pada file `/src/config/site.ts`. Anda tidak perlu mengedit file komponen satu per satu. Cukup edit data berikut:

```typescript
export const siteConfig = {
  name: "ChaliceSMP",
  title: "ChaliceSMP - Server Minecraft Survival War",
  description: "Server Minecraft bertemakan Survival War. Di sini kamu membunuh atau dibunuh...",
  domain: "chalicesmp.bine.me",
  server: {
    java: {
      ip: "chalicesmp.bine.me:21015",
      version: "1.16.x - 1.21.x"
    },
    bedrock: {
      ip: "chalicesmp.bine.me",
      port: 21015,
      version: "1.19.x - 1.21.x"
    }
  },
  links: {
    discord: "https://discord.gg/ZCCby8MhB3",
    whatsappChannel: "https://whatsapp.com/channel/0029VbChYyAFi8xVQtCCuc37"
  },
  developer: {
    name: "RAN DEV",
    whatsapp: "0895602592430"
  }
}
```

### 2. Mengubah Font & Warna Tema (Tailwind v4)
Warna dasar, font utama, dan font display dikonfigurasi langsung di dalam file `/src/index.css` menggunakan sintaks `@theme` bawaan Tailwind CSS v4:

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Space Grotesk", sans-serif;
}
```

- Untuk mengganti font utama, impor font Google baru dan ganti penugasan `--font-sans` atau `--font-display`.
- Untuk menambahkan warna kustom, Anda bisa langsung menyisipkan variabel baru di dalam blok `@theme`, misalnya `--color-primary-glow: #990000;`.

---

## 🖼️ Mengganti Gambar di Folder `/public`

Untuk memperbarui logo atau background dengan aset milik Anda, letakkan gambar baru Anda langsung di folder `/public` dengan nama file yang sama:

- **Logo Server**: Ganti berkas `/public/logo.png` (Gunakan gambar format PNG transparan dengan resolusi minimal 512x512 piksel).
- **Background Utama**: Ganti berkas `/public/hero-bg.webp` (Gunakan gambar pemandangan Minecraft beresolusi tinggi format `.webp` atau `.jpg` untuk waktu pemuatan secepat kilat).

---

## 🚀 Panduan Deploy Instan ke Vercel

Untuk meluncurkan website ini ke internet secara instan dan gratis melalui **Vercel**, ikuti petunjuk berikut:

### Metode 1: Menggunakan Tombol Deploy (Rekomendasi)
1. Unggah proyek ini ke akun **GitHub**, **GitLab**, atau **Bitbucket** Anda.
2. Masuk ke dashboard [Vercel](https://vercel.com/) menggunakan akun Git Anda.
3. Klik tombol **Add New** lalu pilih **Project**.
4. Impor repositori tempat Anda menyimpan kode ini.
5. Pada bagian **Build & Development Settings**, biarkan default (Vercel akan mendeteksi proyek ini sebagai Vite App secara otomatis).
6. Klik **Deploy**. Website Anda akan aktif dalam hitungan detik!

### Metode 2: Menggunakan Vercel CLI
Jika Anda lebih suka menggunakan terminal:
1. Pasang CLI Vercel secara global:
   ```bash
   npm install -g vercel
   ```
2. Jalankan perintah deploy di root folder proyek:
   ```bash
   vercel
   ```
3. Ikuti langkah persetujuan pada terminal Anda, lalu jalankan perintah produksi:
   ```bash
   vercel --prod
   ```

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah lisensi **MIT**. Anda bebas memodifikasi, mendistribusikan, dan menggunakan proyek ini untuk keperluan pribadi maupun komersial.

*Website dikembangkan dengan dedikasi penuh oleh **RAN DEV**.*
