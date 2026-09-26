# HABITLY --- Healthy Habit Journey for Students

> **Konsep Web Design INVENTION 2026**\
> **Subtema:** Designing a Healthier Society Through the Web\
> **Tagline:** *Small habits. Better days.*

------------------------------------------------------------------------

## 1. Ringkasan Konsep

**Habitly** adalah website pendamping kebiasaan sehat yang dirancang
khusus untuk mahasiswa. Habitly membantu mahasiswa membangun kebiasaan
sehat secara bertahap melalui **micro-habits**, **daily check-in**,
**streak**, **personalized recommendation**, **challenge**, dan
**progress tracking**.

Konsep utama Habitly bukan sekadar membuat daftar kebiasaan seperti
aplikasi habit tracker biasa. Fokusnya adalah membantu mahasiswa
menjawab:

> **"Kebiasaan sehat apa yang realistis saya lakukan dengan kondisi dan
> kesibukan saya hari ini?"**

Mahasiswa sering memiliki jadwal yang berubah-ubah karena kuliah, tugas,
organisasi, kegiatan sosial, dan pekerjaan sampingan. Karena itu,
Habitly menggunakan pendekatan **Healthy Habit Journey**:

``` text
Kenali kondisi
      ↓
Pilih tujuan
      ↓
Dapatkan micro-habit
      ↓
Lakukan daily check-in
      ↓
Bangun streak
      ↓
Pantau perkembangan
      ↓
Naikkan level kebiasaan secara bertahap
```

------------------------------------------------------------------------

# 2. Identitas Produk

  -----------------------------------------------------------------------
  Elemen                              Detail
  ----------------------------------- -----------------------------------
  Nama                                Habitly

  Kategori                            Health & Wellness Web Platform

  Subtema                             Designing a Healthier Society
                                      Through the Web

  Target utama                        Mahasiswa usia sekitar 18--24 tahun

  Platform                            Responsive Web

  Bahasa                              Bahasa Indonesia

  Konsep                              Healthy Habit Journey

  Fokus                               Konsistensi kebiasaan sehat
                                      mahasiswa

  Model                               Static website / interactive
                                      prototype

  Deployment                          Vercel / Netlify / GitHub Pages

  UI                                  Mobile-first, clean, friendly

  Core mechanic                       Daily check-in + streak

  Differentiator                      Micro-habit + recovery-oriented
                                      streak + student context
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 3. Kesesuaian dengan INVENTION 2026

Guidebook INVENTION 2026 menyebutkan bahwa Web Design harus berupa
solusi digital berbasis web yang **fungsional, implementatif, dan
berorientasi pada penyelesaian masalah** sesuai subtema.

Habitly diposisikan sebagai solusi untuk masalah konsistensi pola hidup
sehat pada mahasiswa.

Guidebook juga menetapkan bahwa:

-   website harus sesuai tema dan memilih salah satu subtema;
-   website wajib memiliki minimal 3 fitur interaktif;
-   fitur harus mendukung penyelesaian masalah, bukan hanya dekorasi;
-   target pengguna harus spesifik dan teridentifikasi;
-   website dapat menggunakan teknologi web modern;
-   website harus berupa static website;
-   website harus responsif dan memperhatikan accessibility;
-   karya harus original dan tidak menggunakan template website yang
    sudah ada.

Habitly dirancang agar memenuhi kebutuhan tersebut.

**Referensi guidebook:** INVENTION 2026, halaman 3 dan 7--10.

------------------------------------------------------------------------

# 4. Subtema

## Designing a Healthier Society Through the Web

Guidebook mendeskripsikan subtema ini sebagai pembuatan website yang
mendukung peningkatan kesehatan masyarakat melalui informasi, edukasi,
kampanye, maupun layanan digital yang mendorong pola hidup sehat dan
kesejahteraan.

Habitly masuk ke subtema ini karena website:

1.  mendorong kebiasaan sehat;
2.  memberikan edukasi ringan mengenai healthy habits;
3.  membantu pengguna membangun rutinitas;
4.  menyediakan tracking perkembangan;
5.  memberikan rekomendasi kebiasaan;
6.  menggunakan mekanisme gamifikasi untuk meningkatkan konsistensi.

**Catatan:** Habitly bukan aplikasi diagnosis medis dan tidak memberikan
diagnosis atau treatment kesehatan.

------------------------------------------------------------------------

# 5. Problem Statement

## Masalah Utama

Mahasiswa mengetahui bahwa tidur cukup, bergerak aktif, minum air,
menjaga kesehatan mental, dan memiliki pola hidup seimbang merupakan hal
penting.

Namun, mengetahui pentingnya kebiasaan sehat tidak selalu membuat
seseorang mampu mempertahankannya.

Mahasiswa memiliki kondisi yang berbeda setiap hari:

-   jadwal kuliah berbeda;
-   tugas dan deadline;
-   kegiatan organisasi;
-   aktivitas sosial;
-   perjalanan;
-   waktu tidur yang berubah;
-   tingkat energi yang berbeda.

Akibatnya, sistem habit tracker yang hanya meminta pengguna:

> "Centang kebiasaanmu setiap hari."

belum tentu cukup membantu.

## Core Problem

> **Mahasiswa membutuhkan cara yang sederhana dan realistis untuk
> membangun kebiasaan sehat secara konsisten tanpa merasa terbebani
> ketika rutinitas mereka berubah.**

------------------------------------------------------------------------

# 6. Proposed Solution

Habitly mengubah pendekatan dari:

``` text
Habit Tracker
"Apakah kamu sudah melakukan kebiasaan ini?"
```

menjadi:

``` text
Healthy Habit Journey
"Kebiasaan kecil apa yang realistis kamu lakukan hari ini?"
```

Habitly memecah kebiasaan sehat menjadi tindakan kecil.

Contoh:

### Goal: Tidur lebih sehat

Jangan langsung:

> Tidur 8 jam setiap hari.

Habitly dapat memberikan micro-habit:

> Mulai 30 menit sebelum tidur, jauhkan smartphone.

------------------------------------------------------------------------

### Goal: Lebih aktif

Bukan langsung:

> Olahraga 1 jam setiap hari.

Tetapi:

> Jalan kaki 10 menit setelah makan siang.

------------------------------------------------------------------------

### Goal: Lebih terhidrasi

Bukan:

> Minum 2--3 liter setiap hari.

Tetapi:

> Minum 1 gelas air setelah bangun tidur.

------------------------------------------------------------------------

# 7. Target User

## Primary User

**Mahasiswa usia sekitar 18--24 tahun.**

### Karakteristik

-   memiliki aktivitas akademik;
-   memiliki jadwal yang relatif padat;
-   menggunakan smartphone/laptop setiap hari;
-   sudah mengetahui pentingnya hidup sehat;
-   sulit menjaga konsistensi;
-   menyukai sistem progress dan gamification;
-   membutuhkan solusi yang cepat dan sederhana.

## User Needs

Pengguna membutuhkan:

