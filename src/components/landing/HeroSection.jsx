import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  CheckCircle,
  ShieldCheck,
  Heart,
  Droplets,
  Moon,
  Footprints,
  Apple,
  PhoneOff,
  HeartHandshake,
  Flame,
  Sun,
  Trophy,
} from 'lucide-react';
import Button from '../ui/Button';
import InteractiveHeroWidget from './InteractiveHeroWidget';

const heroDecors = [
  { Icon: Droplets,      iconColor: 'text-sky-500',      size: 'w-12 h-12 sm:w-16 sm:h-16', pos: 'top-[30%] -left-2 sm:top-[22%] sm:left-[3%]',      tilt: '-rotate-6',  visibility: 'hidden sm:flex',                duration: '7s',   delay: '0s' },
  { Icon: Moon,          iconColor: 'text-indigo-500',    size: 'w-10 h-10 sm:w-14 sm:h-14', pos: 'top-[5%] -right-2 sm:right-[4%]',              tilt: 'rotate-12', visibility: 'hidden sm:flex',                duration: '8s',   delay: '0.8s' },
  { Icon: Footprints,   iconColor: 'text-emerald-600',   size: 'w-11 h-11 sm:w-16 sm:h-16', pos: 'bottom-[18%] -left-3 sm:bottom-auto sm:top-[45%] sm:left-[7%]', tilt: '-rotate-12', visibility: 'hidden sm:flex',                duration: '7.5s', delay: '1.6s' },
  { Icon: Apple,         iconColor: 'text-amber-500',     size: 'w-10 h-10 md:w-12 md:h-12', pos: 'bottom-[6%] -right-2 sm:right-[5%] sm:bottom-[12%]',         tilt: 'rotate-6',  visibility: 'hidden sm:flex',                duration: '8.5s', delay: '0.4s' },
  { Icon: Sparkles,      iconColor: 'text-primary',       size: 'w-8 h-8 md:w-10 md:h-10',   pos: 'top-[14%] left-[16%]',                        tilt: '-rotate-12', visibility: 'hidden sm:flex',               duration: '9.5s', delay: '3s' },
  { Icon: HeartHandshake, iconColor: 'text-purple-500',   size: 'w-12 h-12',                 pos: 'top-[55%] left-[20%]',                        tilt: '-rotate-6',  visibility: 'hidden md:flex',               duration: '9s',   delay: '2.2s' },
  { Icon: Flame,         iconColor: 'text-orange-500',    size: 'w-9 h-9',                   pos: 'top-[6%] left-[24%]',                         tilt: '-rotate-12', visibility: 'hidden md:flex',               duration: '6s',   delay: '0.2s' },
  { Icon: PhoneOff,      iconColor: 'text-rose-500',      size: 'w-14 h-14',                 pos: 'top-[36%] right-[10%]',                       tilt: 'rotate-12', visibility: 'hidden lg:flex',               duration: '6.5s', delay: '2.6s' },
  { Icon: Sun,           iconColor: 'text-amber-500',     size: 'w-10 h-10',                 pos: 'bottom-[8%] right-[22%]',                     tilt: 'rotate-6',  visibility: 'hidden lg:flex',               duration: '7s',   delay: '1.2s' },
  { Icon: Trophy,        iconColor: 'text-yellow-500',    size: 'w-9 h-9',                   pos: 'bottom-[30%] right-[24%]',                    tilt: '-rotate-6',  visibility: 'hidden lg:flex',               duration: '8s',   delay: '2.8s' },
];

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

      {/* Abstract habit-related floating decorations */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {heroDecors.map((d, i) => {
          const Icon = d.Icon;
          return (
            <div
              key={i}
              style={{ animationDuration: d.duration, animationDelay: d.delay }}
              className={`absolute ${d.pos} ${d.visibility} animate-floaty`}
            >
              <div
                className={`flex items-center justify-center ${d.size} rounded-3xl bg-white/80 border border-gray-100 backdrop-blur-sm shadow-[0_10px_30px_-8px_rgba(23,35,28,0.15)] ${d.tilt}`}
              >
                <Icon className={`${d.iconColor} w-1/2 h-1/2`} strokeWidth={2} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
              Habitly siap membantu membangun rutinitas sehatmu melalui{' '}
              <span className="font-semibold text-ink">micro-habits realistis</span>,{' '}
              <span className="font-semibold text-ink">daily check-in</span>, dan{' '}
              <span className="font-semibold text-ink">smart streak</span>.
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
