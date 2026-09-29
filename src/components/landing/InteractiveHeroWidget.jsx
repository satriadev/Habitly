import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Flame,
  ShieldCheck,
  Sparkles,
  Droplets,
  RotateCcw,
  Smile,
  Meh,
  Frown,
  Award,
  MoveDown,
} from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function InteractiveHeroWidget() {
  const [completed, setCompleted] = useState(false);
  const [streak, setStreak] = useState(7);
  const [shieldActive, setShieldActive] = useState(true);
  const [selectedMood, setSelectedMood] = useState(null);
  const [xp, setXp] = useState(320);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleToggleHabit = () => {
    if (!completed) {
      setCompleted(true);
      setStreak(8);
      setXp(prev => prev + 10);
      setShowCelebration(true);
    } else {
      setCompleted(false);
      setStreak(7);
      setXp(prev => Math.max(320, prev - 10));
      setSelectedMood(null);
      setShowCelebration(false);
    }
  };

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
  };

  const toggleShieldDemo = () => {
    setShieldActive(prev => !prev);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Background ambient glow */}
      <div className="absolute -top-6 -left-6 w-56 h-56 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-6 -right-6 w-56 h-56 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main Interactive Card */}
      <div className="relative bg-surface rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-xl glow-card backdrop-blur-sm">
        {/* Top Status Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
              <Flame className="w-5 h-5 fill-amber-500 animate-pulse-subtle" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold text-ink tracking-tight">
                  {streak} Hari
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                  Streak Aktif
                </span>
              </div>
              <span className="text-xs text-muted">Konsistensi Raka</span>
            </div>
          </div>

          {/* Streak Shield Indicator */}
          <button
            onClick={toggleShieldDemo}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
              shieldActive
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm'
                : 'bg-gray-100 border-gray-200 text-gray-400'
            }`}
            title="Klik untuk simulasi status Streak Shield"
            aria-label="Toggle simulasi streak shield"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Shield: {shieldActive ? 'Aktif (1/2)' : 'Siap'}</span>
          </button>
        </div>

        {/* Progress bar preview */}
        <div className="mt-4 mb-5">
          <div className="flex justify-between items-center text-xs mb-1.5">
            <span className="text-muted font-medium">Progress Hari Ini</span>
            <span className="font-bold text-primary">
              {completed ? '100% (Selesai)' : '66% (2 dari 3)'}
            </span>
          </div>
          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500 rounded-full"
              style={{ width: completed ? '100%' : '66%' }}
            />
          </div>
        </div>

        {/* Micro-habit card item (Interactive Check-in) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted inline-flex items-center gap-1">
              Coba Klik Micro-Habit Ini
              <MoveDown className="w-3.5 h-3.5 text-primary animate-bounce" />
            </span>
            <span className="text-xs text-primary font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>+10 XP</span>
            </span>
          </div>

          <div
            onClick={handleToggleHabit}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleToggleHabit()}
            className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
              completed
                ? 'bg-primary/5 border-primary/40 shadow-sm'
                : 'bg-white border-gray-200 hover:border-primary/40 hover:shadow-sm'
            }`}
            aria-label="Minum 1 gelas air setelah bangun tidur. Klik untuk tandai selesai."
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                className={`w-7 h-7 rounded-xl flex items-center justify-center transition-colors ${
                  completed
                    ? 'bg-primary text-white'
                    : 'border-2 border-gray-300 text-transparent hover:border-primary'
                }`}
                aria-hidden="true"
              >
                <CheckCircle2 className="w-5 h-5" />
              </button>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <Badge variant="primary" size="sm" icon={Droplets}>
                    Hidrasi
                  </Badge>
                  <span className="text-[11px] text-muted">&bull; &lt; 1 menit</span>
                </div>
                <h4
                  className={`text-sm font-semibold transition-all ${
                    completed ? 'line-through text-muted' : 'text-ink'
                  }`}
                >
                  Minum 1 gelas air setelah bangun tidur
                </h4>
              </div>
            </div>

            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-lg shrink-0 transition-colors inline-flex items-center gap-1 ${
                completed
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-ink/70 group-hover:bg-primary/10'
              }`}
            >
              {completed ? (<><Check className="w-3.5 h-3.5" /> Selesai</>) : 'Centang'}
            </span>
          </div>

          {/* Micro-Reflection feedback shown upon completion */}
          {completed && (
            <div className="p-3.5 bg-emerald-50/70 border border-emerald-100 rounded-2xl animate-in fade-in duration-300">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-900">
                  Feedback
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 bg-white px-2 py-0.5 rounded-full border border-emerald-200">
                  Total XP: {xp}
                </span>
              </div>
              <div className="flex gap-2">
                {[
                  { id: 'easy', label: 'Mudah', emoji: Smile, color: 'text-emerald-700 hover:bg-emerald-100' },
                  { id: 'okay', label: 'Lumayan', emoji: Meh, color: 'text-amber-700 hover:bg-amber-100' },
                  { id: 'hard', label: 'Sulit', emoji: Frown, color: 'text-rose-700 hover:bg-rose-100' },
                ].map((item) => {
                  const Icon = item.emoji;
                  const isSelected = selectedMood === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleMoodSelect(item.id)}
                      className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-medium border flex items-center justify-center gap-1.5 transition-all ${
                        isSelected
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : `bg-white border-emerald-200 ${item.color}`
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Demo context banner */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-muted">
          <span className="flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-primary" />
            Level 3 • Consistent
          </span>
        </div>
      </div>
    </div>
  );
}
