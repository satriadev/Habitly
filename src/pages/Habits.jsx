import React, { useEffect } from 'react';
import {
  BookOpen, Plus, Check, CheckCircle2, Circle, Trash2,
  Droplets, Footprints, Moon, HeartHandshake, Apple, PhoneOff, Sparkles,
  Clock, Zap, Sprout,
} from 'lucide-react';
import { useHabit } from '../context/HabitContext';
import AppLayout from '../components/navigation/AppLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const categoryIconMap = {
  hydration: Droplets, movement: Footprints, sleep: Moon,
  mental: HeartHandshake, nutrition: Apple, screen: PhoneOff,
};
const categoryColorMap = {
  hydration: 'text-blue-600 bg-blue-50',
  movement: 'text-emerald-600 bg-emerald-50',
  sleep: 'text-indigo-600 bg-indigo-50',
  mental: 'text-purple-600 bg-purple-50',
  nutrition: 'text-amber-600 bg-amber-50',
  screen: 'text-rose-600 bg-rose-50',
};

export default function HabitsPage() {
  const { state, today, todayCompleted, completeHabit, uncompleteHabit, removeHabit } = useHabit();

  useEffect(() => {
    document.title = 'Habitku — Habitly | INVENTION 2026';
  }, []);

  const activeHabits = state.habits.filter(h => h.active);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-ink">Habitku</h1>
            <p className="text-sm text-muted">Daftar micro-habit aktifmu</p>
          </div>
          <Badge variant="primary" size="md">{activeHabits.length} Aktif</Badge>
        </div>

        {/* Habit List */}
        {activeHabits.length === 0 ? (
          <Card className="p-12 text-center bg-gray-50/70 border-dashed border-2 border-gray-200">
            <div className="flex justify-center mb-3">
              <Sprout className="w-12 h-12 text-emerald-500" />
            </div>
            <h3 className="text-base font-bold text-ink">Belum ada habit aktif</h3>
            <p className="text-sm text-muted mt-2">Mulai dari onboarding untuk mendapatkan rekomendasi micro-habit.</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {activeHabits.map(habit => {
              const Icon = categoryIconMap[habit.category] || Sparkles;
              const iconColor = categoryColorMap[habit.category] || 'text-primary bg-primary/10';
              const isCompleted = todayCompleted.includes(habit.id);
              return (
                <Card key={habit.id} className="p-5 border-gray-200">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      {/* Check */}
                      <button
                        onClick={() => isCompleted ? uncompleteHabit(habit.id) : completeHabit(habit.id)}
                        className={`mt-0.5 w-8 h-8 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all ${
                          isCompleted ? 'bg-primary border-primary text-white' : 'border-gray-300 hover:border-primary hover:text-primary text-gray-300'
                        }`}
                        aria-label={isCompleted ? 'Batalkan centang' : 'Tandai selesai'}
                      >
                        {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <div className={`p-1 rounded-lg ${iconColor}`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-xs text-muted font-medium">{habit.categoryLabel}</span>
                          <span className="text-xs text-muted flex items-center gap-1">
                            <Clock className="w-3 h-3" />{habit.duration}
                          </span>
                          <span className="text-xs font-bold text-primary">+{habit.xp} XP</span>
                        </div>
                        <h3 className={`text-sm font-bold ${isCompleted ? 'line-through text-muted' : 'text-ink'}`}>
                          {habit.title}
                        </h3>
                        <p className="text-xs text-muted mt-1 leading-relaxed line-clamp-2">{habit.benefit}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant={isCompleted ? 'success' : 'muted'} size="sm" icon={isCompleted ? Check : Circle}>
                            {isCompleted ? 'Selesai hari ini' : 'Belum selesai'}
                          </Badge>
                          <Badge variant="default" size="sm">{habit.difficulty}</Badge>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (confirm(`Hapus habit "${habit.title}"?`)) removeHabit(habit.id);
                      }}
                      className="p-2 text-muted hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors shrink-0"
                      aria-label={`Hapus habit ${habit.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
