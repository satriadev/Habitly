import React from 'react';
import {
  AlertCircle,
  CheckCircle,
  XCircle,
  TrendingDown,
  Sparkles,
  RefreshCw,
  Users,
} from 'lucide-react';
import { comparisonPoints, studentPainPoints } from '../../data/landingData';
import Card from '../ui/Card';

export default function ProblemSection() {
  return (
    <section id="problem" className="py-16 md:py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Tahu itu sehat, belum tentu mudah dilakukan.
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Mahasiswa tahu bahwa tidur cukup, minum air, dan berolahraga itu penting. Namun dengan
            jadwal kuliah yang berubah-ubah, tugas kelompok, dan kegiatan organisasi, target kesehatan
            yang muluk-muluk sering kali justru berakhir dengan kegagalan dan rasa bersalah.
          </p>
        </div>

        {/* Real Student Quotes (Pain Points) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studentPainPoints.map((item, index) => (
            <Card
              key={index}
              hoverEffect
              className="p-6 bg-slate-50/60 border-gray-200/70 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <p className="text-sm text-ink/80 italic leading-relaxed">
                  "{item.quote}"
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-200/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-ink">{item.author}</h4>
                  <span className="text-[11px] text-muted">{item.major}</span>
                </div>
                <Users className="w-4 h-4 text-muted/60" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
