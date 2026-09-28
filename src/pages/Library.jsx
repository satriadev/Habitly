import React, { useEffect, useState } from 'react';
import {
  Droplets, Footprints, Moon, HeartHandshake, Apple, PhoneOff,
  Clock, Plus, CheckCircle,
} from 'lucide-react';
import { habitCategories } from '../data/landingData';
import { useHabit } from '../context/HabitContext';
import AppLayout from '../components/navigation/AppLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const iconMap = {
  Droplets, Footprints, Moon, HeartHandshake, Apple, PhoneOff,
};

const categoryColorMap = {
  hydration: 'text-blue-600 bg-blue-50 border-blue-200',
  movement: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  sleep: 'text-indigo-600 bg-indigo-50 border-indigo-200',
  mental: 'text-purple-600 bg-purple-50 border-purple-200',
  nutrition: 'text-amber-600 bg-amber-50 border-amber-200',
  screen: 'text-rose-600 bg-rose-50 border-rose-200',
};

export default function Library() {
  const [activeCategory, setActiveCategory] = useState('hydration');
  const { state, addHabit } = useHabit();

  useEffect(() => {
    document.title = 'Perpustakaan Habit — Habitly | INVENTION 2026';
  }, []);

  const selected = habitCategories.find(c => c.id === activeCategory);
  const existingIds = state.habits.map(h => h.id);

  const handleAdd = (habit) => {
    addHabit({
      id: habit.id,
      title: habit.title,
      category: activeCategory,
      categoryLabel: selected.name,
      duration: habit.duration,
      difficulty: habit.difficulty,
      benefit: habit.benefit,
      xp: 10,
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">Perpustakaan Habit</h1>
          <p className="text-sm text-muted">Jelajahi dan tambahkan micro-habit baru</p>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {habitCategories.map(cat => {
            const Icon = iconMap[cat.icon];
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  isActive ? 'bg-primary text-white border-primary shadow-sm' : 'bg-white text-ink border-gray-200 hover:bg-gray-50'
                }`}
              >
                {Icon && <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-primary'}`} />}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Category description */}
        {selected && (
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-sm text-muted">
            <strong className="text-ink">{selected.name}:</strong> {selected.description}
          </div>
        )}

        {/* Habits from category */}
        <div className="space-y-3">
          {selected?.habits.map(habit => {
            const alreadyAdded = existingIds.includes(habit.id);
            return (
              <Card key={habit.id} className="p-5 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${categoryColorMap[activeCategory] || 'bg-gray-100 text-gray-700'}`}>
                      {habit.tag}
                    </span>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Clock className="w-3 h-3" />{habit.duration}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-ink">{habit.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{habit.benefit}</p>
                  <Badge variant={habit.difficulty === 'Mudah' || habit.difficulty === 'Sangat Mudah' ? 'success' : 'warning'} size="sm">
                    {habit.difficulty}
                  </Badge>
                </div>
                <button
                  onClick={() => !alreadyAdded && handleAdd(habit)}
                  disabled={alreadyAdded}
                  className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                    alreadyAdded
                      ? 'bg-primary/10 text-primary border-primary/30'
                      : 'bg-white text-ink border-gray-200 hover:bg-primary hover:text-white hover:border-primary'
                  }`}
                >
                  {alreadyAdded ? <><CheckCircle className="w-3.5 h-3.5" /> Ditambahkan</> : <><Plus className="w-3.5 h-3.5" /> Tambah</>}
                </button>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
