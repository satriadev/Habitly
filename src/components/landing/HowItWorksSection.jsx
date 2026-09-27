import React from 'react';
import {
  Compass,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Award,
  ArrowRight,
} from 'lucide-react';
import { journeySteps } from '../../data/landingData';
import Card from '../ui/Card';

const iconMap = {
  Compass,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Award,
};

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary-dark text-xs font-bold tracking-wide uppercase">
            <span>Alur Perjalanan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Bagaimana Habitly Bekerja
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Pendekatan bertahap yang mengubah niat hidup sehat menjadi rutinitas harian yang realistis,
            bahkan di tengah padatnya jadwal kuliahmu.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {journeySteps.map((step) => {
            const Icon = iconMap[step.icon] || Sparkles;
            return (
              <Card
                key={step.step}
                hoverEffect
                className="p-6 sm:p-7 relative overflow-hidden group bg-surface border-gray-100 flex flex-col justify-between"
              >
                {/* Step indicator watermark */}
                <div className="absolute top-3 right-4 text-4xl sm:text-5xl font-black text-gray-100 group-hover:text-primary/10 transition-colors pointer-events-none select-none">
                  {step.step}
                </div>

                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-ink mb-1.5 group-hover:text-primary-dark transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Pelajari langkah ini</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom Callout Banner */}
        <div className="bg-emerald-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold">
              "Saya tidak perlu mengubah semuanya hari ini."
            </h4>
            <p className="text-sm text-emerald-200">
              Cukup mulai dari 1 tindakan kecil. Biarkan konsistensi bertumbuh bersama Habitly.
            </p>
          </div>
          <a
            href="#categories"
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold rounded-xl transition-colors shrink-0 shadow-md"
          >
            Lihat Contoh Micro-Habits
          </a>
        </div>
      </div>
    </section>
  );
}
