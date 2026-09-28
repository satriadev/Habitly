import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Sparkles,
  Droplets, Footprints, Moon, HeartHandshake, Apple, PhoneOff,
  Clock, Zap, Check, ChevronRight, Star,
} from 'lucide-react';
import { getRecommendedHabits } from '../data/habits';
import { useHabit } from '../context/HabitContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';

// ---- Data ----
const goals = [
  { id: 'hydration',  label: 'Lebih Banyak Minum Air',        icon: Droplets,      color: 'text-blue-600 bg-blue-50',   ring: 'ring-blue-300',   border: 'border-blue-200' },
  { id: 'movement',   label: 'Lebih Aktif Bergerak',           icon: Footprints,    color: 'text-emerald-600 bg-emerald-50', ring: 'ring-emerald-300', border: 'border-emerald-200' },
  { id: 'sleep',      label: 'Tidur Lebih Berkualitas',        icon: Moon,          color: 'text-indigo-600 bg-indigo-50', ring: 'ring-indigo-300', border: 'border-indigo-200' },
  { id: 'mental',     label: 'Menjaga Kesehatan Mental',       icon: HeartHandshake, color: 'text-purple-600 bg-purple-50', ring: 'ring-purple-300', border: 'border-purple-200' },
  { id: 'nutrition',  label: 'Pola Makan Lebih Teratur',      icon: Apple,         color: 'text-amber-600 bg-amber-50', ring: 'ring-amber-300', border: 'border-amber-200' },
  { id: 'screen',     label: 'Mengurangi Screen Time',         icon: PhoneOff,      color: 'text-rose-600 bg-rose-50',  ring: 'ring-rose-300', border: 'border-rose-200' },
];

const difficulties = [
  {
    id: 'easy',
    label: 'Ringan',
    sublabel: 'Easy Start',
    desc: 'Kurang dari 2 menit. Sempurna untuk pemula yang baru memulai perjalanan.',
    emoji: '🌱',
    xp: '+ 10 XP/habit',
  },
  {
    id: 'moderate',
    label: 'Sedang',
    sublabel: 'Moderate',
    desc: '5 – 10 menit. Untuk kamu yang sudah siap sedikit lebih konsisten.',
    emoji: '🔥',
    xp: '+ 15 XP/habit',
  },
  {
    id: 'challenge',
    label: 'Tantangan',
    sublabel: 'Challenge',
    desc: '15 menit lebih. Cocok untuk yang siap membuat perubahan nyata.',
    emoji: '⚡',
    xp: '+ 25 XP/habit',
  },
];

