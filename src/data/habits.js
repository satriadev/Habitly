import { Droplet, Footprints, Smartphone, Brain, Flame, Zap, Dumbbell, Trophy, Target } from 'lucide-react';

// =========================================================
// Micro-habits library (rule-based recommendation engine)
// =========================================================

export const microHabitsDB = {
  hydration: {
    easy: [
      {
        id: 'hyd-e1',
        title: 'Minum 1 gelas air setelah bangun tidur',
        duration: '< 1 menit',
        difficulty: 'Mudah',
        category: 'hydration',
        categoryLabel: 'Hidrasi',
        frequency: 'Harian',
        benefit: 'Mengaktifkan metabolisme tubuh & mengatasi dehidrasi setelah tidur malam.',
        time: 'Pagi',
        xp: 10,
      },
      {
        id: 'hyd-e2',
        title: 'Bawa botol minum saat ke kampus',
        duration: '1 menit',
        difficulty: 'Mudah',
        category: 'hydration',
        categoryLabel: 'Hidrasi',
        frequency: 'Harian',
        benefit: 'Memudahkan akses air minum tanpa membeli botol plastik sekali pakai.',
        time: 'Pagi',
        xp: 10,
      },
    ],
    moderate: [
      {
        id: 'hyd-m1',
        title: 'Minum 1 gelas air sebelum setiap makan',
        duration: '< 1 menit',
        difficulty: 'Sedang',
        category: 'hydration',
        categoryLabel: 'Hidrasi',
        frequency: 'Harian (3x)',
        benefit: 'Mencegah makan berlebih dan membantu penyerapan nutrisi lebih baik.',
        time: 'Waktu Makan',
        xp: 15,
      },
      {
        id: 'hyd-m2',
        title: 'Minum 2 gelas air saat bangun dan 2 gelas sebelum tidur',
        duration: '< 1 menit',
        difficulty: 'Sedang',
        category: 'hydration',
        categoryLabel: 'Hidrasi',
        frequency: 'Harian',
        benefit: 'Menjaga hidrasi optimal sepanjang hari dengan cara yang mudah diingat.',
        time: 'Pagi & Malam',
        xp: 15,
      },
    ],
    challenge: [
      {
        id: 'hyd-c1',
        title: 'Minum minimal 8 gelas air sepanjang hari dan catat',
        duration: 'Sepanjang hari',
        difficulty: 'Tantangan',
        category: 'hydration',
        categoryLabel: 'Hidrasi',
        frequency: 'Harian',
        benefit: 'Memenuhi kebutuhan hidrasi harian optimal untuk fungsi tubuh dan otak.',
        time: 'Sepanjang Hari',
        xp: 25,
      },
    ],
  },
  movement: {
    easy: [
      {
        id: 'mov-e1',
        title: 'Jalan kaki santai 10 menit setelah makan siang',
        duration: '10 menit',
        difficulty: 'Mudah',
        category: 'movement',
        categoryLabel: 'Aktivitas Fisik',
        frequency: 'Harian',
        benefit: 'Mencegah kantuk setelah makan dan menjaga sirkulasi darah.',
        time: 'Siang',
        xp: 10,
      },
      {
        id: 'mov-e2',
        title: 'Peregangan leher & pundak 2 menit setelah 1 jam belajar',
        duration: '2 menit',
        difficulty: 'Mudah',
        category: 'movement',
        categoryLabel: 'Aktivitas Fisik',
        frequency: 'Harian',
        benefit: 'Mencegah tech neck dan pegal punggung akibat menatap layar.',
        time: 'Saat Belajar',
        xp: 10,
      },
    ],
    moderate: [
      {
        id: 'mov-m1',
        title: 'Pilih naik tangga dibanding lift untuk 1-2 lantai',
        duration: '3 menit',
        difficulty: 'Sedang',
        category: 'movement',
        categoryLabel: 'Aktivitas Fisik',
        frequency: 'Harian',
        benefit: 'Meningkatkan detak jantung kardio secara alami tanpa perlu ke gym.',
        time: 'Di Kampus',
        xp: 15,
      },
      {
        id: 'mov-m2',
        title: 'Jalan kaki ke kampus atau turun dari angkot lebih awal',
        duration: '15 menit',
        difficulty: 'Sedang',
        category: 'movement',
        categoryLabel: 'Aktivitas Fisik',
        frequency: 'Harian',
        benefit: 'Menambah langkah kaki harian dan membantu menjernihkan pikiran sebelum kuliah.',
        time: 'Pagi',
        xp: 15,
      },
    ],
    challenge: [
      {
        id: 'mov-c1',
        title: 'Olahraga ringan (jumping jacks / skipping) 15 menit tiap pagi',
        duration: '15 menit',
        difficulty: 'Tantangan',
        category: 'movement',
        categoryLabel: 'Aktivitas Fisik',
        frequency: 'Harian',
        benefit: 'Membangun kebiasaan olahraga pagi yang meningkatkan energi dan metabolisme.',
        time: 'Pagi',
        xp: 25,
      },
    ],
  },
  sleep: {
    easy: [
      {
        id: 'slp-e1',
        title: 'Jauhkan smartphone 30 menit sebelum tidur',
        duration: '30 menit',
        difficulty: 'Mudah',
        category: 'sleep',
        categoryLabel: 'Tidur Berkualitas',
        frequency: 'Harian',
        benefit: 'Mengurangi blue-light agar hormon melatonin membantu tidur lebih lelap.',
        time: 'Malam',
        xp: 10,
      },
      {
        id: 'slp-e2',
        title: 'Matikan lampu utama kamar tidur menjelang tidur',
        duration: '1 menit',
        difficulty: 'Mudah',
        category: 'sleep',
        categoryLabel: 'Tidur Berkualitas',
        frequency: 'Harian',
        benefit: 'Memberikan sinyal relaksasi ke sistem saraf pusat untuk transisi tidur lebih cepat.',
        time: 'Malam',
        xp: 10,
      },
    ],
    moderate: [
      {
        id: 'slp-m1',
        title: 'Dapatkan sinar matahari pagi 5 menit setelah bangun',
        duration: '5 menit',
        difficulty: 'Sedang',
        category: 'sleep',
        categoryLabel: 'Tidur Berkualitas',
        frequency: 'Harian',
        benefit: 'Mereset ritme sirkadian tubuh agar mudah tidur tepat waktu di malam hari.',
        time: 'Pagi',
        xp: 15,
      },
    ],
    challenge: [
      {
        id: 'slp-c1',
        title: 'Tidur sebelum pukul 23.00 setiap malam selama 7 hari',
        duration: 'Konsistensi',
        difficulty: 'Tantangan',
        category: 'sleep',
        categoryLabel: 'Tidur Berkualitas',
        frequency: 'Harian',
        benefit: 'Membangun pola tidur sehat dan meningkatkan kualitas pemulihan tubuh.',
        time: 'Malam',
        xp: 25,
      },
    ],
  },
  mental: {
    easy: [
      {
        id: 'mnt-e1',
        title: 'Tarik napas dalam (4-7-8) selama 2 menit',
        duration: '2 menit',
        difficulty: 'Mudah',
        category: 'mental',
        categoryLabel: 'Kesehatan Mental',
        frequency: 'Harian',
        benefit: 'Menurunkan stres dan meredakan kecemasan sebelum ujian atau presentasi.',
        time: 'Kapan Saja',
        xp: 10,
      },
      {
        id: 'mnt-e2',
        title: 'Tulis 1 hal yang disyukuri atau dicapai hari ini',
        duration: '2 menit',
        difficulty: 'Mudah',
        category: 'mental',
        categoryLabel: 'Kesehatan Mental',
        frequency: 'Harian',
        benefit: 'Melatih pola pikir apresiatif dan meredakan rasa overwhelmed.',
        time: 'Malam',
        xp: 10,
      },
    ],
    moderate: [
      {
        id: 'mnt-m1',
        title: 'Digital detox 15 menit tanpa medsos di sore hari',
        duration: '15 menit',
        difficulty: 'Sedang',
        category: 'mental',
        categoryLabel: 'Kesehatan Mental',
        frequency: 'Harian',
        benefit: 'Mengurangi perbandingan sosial dan memberi ruang tenang bagi pikiran.',
        time: 'Sore',
        xp: 15,
      },
    ],
    challenge: [
      {
        id: 'mnt-c1',
        title: 'Journaling 5 menit: catat perasaan dan rencana esok hari',
        duration: '5 menit',
        difficulty: 'Tantangan',
        category: 'mental',
        categoryLabel: 'Kesehatan Mental',
        frequency: 'Harian',
        benefit: 'Memproses emosi dan meningkatkan self-awareness untuk kesehatan mental jangka panjang.',
        time: 'Malam',
        xp: 25,
      },
    ],
  },
  nutrition: {
    easy: [
      {
        id: 'nut-e1',
        title: 'Sarapan ringan (roti/buah/telur) sebelum kuliah pagi',
        duration: '5 menit',
        difficulty: 'Mudah',
        category: 'nutrition',
        categoryLabel: 'Nutrisi Seimbang',
        frequency: 'Harian',
        benefit: 'Menjaga gula darah stabil agar tidak mengantuk saat mendengarkan dosen.',
        time: 'Pagi',
        xp: 10,
      },
      {
        id: 'nut-e2',
        title: 'Tambahkan 1 porsi buah atau sayur ke menu makan kos',
        duration: '1 menit',
        difficulty: 'Mudah',
        category: 'nutrition',
        categoryLabel: 'Nutrisi Seimbang',
        frequency: 'Harian',
        benefit: 'Menambah asupan serat dan mikronutrien penting untuk daya tahan tubuh.',
        time: 'Waktu Makan',
        xp: 10,
      },
    ],
    moderate: [
      {
        id: 'nut-m1',
        title: 'Ganti 1 gelas minuman manis dengan air putih atau teh tawar',
        duration: '1 menit',
        difficulty: 'Sedang',
        category: 'nutrition',
        categoryLabel: 'Nutrisi Seimbang',
        frequency: 'Harian',
        benefit: 'Mengurangi konsumsi gula berlebih yang menyebabkan sugar rush lalu lemas.',
        time: 'Siang',
        xp: 15,
      },
    ],
    challenge: [
      {
        id: 'nut-c1',
        title: 'Makan 3 kali teratur dengan sarapan, makan siang, dan makan malam',
        duration: 'Terjadwal',
        difficulty: 'Tantangan',
        category: 'nutrition',
        categoryLabel: 'Nutrisi Seimbang',
        frequency: 'Harian',
        benefit: 'Membangun pola makan teratur yang menstabilkan energi dan metabolisme.',
        time: 'Terjadwal',
        xp: 25,
      },
    ],
  },
  screen: {
    easy: [
      {
        id: 'scr-e1',
        title: 'Aturan 20-20-20: Lihat objek 6 meter selama 20 detik',
        duration: '< 1 menit',
        difficulty: 'Mudah',
        category: 'screen',
        categoryLabel: 'Manajemen Layar',
        frequency: 'Setiap 20 menit',
        benefit: 'Mengurangi ketegangan otot mata akibat berjam-jam membaca modul.',
        time: 'Saat Belajar',
        xp: 10,
      },
      {
        id: 'scr-e2',
        title: 'Aktifkan Do Not Disturb saat sesi belajar intensif',
        duration: '< 1 menit',
        difficulty: 'Mudah',
        category: 'screen',
        categoryLabel: 'Manajemen Layar',
        frequency: 'Harian',
        benefit: 'Mencegah godaan notifikasi dan mempertahankan kondisi flow state.',
        time: 'Saat Belajar',
        xp: 10,
      },
    ],
    moderate: [
      {
        id: 'scr-m1',
        title: 'Makan tanpa sambil scrolling media sosial / video',
        duration: '15 menit',
        difficulty: 'Sedang',
        category: 'screen',
        categoryLabel: 'Manajemen Layar',
        frequency: 'Harian',
        benefit: 'Meningkatkan mindful eating dan mengurangi screen fatigue otak.',
        time: 'Waktu Makan',
        xp: 15,
      },
    ],
    challenge: [
      {
        id: 'scr-c1',
        title: 'Screen-free 1 jam sebelum tidur setiap malam',
        duration: '60 menit',
        difficulty: 'Tantangan',
        category: 'screen',
        categoryLabel: 'Manajemen Layar',
        frequency: 'Harian',
        benefit: 'Drastis meningkatkan kualitas tidur dan mengurangi kecanduan layar.',
        time: 'Malam',
        xp: 25,
      },
    ],
  },
};

