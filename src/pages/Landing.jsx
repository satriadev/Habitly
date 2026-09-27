import React, { useEffect } from 'react';
import Navbar from '../components/navigation/Navbar';
import HeroSection from '../components/landing/HeroSection';
import ProblemSection from '../components/landing/ProblemSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import CategoryExplorerSection from '../components/landing/CategoryExplorerSection';
import StreakPhilosophySection from '../components/landing/StreakPhilosophySection';
import AccessibilityShowcase from '../components/landing/AccessibilityShowcase';
import StudentStorySection from '../components/landing/StudentStorySection';
import CtaSection from '../components/landing/CtaSection';
import Footer from '../components/navigation/Footer';

export default function Landing() {
  useEffect(() => {
    document.title = 'Habitly — Healthy Habit Journey for Students | INVENTION 2026';
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink">
      {/* Top sticky accessible Navbar */}
      <Navbar />

      {/* Semantic Main Content */}
      <main id="main-content" className="flex-1">
        {/* 1. Hero Section with Interactive Widget */}
        <HeroSection />

        {/* 2. Problem Statement & Comparison */}
        <ProblemSection />

        {/* 3. How Habitly Works (6-Step Journey) */}
        <HowItWorksSection />

        {/* 4. Habit Category Explorer */}
        <CategoryExplorerSection />

        {/* 5. Streak System & Streak Shield Philosophy */}
        <StreakPhilosophySection />

        {/* 6. Accessibility Showcase (Live Controls) */}
        <AccessibilityShowcase />

        {/* 7. Student Case Study (Raka's Story) */}
        <StudentStorySection />

        {/* 8. Call to Action */}
        <CtaSection />
      </main>

      {/* Accessible Footer */}
      <Footer />
    </div>
  );
}