1.  kebiasaan yang mudah dimulai;
2.  target yang realistis;
3.  feedback terhadap progress;
4.  motivasi untuk tetap konsisten;
5.  sistem yang tidak menghukum pengguna secara berlebihan;
6.  informasi kesehatan yang sederhana;
7.  tampilan yang mudah digunakan.

## User Pain Points

Contoh pain points yang perlu divalidasi melalui survei nyata:

-   "Saya sering berniat hidup lebih sehat tetapi lupa."
-   "Jadwal kuliah saya membuat rutinitas berubah."
-   "Saya pernah memakai habit tracker tetapi berhenti."
-   "Kalau streak putus, saya kehilangan motivasi."
-   "Target kesehatan terkadang terasa terlalu besar."
-   "Saya sulit mempertahankan kebiasaan lebih dari beberapa minggu."

**PENTING:** Pernyataan di atas adalah hipotesis masalah, bukan hasil
survei. Data proposal harus diperoleh dari responden nyata sesuai
ketentuan guidebook.

------------------------------------------------------------------------

# 8. Unique Value Proposition

> **Habitly membantu mahasiswa membangun kebiasaan sehat melalui langkah
> kecil yang realistis, menjaga motivasi melalui streak yang fleksibel,
> dan menunjukkan perkembangan secara sederhana.**

Tiga konsep utama:

### 1. Micro-Habit

Kebiasaan dipecah menjadi tindakan kecil.

### 2. Smart Streak

Streak tidak hanya digunakan sebagai angka, tetapi sebagai motivasi
untuk mempertahankan konsistensi dan kembali setelah terlewat.

### 3. Habit Journey

Pengguna tidak langsung diberikan banyak target.

Pengguna berkembang:

``` text
Start
 ↓
Small Habit
 ↓
Consistency
 ↓
Progress
 ↓
New Habit
 ↓
Healthy Routine
```

------------------------------------------------------------------------

# 9. Core User Journey

## Step 1 --- Landing

Pengguna memahami:

-   apa itu Habitly;
-   masalah yang diselesaikan;
-   bagaimana sistem bekerja.

CTA:

> Mulai Perjalanan Saya

------------------------------------------------------------------------

## Step 2 --- Onboarding

Pengguna memilih tujuan.

Contoh:

-   😴 Tidur lebih teratur
-   💧 Lebih banyak minum air
-   🚶 Lebih aktif
-   🧘 Menjaga kesejahteraan mental
-   🥗 Makan lebih teratur
-   📱 Mengurangi screen time

------------------------------------------------------------------------

## Step 3 --- Habit Setup

Habitly memberikan beberapa rekomendasi micro-habit.

Contoh:

``` text
Goal:
Lebih aktif

Recommended Habit:
Jalan kaki 10 menit

Difficulty:
Easy

Estimated time:
10 minutes
```

Pengguna dapat:

-   Add habit
-   Skip
-   Replace

------------------------------------------------------------------------

## Step 4 --- Today

Dashboard menunjukkan kebiasaan hari ini.

Contoh:

``` text
Good evening, Satria 👋

Your streak
🔥 7 days

Today's progress
████████░░ 80%

Today's habits

✓ Drink water after waking
✓ Walk for 10 minutes
○ No screen 30 minutes before sleep
```

------------------------------------------------------------------------

## Step 5 --- Daily Check-in

Setelah menyelesaikan habit:

``` text
Habit completed!

🔥 7 day streak

How did it feel?

😊 Easy
😐 Okay
😣 Difficult
```

Feedback dapat digunakan untuk rekomendasi berikutnya pada prototype.

------------------------------------------------------------------------

## Step 6 --- Progress

Pengguna melihat:

-   current streak;
-   longest streak;
-   completion rate;
-   weekly progress;
-   completed habits;
-   achievements.

------------------------------------------------------------------------

## Step 7 --- Habit Journey

Setelah konsisten:

``` text
Level 1
Start

↓

Level 2
Consistent

↓

Level 3
Growing

↓

Level 4
Healthy Routine
```

------------------------------------------------------------------------

# 10. Fitur Utama

## Feature 1 --- Personalized Onboarding

### Tujuan

Menyesuaikan pengalaman awal pengguna.

### Flow

``` text
What do you want to improve?

[ Sleep ]
[ Movement ]
[ Hydration ]
[ Mental Wellness ]
[ Nutrition ]
[ Screen Time ]

↓

Choose difficulty

[ Easy ]
[ Moderate ]
[ Challenge ]

↓

Habitly generates recommended habits
```

### Interactive Elements

-   selectable cards;
-   progress stepper;
-   goal selection;
-   difficulty selection;
-   generated recommendation.

------------------------------------------------------------------------

# 11. Feature 2 --- Daily Habit Dashboard

Halaman utama setelah login.

### Isi

-   greeting;
-   tanggal;
-   current streak;
-   today's progress;
-   habit list;
-   completion status;
-   quick action;
-   daily motivation.

### Habit Card

``` text
Drink Water

💧 Hydration
1 action

[ Mark as Done ]
```

Jika selesai:

``` text
✓ Completed
```

### UX Principle

Pengguna dapat mengetahui kondisi hari ini dalam waktu kurang dari
beberapa detik.

------------------------------------------------------------------------

# 12. Feature 3 --- Streak System

Streak merupakan salah satu mekanisme utama Habitly.

## Current Streak

Contoh:

``` text
🔥 7 DAYS
Current Streak
```

## Longest Streak

``` text
🏆 14 DAYS
Best Streak
```

## Streak Calendar

Contoh:

``` text
MON  TUE  WED  THU  FRI  SAT  SUN
 ✓    ✓    ✓    ✓    ✓    ✓    ✓
```

------------------------------------------------------------------------

# 13. Feature 4 --- Streak Shield

Streak Shield merupakan fitur pembeda dari streak biasa.

Tujuannya bukan memberikan "hukuman" ketika pengguna gagal satu hari,
tetapi membantu pengguna kembali ke kebiasaan.

Contoh:

``` text
🔥 7 day streak

You missed yesterday.

Streak Shield activated.

Your streak is protected.
```

### Batasan

Untuk mencegah sistem terlalu mudah:

-   pengguna hanya memiliki jumlah shield terbatas;
-   shield tidak dapat digunakan berkali-kali tanpa batas;
-   shield dapat diperoleh melalui konsistensi tertentu.

Contoh:

``` text
Streak Shield
1 / 2 available
```

------------------------------------------------------------------------

# 14. Feature 5 --- Personalized Habit Recommendation

Habitly memberikan rekomendasi berdasarkan:

-   tujuan;
-   difficulty;
-   kebiasaan sebelumnya;
-   consistency;
-   feedback.

Contoh:

``` text
You completed your hydration habit
for 7 days.

Try this next:

💧 Drink water before lunch.

Difficulty: Easy
Time: < 1 minute

[ Add Habit ]
```

Untuk versi static prototype, recommendation dapat menggunakan
rule-based logic tanpa backend/API.

------------------------------------------------------------------------

# 15. Feature 6 --- Micro-Habit System