export function getRecommendedHabits(goal, difficulty) {
  const goalHabits = microHabitsDB[goal];
  if (!goalHabits) return [];
  return goalHabits[difficulty] || goalHabits['easy'] || [];
}

// Weekly challenges database
export const challengesDB = [
  {
    id: 'chal-1',
    title: '7-Day Hydration Sprint',
    description: 'Minum 1 gelas air setiap pagi selama 7 hari berturut-turut.',
    category: 'hydration',
    categoryLabel: 'Hidrasi',
    duration: 7,
    xpReward: 100,
    icon: Droplet,
  },
  {
    id: 'chal-2',
    title: 'Morning Movement Week',
    description: 'Gerakkan tubuh minimal 10 menit setiap pagi selama 7 hari.',
    category: 'movement',
    categoryLabel: 'Aktivitas Fisik',
    duration: 7,
    xpReward: 100,
    icon: Footprints,
  },
  {
    id: 'chal-3',
    title: 'Screen-Free Nights',
    description: 'Jauhkan HP 30 menit sebelum tidur selama 5 malam.',
    category: 'screen',
    categoryLabel: 'Manajemen Layar',
    duration: 5,
    xpReward: 75,
    icon: Smartphone,
  },
  {
    id: 'chal-4',
    title: 'Mindful Mornings',
    description: 'Tulis 1 hal yang kamu syukuri setiap pagi selama 5 hari.',
    category: 'mental',
    categoryLabel: 'Kesehatan Mental',
    duration: 5,
    xpReward: 75,
    icon: Brain,
  },
];

