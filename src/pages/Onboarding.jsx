import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Footprints,
  Moon,
  HeartHandshake,
  Apple,
  PhoneOff,
  Sparkles,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const goals = [
  { id: 'hydration', label: 'Lebih Banyak Minum Air', icon: Droplets, color: 'text-blue-500 bg-blue-50' },
  { id: 'movement', label: 'Lebih Aktif Bergerak', icon: Footprints, color: 'text-emerald-500 bg-emerald-50' },
  { id: 'sleep', label: 'Tidur Lebih Teratur', icon: Moon, color: 'text-indigo-500 bg-indigo-50' },
  { id: 'mental', label: 'Menjaga Kesehatan Mental', icon: HeartHandshake, color: 'text-purple-500 bg-purple-50' },
  { id: 'nutrition', label: 'Pola Makan Lebih Teratur', icon: Apple, color: 'text-amber-500 bg-amber-50' },
  { id: 'screen', label: 'Mengurangi Screen Time', icon: PhoneOff, color: 'text-rose-500 bg-rose-50' },
];

export default function Onboarding() {
  const [selectedGoal, setSelectedGoal] = useState('hydration');
  const [difficulty, setDifficulty] = useState('easy');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Bar */}
      <header className="max-w-4xl mx-auto w-full flex items-center justify-between py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>
        <span className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">
          Langkah 1 dari 3 &bull; Onboarding
        </span>
      </header>

      {/* Main Form Content */}
      <main className="max-w-2xl mx-auto w-full bg-surface rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl my-6 space-y-8">
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Healthy Habit Setup</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">
            Apa tujuan utama yang ingin kamu capai?
          </h1>
          <p className="text-sm text-muted">
            Pilih satu pilar kesehatan yang paling ingin kamu perbaiki minggu ini.
          </p>
        </div>

        {/* Goal Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {goals.map((g) => {
            const Icon = g.icon;
            const isSelected = selectedGoal === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGoal(g.id)}
                className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'border-primary bg-primary/5 shadow-sm ring-2 ring-primary/20'
                    : 'border-gray-200 bg-surface hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${g.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-ink">{g.label}</span>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    isSelected ? 'border-primary bg-primary text-white' : 'border-gray-300'
                  }`}
                >
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Difficulty Selection */}
        <div className="space-y-3 pt-4 border-t border-gray-100">
          <label className="text-sm font-bold text-ink block">
            Seberapa besar perubahan yang ingin kamu mulai?
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'easy', label: 'Ringan (Easy)', desc: '< 2 menit' },
              { id: 'moderate', label: 'Sedang (Moderate)', desc: '5-10 menit' },
              { id: 'challenge', label: 'Tantangan (Challenge)', desc: '15 menit' },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDifficulty(d.id)}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  difficulty === d.id
                    ? 'border-primary bg-primary/10 text-primary-dark font-bold'
                    : 'border-gray-200 bg-surface text-ink hover:bg-gray-50'
                }`}
              >
                <div className="text-xs font-bold">{d.label}</div>
                <div className="text-[10px] text-muted mt-0.5">{d.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-xs text-muted"
          >
            Batal
          </Button>

          <Button
            variant="primary"
            size="lg"
            onClick={() => alert('Onboarding tersimpan! Langkah selanjutnya akan masuk ke Habit Recommendation & Dashboard.')}
            className="gap-2"
          >
            <span>Lanjut: Dapatkan Rekomendasi</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </main>

      {/* Footer text */}
      <footer className="max-w-2xl mx-auto w-full text-center text-xs text-muted py-4">
        Habitly &bull; INVENTION 2026 Web Design Competition
      </footer>
    </div>
  );
}