Setiap habit memiliki informasi:

-   category;
-   description;
-   difficulty;
-   estimated time;
-   frequency;
-   benefit;
-   progress.

Contoh:

``` text
10-Minute Walk

Category:
Movement

Difficulty:
Easy

Time:
10 minutes

Frequency:
Daily

Description:
Take a short walk during your free time.

[ Start Habit ]
```

------------------------------------------------------------------------

# 16. Feature 7 --- Weekly Challenge

Pengguna dapat mengikuti challenge.

Contoh:

## 7-Day Hydration Challenge

``` text
Drink water after waking up.

Day 1 ✓
Day 2 ✓
Day 3 ✓
Day 4 ○
Day 5 ○
Day 6 ○
Day 7 ○
```

Reward:

> +1 Achievement

------------------------------------------------------------------------

# 17. Feature 8 --- Progress Dashboard

Dashboard menampilkan perkembangan.

### Metrics

-   Current Streak
-   Longest Streak
-   Completion Rate
-   Habits Completed
-   Challenges Completed

### Weekly Progress

Contoh:

``` text
Monday      ████████
Tuesday     ██████
Wednesday   █████████
Thursday    █████
Friday      ███████
Saturday    █████████
Sunday      ███████
```

### Insight

Contoh:

> "You are most consistent on Tuesday and Wednesday."

Untuk prototype, insight dapat menggunakan data dummy/interaksi lokal.

------------------------------------------------------------------------

# 18. Feature 9 --- Achievement System

Contoh achievement:

### First Step

Complete your first habit.

### 3-Day Starter

Maintain a 3-day streak.

### 7-Day Consistent

Maintain a 7-day streak.

### Comeback

Return after missing a day.

### Habit Builder

Complete 30 habits.

### Challenge Complete

Finish a weekly challenge.

------------------------------------------------------------------------

# 19. Feature 10 --- Habit Detail

Ketika pengguna membuka habit:

``` text
10-Minute Walk

Why this habit?
Short movement breaks can help you stay active during a busy day.

Your progress:
5 / 7 days

Current streak:
5 days

[ Complete Today ]
```

------------------------------------------------------------------------

# 20. Feature 11 --- Daily Reflection

Setelah check-in:

``` text
How was today's habit?

😊 Easy
🙂 Good
😐 Neutral
😣 Difficult
```

Optional:

``` text
What made it difficult?

[ Busy schedule ]
[ Forgot ]
[ Low energy ]
[ No time ]
[ Other ]
```

Tujuan:

-   membuat pengalaman lebih personal;
-   mendapatkan feedback;
-   mendukung future recommendation.

------------------------------------------------------------------------

# 21. Feature 12 --- Habit Calendar

Kalender menunjukkan konsistensi.

Contoh:

``` text
September 2026

M T W T F S S
1 ✓ 2 ✓ 3 ✓ 4 ○ 5 ✓ 6 ✓
7 ✓ 8 ✓ 9 ○ 10 ✓ 11 ✓ 12 ✓ 13 ✓
```

Legenda:

-   [x] completed
-   ○ missed
-   🔒 shielded

------------------------------------------------------------------------

# 22. Feature 13 --- Accessibility Mode

Karena guidebook memberikan bobot khusus pada accessibility,
accessibility harus menjadi bagian nyata dari produk.

### Accessibility Settings

``` text
Accessibility

Text Size
[ A- ] [ A ] [ A+ ]

High Contrast
[ ON / OFF ]

Reduce Motion
[ ON / OFF ]

Focus Mode
[ ON / OFF ]
```

### Implementasi

-   semantic HTML;
-   keyboard navigation;
-   visible focus state;
-   sufficient contrast;
-   readable font size;
-   alt text;
-   aria-label untuk icon button;
-   reduced motion;
-   tidak hanya menggunakan warna untuk menunjukkan status.

------------------------------------------------------------------------

# 23. Feature 14 --- Responsive Design

Target perangkat:

### Mobile

``` text
375 × 812
```

### Tablet

``` text
768 × 1024
```

### Desktop

``` text
1440 × 900
```

Layout harus menyesuaikan.

### Mobile Navigation

Bottom navigation:

``` text
Home | Habits | Progress | Profile
```

### Desktop Navigation

Sidebar:

``` text
Habitly

Home
My Habits
Challenges
Progress
Achievements
Profile
```

------------------------------------------------------------------------

# 24. Feature 15 --- Notifications

Prototype notification:

``` text
🔔 Habit Reminder

You haven't completed your hydration habit today.

[ Check Habit ]
```

Jenis notification:

-   habit reminder;
-   streak reminder;
-   challenge reminder;
-   achievement unlocked.

Untuk static prototype, notification dapat berupa UI simulation/local
state.

------------------------------------------------------------------------

# 25. Feature 16 --- Habit Library

Pengguna dapat menjelajah habit berdasarkan kategori.

### Categories

#### Sleep

-   screen-free before bed;
-   consistent sleep time;
-   morning sunlight.

#### Hydration

-   drink water after waking;
-   drink before meals;
-   keep water nearby.

#### Movement

-   10-minute walk;
-   stretch after studying;
-   stand every study break.

#### Mental Wellness

-   short breathing break;
-   journaling;
-   digital break.

#### Nutrition

-   regular meal;
-   add fruit;
-   balanced meal reminder.

#### Screen Time

-   no-phone break;
-   screen-free meal;
-   bedtime screen break.

**Catatan:** Konten kesehatan harus diverifikasi dengan sumber yang
kredibel sebelum dimasukkan sebagai konten final.

------------------------------------------------------------------------

# 26. Halaman Website

## Page 1 --- Landing Page

### Tujuan

Menjelaskan masalah dan solusi.

### Sections

1.  Navbar
2.  Hero
3.  Problem
4.  How Habitly Works
5.  Habit Categories
6.  Streak Explanation
7.  Accessibility
8.  CTA
9.  Footer

### Hero

Headline:

> **Build healthier habits, one small step at a time.**

Versi bahasa Indonesia:

> **Bangun kebiasaan sehat, mulai dari langkah kecil.**

CTA:

> Mulai Perjalanan Saya

Secondary CTA:

> Lihat Cara Kerja

------------------------------------------------------------------------

# 27. Page 2 --- Onboarding

### Step 1

> Apa yang ingin kamu tingkatkan?

Cards:

-   Tidur
-   Aktivitas fisik
-   Hidrasi
-   Mental wellness
-   Nutrisi
-   Screen time

### Step 2

> Seberapa besar perubahan yang ingin kamu mulai?

-   Easy
-   Moderate
-   Challenge

### Step 3

> Pilih kebiasaan pertama

Recommendation cards.

CTA:

> Mulai Journey

------------------------------------------------------------------------

# 28. Page 3 --- Dashboard

### Main Content

``` text
Good morning 👋

Ready for today's small steps?

🔥 7
Current Streak

3/4
Today's Progress
```

### Sections

-   Today
-   Habit cards
-   Challenge
-   Progress preview
-   Motivation

