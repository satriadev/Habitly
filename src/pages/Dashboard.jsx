import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabit } from '../context/HabitContext';
import AppLayout from '../components/navigation/AppLayout';
import DashboardContent from '../components/habit/DashboardContent';

export default function Dashboard() {
  const { state } = useHabit();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Dashboard — Habitly | INVENTION 2026';
  }, []);

  // Guard: redirect to onboarding if not set up
  useEffect(() => {
    if (!state.user.onboardingDone) {
      navigate('/onboarding', { replace: true });
    }
  }, [state.user.onboardingDone, navigate]);

  if (!state.user.onboardingDone) return null;

  return (
    <AppLayout>
      <DashboardContent />
    </AppLayout>
  );
}
