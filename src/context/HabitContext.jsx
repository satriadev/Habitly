import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { achievementsDB, getLevelFromXp } from '../data/habits';

const HabitContext = createContext();

const STORAGE_KEY = 'habitly_data_v1';

function getToday() {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

function getDefaultState() {
  return {
    user: {
      name: 'Teman',
      goal: null,          // goal id e.g. 'hydration'
      goalLabel: null,
      difficulty: 'easy',
      onboardingDone: false,
    },
    habits: [],            // active habits
    completionLog: {},     // { 'YYYY-MM-DD': ['habitId1', 'habitId2', ...] }
    streak: {
      current: 0,
      longest: 0,
      lastActiveDate: null,
      shieldsAvailable: 2,
      shieldUsed: false,
    },
    xp: 0,
    comebackCount: 0,
    challengesCompleted: 0,
    unlockedAchievements: [],
    activeChallenge: null, // { challengeId, startDate, progress }
  };
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...getDefaultState(), ...parsed };
    }
  } catch (e) {
    // ignore
  }
  return getDefaultState();
}

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // ignore
  }
}

// Fill the past `days` consecutive days (ending yesterday) with the given habit ids,
// so the demo streak has a real activity history and today stays open to complete.
function backfillLog(prevLog, habitIds, days) {
  if (!habitIds.length) return prevLog;
  const log = { ...prevLog };
  const now = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() - (i + 1));
    const ds = d.toISOString().split('T')[0];
    log[ds] = habitIds;
  }
  return log;
}