------------------------------------------------------------------------

# 29. Page 4 --- My Habits

Menampilkan semua habit pengguna.

Tabs:

``` text
Active
Completed
Paused
```

Actions:

-   Add Habit
-   Edit
-   Pause
-   Delete

Ini juga dapat menjadi implementasi visual CRUD.

------------------------------------------------------------------------

# 30. Page 5 --- Add Habit

Form:

``` text
Habit Name
[________________]

Category
[ Hydration ▼ ]

Difficulty
[ Easy ]

Frequency
[ Daily ▼ ]

Preferred Time
[ Morning ▼ ]

[ Save Habit ]
```

------------------------------------------------------------------------

# 31. Page 6 --- Habit Detail

Content:

-   habit name;
-   category;
-   description;
-   benefit;
-   current streak;
-   weekly progress;
-   completion history;
-   reflection;
-   complete button.

------------------------------------------------------------------------

# 32. Page 7 --- Challenges

Daftar challenge:

``` text
7-Day Hydration
██████░ 5/7

Morning Reset
████░░░ 4/7

Screen-Free Night
███░░░░ 3/7
```

CTA:

> Continue Challenge

------------------------------------------------------------------------

# 33. Page 8 --- Progress

### Overview

``` text
Current Streak
7 days

Longest Streak
14 days

Completion Rate
82%

Habits Completed
36
```

### Charts

-   weekly completion;
-   category distribution;
-   streak calendar.

------------------------------------------------------------------------

# 34. Page 9 --- Achievements

Grid:

``` text
🏅 First Step
🔥 3-Day Starter
🔥 7-Day Consistent
💪 Habit Builder
🔄 Comeback
🏆 Challenge Complete
```

Locked achievements dibuat grayscale.

------------------------------------------------------------------------

# 35. Page 10 --- Habit Library

Search:

``` text
Search healthy habits...
```

Filter:

-   category;
-   difficulty;
-   duration.

Sort:

-   easiest;
-   shortest;
-   recommended.

------------------------------------------------------------------------

# 36. Page 11 --- Profile

Isi:

-   avatar;
-   name;
-   age range;
-   goals;
-   active habits;
-   achievements;
-   streak;
-   settings.

------------------------------------------------------------------------

# 37. Page 12 --- Accessibility Settings

Controls:

-   font size;
-   high contrast;
-   reduced motion;
-   focus mode;
-   sound preference.

------------------------------------------------------------------------

# 38. Page 13 --- Notification Center

Categories:

``` text
All
Habits
Streak
Challenge
Achievement
```

------------------------------------------------------------------------

# 39. Navigation Structure

``` text
Landing
│
├── How It Works
├── Habit Categories
└── Start Journey
      │
      ▼
  Onboarding
      │
      ▼
  Dashboard
      │
      ├── My Habits
      │     ├── Add Habit
      │     └── Habit Detail
      │
      ├── Challenges
      │
      ├── Progress
      │
      ├── Achievements
      │
      ├── Habit Library
      │
      └── Profile
            └── Accessibility
```

------------------------------------------------------------------------

# 40. Core Interaction Flow

## Flow A --- First User

``` text
Landing
 ↓
Start Journey
 ↓
Onboarding
 ↓
Select Goals
 ↓
Select Difficulty
 ↓
Receive Recommendations
 ↓
Choose Habits
 ↓
Dashboard
```

## Flow B --- Daily User

``` text
Dashboard
 ↓
See Today's Habits
 ↓
Complete Habit
 ↓
Daily Reflection
 ↓
Streak Updated
 ↓
Progress Updated
 ↓
Achievement Check
```

## Flow C --- Missed Day

``` text
Dashboard
 ↓
Habit missed
 ↓
Streak Shield available?
 ↓
YES
 ↓
Shield activated
 ↓
Streak preserved
 ↓
Comeback message
```

------------------------------------------------------------------------

# 41. Gamification Design

Gamification harus mendukung tujuan kesehatan, bukan membuat pengguna
kecanduan mengejar angka.

## Primary

### Streak

Indikator konsistensi.

## Secondary

### XP

Contoh:

``` text
Complete habit = +10 XP
Complete challenge = +50 XP
```

## Levels

``` text
Level 1 — Starter
Level 2 — Consistent
Level 3 — Growing
Level 4 — Habit Builder
Level 5 — Healthy Routine
```

## Badges

Tidak semua badge harus berbasis jumlah hari.

Contoh:

-   First Step
-   Comeback
-   Consistency
-   Challenge Complete
-   Explorer

------------------------------------------------------------------------

# 42. Streak Philosophy

Habitly tidak menggunakan streak sebagai sistem hukuman.

Prinsip:

> **Missing one day does not mean failure. It means you have an
> opportunity to return.**

Karena itu terdapat:

-   Streak Shield;
-   Comeback Achievement;
-   recovery message;
-   flexible micro-habits.

Contoh:

``` text
You missed yesterday.

That's okay.

Your journey doesn't reset.

Let's take one small step today.
```

------------------------------------------------------------------------

# 43. Design System

## Visual Direction

Mood:

-   fresh;
-   calm;
-   optimistic;
-   modern;
-   approachable;
-   student-friendly.

Hindari tampilan seperti:

-   rumah sakit;
-   aplikasi medis;
-   dashboard enterprise;
-   terlalu childish.

------------------------------------------------------------------------

# 44. Color System

Contoh awal:

``` text
Primary
#4CAF7D

Primary Dark
#28704E

Background
#F7FAF8

Surface
#FFFFFF

Text
#17231C

Muted
#66736B

Success
#36A269

Warning
#E8A23A

Danger
#D95C5C
```

Warna final harus diuji untuk contrast ratio dan accessibility.

------------------------------------------------------------------------

# 45. Typography

Recommended:

**Inter** atau font sans-serif modern lain dengan readability tinggi.

Hierarchy:

``` text
Display
48–64 px

H1
36–48 px

H2
28–36 px

H3
20–24 px

Body
16 px

Small
14 px
```

Mobile menggunakan ukuran yang lebih kecil.

------------------------------------------------------------------------

# 46. Component System

Reusable components:

``` text
Button
Card
HabitCard
GoalCard
ProgressBar
ProgressRing
StreakCard
Badge
AchievementCard
ChallengeCard
Calendar
Modal
Toast
Navbar
Sidebar
BottomNavigation
Input
Select
Checkbox
Toggle
Tabs
Dropdown
Tooltip
EmptyState
LoadingState
```

------------------------------------------------------------------------

# 47. Tech Stack

## Frontend

### React

Alasan:

-   component-based;
-   mudah membuat interactive UI;
-   cocok untuk prototype;
-   state management sederhana;
-   mudah dideploy;
-   mendukung reusable components.

## Build Tool

### Vite

Digunakan untuk:

-   development server;
-   fast build;
-   simple configuration.

## Styling

### Tailwind CSS

Digunakan untuk:

-   responsive layout;
-   consistent spacing;
-   rapid UI development;
-   reusable utility classes.

