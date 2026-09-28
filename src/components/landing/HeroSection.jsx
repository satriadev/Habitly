import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle, ShieldCheck, Heart } from 'lucide-react';
import Button from '../ui/Button';
import InteractiveHeroWidget from './InteractiveHeroWidget';

export default function HeroSection() {
  const navigate = useNavigate();

  const handleScrollToHowItWorks = (e) => {
    e.preventDefault();
    const elem = document.getElementById('how-it-works');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 lg:pt-20 lg:pb-32">
      {/* Background soft decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-12 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-70" />
        <div className="absolute top-48 right-10 w-80 h-80 bg-emerald-300/15 rounded-full blur-3xl opacity-70" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Pill Announcement */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-dark text-xs sm:text-sm font-semibold animate-pulse-subtle">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Invention 2026 &bull; Healthy Habit Journey for Students</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold text-ink tracking-tight leading-[1.15]">
              Bangun kebiasaan sehat,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600">
                mulai dari langkah kecil.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Habitly membantu mahasiswa membangun rutinitas sehat melalui{' '}
              <span className="font-semibold text-ink">micro-habits realistis</span>,{' '}
              <span className="font-semibold text-ink">daily check-in</span>, dan{' '}
              <span className="font-semibold text-ink">smart streak</span> tanpa rasa terbebani
              ketika jadwal kuliah dan deadline tugasmu berubah.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <Button
                size="lg"
                variant="primary"
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto gap-2.5 shadow-lg shadow-primary/20"
              >
                <span>Mulai Perjalanan Saya</span>
                <ArrowRight className="w-5 h-5" />
              </Button>

              <Button
                size="lg"
                variant="secondary"
                onClick={handleScrollToHowItWorks}
                className="w-full sm:w-auto gap-2"
              >
                <span>Lihat Cara Kerja</span>
              </Button>
            </div>

            {/* Sign-in for returning users */}
            <div className="text-center lg:text-left">
              <p className="text-sm text-muted">
                Sudah punya akun?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="font-bold text-primary hover:text-primary-dark underline underline-offset-2 transition-colors"
                >
                  Masuk di sini
                </button>
              </p>
            </div>

            {/* Student-centric Highlights */}
            <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-muted">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                <span>Micro-habits &lt; 10 Menit</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <span>Streak Shield Anti-Reset Kaku</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-primary shrink-0" />
                <span>Bebas Rasa Bersalah</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Widget */}
          <div className="lg:col-span-5 flex justify-center">
            <InteractiveHeroWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