export function HabitProvider({ children }) {
  const [state, setState] = useState(() => loadFromStorage());
  const [toast, setToast] = useState(null); // { type, message }

  // Persist on every state change
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  // ---- Toast helper ----
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // ---- Set streak (demo: 99 days) ----
  const setStreak = useCallback((days) => {
    setState(prev => {
      const habitIds = prev.habits.filter(h => h.active).map(h => h.id);
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      return {
        ...prev,
        completionLog: backfillLog(prev.completionLog, habitIds, days),
        streak: {
          ...prev.streak,
          current: days,
          longest: Math.max(prev.streak.longest, days),
          lastActiveDate: yesterdayStr,
        },
        unlockedAchievements: [
          ...new Set([...prev.unlockedAchievements, ...achievementsDB.map(a => a.id)]),
        ],
      };
    });
  }, []);

  // ---- Onboarding complete ----
  const completeOnboarding = useCallback((goal, goalLabel, difficulty, selectedHabits) => {
    setState(prev => {
      const newHabits = selectedHabits.map(h => ({
        ...h,
        addedAt: getToday(),
        completedStreak: 0,
        active: true,
      }));
      const days = 99;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      const habitIds = newHabits.map(h => h.id);
      return {
        ...prev,
        user: {
          ...prev.user,
          goal,
          goalLabel,
          difficulty,
          onboardingDone: true,
        },
        habits: newHabits,
        completionLog: backfillLog(prev.completionLog, habitIds, days),
        xp: 0,
        streak: {
          ...prev.streak,
          current: days,
          longest: Math.max(prev.streak.longest, days),
          lastActiveDate: yesterdayStr,
        },
        unlockedAchievements: [
          ...new Set([...prev.unlockedAchievements, ...achievementsDB.map(a => a.id)]),
        ],
      };
    });
  }, []);

  // ---- Check-in (complete a habit for today) ----
  const completeHabit = useCallback((habitId) => {
    const today = getToday();

    setState(prev => {
      const todayLog = prev.completionLog[today] || [];
      if (todayLog.includes(habitId)) return prev; // already done

      const newLog = { ...prev.completionLog, [today]: [...todayLog, habitId] };
      const habit = prev.habits.find(h => h.id === habitId);
      const xpGain = habit?.xp || 10;
      const newXp = prev.xp + xpGain;

      // Streak calculation
      const lastDate = prev.streak.lastActiveDate;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      let newStreak = { ...prev.streak };
      if (lastDate === today) {
        // already counted today
      } else if (lastDate === yesterdayStr) {
        newStreak.current += 1;
        newStreak.lastActiveDate = today;
        if (newStreak.current > newStreak.longest) newStreak.longest = newStreak.current;
      } else if (lastDate === null) {
        newStreak.current = 1;
        newStreak.lastActiveDate = today;
        newStreak.longest = Math.max(1, newStreak.longest);
      } else {
        // missed day(s) — check shield
        if (newStreak.shieldsAvailable > 0 && !newStreak.shieldUsed) {
          newStreak.shieldsAvailable -= 1;
          newStreak.shieldUsed = true;
          newStreak.lastActiveDate = today;
        } else {
          newStreak.current = 1;
          newStreak.lastActiveDate = today;
          newStreak.shieldUsed = false;
        }
      }

      // Achievement check
      const stats = {
        currentStreak: newStreak.current,
        totalCompleted: Object.values(newLog).flat().length,
        comebackCount: prev.comebackCount,
        challengesCompleted: prev.challengesCompleted,
      };
      const newlyUnlocked = achievementsDB.filter(
        a => !prev.unlockedAchievements.includes(a.id) && a.condition(stats)
      );
      const bonusXp = newlyUnlocked.reduce((sum, a) => sum + a.xpReward, 0);

      return {
        ...prev,
        completionLog: newLog,
        xp: newXp + bonusXp,
        streak: newStreak,
        unlockedAchievements: [...prev.unlockedAchievements, ...newlyUnlocked.map(a => a.id)],
      };
    });
  }, []);

  // ---- Uncheck a habit (undo) ----
  const uncompleteHabit = useCallback((habitId) => {
    const today = getToday();
    setState(prev => {
      const todayLog = prev.completionLog[today] || [];
      const newLog = { ...prev.completionLog, [today]: todayLog.filter(id => id !== habitId) };
      const habit = prev.habits.find(h => h.id === habitId);
      const xpLoss = habit?.xp || 10;
      return {
        ...prev,
        completionLog: newLog,
        xp: Math.max(0, prev.xp - xpLoss),
      };
    });
  }, []);

  // ---- Add habit ----
  const addHabit = useCallback((habit) => {
    setState(prev => {
      if (prev.habits.find(h => h.id === habit.id)) return prev;
      return {
        ...prev,
        habits: [...prev.habits, { ...habit, addedAt: getToday(), completedStreak: 0, active: true }],
      };
    });
  }, []);

  // ---- Remove habit ----
  const removeHabit = useCallback((habitId) => {
    setState(prev => ({
      ...prev,
      habits: prev.habits.filter(h => h.id !== habitId),
    }));
  }, []);

  // ---- Update user name ----
  const updateUserName = useCallback((name) => {
    setState(prev => ({ ...prev, user: { ...prev.user, name } }));
  }, []);

  // ---- Reset ----
  const resetAll = useCallback(() => {
    const fresh = getDefaultState();
    setState(fresh);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // ---- Join a challenge ----
  const joinChallenge = useCallback((challenge) => {
    setState(prev => ({
      ...prev,
      activeChallenge: {
        challengeId: challenge.id,
        startDate: getToday(),
        progress: 0,
        duration: challenge.duration,
        title: challenge.title,
      },
    }));
  }, []);

  // ---- Computed helpers ----
  const today = getToday();
  const todayCompleted = state.completionLog[today] || [];
  const totalHabits = state.habits.filter(h => h.active).length;
  const completedToday = todayCompleted.length;
  const level = getLevelFromXp(state.xp);
  const nextLevel = getLevelFromXp(state.xp + 1);

  // Weekly data for progress chart
  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const completed = (state.completionLog[dateStr] || []).length;
    return {
      day: dayNames[d.getDay()],
      date: dateStr,
      completed,
      total: totalHabits,
      pct: totalHabits > 0 ? Math.round((completed / totalHabits) * 100) : 0,
    };
  });

  return (
    <HabitContext.Provider
      value={{
        // State
        state,
        today,
        todayCompleted,
        totalHabits,
        completedToday,
        level,
        weeklyData,
        toast,
        // Actions
        completeOnboarding,
        setStreak,
        completeHabit,
        uncompleteHabit,
        addHabit,
        removeHabit,
        updateUserName,
        resetAll,
        joinChallenge,
        showToast,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabit() {
  const ctx = useContext(HabitContext);
  if (!ctx) throw new Error('useHabit must be used inside HabitProvider');
  return ctx;
}
