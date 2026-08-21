# Lumière Cosmetics — Website Toko Kosmetik

Website profil toko kosmetik & skincare — premium, modern, elegan, dan 100% statis (HTML, CSS, JavaScript vanilla). Siap di-host **gratis** di GitHub Pages, tanpa backend/database.

---

## 📁 Struktur Project

```
/
├── index.html          → Struktur halaman (semua section)
├── style.css           → Semua styling & desain
├── script.js           → Data produk, brand, testimoni, dan semua interaktivitas
├── README.md           → File ini
└── images/
    ├── logo.png         → Logo toko
    ├── favicon.png       → Ikon tab browser
    ├── hero.jpg          → Foto hero section
    ├── about.jpg         → Foto section "Tentang Kami"
    ├── product-1.jpg … product-8.jpg  → Foto produk
    ├── brand-1.png … brand-7.png      → Logo brand
    ├── insta-1.jpg … insta-6.jpg      → Grid foto Instagram
    └── avatar-1.jpg … avatar-3.jpg    → Foto testimoni pelanggan
```

> Semua gambar di folder `images/` saat ini adalah **placeholder elegan yang dibuat otomatis** (gradient ivory–rose–gold). Ganti dengan foto asli produk/toko Anda — cukup timpa (overwrite) file dengan nama yang sama, agar tidak perlu mengubah kode.

---

## ✏️ Bagian yang Mudah Dikustomisasi

### 1. Info toko (nama, WhatsApp, Instagram)
Buka **`script.js`**, cari bagian paling atas:

```javascript
// ========================
// EDIT TOKO DI SINI
// ========================
const storeName = "Lumière Cosmetics";
const whatsappNumber = "6281234567890"; // format internasional, tanpa + atau spasi
const instagramUsername = "lumiere.cosmetics";
const promoEndDate = "2026-09-30T23:59:59"; // tanggal berakhir countdown promo
```

### 2. Mengganti produk / harga
Masih di **`script.js`**, cari array `const products = [...]`. Setiap produk berbentuk objek:

```javascript
{
  id: 1,
  name: "Hydrating Serum",
  brand: "Somethinc",
  category: "Skincare",     // harus salah satu dari: Skincare, Makeup, Body Care, Hair Care, Parfum
  price: "Rp89.000",
  image: "images/product-1.jpg",
  badge: "Best Seller",     // isi "Best Seller", "New", atau "" (kosong jika tanpa badge)
  description: "...",
  benefits: "...",
  usage: "..."
}
```

Tambah produk baru: salin (copy) satu blok objek, ubah `id` menjadi unik, lalu sesuaikan isinya. Tambahkan juga foto produknya ke folder `images/`.

### 3. Mengganti brand
Cari `const brands = [...]` di `script.js`, ubah `name` dan `logo` sesuai brand Anda. Logo brand disarankan berformat PNG dengan latar transparan.

### 4. Mengganti testimoni
Cari `const testimonials = [...]` di `script.js`.

### 5. Mengganti logo & foto
| Yang diganti | File |
|---|---|
| Logo toko (navbar & footer) | `images/logo.png` |
| Favicon (ikon tab) | `images/favicon.png` |
| Foto hero (halaman utama) | `images/hero.jpg` |
| Foto "Tentang Kami" | `images/about.jpg` |
| Foto produk | `images/product-1.jpg` dst. |
| Logo brand | `images/brand-1.png` dst. |
| Foto Instagram | `images/insta-1.jpg` dst. |
| Foto avatar testimoni | `images/avatar-1.jpg` dst. |

