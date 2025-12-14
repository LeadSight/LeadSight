![logo](img/![LeadSight Presentation (CAPSTONE ASAH) -  A25-CS086  (1)](https://github.com/user-attachments/assets/074a01c2-7252-4eae-b4a6-e917c266997b))

[![Status: Pengembangan aktif](https://img.shields.io/badge/Status-Pengembangan_Aktif-green)](https://github.com/LeadSight/LeadSight) [![Desain:Figma](https://img.shields.io/badge/Desain-Figma-purple)](https://github.com/LeadSight/UI-UX) [![Frontend:React.js](https://img.shields.io/badge/Frontend-React.js-blue)](https://github.com/LeadSight/Frontend) [![Backend:Express.js](https://img.shields.io/badge/Backend-Express.js-blue)](https://github.com/LeadSight/Backend) [![AI Engine:Python](https://img.shields.io/badge/AI_Engine-Python-blue)](https://github.com/LeadSight/Machine-learning)

**LeadSight** adalah platform website dashboard analitik berbasis AI yang dirancang untuk untuk keperluan internal yang digunakan untuk mengelola data nasabah, memantau aktivitas promosi, dan mendukung proses kampanye secara efisien. Dilengkapi model prediksi machine learning untuk menentukan prioritas target nasabah untuk dilakukan promosi. Dengan dashboard interaktif, manajemen promosi yang terstruktur, serta pencatatan aktivitas sales yang terdokumentasi, aplikasi ini membantu operasional internal menjadi lebih cepat, akurat, dan efektif.

---

## 📋 Daftar Isi
1. [Tutorial Penggunaan (User Flow)](#-tutorial-penggunaan-berdasarkan-user-flow)
2. [Petunjuk Setup Environment](#-Petunjuk-Setup-Environment)
3. [Spesifikasi & Arsitektur](#-spesifikasi--arsitektur-proyek)
4. [Dokumentasi Frontend](#-leadsight--frontend)
5. [Dokumentasi Backend](#-leadsight--backend)
6. [Dokumentasi Machine Learning](#-leadsight--machine-learning)
7. [Instalasi Lokal](#-instalasi--setup-lokal)

---
## 🔧 Petunjuk Setup Environment (Main Projek)

Panduan singkat menyiapkan environment LeadSight dari development hingga deployment. Arsitektur sudah terintegrasi semua service (Backend API, ML Engine, Database), cukup jalankan satu entry point melalui Frontend.

---

### Prasyarat Sistem

Sebelum memulai, pastikan komputer Anda memiliki:

#### Software Wajib
- **Node.js** versi 16.x atau lebih tinggi ([Download](https://nodejs.org/))
- **NPM** versi 8.x atau lebih tinggi (biasanya sudah termasuk dengan Node.js)
- **Git** untuk version control ([Download](https://git-scm.com/))
- **Browser Modern** (Chrome, Firefox, Edge) dengan DevTools

---

### Struktur Proyek Utama (Langsung dijalankan tanpa konfigurasi database dan 

LeadSight menggunakan struktur **monorepo terintegrasi**, sehingga proses setup cukup dilakukan melalui sisi Frontend (FE) karena seluruh environment backend dan AI yang dibutuhkan telah di dideploymen dan terkonfigurasi di dalamnya.
```

**Catatan:** Backend Express.js, ML API Python, dan koneksi Database sudah diimplementasikan di dalam struktur Frontend dan akan berjalan otomatis saat development server dijalankan.

---

### Instalasi & Setup Main Repository (LeadSight Repo)

#### Step 1: Clone Repository

```bash
git clone https://github.com/LeadSight/LeadSight.git
cd LeadSight
```

#### Step 2: Install Dependencies

```bash
npm install
```

#### Step 3: Environment Variables

Buat file `.env` di root folder proyek:

```env
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

BASE_URL=http://localhost:5000
ML_URL=http://localhost:8000

ACCESS_TOKEN_KEY=your_access_token_secret
REFRESH_TOKEN_KEY=your_refresh_token_secret

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

GEMINI_API_KEY=your-gemini-api-key
```

**Penjelasan Konfigurasi:**

| Variable | Nilai Default | Deskripsi |
|:---------|:--------------|:----------|
| `BASE_URL` | `http://localhost:5000` | URL Backend API (internal) |
| `ML_URL` | `http://localhost:8000` | URL Machine Learning Engine (internal) |
| `HOST` | `localhost` | Host aplikasi |
| `NODE_ENV` | `development` | Environment mode (development/production) |
| `PORT` | `5173` | Port Frontend (Vite default) |
| `FRONTEND_URL` | `http://localhost:5173` | URL Frontend untuk CORS |
| `ACCESS_TOKEN_AGE` | `3600` | Durasi access token (detik) = 1 jam |
| `REFRESH_TOKEN_AGE` | `604800` | Durasi refresh token (detik) = 7 hari |

---

### ▶️ Menjalankan Aplikasi

#### Development Mode

Setelah instalasi dan konfigurasi selesai, jalankan:

```bash
npm run dev
```

**Proses yang terjadi di background:**
1. ✅ Vite development server dimulai
2. ✅ Backend API (Express.js) diinisialisasi di corss terverifikasi
3. ✅ ML Engine (Python/LightGBM) dimuat
4. ✅ Koneksi ke Supabase database diverifikasi
5. ✅ Gemini AI client diinisialisasi

**Expected Output:**
```
  VITE v5.0.0  ready in 850 ms

  ➜  Local:   http://localhost:5173/
```

### Troubleshooting

#### Masalah Umum & Solusi

| Error | Penyebab | Solusi |
|:------|:---------|:-------|
| `Module not found` | Dependencies belum terinstall | Jalankan `npm install` ulang |
| `VITE_SUPABASE_URL is not defined` | File `.env` tidak terbaca | Pastikan file `.env` ada di root folder, restart dev server |
| `Failed to load customers` | Koneksi database gagal | Cek `VITE_SUPABASE_URL` dan keys, verifikasi internet |
| `Gemini API Error` | API key salah/expired | Generate API key baru di Google AI Studio |
| `Port 5173 already in use` | Port dipakai aplikasi lain | Tutup aplikasi lain atau ubah port di `vite.config.js` |
| `Database schema error` | Tabel belum dibuat | Import ulang `schema.sql` via Supabase SQL Editor |
| Grafik tidak muncul | JavaScript error | Buka Console (F12), lihat error detail |
| Login gagal terus | Password salah / user belum ada | Cek database table `users`, atau gunakan kredensial demo |

#### Command Debugging

Jika ada error, coba langkah berikut:

```bash
# 1. Clear cache dan reinstall
rm -rf node_modules package-lock.json
npm install

# 2. Clear Vite cache
rm -rf node_modules/.vite

# 3. Restart dengan verbose logging
npm run dev -- --debug

# 4. Check environment variables
npm run env:check
```

### 📦 Build & Deployment

#### Build Aplikasi

```bash
npm run build
```

#### Preview Build

```bash
npm run preview
```
Akses: http://localhost:4173

#### Deploy ke Production

LeadSight siap di-deploy ke berbagai platform:

**Vercel (Recommended):**
```bash
npm i -g vercel
vercel --prod
---

## 🏗 Spesifikasi & Arsitektur Proyek

LeadSight menggunakan arsitektur modern yang memisahkan tanggung jawab antara antarmuka, logika bisnis, data, dan kecerdasan buatan.

### Diagram Logika Prioritas (PENTING)

Sistem menggunakan alur hibrida antara ML dan Database untuk menentukan prioritas nasabah:

1.  **Analisis ML:** Data nasabah dikirim ke Machine Learning. ML hanya mengembalikan **Skor Probabilitas** (angka desimal 0.0 - 1.0).
2.  **Logika Database:** Backend menyimpan skor tersebut. Penentuan label dilakukan oleh Database/Backend dengan logika:
    * `IF (Probability_Score > 0.50)` ➔ Set Label: **PRIORITY** 🔴
    * `IF (Probability_Score <= 0.50)` ➔ Set Label: **NON-PRIORITY** ⚪

-- 

## 💻 Tutorial Penggunaan (Berdasarkan User Flow)

Berikut adalah panduan langkah demi langkah penggunaan aplikasi LeadSight sesuai dengan alur sistem yang telah dirancang.

### 1. Kredensial Login (Mode Demo)
Gunakan akun berikut untuk masuk ke dalam sistem:

| Role | Username | Password | Fitur yang Dapat Diakses |
| :--- | :--- | :--- | :--- |
| **Demo User** | `user1@gmail.com` | `user1` | Akses ke Dashboard Statistik, Menu Promotion (Leads), Notes, dan Customer Entry. |
| **Demo User** | `user2@gmail.com` | `user2` | Akses ke Dashboard Statistik, Menu Promotion (Leads), Notes, dan Customer Entry. |

### 2. Alur Penggunaan Aplikasi

#### A. Memulai & Login
1.  Buka aplikasi. Halaman pertama yang muncul adalah **Login**.
2.  Masukkan Username dan Password (gunakan kredensial demo di atas).
3.  Klik tombol Login (atau "Forgot Password" jika lupa).
4.  Setelah sukses, Anda akan masuk ke navigasi utama.

#### B. Menu Utama & Navigasi
Terdapat 3 jalur utama yang bisa dipilih user:

**Menu 1: Dashboard (Analitik)**
* **Aksi:** Klik menu "Dashboard".
* **Fitur:** Anda hanya dapat **Melihat** visualisasi data.
* **Konten:**
    * **Tren Chart:** Grafik performa dari waktu ke waktu (animasi by shadcn).
    * **Customer Chart:** Distribusi demografi nasabah.
    * **Campaign Chart:** Statistik keberhasilan kampanye.
    * **Customer Table (Preview):** Klik salah satu baris untuk melihat detail demografi & AI Insight.

**Menu 2: Promotion (Sales Operation)**
* **Aksi:** Klik menu "Promotion".
* **Fitur:**
    1.  **Customer Table:** Melihat daftar nasabah lengkap dengan Label Prioritas.
    2.  **Detail Nasabah:** Klik nama nasabah -> Masuk ke halaman Customer Demografi.
    3.  **AI Insight:** Lihat rekomendasi spesifik dari AI.
    4.  **Manajemen Notes:**
        * *Add Notes:* Tambah catatan baru.
        * *Edit Notes:* Ubah catatan.
        * *Remove Notes:* Hapus catatan.

**Menu 3: Customer Entry (Input Data)**
* **Aksi:** Klik menu "Customer Entry".
* **Fitur:** Form input data nasabah baru.
* **Output:** Klik "Save New Customer" untuk menyimpan ke database.

---

## 🎨 LeadSight — Frontend

Bagian antarmuka pengguna yang interaktif, responsif, dan kaya animasi.

### Tech Stack Frontend
* **Bundler:** Vite (React Ecosystem)
* **Styling:** TailwindCSS
* **UI Components:** shadcn/ui (Radix UI based)
* **Charting:** Recharts (via shadcn charts) dengan animasi transisi.
* **Micro-Interactions:** Framer Motion (Digunakan untuk animasi Button hover, transisi Navbar, dan kemunculan elemen halaman).
* **Network:** Axios

### Struktur Folder (Source Code)
Struktur direktori disusun rapi untuk skalabilitas:

```bash
src/
├── api/                    # Konfigurasi Axios & Endpoints terpusat
│   └── api.js
├── components/
│   ├── ui/                 # Komponen Reusable (Button, Card, Input - shadcn)
│   ├── dashboard/          # Widget khusus dashboard & chart components
│   ├── common/             # Komponen umum (Table, Searchbar, Pagination)
│   └── layout/             # Struktur utama (Navbar, Sidebar dengan animasi)
├── contexts/               # React Context Providers (Auth, Theme)
├── hooks/                  # Custom Hooks (useCustomers, useStats, useAuth)
├── pages/                  # Halaman Utama (Login, Dashboard, Promotion)
├── lib/                    # Utilities (cn utils, formatters)
├── styles/                 # Global CSS & Tailwind config
├── App.jsx                 # Routing Utama
└── main.jsx                # Entry Point
```

---

## ⚙️ LeadSight — Backend

Server API yang tangguh, aman, dan modular.

### 1. Tech Stack Backend
* **Runtime:** Node.js
* **Framework:** Express.js
* **Validation:** Joi (Validasi input request)
* **Auth:** JWT (JSON Web Token - Access & Refresh Token mechanism)

### 2. Database (Supabase & RPC)
LeadSight menggunakan **PostgreSQL** (via Supabase).
* **RPC (Remote Procedure Calls):** Fungsi analitik berat (seperti menghitung tren harian atau agregasi prioritas) dijalankan langsung di database melalui RPC function, bukan di loop Node.js, untuk performa maksimal.
* **Tabel Utama:** `users`, `authentications`, `customers`, `notes`, `economic_indicators`.

### 3. Environment Variables
Konfigurasi wajib untuk file `.env` (Backend):

```env
NODE_ENV=production
FRONTEND_URL=http://localhost:5173
# Auth Keys
ACCESS_TOKEN_KEY=your_secret_access_key
REFRESH_TOKEN_KEY=your_secret_refresh_key
ACCESS_TOKEN_AGE=3600s
REFRESH_TOKEN_AGE=7d
# Database & AI
SUPABASE_URL=[https://your-project.supabase.co](https://your-project.supabase.co)
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
GEMINI_API_KEY=your_google_ai_key
```

---

## 🧠 LeadSight — Machine Learning

Otak di balik sistem rekomendasi LeadSight.

### 1. Ringkasan Model
* **Algoritma:** **LightGBM Classifier** (Gradient Boosting).
* **Dataset:** Bank Marketing Dataset (41.188 data).
* **Teknik:** SMOTE (Synthetic Minority Over-sampling) untuk mengatasi data imbalance.

### 2. Output Model
Model ini **tidak** mengeluarkan output berupa teks "Priority". Model hanya mengeluarkan angka probabilitas (misal: `0.78`). Konversi angka ini menjadi label bisnis dilakukan di layer aplikasi/database sesuai ambang batas (threshold) yang ditentukan bisnis (saat ini > 50%).

### 3. Metrik Performa
| Metrik | Nilai |
| :--- | :--- |
| **Accuracy** | **88.72%** |
| **Precision (Yes)**| **54.89%** |
| **Recall (No)** | **95.04%** |

---

## 🛠 Instalasi & Setup Lokal

Ikuti langkah ini untuk menjalankan LeadSight di komputer Anda secara lokal.

### Prasyarat
* Node.js (v16+)
* NPM / Yarn
* Git

### 1. Clone Repository
```bash
git clone [https://github.com/username-anda/leadsight-project.git](https://github.com/username-anda/leadsight-project.git)
cd leadsight-project
```

### 2. Setup Backend
```bash
cd backend
npm install
# Buat file .env sesuai spesifikasi di atas
npm run start
# Server berjalan di http://localhost:5000
```

### 3. Setup Frontend
Buka terminal baru:
```bash
cd frontend
npm install
npm run dev
# Aplikasi berjalan di http://localhost:5173
```

---

## 🧪 Lampiran: Hasil Blackbox Testing

Berikut adalah dokumentasi hasil pengujian fungsional (Blackbox Testing) yang dilakukan untuk memastikan semua fitur berjalan sesuai harapan sebelum rilis (Production).

### 1. Ringkasan Statistik Pengujian

| Keterangan | Jumlah / Hasil | Status |
| :--- | :--- | :--- |
| **Total Skenario Pengujian** | 16 Skenario | - |
| **Skenario Berhasil** | 16 | ✅ |
| **Skenario Gagal** | 0 | ❌ |
| **Persentase Kegagalan** | 0% | - |
| **Persentase Keberhasilan** | **100%** | **PASSED** |

Rincian pengujian per modul dan fitur:

| No | Modul | Skenario Pengujian | Harapan | Hasil |
|:--:|:---|:---|:---|:---:|
| 1 | **Login** | Memasukkan email & password valid | Menampilkan dashboard utama | ✅ |
| 2 | **Login** | Memasukkan password salah | Muncul pesan Please check your email / password, or use Forgot password to reset your account” | ✅ |
| 3 | **Dashboard** | Berhasil login | Semua grafik, card statistik, dan daftar nasabah tampil | ✅ |
| 4 | **Customer List** | Membuka halaman nasabah list | Tabel nasabah muncul dengan filtering dan sorting | ✅ |
| 5 | **Search** | Mengetik nama pada search bar | Tabel menampilkan hasil pencarian yang sesuai | ✅ |
| 6 | **Filter** | Memilih filter (contoh: prioritas “High”) | Tabel menampilkan data terpilih | ✅ |
| 7 | **Detail** | Klik salah satu nasabah | Muncul detail nasabah lengkap, AI insight, catatan promosi | ✅ |
| 8 | **Input Form** | Mengisi semua field form tambah nasabah | Nasabah baru berhasil disimpan dan tampil di daftar | ✅ |
| 9 | **Validation** | Mengosongkan field wajib pada form | Muncul pesan kesalahan “Please fill out this field” | ✅ |
| 10 | **Prediction** | Submit form prediksi nasabah baru | Muncul probability score, priority label, dan rekomendasi | ✅ |
| 11 | **Notes** | Menulis catatan promosi baru | Catatan tersimpan dan muncul di riwayat promosi nasabah | ✅ |
| 12 | **Edit Notes** | Mengubah catatan yang sudah dibuat | Catatan ter-update dengan nilai baru | ✅ |
| 13 | **Campaign** | Membuka halaman campaign | Grafik campaign effectiveness tampil seluruhnya | ✅ |
| 14 | **Logout** | Menekan tombol logout | Sistem kembali ke halaman login | ✅ |
| 15 | **Responsive** | Membuka website di layar kecil (mobile) | Tampilan tetap rapi dan menu dapat diakses | ✅ |
| 16 | **Error Handling** | Simulasi server down / gagal fetch | Sistem menampilkan pesan error “Failed to load Customer” | ✅ |

**LeadSight Project**
*Dikembangkan sebagai bagian dari program Asah Digital led by Dicoding in association with Accenture.*

Copyright © 2024 LeadSight Team.
