# Setup EmailJS untuk Form Contact

## Langkah-langkah Setup:

### 1. Daftar di EmailJS (Gratis)
- Kunjungi: https://www.emailjs.com/
- Klik "Sign Up" dan buat akun gratis
- Free plan: 200 email/bulan

### 2. Buat Email Service
- Setelah login, masuk ke **Email Services**
- Klik **Add New Service**
- Pilih **Gmail** (atau email provider lainnya)
- Ikuti instruksi untuk koneksi email Anda
- Catat **Service ID** yang muncul

### 3. Buat Email Template
- Masuk ke **Email Templates**
- Klik **Create New Template**
- Gunakan template ini:
```
Subject: Pesan Baru dari Portfolio - {{from_name}}

Dari: {{from_name}}
Email: {{from_email}}

Pesan:
{{message}}

---
Email ini dikirim dari form contact portfolio.
```

- Simpan dan catat **Template ID**

### 4. Dapatkan Public Key
- Masuk ke **Account** → **General**
- Salin **Public Key**

### 5. Update File script.js
Buka file `script.js` dan ganti:
- `YOUR_PUBLIC_KEY` → Public Key dari EmailJS
- `YOUR_SERVICE_ID` → Service ID dari EmailJS  
- `YOUR_TEMPLATE_ID` → Template ID dari EmailJS

Contoh:
```javascript
emailjs.init("abc123xyz"); // Public Key
const response = await emailjs.send(
    'service_abc123',  // Service ID
    'template_xyz789', // Template ID
    {
        from_name: name,
        from_email: email,
        message: message,
        to_email: 'ardodimas3@gmail.com'
    }
);
```

### 6. Test Form
- Buka website dan coba kirim pesan
- Cek email Anda untuk memastikan pesan diterima

## Fitur yang Sudah Ditambahkan:
✅ Validasi form (nama, email, pesan wajib diisi)
✅ Validasi format email
✅ Loading state saat mengirim
✅ Pesan sukses/error
✅ Auto-hide pesan setelah 5 detik
✅ Form reset setelah berhasil

## Troubleshooting:
- Pastikan semua ID sudah benar
- Cek console browser untuk error
- Pastikan email service sudah terhubung
- Free plan EmailJS: maksimal 200 email/bulan

