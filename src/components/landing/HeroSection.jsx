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
        <div className="grid grid-cols-1 gap-12 items-center">
          {/* Kolom tengah */}
          <div className="lg:col-span-12 max-w-3xl mx-auto space-y-6 text-center">
            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold text-ink tracking-tight leading-[1.15]">
              Bangun kebiasaan sehat,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600">
                mulai dari langkah kecil.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              Habitly membantu mahasiswa membangun rutinitas sehat melalui{' '}
              <span className="font-semibold text-ink">micro-habits realistis</span>,{' '}
              <span className="font-semibold text-ink">daily check-in</span>, dan{' '}
              <span className="font-semibold text-ink">smart streak</span> tanpa rasa terbebani
              ketika jadwal kuliah dan deadline tugasmu berubah.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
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
          </div>
        </div>
      </div>
    </section>
  );
}
