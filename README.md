# Habitly — Healthy Habit Journey for Students

> **Konsep Web Design INVENTION 2026**
> **Subtema:** Designing a Healthier Society Through the Web
> **Tagline:** *Small habits. Better days.*

Habitly adalah website pendamping kebiasaan sehat yang dirancang khusus untuk mahasiswa. Alih-alih sekadar daftar "centang kebiasaan setiap hari", Habitly menggunakan pendekatan **Healthy Habit Journey** — memecah kebiasaan sehat menjadi **micro-habits** yang realistis, membangun **streak** yang fleksibel, dan menunjukkan **progress** secara sederhana.

Website menjawab pertanyaan utama pengguna:

> "Kebiasaan sehat apa yang realistis saya lakukan dengan kondisi dan kesibukan saya hari ini?"

Habitly adalah **static website / interactive prototype** berbasis React yang berjalan sepenuhnya di browser (state + localStorage, tanpa backend).

---

## Fitur Utama

### 1. Personalized Onboarding
Pengguna memilih tujuan kesehatan (tidur, aktivitas, hidrasi, mental wellness, nutrisi, screen time), memilih tingkat kesulitan, lalu menerima rekomendasi micro-habit.

### 2. Daily Habit Dashboard
Halaman utama setelah login: sapaan, tanggal, **current streak**, **streak shield**, XP & level, progress hari ini, daftar habit dengan tombol *Mark as Done*, motivasi harian, dan ringkasan mingguan.

### 3. Streak System
- **Current Streak** dan **Longest Streak**
- Streak bertambah ketika habit diselesaikan pada hari berturut-turut
- Mode demo: akun baru langsung mendapat streak besar (99 hari) dengan riwayat 99 hari terakhir terisi, sehingga grafik dan kalender langsung terlihat hidup
- Streak dapat terus bertambah (99 → 100 → dst.)

### 4. Streak Shield
Jika satu hari terlewat, **Streak Shield** melindungi streak (maksimal 2 shield).
> *Missing one day does not mean failure. It means you have an opportunity to return.*

### 5. Daily Check-in + Reflection
Setelah menyelesaikan habit, pengguna mencatat perasaan (mudah / biasa / sulit) sebagai umpan balik.

### 6. XP, Level & Gamification
Setiap habit selesai memberi XP yang menaikkan level (Starter → Consistent → Growing → Habit Builder → Healthy Routine).

### 7. Share Streak (fitur unggulan)
Pengguna dapat membagikan pencapaian streak sebagai **kartu gambar 1080×1080**:
- Kartu berisi nama, tanggal, streak, jumlah kebiasaan yang sudah diselesaikan, dan level pengguna
- Tersedia dari **Dashboard** dan halaman **Progress** (tombol "Bagikan Streakmu")
- Menggunakan **html-to-image** untuk mengubah DOM kartu menjadi PNG
- **Unduh Gambar** (download PNG) dan **Bagikan** via Web Share API (fallback otomatis ke download)

### 8. Progress & Analytics (Recharts)
Halaman Progress menampilkan statistik (current/longest streak, completion rate, total kebiasaan), level progress, grafik mingguan, kalender aktivitas 7 hari, dan tombol share streak.

### 9. Achievement System
6 achievement yang terkunci/terbuka: First Step, 3-Day Starter, 7-Day Consistent, Comeback, Habit Builder, dan Challenge Complete.

### 10. Habit Library & My Habits
Menjelajah katalog kebiasaan per kategori dan menambahkannya, serta mengelola kebiasaan aktif (selesai, belum selesai, hapus).

### 11. Profile
Informasi pengguna, statistik, preferensi, dan badges achievement.

### 12. Accessibility
Mode aksesibilitas (teks lebih besar, kontras tinggi, reduce motion, focus mode) yang dapat diaktifkan dari halaman tersendiri maupun panel cepat di pojok kiri bawah.

### 13. Responsive Design
Layout mobile-first: **bottom navigation** di mobile, **sidebar** di desktop.

---

## Struktur Folder

``` text
habitly-invention-2026/
│
├── public/
│   └── favicon.svg
│
├── src/
│   │
│   ├── assets/
│   │   ├── Logo.png
│   │   └── raka.jpg
│   │
│   ├── components/
│   │   ├── ui/                 # UI reusable (Button, Card, Badge)
│   │   ├── habit/              # DashboardContent, ShareStreakModal, StreakShareCard
│   │   ├── landing/            # Hero, Problem, HowItWorks, dst.
│   │   └── navigation/         # Navbar, Footer, AppLayout
│   │
│   ├── context/
│   │   ├── HabitContext.jsx
│   │   └── AccessibilityContext.jsx
│   │
│   ├── data/
│   │   ├── habits.js
│   │   ├── landingData.js
│   │   └── dummyAccounts.js
│   │
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── SignUp.jsx
│   │   ├── Onboarding.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Habits.jsx
│   │   ├── Library.jsx
│   │   ├── Progress.jsx
│   │   ├── Achievements.jsx
│   │   ├── Profile.jsx
│   │   └── Accessibility.jsx
│   │
│   ├── utils/
│   │   └── share.js            # Helper download/share kartu streak
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.js
├── tailwind.config.js
├── eslint.config.js
└── README.md
```

---

## Teknologi yang Digunakan

| Teknologi | Fungsi |
| --- | --- |
| **React 19** | Library UI (component-based) |
| **Vite** | Build tool & development server |
| **Tailwind CSS 3** | Styling & responsive layout |
| **React Router DOM** | Routing antar halaman |
| **Lucide React** | Icon set yang konsisten |
| **Recharts** | Grafik & visualisasi progress |
| **html-to-image** | Export kartu streak menjadi PNG |
| **Context API + localStorage** | State management & penyimpanan data (tanpa backend) |

``` text
React 19 → Vite 8 → Tailwind 3 → React Router → Lucide React → Recharts → html-to-image → Context API → localStorage → Vercel/Netlify
```

---

## Cara Menjalankan

### Prasyarat
- **Node.js** versi 18 atau lebih baru (recommended: LTS)
- npm (sudah ter-bundle bersama Node.js)

### Instalasi dari Repo GitHub

``` bash
# 1. Clone repository
git clone https://github.com/satriadev/Habitly-Invention-2026.git

# 2. Masuk ke folder project
cd Habitly-Invention-2026

# 3. Install dependencies
npm install

# 4. Jalankan development server
npm run dev
```

Buka **http://localhost:5173** di browser. Untuk masuk ke dashboard, gunakan tombol akun demo di halaman Login, atau login dengan nama apa pun untuk langsung mencoba streak 99 hari.

### Build untuk Produksi

``` bash
npm run build       # hasil produksi di folder dist/
npm run preview     # preview hasil build di local
```

### Script yang Tersedia

| Perintah | Keterangan |
| --- | --- |
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build produksi ke `dist/` |
| `npm run preview` | Preview hasil build |
| `npm run lint` | Menjalankan ESLint |

---

> Dibuat untuk **INVENTION 2026 — Web Design: Designing a Healthier Society Through the Web**.