> Gunakan nama file yang **persis sama** agar tidak perlu mengedit `index.html` / `script.js`. Kompres gambar terlebih dahulu (misalnya via [squoosh.app](https://squoosh.app)) agar website tetap cepat dibuka.

### 6. Mengganti alamat & Google Maps
Buka **`index.html`**, cari section `<section class="contact"...>`:
- Ubah teks alamat pada `<li>` pertama.
- Ubah jam operasional pada `<li>` terakhir.
- Ganti `src` pada `<iframe>` Google Maps: buka [Google Maps](https://maps.google.com), cari lokasi Anda → Bagikan → Sematkan peta → salin URL di dalam `src="..."`.

### 7. Mengganti warna website
Buka **`style.css`**, cari bagian paling atas (`:root { ... }`):

```css
:root {
  /* ===== EDIT WARNA WEBSITE DI SINI ===== */
  --c-ivory: #FBF7F3;      /* warna utama (background) */
  --c-rose: #D8A7B1;       /* aksen soft pink / dusty rose */
  --c-brown: #2B2320;      /* warna teks utama */
  --c-gold: #C9A227;       /* aksen gold premium */
  ...
}
```
Karena seluruh CSS menggunakan variabel ini, mengubah nilai di sini akan otomatis mengubah warna di seluruh halaman.

### 8. Mengganti font
Font diatur di dua tempat yang harus konsisten:
1. Tag `<link>` Google Fonts di `<head>` pada `index.html`.
2. Variabel `--font-display` dan `--font-body` di `style.css`.

---

## 🚀 Cara Upload ke GitHub & Mengaktifkan GitHub Pages

### Langkah 1 — Buat repository baru
1. Login ke [github.com](https://github.com).
2. Klik tombol **New** (repository baru).
3. Beri nama repository, misalnya `toko-kosmetik`.
4. Pilih **Public**, lalu klik **Create repository**.

### Langkah 2 — Upload file
**Cara mudah (tanpa command line):**
1. Di halaman repository, klik **Add file → Upload files**.
2. Seret (drag & drop) seluruh isi folder project ini (`index.html`, `style.css`, `script.js`, `README.md`, dan folder `images/` beserta isinya).
3. Klik **Commit changes**.

**Cara dengan Git (opsional, untuk pengguna command line):**
```bash
git init
git add .
git commit -m "Initial commit - Lumière Cosmetics website"
git branch -M main
git remote add origin https://github.com/USERNAME/toko-kosmetik.git
git push -u origin main
```

### Langkah 3 — Aktifkan GitHub Pages
1. Di repository, buka tab **Settings**.
2. Di sidebar kiri, klik **Pages**.
3. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**.
4. Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit. Website akan bisa diakses di:

```
https://USERNAME.github.io/toko-kosmetik/
```

*(Ganti `USERNAME` dengan username GitHub Anda dan `toko-kosmetik` dengan nama repository Anda.)*

### Langkah 4 — Update website di kemudian hari
Setiap kali Anda mengedit file (misalnya menambah produk baru) dan meng-upload ulang / push perubahan ke branch `main`, GitHub Pages akan otomatis memperbarui website dalam 1–2 menit.

---

## 🌐 Menggunakan Custom Domain (Opsional)

Jika suatu saat Anda ingin membeli domain sendiri (misalnya `www.lumierecosmetics.id`):

1. Beli domain dari penyedia domain (Niagahoster, Rumahweb, Namecheap, dll).
2. Di pengaturan DNS domain Anda, tambahkan:
   - **CNAME record**: `www` → `USERNAME.github.io`
   - Atau **A record** mengarah ke IP GitHub Pages:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
3. Di repository GitHub, buka **Settings → Pages → Custom domain**, masukkan domain Anda (misalnya `www.lumierecosmetics.id`), lalu klik **Save**.
4. Tunggu proses verifikasi DNS (bisa memakan waktu beberapa jam hingga 24 jam).
5. Centang **Enforce HTTPS** setelah sertifikat SSL tersedia (biasanya otomatis oleh GitHub).

Sebuah file bernama `CNAME` akan otomatis dibuat di repository berisi domain Anda — jangan hapus file ini.

---

## ✅ Checklist Sebelum Go-Live

- [ ] Ganti `storeName`, `whatsappNumber`, dan `instagramUsername` di `script.js`
- [ ] Ganti seluruh data produk dengan produk asli
- [ ] Ganti foto placeholder dengan foto asli (logo, hero, produk, brand, dsb.)
- [ ] Update alamat toko & jam operasional di `index.html`
- [ ] Update embed Google Maps sesuai lokasi toko
- [ ] Cek tampilan di desktop, tablet, dan mobile
- [ ] Cek semua tombol WhatsApp mengarah ke nomor yang benar
- [ ] Cek link Instagram

---

## 🛠️ Teknologi

- HTML5 (semantic, SEO-friendly)
- CSS3 (custom properties / CSS variables, animasi, responsive grid & flexbox)
- JavaScript vanilla (tanpa framework, tanpa backend)
- Google Fonts (Cormorant Garamond + Jost)
- 100% kompatibel dengan GitHub Pages — tidak memerlukan server, database, atau proses build.

Selamat berjualan! 🌸
