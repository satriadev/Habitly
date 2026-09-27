import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Droplets,
  Footprints,
  Moon,
  HeartHandshake,
  Apple,
  PhoneOff,
  Clock,
  Zap,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { habitCategories } from '../../data/landingData';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const iconMap = {
  Droplets,
  Footprints,
  Moon,
  HeartHandshake,
  Apple,
  PhoneOff,
};

export default function CategoryExplorerSection() {
  const [activeCategory, setActiveCategory] = useState(habitCategories[0].id);
  const navigate = useNavigate();

  const selectedCategoryData =
    habitCategories.find((cat) => cat.id === activeCategory) || habitCategories[0];

  return (
    <section id="categories" className="py-16 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold tracking-wide uppercase">
            <span>Katalog Micro-Habits</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Pilih Fokus Sehatmu Hari Ini
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Eksplorasi 6 pilar kebiasaan sehat yang dirancang khusus ramah rutinitas mahasiswa.
            Semua micro-habit dapat diselesaikan dalam waktu kurang dari 10 menit.
          </p>
        </div>

        {/* Category Tab Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {habitCategories.map((category) => {
            const Icon = iconMap[category.icon] || Droplets;
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/20 scale-105'
                    : 'bg-surface text-ink border-gray-200 hover:bg-gray-50'
                }`}
                aria-pressed={isActive}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-primary'}`} />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Details & Micro-Habit Cards */}
        <div className="space-y-6">
          <div className="p-4 sm:p-6 bg-bg rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-ink flex items-center gap-2">
                <span>Fokus: {selectedCategoryData.name}</span>
              </h3>
              <p className="text-sm text-muted mt-1">
                {selectedCategoryData.description}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/onboarding')}
              className="shrink-0 gap-1.5"
            >
              <span>Pilih Pilar Ini</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {selectedCategoryData.habits.map((habit) => (
              <Card
                key={habit.id}
                hoverEffect
                className="p-6 bg-surface border-gray-200/80 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold bg-gray-100 text-gray-700">
                      {habit.tag}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted font-medium">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span>{habit.duration}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-ink mb-2 leading-snug">
                      {habit.title}
                    </h4>
                    <p className="text-xs text-muted leading-relaxed">
                      {habit.benefit}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-gray-100 flex items-center justify-between">
                  <Badge variant="success" size="sm">
                    Tingkat: {habit.difficulty}
                  </Badge>
                  <button
                    onClick={() => navigate('/onboarding')}
                    className="text-xs font-bold text-primary hover:text-primary-dark inline-flex items-center gap-1 group"
                  >
                    <span>Mulai Habit</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