## Icons

### Lucide React

Digunakan untuk icon yang konsisten.

## Charts

### Recharts

Digunakan untuk:

-   weekly progress;
-   completion rate;
-   category visualization.

Jika chart tidak terlalu kompleks, CSS/SVG custom juga dapat digunakan.

## Routing

### React Router

Routes:

``` text
/
/onboarding
/dashboard
/habits
/habits/:id
/challenges
/progress
/achievements
/library
/profile
/settings/accessibility
/notifications
```

## State Management

Untuk MVP:

### React Context + useState/useReducer

Tidak perlu Redux jika state masih sederhana.

State yang perlu dikelola:

-   user;
-   selected goals;
-   habits;
-   completed habits;
-   streak;
-   challenges;
-   achievements;
-   accessibility preferences;
-   notifications.

## Storage

### localStorage

Karena website merupakan static website.

Data prototype dapat disimpan di browser.

Contoh:

``` text
habitly_user
habitly_habits
habitly_progress
habitly_settings
habitly_notifications
```

------------------------------------------------------------------------

# 48. Suggested Tech Stack Summary

``` text
React
   ↓
Vite
   ↓
Tailwind CSS
   ↓
React Router
   ↓
Lucide React
   ↓
Recharts
   ↓
Context API
   ↓
localStorage
   ↓
Vercel
```

------------------------------------------------------------------------

# 49. Mengapa Tidak Menggunakan Backend?

Guidebook menyatakan fitur interaktif tidak diwajibkan terhubung dengan
backend, database, atau API.

Karena batas waktu pengerjaan, MVP dapat menggunakan:

``` text
React State
+
localStorage
```

sehingga:

-   lebih cepat dibuat;
-   lebih mudah debugging;
-   cukup untuk demonstrasi;
-   tetap menunjukkan alur interaktif.

Backend dapat menjadi pengembangan masa depan.

------------------------------------------------------------------------

# 50. Data Model Prototype

## User

``` js
{
  id: 1,
  name: "Satria",
  goals: [
    "hydration",
    "movement"
  ],
  currentStreak: 7,
  longestStreak: 14,
  xp: 320,
  level: 3
}
```

## Habit

``` js
{
  id: 1,
  title: "Drink Water After Waking",
  category: "hydration",
  difficulty: "easy",
  duration: "< 1 minute",
  frequency: "daily",
  completedToday: true,
  currentStreak: 7
}
```

## Challenge

``` js
{
  id: 1,
  title: "7-Day Hydration",
  duration: 7,
  progress: 5,
  category: "hydration"
}
```

## Achievement

``` js
{
  id: 1,
  title: "7-Day Consistent",
  description: "Maintain a 7-day streak",
  unlocked: true
}
```

------------------------------------------------------------------------

# 51. Folder Structure

``` text
habitly/
│
├── public/
│   ├── images/
│   └── icons/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── habit/
│   │   ├── progress/
│   │   ├── challenge/
│   │   └── navigation/
│   │
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Onboarding.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Habits.jsx
│   │   ├── HabitDetail.jsx
│   │   ├── Challenges.jsx
│   │   ├── Progress.jsx
│   │   ├── Achievements.jsx
│   │   ├── HabitLibrary.jsx
│   │   ├── Profile.jsx
│   │   ├── Accessibility.jsx
│   │   └── Notifications.jsx
│   │
│   ├── data/
│   │   ├── habits.js
│   │   ├── challenges.js
│   │   └── achievements.js
│   │
│   ├── context/
│   │   ├── HabitContext.jsx
│   │   └── AccessibilityContext.jsx
│   │
│   ├── hooks/
│   │   ├── useHabits.js
│   │   ├── useStreak.js
│   │   └── useLocalStorage.js
│   │
│   ├── utils/
│   │   ├── streak.js
│   │   ├── recommendation.js
│   │   └── storage.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

------------------------------------------------------------------------

# 52. Recommendation Logic

Recommendation tidak harus menggunakan AI.

Gunakan rule-based recommendation.

Contoh:

``` js
if (goal === "sleep") {
  return sleepHabits;
}

if (goal === "hydration") {
  return hydrationHabits;
}

if (goal === "movement") {
  return movementHabits;
}
```

Kemudian berdasarkan difficulty:

``` js
if (difficulty === "easy") {
  showEasyHabits();
}
```

Setelah konsisten:

``` js
if (streak >= 7) {
  recommendNextHabit();
}
```

Ini cukup untuk prototype.

------------------------------------------------------------------------

# 53. Streak Logic

Konsep:

``` text
User completes habit today
        ↓
Was yesterday completed?
        ↓
YES → streak + 1
NO  → check shield
              ↓
        shield available?
          YES → preserve streak
          NO  → streak reset
```

Namun untuk UX, reset sebaiknya disampaikan secara positif.

------------------------------------------------------------------------

# 54. MVP Scope

Karena waktu pengerjaan terbatas, fitur utama yang wajib selesai:

## Tier 1 --- MUST HAVE

1.  Landing
2.  Onboarding
3.  Dashboard
4.  Habit check-in
5.  Streak
6.  Streak Shield
7.  Progress
8.  Habit detail
9.  Accessibility
10. Responsive design

## Tier 2 --- SHOULD HAVE

11. Challenge
12. Achievement
13. Habit Library
14. Notification
15. Daily Reflection

## Tier 3 --- NICE TO HAVE

16. Advanced analytics
17. Social/community
18. AI chatbot
19. Backend authentication
20. Real notification
21. Cloud synchronization

**Jangan mengorbankan Tier 1 demi Tier 3.**

------------------------------------------------------------------------

# 55. Demo Scenario

Saat presentasi/demo, gunakan satu cerita pengguna.

## Persona

**Nama:** Raka\
**Usia:** 20\
**Status:** Mahasiswa\
**Masalah:** ingin hidup lebih sehat tetapi jadwal kuliah dan organisasi
tidak konsisten.

### Demo

``` text
1. Raka membuka Habitly
        ↓
2. Memilih "Lebih Aktif"
        ↓
3. Habitly merekomendasikan
   "Jalan kaki 10 menit"
        ↓
4. Raka menambahkan habit
        ↓
5. Dashboard menampilkan habit
        ↓
6. Raka menekan "Complete"
        ↓
7. Streak menjadi 1 hari
        ↓
8. Hari berikutnya Raka kembali
        ↓
9. Streak menjadi 2 hari
        ↓
10. Setelah 7 hari
        ↓
11. Achievement terbuka
        ↓
12. Habitly merekomendasikan
    habit berikutnya
