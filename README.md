# SmartUMKM — Sistem Analitik Bisnis UMKM

> Platform monitoring & analitik bisnis berbasis web untuk UMKM Indonesia. Pantau performa bisnis, catat transaksi, dan analisis tren pendapatan secara real-time — langsung dari browser, tanpa backend.

## 📌 Tentang Proyek

**SmartUMKM** adalah aplikasi web statis yang dirancang khusus untuk pelaku UMKM Indonesia. Semua data disimpan di `localStorage` browser — tidak memerlukan server, database, atau koneksi internet khusus setelah dimuat.

**Live Demo:** [smartumkm.basopeso.my.id](https://smartumkm.basopeso.my.id)

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---|---|
| 🔐 **Autentikasi** | Sistem login & registrasi berbasis `localStorage` (tanpa backend) |
| 📊 **Dashboard** | Ringkasan KPI bisnis: total pendapatan, laba, transaksi, dan Business Health Score |
| 📈 **Analitik** | Grafik tren pendapatan, laba, dan pengeluaran dengan Chart.js |
| 💳 **Transaksi** | Catat, filter, edit, dan hapus transaksi pemasukan/pengeluaran |
| 🎯 **Business Health Score** | Skor kesehatan bisnis otomatis berdasarkan data transaksi |
| 📉 **Prediksi Pendapatan** | Estimasi pendapatan bulan depan berdasarkan histori |
| 📱 **Responsive** | Tampilan mobile-friendly dengan sidebar drawer dan hamburger menu |

---

## 🗂️ Struktur File

```
smartumkm.basopeso.my.id/
├── index.html          # Landing page / halaman utama
├── login.html          # Halaman login
├── register.html       # Halaman registrasi
├── dashboard.html      # Dashboard utama (KPI & Health Score)
├── analytics.html      # Halaman analitik & grafik
├── transactions.html   # Manajemen transaksi
└── auth.js             # Modul autentikasi & session management
```

---

## 🚀 Cara Menjalankan

Karena ini adalah aplikasi web statis murni, tidak ada proses build atau instalasi dependensi.

### Opsi 1 — Buka langsung di browser

Download atau clone repo ini, lalu buka `index.html` di browser:

```bash
git clone https://github.com/username/smartumkm.git
cd smartumkm
# Buka index.html di browser favorit kamu
```

> **Catatan:** Beberapa browser memblokir `localStorage` pada file `file://`. Gunakan live server lokal untuk pengalaman terbaik.

### Opsi 2 — Jalankan dengan live server lokal

```bash
# Menggunakan Python
python -m http.server 8080

# Menggunakan Node.js (npx)
npx serve .
```

Kemudian buka `http://localhost:8080` di browser.

### Opsi 3 — Deploy ke hosting statis

Upload semua file ke hosting statis seperti:
- **GitHub Pages**
- **Netlify**
- **Vercel**
- **cPanel / DirectAdmin** (shared hosting)

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** — Struktur halaman
- **Tailwind CSS** (via CDN) — Styling & layout
- **JavaScript (Vanilla)** — Logika aplikasi
- **Chart.js 4.4** — Visualisasi grafik & data
- **localStorage** — Penyimpanan data pengguna & transaksi
- **Google Fonts** — Tipografi (Syne & DM Sans)

---

## 🔐 Cara Kerja Autentikasi

Sistem autentikasi menggunakan `localStorage` browser sepenuhnya — tanpa server atau database:

- Data pengguna disimpan di key `smartumkm_users` sebagai array JSON.
- Sesi aktif disimpan di key `smartumkm_current_user`.
- Halaman yang membutuhkan login akan otomatis redirect ke `login.html` jika sesi tidak ditemukan.

> ⚠️ **Perhatian:** Karena data disimpan di `localStorage`, data akan hilang jika browser history/cache dihapus. Sistem ini cocok untuk demo atau penggunaan personal, bukan untuk production dengan data sensitif.

## 🤝 Kontribusi

Kontribusi sangat terbuka! Silakan buka *issue* atau kirim *pull request*.

1. Fork repo ini
2. Buat branch fitur baru (`git checkout -b fitur/nama-fitur`)
3. Commit perubahan (`git commit -m 'feat: tambah fitur X'`)
4. Push ke branch (`git push origin fitur/nama-fitur`)
5. Buka Pull Request

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

---

<p align="center">Dibuat dengan ❤️ untuk UMKM Indonesia</p>