// Achievements database
export const achievementsDB = [
  {
    id: 'ach-1',
    title: 'Langkah Pertama',
    description: 'Selesaikan habit pertamamu.',
    icon: Footprints,
    condition: (stats) => stats.totalCompleted >= 1,
    xpReward: 50,
  },
  {
    id: 'ach-2',
    title: '3-Day Starter',
    description: 'Pertahankan streak 3 hari.',
    icon: Flame,
    condition: (stats) => stats.currentStreak >= 3,
    xpReward: 75,
  },
  {
    id: 'ach-3',
    title: '7-Day Consistent',
    description: 'Pertahankan streak 7 hari.',
    icon: Zap,
    condition: (stats) => stats.currentStreak >= 7,
    xpReward: 150,
  },
  {
    id: 'ach-4',
    title: 'Comeback Hero',
    description: 'Kembali berolahraga setelah melewatkan 1 hari.',
    icon: Dumbbell,
    condition: (stats) => stats.comebackCount >= 1,
    xpReward: 100,
  },
  {
    id: 'ach-5',
    title: 'Habit Builder',
    description: 'Selesaikan total 30 kebiasaan.',
    icon: Trophy,
    condition: (stats) => stats.totalCompleted >= 30,
    xpReward: 200,
  },
  {
    id: 'ach-6',
    title: 'Challenge Complete',
    description: 'Selesaikan 1 weekly challenge.',
    icon: Target,
    condition: (stats) => stats.challengesCompleted >= 1,
    xpReward: 150,
  },
];