```

Demo seperti ini lebih mudah dipahami juri dibandingkan menjelaskan
semua fitur satu per satu.

------------------------------------------------------------------------

# 56. User Research

Guidebook mewajibkan bagian hasil survei dan uji coba pengguna dalam
proposal.

Data harus berasal dari **responden nyata**, bukan AI-generated.

## Target Responden

Mahasiswa.

## Suggested Sample

Minimal 20--30 responden untuk prototype validation jika secara
realistis dapat diperoleh.

## Pertanyaan Survey

### Q1

Seberapa sering kamu berniat melakukan kebiasaan sehat tetapi tidak
konsisten?

-   Tidak pernah
-   Jarang
-   Kadang-kadang
-   Sering
-   Sangat sering

### Q2

Kebiasaan sehat apa yang paling sulit kamu pertahankan?

-   Tidur
-   Olahraga
-   Minum air
-   Pola makan
-   Mental wellness
-   Screen time

### Q3

Apa alasan utama kamu sulit konsisten?

-   Lupa
-   Sibuk
-   Tidak ada motivasi
-   Target terlalu sulit
-   Jadwal berubah
-   Lainnya

### Q4

Apakah sistem streak dapat memotivasi kamu?

-   Sangat tidak
-   Tidak
-   Netral
-   Ya
-   Sangat ya

### Q5

Apa yang terjadi ketika streak kamu terputus?

-   Tidak masalah
-   Sedikit kecewa
-   Kehilangan motivasi
-   Berhenti menggunakan aplikasi

### Q6

Apakah kamu tertarik menggunakan sistem yang memberikan kebiasaan kecil
sesuai tujuanmu?

-   Ya
-   Tidak
-   Mungkin

### Q7

Fitur apa yang paling kamu butuhkan?

-   Reminder
-   Streak
-   Progress
-   Recommendation
-   Challenge
-   Achievement

------------------------------------------------------------------------

# 57. User Testing

Setelah prototype dibuat, minta responden menjalankan beberapa task.

## Task 1

> Pilih tujuan kesehatan yang ingin kamu tingkatkan.

## Task 2

> Tambahkan satu habit.

## Task 3

> Tandai habit sebagai selesai.

## Task 4

> Cari informasi streak kamu.

## Task 5

> Temukan progress mingguan.

## Task 6

> Aktifkan accessibility mode.

Catat:

-   berhasil/tidak;
-   waktu;
-   kebingungan;
-   feedback;
-   saran.

------------------------------------------------------------------------

# 58. Metrics untuk User Testing

Gunakan metrik sederhana:

### Task Completion Rate

``` text
Successful Tasks
---------------- × 100%
Total Tasks
```

### User Satisfaction

Gunakan rating:

``` text
1 — Sangat tidak puas
2 — Tidak puas
3 — Netral
4 — Puas
5 — Sangat puas
```

### Qualitative Feedback

Contoh kategori:

-   mudah digunakan;
-   visual menarik;
-   navigasi membingungkan;
-   streak menarik;
-   informasi kurang jelas.

Jangan membuat hasil sebelum penelitian dilakukan.

------------------------------------------------------------------------

# 59. Accessibility Checklist

## Keyboard

Semua interactive element dapat diakses dengan keyboard.

## Focus

Focus indicator terlihat.

## Color

Status tidak hanya dibedakan menggunakan warna.

Contoh:

Buruk:

``` text
Green = complete
Red = incomplete
```

Lebih baik:

``` text
✓ Complete
○ Not completed
```

dan warna hanya sebagai tambahan.

## Images

Semua gambar memiliki alt text.

## Forms

Input memiliki label.

## Contrast

Teks dan background memiliki contrast yang cukup.

## Motion

Animasi dapat dikurangi.

------------------------------------------------------------------------

# 60. UX Principles

## 1. One Primary Action

Setiap halaman memiliki satu CTA utama.

## 2. Progressive Disclosure

Jangan menampilkan semua informasi sekaligus.

## 3. Low Cognitive Load

Pengguna dapat memahami dashboard tanpa membaca banyak teks.

## 4. Immediate Feedback

Setelah check-in:

``` text
✓ Habit completed
🔥 Streak updated
```

## 5. Recovery Over Punishment

Jika pengguna gagal:

``` text
Don't worry.
Let's continue today.
```

------------------------------------------------------------------------

# 61. Error & Empty States

## No Habit

``` text
You don't have any habits yet.

Start with one small habit.

[ Add Habit ]
```

## Missed Habit

``` text
You missed this habit today.

That's okay.

You can start again tomorrow.

[ Try Again ]
```

## No Notifications

``` text
You're all caught up.
```

------------------------------------------------------------------------

# 62. Microcopy

Gunakan bahasa yang:

-   friendly;
-   tidak menghakimi;
-   singkat;
-   suportif;
-   tidak terlalu medis.

### Jangan

> Kamu gagal mempertahankan kebiasaan.

### Gunakan

> Tidak apa-apa. Mari mulai lagi hari ini.

### Jangan

> Target kamu buruk.

### Gunakan

> Mungkin kita bisa mulai dari langkah yang lebih kecil.

------------------------------------------------------------------------

# 63. Landing Page Copy Direction

## Hero

> **Kebiasaan sehat tidak harus dimulai dengan perubahan besar.**

Subtext:

> Habitly membantu mahasiswa membangun rutinitas sehat melalui langkah
> kecil yang realistis, konsisten, dan sesuai dengan keseharian mereka.

CTA:

> Mulai Perjalanan

------------------------------------------------------------------------

# 64. Problem Section Copy

> **Tahu itu sehat belum tentu mudah dilakukan.**

> Jadwal kuliah, tugas, organisasi, dan aktivitas lainnya dapat membuat
> rutinitas mahasiswa berubah setiap hari. Habitly membantu mengubah
> tujuan besar menjadi langkah kecil yang lebih mudah dilakukan.

------------------------------------------------------------------------

# 65. Innovation Section

Judul:

> **Bukan sekadar mencatat kebiasaan.**

Three cards:

### Small Steps

Mulai dari kebiasaan yang realistis.

### Flexible Streak

Tetap termotivasi bahkan ketika rutinitas tidak berjalan sempurna.

### Personal Journey

Kebiasaan berkembang mengikuti perjalananmu.

------------------------------------------------------------------------

# 66. Competitive Differentiation

Habitly sebaiknya tidak dipresentasikan sebagai:

> "Aplikasi habit tracker dengan streak."

Karena konsep tersebut terlalu umum.

Presentasikan sebagai:

> **"Student-focused healthy habit journey yang mengubah target
> kesehatan menjadi micro-habits dan menggunakan recovery-oriented
> streak untuk membantu mahasiswa tetap konsisten meskipun rutinitas
> mereka berubah."**

Differentiator:

``` text
Generic Habit Tracker
        ↓
List habits
        ↓
Check
        ↓
Streak
```

versus:

``` text
Habitly
        ↓
Understand goal
        ↓
Micro-habit
        ↓
Daily check-in
        ↓
Flexible streak
        ↓
Reflection
        ↓
Progress
        ↓
