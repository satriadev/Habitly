import React, { useState } from 'react';
import {
  Check, CheckCircle2, Circle, Flame, ShieldCheck, Sparkles,
  TrendingUp, Award, Smile, Meh, Frown, X, Star,
  Droplets, Footprints, Moon, HeartHandshake, Apple, PhoneOff,
  Hand, PartyPopper, Sprout,
  Share2,
} from 'lucide-react';
import { useHabit } from '../../context/HabitContext';
import { achievementsDB, getLevelFromXp, levels } from '../../data/habits';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import ShareStreakModal from './ShareStreakModal';

// ---- Category helpers ----
const categoryIconMap = {
  hydration: Droplets,
  movement:  Footprints,
  sleep:     Moon,
  mental:    HeartHandshake,
  nutrition: Apple,
  screen:    PhoneOff,
};

const categoryColorMap = {
  hydration: 'text-blue-600 bg-blue-50',
  movement:  'text-emerald-600 bg-emerald-50',
  sleep:     'text-indigo-600 bg-indigo-50',
  mental:    'text-purple-600 bg-purple-50',
  nutrition: 'text-amber-600 bg-amber-50',
  screen:    'text-rose-600 bg-rose-50',
};

// ---- Reflection Modal ----
function ReflectionModal({ habit, onClose }) {
  const [mood, setMood] = useState(null);

  const moods = [
    {
      id: 'easy',
      label: 'Mudah',
      icon: Smile,
      base: 'border-emerald-200 bg-emerald-50 text-emerald-700',
      active: 'bg-emerald-600 text-white border-emerald-600',
    },
    {
      id: 'okay',
      label: 'Lumayan',
      icon: Meh,
      base: 'border-amber-200 bg-amber-50 text-amber-700',
      active: 'bg-amber-500 text-white border-amber-500',
    },
    {
      id: 'hard',
      label: 'Sulit',
      icon: Frown,
      base: 'border-rose-200 bg-rose-50 text-rose-700',
      active: 'bg-rose-500 text-white border-rose-500',
    },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Refleksi harian"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-sm shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-muted hover:text-ink"
          aria-label="Tutup"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-3 mb-6">
          <div className="flex justify-center">
            <PartyPopper className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-ink">Habit Selesai!</h3>
            <p className="text-sm text-muted mt-1 line-clamp-2">"{habit.title}"</p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary-dark text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            +{habit.xp} XP didapatkan!
          </div>
        </div>

        <p className="text-sm font-bold text-ink text-center mb-4">
          Bagaimana perasaanmu hari ini?
        </p>
        <div className="flex gap-2 mb-6">
          {moods.map(m => {
            const Icon = m.icon;
            const isSelected = mood === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMood(m.id)}
                aria-pressed={isSelected}
                className={`flex-1 py-3 px-2 rounded-2xl border-2 flex flex-col items-center gap-1.5 text-xs font-bold transition-all ${
                  isSelected ? m.active : m.base
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3.5 bg-primary text-white rounded-2xl font-bold text-sm hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
        >
          {mood ? (
            <>
              <Check className="w-4 h-4" />
              Simpan Refleksi
            </>
          ) : 'Lewati'}
        </button>
      </div>
    </div>
  );
}

// ---- Habit Card ----
function HabitCard({ habit, isCompleted, onComplete, onUndo }) {
  const [showReflection, setShowReflection] = useState(false);
  const Icon = categoryIconMap[habit.category] || Sparkles;
  const iconColor = categoryColorMap[habit.category] || 'text-primary bg-primary/10';

  const handleCheck = () => {
    if (!isCompleted) {
      onComplete(habit.id);
      setShowReflection(true);
    }
  };

  return (
    <>
      <div
        className={`p-4 sm:p-5 rounded-2xl border-2 transition-all duration-300 ${
          isCompleted
            ? 'bg-primary/5 border-primary/30 shadow-sm'
            : 'bg-white border-gray-200 hover:border-primary/40 hover:shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Left: checkbox + info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={handleCheck}
              aria-label={isCompleted ? `${habit.title} sudah selesai` : `Tandai ${habit.title} selesai`}
              className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                isCompleted
                  ? 'bg-primary border-primary text-white shadow-sm'
                  : 'border-gray-300 hover:border-primary hover:bg-primary/5 text-gray-300 hover:text-primary'
              }`}
            >
              {isCompleted
                ? <CheckCircle2 className="w-5 h-5" />
                : <Circle className="w-5 h-5" />
              }
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <div className={`p-1 rounded-lg ${iconColor}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] text-muted font-medium">{habit.categoryLabel}</span>
                <span className="text-[11px] text-muted">·</span>
                <span className="text-[11px] text-muted">{habit.duration}</span>
                <span className="text-[11px] font-bold text-primary">+{habit.xp} XP</span>
              </div>
              <h3
                className={`text-sm font-bold truncate ${
                  isCompleted ? 'line-through text-muted' : 'text-ink'
                }`}
              >
                {habit.title}
              </h3>
            </div>
          </div>

          {/* Right: action */}
          {isCompleted ? (
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-primary text-white flex items-center gap-1">
                <Check className="w-3 h-3" />
                Selesai
              </span>
              <button
                onClick={() => onUndo(habit.id)}
                className="p-1 text-muted hover:text-ink transition-colors"
                aria-label="Batalkan"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleCheck}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-gray-100 text-ink hover:bg-primary/10 hover:text-primary transition-colors shrink-0"
            >
              Centang
            </button>
          )}
        </div>
      </div>

      {showReflection && (
        <ReflectionModal
          habit={habit}
          onClose={() => setShowReflection(false)}
        />
      )}
    </>
  );
}

// ---- Main exported DashboardContent ----
export default function DashboardContent() {
  const {
    state, today, todayCompleted, totalHabits, completedToday,
    weeklyData, completeHabit, uncompleteHabit,
  } = useHabit();

  const [shareOpen, setShareOpen] = useState(false);

  const { habits, streak, xp, unlockedAchievements, user } = state;
  const activeHabits = habits.filter(h => h.active);
  const progressPct = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  const currentLevel = getLevelFromXp(xp);
  const nextLevelData = levels.find(l => l.level === currentLevel.level + 1);
  const levelProgress = nextLevelData
    ? Math.round(((xp - currentLevel.minXp) / (nextLevelData.minXp - currentLevel.minXp)) * 100)
    : 100;

  const maxCompleted = Math.max(...weeklyData.map(d => d.completed), 1);

  // Unlocked achievement objects
  const unlockedAchievementObjects = achievementsDB.filter(a =>
    unlockedAchievements.includes(a.id)
  );

  return (
    <div className="space-y-6">
      {/* === GREETING === */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-ink mt-0.5 flex items-center gap-2">
            Halo, {user.name}!
          </h1>
          <p className="text-sm text-muted">
            {progressPct === 100 ? (
              <span className="inline-flex items-center gap-1.5">
                <PartyPopper className="w-4 h-4 text-primary shrink-0" />
                Semua habit selesai hari ini, luar biasa!
              </span>
            ) : 'Siap untuk langkah kecil hari ini?'}
          </p>
        </div>
        <div className="shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <div>
              <div className="text-xs font-extrabold text-primary-dark">Lv.{currentLevel.level}</div>
              <div className="text-[10px] text-primary">{currentLevel.name}</div>
            </div>
          </div>
        </div>
      </div>

      {/* === STATS GRID === */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
            <span className="text-2xl font-black text-amber-600">{streak.current}</span>
          </div>
          <p className="text-xs font-bold text-amber-700">Hari Streak</p>
          {streak.longest > 0 && (
            <p className="text-[10px] text-amber-500 mt-0.5">Terbaik: {streak.longest}h</p>
          )}
        </Card>

        <Card className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-100 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="text-2xl font-black text-emerald-600">{streak.shieldsAvailable}</span>
          </div>
          <p className="text-xs font-bold text-emerald-700">Streak Shield</p>
          <p className="text-[10px] text-emerald-500 mt-0.5">Tersedia</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-2xl font-black text-blue-600">{completedToday}</span>
            <span className="text-base font-bold text-blue-400">/{totalHabits}</span>
          </div>
          <p className="text-xs font-bold text-blue-700">Hari Ini</p>
          <p className="text-[10px] text-blue-500 mt-0.5">{progressPct}% selesai</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-violet-50 border-purple-100 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Sparkles className="w-4.5 h-4.5 text-purple-500" />
            <span className="text-2xl font-black text-purple-600">{xp}</span>
          </div>
          <p className="text-xs font-bold text-purple-700">Total XP</p>
          <p className="text-[10px] text-purple-500 mt-0.5">{currentLevel.name}</p>
        </Card>
      </div>

      {/* === SHARE STREAK === */}
      <Card className="p-4 sm:p-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
            <Share2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold text-ink">Bagikan Streakmu</h2>
            <p className="text-xs text-muted truncate">
              Export kartu streak sebagai gambar & ajak temanmu.
            </p>
          </div>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => setShareOpen(true)}
          className="gap-1.5 shrink-0"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Bagikan</span>
        </Button>
      </Card>

      {/* === TODAY'S PROGRESS BAR + XP === */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-extrabold text-ink">Progress Hari Ini</h2>
          <span className="text-lg font-black text-primary">{progressPct}%</span>
        </div>
        <p className="text-xs text-muted mb-3">
          {totalHabits === 0
            ? 'Belum ada habit aktif.'
            : completedToday === totalHabits
            ? (
              <span className="inline-flex items-center gap-1.5">
                Semua habit selesai!
                <PartyPopper className="w-4 h-4 text-primary shrink-0" />
              </span>
            )
            : `${totalHabits - completedToday} habit lagi untuk selesai hari ini`}
        </p>
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="h-full bg-gradient-to-r from-primary to-emerald-400 rounded-full transition-all duration-700"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {nextLevelData && (
          <div className="mt-4 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-muted">Level {currentLevel.level} → {currentLevel.level + 1} ({nextLevelData.name})</span>
              <span className="font-bold text-primary">{xp}/{nextLevelData.minXp} XP</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary/50 rounded-full transition-all duration-700"
                style={{ width: `${Math.min(levelProgress, 100)}%` }}
              />
            </div>
          </div>
        )}
      </Card>

      {/* === TODAY'S HABITS === */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-extrabold text-ink">Kebiasaan Hari Ini</h2>
          <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-primary/10 text-primary-dark">
            {completedToday}/{totalHabits} selesai
          </span>
        </div>

        {activeHabits.length === 0 ? (
          <Card className="p-8 text-center bg-gray-50/70 border-dashed border-2 border-gray-200">
            <div className="flex justify-center mb-3">
              <Sprout className="w-12 h-12 text-emerald-500" />
            </div>
            <h3 className="text-sm font-bold text-ink">Belum ada habit aktif</h3>
            <p className="text-xs text-muted mt-1">Selesaikan onboarding untuk mendapatkan habit rekomendasimu.</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {activeHabits.map(habit => (
              <HabitCard
                key={habit.id}
                habit={habit}
                isCompleted={todayCompleted.includes(habit.id)}
                onComplete={completeHabit}
                onUndo={uncompleteHabit}
              />
            ))}
          </div>
        )}
      </div>

      {/* === WEEKLY PROGRESS CHART === */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-extrabold text-ink">Progress Mingguan</h2>
          <TrendingUp className="w-4 h-4 text-primary" />
        </div>
        <div className="flex items-end justify-between gap-1" style={{ height: '80px' }}>
          {weeklyData.map((d, i) => {
            const barH = maxCompleted > 0 ? Math.round((d.completed / maxCompleted) * 100) : 0;
            const isToday = d.date === today;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div className="w-full flex items-end justify-center flex-1">
                  <div
                    title={`${d.day}: ${d.completed} habit selesai`}
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      isToday
                        ? 'bg-primary shadow-sm'
                        : d.completed > 0
                        ? 'bg-primary/35'
                        : 'bg-gray-100'
                    }`}
                    style={{ height: `${Math.max(barH, d.completed > 0 ? 15 : 5)}%` }}
                  />
                </div>
                <span className={`text-[10px] font-bold shrink-0 ${isToday ? 'text-primary' : 'text-muted'}`}>
                  {d.day}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* === ACHIEVEMENTS (if any) === */}
      {unlockedAchievementObjects.length > 0 && (
        <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-extrabold text-ink">Badge Terbuka</h2>
            <Award className="w-4 h-4 text-primary" />
          </div>
          <div className="flex flex-wrap gap-2">
            {unlockedAchievementObjects.map(ach => (
              <div
                key={ach.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-xs font-bold text-primary-dark"
                title={ach.description}
              >
                <span className="flex items-center gap-1.5 text-xs font-bold text-primary-dark">
                <ach.icon className="w-4 h-4" />
                {ach.title}
              </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* === STREAK SHIELD INFO === */}
      {streak.current > 0 && (
        <Card className="p-4 sm:p-5 bg-gradient-to-br from-emerald-50 to-teal-50/50 border-emerald-100">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-emerald-900 flex items-center gap-1.5">
                Streak {streak.current} Hari Aktif!
                <Flame className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0" />
              </h3>
              <p className="text-xs text-emerald-700 mt-0.5 leading-relaxed">
                Kamu punya {streak.shieldsAvailable} Streak Shield. Jika melewatkan 1 hari karena tugas
                mendesak, shield akan otomatis melindungi streak-mu.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* === SHARE MODAL === */}
      <ShareStreakModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </div>
  );
}