// Level system
export const levels = [
  { level: 1, name: 'Starter', minXp: 0, maxXp: 100 },
  { level: 2, name: 'Consistent', minXp: 100, maxXp: 300 },
  { level: 3, name: 'Growing', minXp: 300, maxXp: 600 },
  { level: 4, name: 'Habit Builder', minXp: 600, maxXp: 1000 },
  { level: 5, name: 'Healthy Routine', minXp: 1000, maxXp: Infinity },
];

export function getLevelFromXp(xp) {
  for (let i = levels.length - 1; i >= 0; i--) {
    if (xp >= levels[i].minXp) return levels[i];
  }
  return levels[0];
}

// Motivation quotes
export const motivationQuotes = [
  'Satu langkah kecil hari ini adalah investasi besar untuk masa depanmu.',
  'Konsistensi kecil mengalahkan usaha besar yang tidak berkelanjutan.',
  'Kamu tidak perlu sempurna, kamu hanya perlu terus mencoba.',
  'Setiap hari adalah kesempatan baru untuk menjadi versi lebih baik dari dirimu.',
  'Kebiasaan sehat dimulai dari keputusan kecil yang diulang setiap hari.',
  'Progress, bukan kesempurnaan — itu yang membuat perbedaan nyata.',
];

export function getTodayGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Selamat Pagi';
  if (hour >= 12 && hour < 17) return 'Selamat Siang';
  if (hour >= 17 && hour < 20) return 'Selamat Sore';
  return 'Selamat Malam';
}
