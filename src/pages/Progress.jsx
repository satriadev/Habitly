import { useEffect, useMemo, useState } from 'react';
import { TrendingUp, Flame, Target, Calendar, Share2, Check, Circle, Activity } from 'lucide-react';
import { useHabit } from '../context/HabitContext';
import { getLevelFromXp, levels } from '../data/habits';
import AppLayout from '../components/navigation/AppLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ShareStreakModal from '../components/habit/ShareStreakModal';
import WeeklyProgressChart from '../components/habit/WeeklyProgressChart';
import ConsistencyTrendChart from '../components/habit/ConsistencyTrendChart';

export default function Progress() {
  const { state, weeklyData, today, totalHabits } = useHabit();
  const { streak, xp, completionLog } = state;
  const [shareOpen, setShareOpen] = useState(false);

  const currentLevel = getLevelFromXp(xp);
  const nextLevel = levels.find(l => l.level === currentLevel.level + 1);
  const levelPct = nextLevel
    ? Math.round(((xp - currentLevel.minXp) / (nextLevel.minXp - currentLevel.minXp)) * 100)
    : 100;

  const totalCompleted = Object.values(completionLog).flat().length;

  const completionRate = weeklyData.length > 0
    ? Math.round(weeklyData.reduce((s, d) => s + d.pct, 0) / weeklyData.length)
    : 0;

  const trendData = useMemo(() => {
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    return Array.from({ length: 14 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (13 - i));
      const dateStr = d.toISOString().split('T')[0];
      const completed = (completionLog[dateStr] || []).length;
      const pct = totalHabits > 0 ? Math.min(100, Math.round((completed / totalHabits) * 100)) : 0;
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      return {
        date: dateStr,
        shortDate: `${dd}/${mm}`,
        label: `${dayNames[d.getDay()]}, ${dd}/${mm}`,
        completed,
        total: totalHabits,
        pct,
      };
    });
  }, [completionLog, totalHabits]);

  useEffect(() => {
    document.title = 'Progress — Habitly | INVENTION 2026';
  }, []);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">Progress</h1>
          <p className="text-sm text-muted">Perkembanganmu selama ini</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Streak Saat Ini', value: `${streak.current}h`, icon: Flame, color: 'amber', fill: true },
            { label: 'Streak Terbaik', value: `${streak.longest}h`, icon: Target, color: 'blue' },
            { label: 'Selesai 7 Hari', value: `${completionRate}%`, icon: TrendingUp, color: 'primary' },
            { label: 'Total Habit', value: totalCompleted, icon: Calendar, color: 'purple' },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <Card key={i} className="p-4 text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Icon className={`w-5 h-5 text-${s.color === 'primary' ? 'primary' : s.color + '-500'} ${s.fill ? 'fill-amber-500' : ''}`} />
                  <span className={`text-2xl font-black text-${s.color === 'primary' ? 'primary-dark' : s.color + '-600'}`}>{s.value}</span>
                </div>
                <p className="text-xs font-bold text-muted">{s.label}</p>
              </Card>
            );
          })}
        </div>

        {/* Share streak */}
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

        {/* Level progress */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-extrabold text-ink">Level Progress</h2>
              <p className="text-xs text-muted">Level {currentLevel.level}: {currentLevel.name}</p>
            </div>
            <span className="text-xl font-black text-primary">{xp} XP</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-emerald-400 rounded-full transition-all duration-700"
              style={{ width: `${Math.min(levelPct, 100)}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted">
            <span>Level {currentLevel.level}</span>
            <span>{nextLevel ? `${nextLevel.minXp} XP untuk Level ${nextLevel.level}` : 'Level Maksimum!'}</span>
          </div>
        </Card>

        {/* Weekly bar chart (Recharts) */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-extrabold text-ink">Minggu Ini</h2>
              <p className="text-xs text-muted">Jumlah habit selesai per hari (7 hari terakhir)</p>
            </div>
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          <WeeklyProgressChart data={weeklyData} today={today} height={200} />
          <div className="flex items-center gap-4 mt-2 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-primary inline-block" />
              Hari Ini
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#9FD8BA] inline-block" />
              Hari Lain
            </span>
          </div>
        </Card>

        {/* 14-day consistency trend (Recharts) */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-extrabold text-ink">Tren Konsistensi 14 Hari</h2>
              <p className="text-xs text-muted">Persentase penyelesaian harian</p>
            </div>
            <Activity className="w-4 h-4 text-primary" />
          </div>
          <ConsistencyTrendChart data={trendData} height={200} />
        </Card>

        {/* Streak calendar preview */}
        <Card className="p-5">
          <h2 className="text-sm font-extrabold text-ink mb-4">Kalender Aktivitas (7 Hari Terakhir)</h2>
          <div className="flex items-center gap-2 flex-wrap">
            {weeklyData.map((d, i) => {
              const isToday = d.date === today;
              const completed = d.completed;
              return (
                <div
                  key={i}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold border-2 ${
                    isToday
                      ? 'border-primary bg-primary text-white'
                      : completed > 0
                      ? 'border-primary/30 bg-primary/10 text-primary-dark'
                      : 'border-gray-200 bg-gray-50 text-muted'
                  }`}
                  title={`${d.day}: ${completed} habit`}
                >
                  {completed > 0 ? <Check className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-4 mt-4 text-xs">
            <span className="flex items-center gap-1.5 text-muted"><span className="w-3 h-3 rounded-full bg-primary inline-block" />Selesai</span>
            <span className="flex items-center gap-1.5 text-muted"><span className="w-3 h-3 rounded-full bg-gray-200 inline-block" />Terlewat</span>
          </div>
        </Card>

        {/* Share modal */}
        <ShareStreakModal open={shareOpen} onClose={() => setShareOpen(false)} />
      </div>
    </AppLayout>
  );
}
