import React, { useEffect } from 'react';
import { Check, Lock, Trophy } from 'lucide-react';
import { useHabit } from '../context/HabitContext';
import { achievementsDB } from '../data/habits';
import AppLayout from '../components/navigation/AppLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

export default function Achievements() {
  const { state } = useHabit();
  const { unlockedAchievements, streak, xp } = state;
  const totalCompleted = Object.values(state.completionLog).flat().length;

  useEffect(() => {
    document.title = 'Pencapaian — Habitly | INVENTION 2026';
  }, []);

  const stats = {
    currentStreak: streak.current,
    totalCompleted,
    comebackCount: state.comebackCount,
    challengesCompleted: state.challengesCompleted,
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">Pencapaian</h1>
          <p className="text-sm text-muted">
            {unlockedAchievements.length}/{achievementsDB.length} badge terbuka
          </p>
        </div>

        {/* Progress summary */}
        <Card className="p-4 bg-gradient-to-br from-primary/5 to-emerald-50 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-black text-primary">{unlockedAchievements.length}</div>
              <div className="text-xs font-bold text-primary-dark">Badge Diraih</div>
            </div>
            <Trophy className="w-10 h-10 text-primary" />
          </div>
          <div className="mt-3 w-full h-2 bg-primary/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{ width: `${Math.round((unlockedAchievements.length / achievementsDB.length) * 100)}%` }}
            />
          </div>
        </Card>

        {/* Achievement grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {achievementsDB.map(ach => {
            const isUnlocked = unlockedAchievements.includes(ach.id);
            return (
              <Card
                key={ach.id}
                className={`p-5 flex items-start gap-4 transition-all ${
                  isUnlocked
                    ? 'border-primary/30 bg-primary/5 shadow-sm'
                    : 'border-gray-100 bg-gray-50/50 opacity-60'
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    isUnlocked ? 'bg-primary/10' : 'bg-gray-100 grayscale'
                  }`}
                >
                  <ach.icon className={`w-7 h-7 ${isUnlocked ? 'text-primary-dark' : 'text-gray-400'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className={`text-sm font-bold ${isUnlocked ? 'text-primary-dark' : 'text-muted'}`}>
                      {ach.title}
                    </h3>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      isUnlocked ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'
                    }`}>
                      +{ach.xpReward} XP
                    </span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed">{ach.description}</p>
                  {isUnlocked && (
                    <div className="mt-2">
                      <Badge variant="success" size="sm" icon={Check}>Terbuka</Badge>
                    </div>
                  )}
                  {!isUnlocked && (
                    <div className="mt-2">
                      <span className="text-[10px] text-muted inline-flex items-center gap-1">
                        <Lock className="w-3 h-3" /> Belum terbuka
                      </span>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
