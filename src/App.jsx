import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { HabitProvider } from './context/HabitContext';

// Pages
import Landing     from './pages/Landing';
import Login       from './pages/Login';
import SignUp      from './pages/SignUp';
import Onboarding  from './pages/Onboarding';
import Dashboard   from './pages/Dashboard';
import Habits      from './pages/Habits';
import Progress    from './pages/Progress';
import Achievements from './pages/Achievements';
import Library     from './pages/Library';
import Profile     from './pages/Profile';
import Accessibility from './pages/Accessibility';

export default function App() {
  return (
    <AccessibilityProvider>
      <HabitProvider>
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/"            element={<Landing />} />
            <Route path="/login"       element={<Login />} />
            <Route path="/signup"      element={<SignUp />} />
            <Route path="/onboarding"  element={<Onboarding />} />

            {/* App (requires onboarding) */}
            <Route path="/dashboard"   element={<Dashboard />} />
            <Route path="/habits"      element={<Habits />} />
            <Route path="/progress"    element={<Progress />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/library"     element={<Library />} />
            <Route path="/profile"     element={<Profile />} />
            <Route path="/accessibility" element={<Accessibility />} />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </HabitProvider>
    </AccessibilityProvider>
  );
}