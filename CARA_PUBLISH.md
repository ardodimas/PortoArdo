# Cara Publish Website Portfolio

Ada beberapa cara gratis untuk mempublish website portfolio Anda. Pilih yang paling mudah:

## 🚀 OPSI 1: GitHub Pages (Paling Mudah & Gratis)

### Langkah-langkah:

1. **Buat Akun GitHub** (jika belum punya)
   - Kunjungi: https://github.com
   - Klik "Sign up" dan buat akun gratis

2. **Buat Repository Baru**
   - Klik tombol "+" di pojok kanan atas
   - Pilih "New repository"
   - Nama repository: `portfolio-ardo` (atau nama lain)
   - Centang "Public"
   - **JANGAN** centang "Add a README file"
   - Klik "Create repository"

3. **Upload File ke GitHub**
   
   **Cara A: Via GitHub Website**
   - Di halaman repository, klik "uploading an existing file"
   - Drag & drop semua file: `index.html`, `style.css`, `script.js`, folder `image/`
   - Klik "Commit changes"

   **Cara B: Via Git (Command Line)**
   ```bash
   cd D:\Webardo
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/portfolio-ardo.git
   git push -u origin main
   ```
   (Ganti `username` dengan username GitHub Anda)

4. **Aktifkan GitHub Pages**
   - Masuk ke repository Anda
   - Klik "Settings" (di bagian atas)
   - Scroll ke "Pages" (sidebar kiri)
   - Di "Source", pilih "main" branch
   - Klik "Save"
   - Tunggu 1-2 menit

5. **Akses Website**
   - URL website: `https://username.github.io/portfolio-ardo/`
   - (Ganti `username` dengan username GitHub Anda)

---

## 🌐 OPSI 2: Netlify (Sangat Mudah - Drag & Drop)

### Langkah-langkah:

1. **Buat Akun Netlify** (gratis)
   - Kunjungi: https://www.netlify.com
   - Klik "Sign up" dan daftar dengan GitHub/Email

2. **Deploy Website**
   - Setelah login, di dashboard klik "Add new site" → "Deploy manually"
   - Atau langsung drag & drop folder `D:\Webardo` ke area deploy
   - Tunggu beberapa detik

3. **Website Siap!**
   - Netlify akan memberikan URL seperti: `https://random-name-123.netlify.app`
   - Anda bisa ubah nama di "Site settings" → "Change site name"

4. **Custom Domain (Opsional)**
   - Bisa tambahkan domain sendiri di "Domain settings"

---

## ⚡ OPSI 3: Vercel (Cepat & Gratis)

### Langkah-langkah:

1. **Buat Akun Vercel**
   - Kunjungi: https://vercel.com
   - Klik "Sign up" dan daftar dengan GitHub

2. **Deploy Website**
   - Klik "Add New Project"
   - Import dari GitHub (jika sudah di GitHub)
   - Atau drag & drop folder

3. **Website Siap!**
   - URL akan seperti: `https://portfolio-ardo.vercel.app`

---

## 🔥 OPSI 4: Firebase Hosting (Google)

### Langkah-langkah:

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login Firebase**
   ```bash
   firebase login
   ```

3. **Init Project**
   ```bash
   cd D:\Webardo
   firebase init hosting
   ```
   - Pilih "Use an existing project" atau buat baru
   - Public directory: `.` (titik)
   - Single-page app: No
   - Overwrite index.html: No

4. **Deploy**
   ```bash
   firebase deploy
   ```

5. **Website Siap!**
   - URL: `https://your-project-id.web.app`

---

## 📋 REKOMENDASI

### Untuk Pemula:
✅ **Netlify** - Paling mudah, drag & drop langsung
✅ **GitHub Pages** - Bagus jika mau belajar Git

### Untuk Portfolio:
✅ **Netlify** atau **Vercel** - URL lebih profesional
✅ **GitHub Pages** - Jika sudah punya GitHub

---

## ⚠️ PENTING SEBELUM PUBLISH

1. **Test di Local**
   - Pastikan semua gambar muncul
   - Test form contact
   - Test di mobile

2. **Update URL di Form EmailJS**
   - Jika perlu, tambahkan domain di EmailJS settings

3. **Optimasi Gambar**
   - Kompres gambar agar loading lebih cepat
   - Gunakan format WebP jika bisa

4. **Check Console**
   - Buka browser DevTools (F12)
   - Pastikan tidak ada error

---

## 🎯 Quick Start (Netlify - Termudah)

1. Buka https://www.netlify.com
2. Sign up (gratis)
3. Drag & drop folder `D:\Webardo` ke Netlify
4. Selesai! Website langsung online

**URL akan seperti:** `https://your-site-name.netlify.app`

---

## 📞 Butuh Bantuan?

Jika ada masalah, cek:
- Console browser untuk error
- File sudah lengkap (index.html, style.css, script.js, image/)
- Semua path file sudah benar