// ---- Step Progress Bar ----
function StepBar({ step }) {
  const steps = [
    { num: 1, label: 'Tujuan' },
    { num: 2, label: 'Level' },
    { num: 3, label: 'Pilih Habit' },
  ];
  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((s, i) => (
        <React.Fragment key={s.num}>
          <div className="flex flex-col items-center gap-1">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${
                step >= s.num
                  ? 'bg-primary border-primary text-white shadow-md'
                  : 'bg-white border-gray-200 text-muted'
              }`}
            >
              {step > s.num ? <Check className="w-4 h-4" /> : s.num}
            </div>
            <span className={`text-[11px] font-semibold ${step >= s.num ? 'text-primary' : 'text-muted'}`}>
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`h-0.5 w-12 sm:w-20 mx-1 mt-[-14px] rounded transition-all duration-500 ${
                step > s.num ? 'bg-primary' : 'bg-gray-200'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ---- Step 1: Goal Selection ----
function Step1Goal({ selectedGoal, setSelectedGoal, onNext }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Langkah 1 dari 3</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">
          Apa yang ingin kamu perbaiki?
        </h2>
        <p className="text-sm text-muted">
          Pilih satu pilar kesehatan yang paling relevan dengan situasimu saat ini.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {goals.map((g) => {
          const Icon = g.icon;
          const isSelected = selectedGoal === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedGoal(g.id)}
              aria-pressed={isSelected}
              className={`p-4 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all duration-200 group ${
                isSelected
                  ? `border-primary bg-primary/5 shadow-md ring-2 ring-primary/20`
                  : `border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm`
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${g.color} group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-sm font-bold ${isSelected ? 'text-primary-dark' : 'text-ink'}`}>
                  {g.label}
                </span>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                  isSelected ? 'border-primary bg-primary text-white' : 'border-gray-300 bg-white'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5" />}
              </div>
            </button>
          );
        })}
      </div>

      <Button
        variant="primary"
        size="lg"
        onClick={onNext}
        disabled={!selectedGoal}
        className="w-full gap-2 mt-4"
      >
        <span>Lanjut ke Level</span>
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
}

// ---- Step 2: Difficulty Selection ----
function Step2Difficulty({ selectedDifficulty, setSelectedDifficulty, onNext, onBack }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Langkah 2 dari 3</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">
          Seberapa besar langkah yang ingin kamu mulai?
        </h2>
        <p className="text-sm text-muted">
          Tidak ada jawaban yang salah. Mulai dari yang paling nyaman.
        </p>
      </div>

      <div className="space-y-3">
        {difficulties.map((d) => {
          const isSelected = selectedDifficulty === d.id;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDifficulty(d.id)}
              aria-pressed={isSelected}
              className={`w-full p-5 rounded-2xl border-2 text-left flex items-start justify-between gap-4 transition-all duration-200 ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-md ring-2 ring-primary/20'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{d.emoji}</span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-base font-extrabold ${isSelected ? 'text-primary-dark' : 'text-ink'}`}>
                      {d.label}
                    </span>
                    <span className="text-xs font-semibold text-muted bg-gray-100 px-2 py-0.5 rounded-full">
                      {d.sublabel}
                    </span>
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {d.xp}
                    </span>
                  </div>
                  <p className="text-sm text-muted">{d.desc}</p>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  isSelected ? 'border-primary bg-primary text-white' : 'border-gray-300 bg-white'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5" />}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </Button>
        <Button
          variant="primary"
          size="lg"
          onClick={onNext}
          className="flex-1 gap-2"
        >
          <span>Lihat Rekomendasi</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

// ---- Step 3: Habit Recommendation & Selection ----
function Step3Habits({ goal, difficulty, onBack, onFinish }) {
  const recommended = getRecommendedHabits(goal, difficulty);
  const [selectedIds, setSelectedIds] = useState(recommended.map(h => h.id));

  const goalData = goals.find(g => g.id === goal);
  const GoalIcon = goalData?.icon;
  const diffData = difficulties.find(d => d.id === difficulty);

  const toggleHabit = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const selectedHabits = recommended.filter(h => selectedIds.includes(h.id));

  const categoryColorMap = {
    hydration: 'bg-blue-50 text-blue-700 border-blue-200',
    movement: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    sleep: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    mental: 'bg-purple-50 text-purple-700 border-purple-200',
    nutrition: 'bg-amber-50 text-amber-700 border-amber-200',
    screen: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Langkah 3 dari 3</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">
          Rekomendasi Micro-Habit Untukmu
        </h2>
        <p className="text-sm text-muted">
          Berdasarkan tujuan dan level kesulitan yang kamu pilih. Centang habit yang ingin kamu mulai.
        </p>
      </div>

      {/* Context summary badge */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {goalData && (
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${categoryColorMap[goal] || ''}`}>
            {GoalIcon && <GoalIcon className="w-3.5 h-3.5" />}
            {goalData.label}
          </span>
        )}
        {diffData && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border bg-primary/10 text-primary-dark border-primary/30">
            <span>{diffData.emoji}</span>
            {diffData.label}
          </span>
        )}
      </div>

      {/* Habit Cards */}
      <div className="space-y-3">
        {recommended.map((h) => {
          const isSelected = selectedIds.includes(h.id);
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => toggleHabit(h.id)}
              aria-pressed={isSelected}
              className={`w-full p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${categoryColorMap[h.category] || 'bg-gray-100 text-gray-700'}`}>
                      {h.categoryLabel}
                    </span>
                    <span className="text-xs text-muted font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {h.duration}
                    </span>
                    <span className="text-xs font-bold text-primary">+{h.xp} XP</span>
                  </div>
                  <h4 className={`text-sm font-bold ${isSelected ? 'text-primary-dark' : 'text-ink'}`}>
                    {h.title}
                  </h4>
                  <p className="text-xs text-muted leading-relaxed">{h.benefit}</p>
                </div>
                <div
                  className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isSelected ? 'border-primary bg-primary text-white' : 'border-gray-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected summary */}
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm">
        <span className="text-muted font-medium">
          {selectedIds.length === 0 ? 'Pilih minimal 1 habit' : `${selectedIds.length} habit dipilih`}
        </span>
        <span className="font-bold text-primary">
          +{selectedHabits.reduce((s, h) => s + h.xp, 0)} XP/hari
        </span>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </Button>
        <Button
          variant="primary"
          size="lg"
          onClick={() => onFinish(selectedHabits)}
          disabled={selectedIds.length === 0}
          className="flex-1 gap-2"
        >
          <span>Mulai Journey!</span>
          <Sparkles className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

// ---- Main Onboarding Page ----
export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [selectedGoal, setSelectedGoal] = useState('hydration');
  const [selectedDifficulty, setSelectedDifficulty] = useState('easy');
  const { completeOnboarding, state } = useHabit();
  const navigate = useNavigate();

  // If already done onboarding, redirect
  if (state.user.onboardingDone) {
    navigate('/dashboard', { replace: true });
    return null;
  }

  const goalData = goals.find(g => g.id === selectedGoal);

  const handleFinish = (selectedHabits) => {
    completeOnboarding(
      selectedGoal,
      goalData?.label || selectedGoal,
      selectedDifficulty,
      selectedHabits
    );
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Top nav bar */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 px-4 py-4 sticky top-0 z-10">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => step > 1 ? setStep(s => s - 1) : navigate('/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink transition-colors"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">
              {step > 1 ? 'Langkah Sebelumnya' : 'Kembali ke Beranda'}
            </span>
          </button>

          {/* Habitly Logo & wordmark */}
          <button onClick={() => navigate('/')} className="flex items-center gap-2 focus:outline-none">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
              <img src="/src/assets/Logo.png" alt="Habitly" className="w-6 h-6 object-contain"
                onError={e => { e.target.style.display = 'none'; }}
              />
            </div>
            <span className="font-extrabold text-ink text-base">Habitly</span>
          </button>

          <span className="text-xs text-muted font-medium">Langkah {step}/3</span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-start px-4 py-8 sm:py-12">
        <div className="w-full max-w-xl space-y-8">
          {/* Step progress */}
          <StepBar step={step} />

          {/* Step cards */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100">
            {step === 1 && (
              <Step1Goal
                selectedGoal={selectedGoal}
                setSelectedGoal={setSelectedGoal}
                onNext={() => setStep(2)}
              />
            )}
            {step === 2 && (
              <Step2Difficulty
                selectedDifficulty={selectedDifficulty}
                setSelectedDifficulty={setSelectedDifficulty}
                onNext={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            )}
            {step === 3 && (
              <Step3Habits
                goal={selectedGoal}
                difficulty={selectedDifficulty}
                onBack={() => setStep(2)}
                onFinish={handleFinish}
              />
            )}
          </div>

          {/* Bottom disclaimer */}
          <p className="text-center text-xs text-muted">
            Kamu bisa mengubah preferensi ini kapan saja dari pengaturan profil.
            <br />Habitly &bull; INVENTION 2026
          </p>
        </div>
      </main>
    </div>
  );
}
