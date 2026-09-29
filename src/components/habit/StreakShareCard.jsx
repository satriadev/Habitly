import { forwardRef } from 'react';
import { useHabit } from '../../context/HabitContext';
import { getLevelFromXp } from '../../data/habits';
import {
  Check, CheckCircle2, Circle, Flame, ShieldCheck, Sparkles,
  TrendingUp, Award, Smile, Meh, Frown, X, Star,
  Droplets, Footprints, Moon, HeartHandshake, Apple, PhoneOff,
  Share2,
} from 'lucide-react';
import logo from '../../assets/Logo.png';

const WIDTH = 1080;
const HEIGHT = 1080;

const StreakShareCard = forwardRef(function StreakShareCard(props, ref) {
  const { state, weeklyData, today } = useHabit();
  const { user, streak, xp, completionLog } = state;
  const level = getLevelFromXp(xp);
  const totalCompleted = Object.values(completionLog).flat().length;

  const dateStr = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const stats = [
    { label: 'Streak Terbaik', value: `${streak.longest}h`, tint: 'bg-blue-50 text-blue-700' },
    { label: 'Total XP', value: `${xp}`, tint: 'bg-purple-50 text-purple-700' },
    { label: 'Level', value: `${level.level}`, tint: 'bg-emerald-50 text-emerald-700' },
    { label: 'Streak Shield', value: `${streak.shieldsAvailable}`, tint: 'bg-amber-50 text-amber-700' },
  ];

  return (
    <div
      ref={ref}
      className="relative bg-surface overflow-hidden flex flex-col"
      style={{ width: WIDTH, height: HEIGHT, padding: 72 }}
      aria-hidden="true"
    >
      {/* Decorative tints */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10" />
      <div className="absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-emerald-100/40" />
      <div className="absolute top-1/3 -left-10 w-40 h-40 rounded-full bg-amber-100/40" />

      {/* Header */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-6">
          <img
                src={logo}
                alt="Habitly Logo"
                className="w-32 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
          <div>
            <div className="text-lg text-muted mt-2">Small habits. Better days.</div>
          </div>
        </div>
        <div className="text-right text-base text-muted leading-relaxed">
          {dateStr}<br />
        </div>
      </div>

      {/* Main streak */}
      <div className="relative flex-1 flex flex-col items-center justify-center py-10">
        <div className="mt-6 flex items-end gap-4">
          <Flame className="w-64 h-64 text-amber-500 fill-amber-500" />
          <span className="text-[180px] leading-none font-black text-ink">{streak.current}</span>
          <span className="text-5xl font-extrabold text-primary pb-8">hari</span>
        </div>
        <div className="text-2xl font-bold text-muted mt-4">Streak Konsisten</div>
      </div>

      {/* Stats row */}
      <div className="relative grid grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border border-gray-100 bg-white p-5 text-center shadow-sm">
            <div className={`text-3xl font-black ${s.tint}`}>{s.value}</div>
            <div className="text-base font-bold text-muted mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* 7-day calendar */}
      <div className="relative mt-8">
        <div className="grid grid-cols-7 gap-4">
          {weeklyData.map((d, i) => {
            const isToday = d.date === today;
            return (
              <div key={i} className="flex flex-col items-center gap-3">
                <span className={`text-sm font-bold ${isToday ? 'text-primary' : 'text-muted'}`}>
                  {d.day}
                </span>
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black border-2 ${
                    isToday
                      ? 'border-primary bg-primary text-white'
                      : d.completed > 0
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-600'
                      : 'border-gray-200 bg-gray-50 text-gray-300'
                  }`}
                >
                  {d.completed > 0 ? <Check className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="relative mt-10 pt-8 border-t border-gray-100 flex items-center justify-between">
        <div className="text-lg text-ink">
          <span className="font-extrabold">{user.name}</span>
          <span className="text-muted"> telah menyelesaikan {totalCompleted} kebiasaan sehat <Sparkles className="inline w-5 h-5 text-amber-500 align-text-bottom" /></span>
        </div>
        <div className="text-base font-bold text-primary">
          Mulai Kebiasaanmu Juga →
        </div>
      </div>
    </div>
  );
});

export default StreakShareCard;