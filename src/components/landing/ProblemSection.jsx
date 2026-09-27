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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold tracking-wide uppercase">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Problem Statement Mahasiswa</span>
          </div>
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
                <span className="text-3xl" role="img" aria-label="emoticon">
                  {item.emoji}
                </span>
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

        {/* The Habitly Difference (Comparison Table) */}
        <div className="mt-12 bg-bg rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <span className="text-xs font-bold tracking-wider uppercase text-primary">
              Pendekatan Baru
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-ink">
              Bukan sekadar mencatat kebiasaan.
            </h3>
            <p className="text-sm text-muted">
              Habitly mengubah paradigma dari sekadar checklist kaku menjadi perjalanan bertahap yang
              mendukung pemulihan konsistensi.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse" role="table">
              <thead>
                <tr className="border-b border-gray-200 text-xs font-bold text-muted uppercase">
                  <th className="py-3 px-4 w-1/4">Aspek</th>
                  <th className="py-3 px-4 w-5/12 text-rose-600 bg-rose-50/40 rounded-t-xl">
                    Habit Tracker Biasa
                  </th>
                  <th className="py-3 px-4 w-5/12 text-primary-dark bg-primary/10 rounded-t-xl">
                    Habitly (Healthy Habit Journey)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {comparisonPoints.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-ink text-xs sm:text-sm">
                      {row.aspect}
                    </td>
                    <td className="py-4 px-4 text-muted bg-rose-50/20 text-xs sm:text-sm">
                      <div className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{row.tracker}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-ink font-medium bg-primary/5 text-xs sm:text-sm">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{row.habitly}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
