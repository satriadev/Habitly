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
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