Next habit
```

------------------------------------------------------------------------

# 67. Potential Future Development

Tidak perlu dibuat untuk MVP.

## Backend

-   authentication;
-   cloud database;
-   profile sync;
-   multi-device sync.

## Notification

-   email;
-   push notification;
-   reminder scheduling.

## Personalization

-   adaptive recommendation;
-   behavior pattern analysis.

## AI

AI dapat digunakan untuk:

-   conversational habit coaching;
-   personalized micro-habit suggestion;
-   natural-language reflection analysis.

Namun AI bukan bagian wajib MVP.

## Community

-   group challenge;
-   campus challenge;
-   friends;
-   leaderboard.

Leaderboard harus dirancang hati-hati agar tidak membuat pengguna merasa
tertekan.

------------------------------------------------------------------------

# 68. Future Architecture

``` text
Frontend
React + Vite
      ↓
API
Node.js / Laravel
      ↓
Database
PostgreSQL / MySQL
      ↓
Authentication
      ↓
Notification Service
```

Untuk versi lomba:

``` text
React
  ↓
Local State
  ↓
localStorage
```

------------------------------------------------------------------------

# 69. Potential API/Data Development

Jika dikembangkan setelah lomba:

### User API

``` text
GET /users/me
PUT /users/me
```

### Habit API

``` text
GET /habits
POST /habits
PUT /habits/:id
DELETE /habits/:id
```

### Completion API

``` text
POST /habits/:id/check-in
GET /habits/:id/history
```

### Progress API

``` text
GET /progress
GET /streak
```

------------------------------------------------------------------------

# 70. Security Considerations

Untuk MVP static:

-   jangan menyimpan password;
-   jangan meminta data kesehatan sensitif;
-   jangan menyimpan informasi medis pribadi;
-   gunakan dummy profile;
-   jangan mengklaim diagnosis;
-   jangan menggunakan data pengguna nyata untuk demo tanpa izin.

Jika dikembangkan menjadi production app:

-   authentication;
-   secure session;
-   encryption;
-   access control;
-   privacy policy;
-   secure database.

------------------------------------------------------------------------

# 71. Content Safety

Habitly harus menghindari:

-   diagnosis penyakit;
-   klaim medis berlebihan;
-   rekomendasi pengobatan;
-   target kesehatan yang berbahaya;
-   diet ekstrem;
-   klaim bahwa satu habit pasti menyembuhkan penyakit.

Konten kesehatan harus bersifat edukatif dan umum.

------------------------------------------------------------------------

# 72. Asset Strategy

Karena guidebook mensyaratkan aset pihak lain memiliki open license dan
sumbernya dicantumkan, gunakan:

-   icon library dengan license yang jelas;
-   font dengan license yang sesuai;
-   ilustrasi original;
-   CSS/SVG buatan sendiri;
-   foto open-license jika benar-benar diperlukan.

Dokumentasikan sumber aset dalam source code atau dokumentasi proyek.

------------------------------------------------------------------------

# 73. Clean Code Rules

## Component

Satu component memiliki tanggung jawab yang jelas.

## Naming

Gunakan nama yang deskriptif:

``` text
HabitCard
StreakCard
ProgressChart
AchievementCard
```

Hindari:

``` text
Card1
Box
Thing
TestComponent
```

## Data

Jangan hard-code data di banyak file.

Gunakan:

``` text
src/data/
```

## Utility

Logic reusable masuk:

``` text
src/utils/
```

------------------------------------------------------------------------

# 74. Git Workflow

Recommended:

``` text
main
│
├── develop
│
├── feature/landing
├── feature/onboarding
├── feature/dashboard
├── feature/habit
├── feature/progress
└── feature/accessibility
```

Commit convention:

``` text
feat: add onboarding flow
feat: add streak system
feat: add habit dashboard
fix: mobile navigation overflow
style: improve dashboard spacing
refactor: extract habit card component
```

------------------------------------------------------------------------

# 75. Development Priority

Urutan pengerjaan:

``` text
1. Setup project
        ↓
2. Design system
        ↓
3. Landing
        ↓
4. Onboarding
        ↓
5. Dashboard
        ↓
6. Habit system
        ↓
7. Streak
        ↓
8. Progress
        ↓
9. Challenge
        ↓
10. Achievement
        ↓
11. Accessibility
        ↓
12. Responsive
        ↓
13. Polish
        ↓
14. Testing
        ↓
15. Deployment
```

------------------------------------------------------------------------

# 76. 4-Day Execution Plan

Karena deadline pengumpulan adalah **30 September 2026 pukul 23.59
WITA**, pengerjaan harus fokus pada MVP.

## Day 1 --- Foundation

### Morning

-   setup React;
-   setup Tailwind;
-   routing;
-   design tokens;
-   navbar/sidebar;
-   reusable button/card.

### Afternoon

-   landing;
-   onboarding;
-   habit data;
-   dashboard skeleton.

### Evening

-   responsive mobile;
-   polish visual.

------------------------------------------------------------------------

# 77. Day 2 --- Core Interaction

Implement:

-   add habit;
-   complete habit;
-   streak;
-   streak shield;
-   localStorage;
-   habit detail;
-   progress.

Target:

> Core user journey sudah dapat didemokan dari awal sampai akhir.

------------------------------------------------------------------------

# 78. Day 3 --- Differentiation & Polish

Implement:

-   challenges;
-   achievements;
-   habit library;
-   daily reflection;
-   notification simulation;
-   accessibility settings;
-   animations;
-   empty states;
-   responsive improvements.

------------------------------------------------------------------------

# 79. Day 4 --- Competition Preparation

Prioritas:

### Morning

-   bug fixing;
-   responsive testing;
-   accessibility testing;
-   browser testing.

### Afternoon

-   deployment;
-   source code cleanup;
-   README;
-   screenshot;
-   mockup.

### Evening

-   proposal;
-   survey results;
-   user testing;
-   final documentation;
-   backup;
-   submission check.

Jangan menambah fitur besar pada tahap ini.

------------------------------------------------------------------------

# 80. Browser Testing

Minimal:

-   Chrome desktop;
-   Chrome mobile responsive;
-   Firefox jika memungkinkan;
-   Edge jika memungkinkan.

Test:

-   navigation;
-   buttons;
-   forms;
-   localStorage;
-   responsive;
-   chart;
-   modal;
-   accessibility settings.

------------------------------------------------------------------------

# 81. Competition Scoring Strategy

Guidebook memberikan bobot:

  Kriteria                                 Bobot
  -------------------------------------- -------
  Kejelasan masalah & relevansi solusi       10%
  Kesesuaian tema/subtema                    10%
  Visual quality                             20%
  Navigation                                 10%
  Responsive                                 15%
  Accessibility                              10%
  Innovation & uniqueness                    10%
  Implementation & impact                    10%
  Clean code                                  5%

Total:

``` text
100%
```

Karena visual quality memiliki bobot besar, desain tidak boleh dianggap
sebagai tahap terakhir.

Namun fitur juga harus tetap mendukung problem.

------------------------------------------------------------------------

# 82. Design-to-Problem Mapping

  Problem                                     Feature
  ------------------------------------------- --------------------
  Sulit mulai                                 Micro-habit
  Tidak tahu habit yang cocok                 Recommendation
  Lupa melakukan habit                        Reminder
  Sulit konsisten                             Streak
  Streak putus membuat kehilangan motivasi    Streak Shield
  Tidak tahu perkembangan                     Progress
  Butuh motivasi                              Achievement
  Jadwal berubah                              Flexible habits
  Pengguna memiliki kebutuhan akses berbeda   Accessibility Mode

------------------------------------------------------------------------

# 83. Minimum Interactive Features

Agar jelas memenuhi persyaratan minimal 3 fitur:

### Interactive Feature 1

**Personalized Onboarding**

### Interactive Feature 2

**Habit Tracking + Daily Check-in**

### Interactive Feature 3

**Streak System**

### Interactive Feature 4

**Progress Visualization**

### Interactive Feature 5

**Recommendation System**

### Interactive Feature 6

**Challenge System**

Dengan demikian, website tidak hanya memiliki tiga fitur, tetapi
beberapa fitur yang saling terhubung dalam satu user journey.

------------------------------------------------------------------------

# 84. Recommended Final MVP

Jika waktu sangat terbatas, final prototype cukup memastikan flow
berikut sangat polished:

``` text
Landing
   ↓
