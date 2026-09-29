import React, { useEffect, useState } from 'react';
import { User, Edit2, Check, Flame, Sparkles, Star, Target, Trophy } from 'lucide-react';
import { useHabit } from '../context/HabitContext';
import { achievementsDB, getLevelFromXp, levels } from '../data/habits';
import AppLayout from '../components/navigation/AppLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

export default function ProfilePage() {
  const { state, updateUserName } = useHabit();
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(state.user.name);
  const { user, streak, xp, unlockedAchievements, habits, completionLog } = state;

  const currentLevel = getLevelFromXp(xp);
  const nextLevel = levels.find(l => l.level === currentLevel.level + 1);
  const totalCompleted = Object.values(completionLog).flat().length;
  const unlockedAchievementObjects = achievementsDB.filter(a => unlockedAchievements.includes(a.id));

  useEffect(() => {
    document.title = 'Profil — Habitly | INVENTION 2026';
  }, []);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      updateUserName(nameInput.trim());
      setEditing(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Profile Header */}
        <Card className="p-6 bg-gradient-to-br from-primary/5 to-emerald-50 border-primary/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-emerald-400 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              {editing ? (
                <div className="flex items-center gap-2">
                  <input
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSaveName()}
                    className="flex-1 px-3 py-1.5 text-base font-bold bg-white border-2 border-primary rounded-xl text-ink focus:outline-none"
                    autoFocus
                    maxLength={30}
                    aria-label="Edit nama pengguna"
                  />
                  <button onClick={handleSaveName} className="p-2 bg-primary text-white rounded-xl">
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-ink truncate">{user.name}</h1>
                  <button
                    onClick={() => { setEditing(true); setNameInput(user.name); }}
                    className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-white/50 transition-colors"
                    aria-label="Edit nama"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-sm font-bold text-primary-dark">Level {currentLevel.level} — {currentLevel.name}</span>
                </div>
                {user.goalLabel && (
                  <Badge variant="primary" size="sm">Fokus: {user.goalLabel}</Badge>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Streak', value: `${streak.current}h`, icon: Flame, color: 'amber' },
            { label: 'Terbaik', value: `${streak.longest}h`, icon: Target, color: 'blue' },
            { label: 'Total XP', value: xp, icon: Sparkles, color: 'purple' },
            { label: 'Habit Selesai', value: totalCompleted, icon: Trophy, color: 'emerald' },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <Card key={i} className="p-4 text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Icon className="w-4 h-4 text-muted" />
                  <span className="text-xl font-extrabold text-ink">{s.value}</span>
                </div>
                <p className="text-xs text-muted font-medium">{s.label}</p>
              </Card>
            );
          })}
        </div>

        {/* Goal & Difficulty */}
        <Card className="p-5">
          <h2 className="text-sm font-extrabold text-ink mb-3">Preferensi Saat Ini</h2>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted">Tujuan Utama</span>
              <span className="font-bold text-ink">{user.goalLabel || '—'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Tingkat Kesulitan</span>
              <span className="font-bold text-ink capitalize">{user.difficulty || '—'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Habit Aktif</span>
              <span className="font-bold text-ink">{habits.filter(h => h.active).length}</span>
            </div>
          </div>
        </Card>

        {/* Achievements */}
        <Card className="p-5">
          <h2 className="text-sm font-extrabold text-ink mb-4">Badge Diraih ({unlockedAchievements.length})</h2>
          {unlockedAchievementObjects.length === 0 ? (
            <p className="text-sm text-muted">Belum ada badge. Selesaikan habit untuk mendapatkan badge!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {unlockedAchievementObjects.map(ach => (
                <div
                  key={ach.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10 border border-primary/20 text-xs font-bold text-primary-dark"
                  title={ach.description}
                >
                  <span className="flex items-center">
                    <ach.icon className="w-4 h-4" />
                  </span>
                  <span>{ach.title}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </AppLayout>
  );
}