Onboarding
   ↓
Choose Goal
   ↓
Recommended Micro-Habit
   ↓
Dashboard
   ↓
Complete Habit
   ↓
Streak Updated
   ↓
Progress Updated
   ↓
Achievement
   ↓
Next Recommendation
```

Tambahkan:

``` text
Accessibility
+
Responsive
+
Challenge
```

sebagai supporting experience.

------------------------------------------------------------------------

# 85. What NOT To Build

Untuk menghindari scope creep:

❌ Full backend\
❌ Real-time chat\
❌ AI chatbot kompleks\
❌ Social media\
❌ Real payment\
❌ Wearable integration\
❌ Complex health prediction\
❌ Medical diagnosis\
❌ Full notification infrastructure\
❌ Real authentication system jika tidak dibutuhkan\
❌ Admin dashboard kompleks

Semua itu dapat masuk future development.

------------------------------------------------------------------------

# 86. Final Product Positioning

Habitly bukan:

> "Website untuk mencatat kebiasaan."

Habitly adalah:

> **"Website pendamping mahasiswa untuk membangun kebiasaan sehat
> melalui langkah kecil, konsistensi yang fleksibel, dan perjalanan yang
> terukur."**

------------------------------------------------------------------------

# 87. One-Sentence Pitch

> **Habitly membantu mahasiswa membangun kebiasaan sehat melalui
> micro-habits, daily check-in, dan flexible streak yang dirancang untuk
> menghadapi rutinitas mahasiswa yang dinamis.**

------------------------------------------------------------------------

# 88. 30-Second Pitch

> "Banyak mahasiswa tahu bahwa hidup sehat itu penting, tetapi sulit
> mempertahankannya karena jadwal kuliah, tugas, organisasi, dan
> aktivitas lainnya terus berubah. Habitly hadir sebagai website Healthy
> Habit Journey yang membantu mahasiswa memulai dari kebiasaan kecil
> yang realistis. Pengguna memilih tujuan, mendapatkan rekomendasi
> micro-habit, melakukan daily check-in, membangun streak, dan melihat
> progress mereka. Berbeda dari habit tracker biasa, Habitly menggunakan
> flexible streak dan Streak Shield agar satu hari yang terlewat tidak
> langsung terasa sebagai kegagalan. Dengan begitu, fokus Habitly bukan
> sekadar mengejar streak, tetapi membantu pengguna kembali dan terus
> membangun kebiasaan sehat."

------------------------------------------------------------------------

# 89. Final Checklist Before Submission

## Product

-   [ ] Landing selesai
-   [ ] Onboarding selesai
-   [ ] Dashboard selesai
-   [ ] Habit tracking selesai
-   [ ] Streak selesai
-   [ ] Streak Shield selesai
-   [ ] Progress selesai
-   [ ] Challenge selesai
-   [ ] Achievement selesai
-   [ ] Accessibility selesai
-   [ ] Responsive selesai

## UX

-   [ ] User flow jelas
-   [ ] CTA jelas
-   [ ] Navigation konsisten
-   [ ] Empty state tersedia
-   [ ] Error state tersedia
-   [ ] Feedback setelah action tersedia

## Accessibility

-   [ ] Keyboard navigation
-   [ ] Focus state
-   [ ] Alt text
-   [ ] Form labels
-   [ ] Contrast
-   [ ] Reduced motion
-   [ ] Font scaling

## Code

-   [ ] Component reusable
-   [ ] Folder rapi
-   [ ] Tidak ada unused code
-   [ ] Tidak ada console error
-   [ ] Asset source terdokumentasi
-   [ ] README tersedia

## Competition

-   [ ] Proposal
-   [ ] Mockup
-   [ ] Source code
-   [ ] Asset
-   [ ] Hosted website
-   [ ] User research
-   [ ] User testing
-   [ ] Turnitin
-   [ ] LinkWebsite.docx
-   [ ] Originality statement
-   [ ] Google Drive view-only
-   [ ] Final submission

------------------------------------------------------------------------

# 90. Source Basis

Dokumen konsep ini disusun dengan menjadikan **Guide Book Web Design
Mahasiswa INVENTION 2026** sebagai dasar persyaratan lomba.

Bagian guidebook yang menjadi acuan utama:

-   Tema dan subtema: halaman 2--4
-   Ketentuan karya dan teknologi: halaman 7
-   Fitur interaktif, target pengguna, bahasa, static website, dan
    accessibility-related requirements: halaman 7--8
-   Mekanisme proposal dan user research: halaman 9--10
-   Deadline pengumpulan karya: halaman 11
-   Mekanisme final: halaman 12--14
-   Kriteria penilaian: halaman 15--16

**Catatan penting:** Konsep produk, fitur Habitly, user flow,
architecture, copywriting, dan technical implementation dalam dokumen
ini merupakan rancangan proyek; bagian tersebut bukan isi resmi
guidebook.

------------------------------------------------------------------------

# 91. Final Product Definition

``` text
HABITLY

Healthy Habit Journey for Students

Problem:
Mahasiswa sulit mempertahankan kebiasaan sehat
karena rutinitas yang dinamis.

Solution:
Micro-habits + Personalized Recommendation
+ Daily Check-in + Flexible Streak
+ Progress + Challenge.

Target:
Mahasiswa.

Platform:
Responsive Static Web.

Technology:
React + Vite + Tailwind CSS
+ React Router + Context API
+ localStorage + Recharts.

Core Flow:
Goal
→ Micro Habit
→ Check-in
→ Streak
→ Progress
→ Achievement
→ Next Habit.

Core Differentiator:
Recovery-oriented healthy habit journey
untuk rutinitas mahasiswa yang dinamis.
```

------------------------------------------------------------------------

## Final Principle

> **Make the user feel that becoming healthier is achievable, not
> overwhelming.**

Habitly harus membuat pengguna berpikir:

> **"Saya tidak perlu mengubah semuanya hari ini. Saya hanya perlu mulai
> dari satu langkah kecil."**
