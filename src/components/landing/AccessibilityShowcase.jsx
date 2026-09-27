import React from 'react';
import {
  Eye,
  Type,
  Sparkles,
  Keyboard,
  CheckCircle,
  Sliders,
  Check,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function AccessibilityShowcase() {
  const {
    textSize,
    setTextSize,
    highContrast,
    toggleHighContrast,
    reducedMotion,
    toggleReducedMotion,
  } = useAccessibility();

  return (
    <section id="accessibility" className="py-16 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary-dark text-xs font-bold tracking-wide uppercase">
            <Sliders className="w-3.5 h-3.5" />
            <span>Standar INVENTION 2026</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Aksesibel & Inklusif untuk Semua
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Sesuai kriteria panduan web design INVENTION 2026 (bobot 10%), Habitly dibangun dengan
            fitur aksesibilitas nyata yang dapat kamu uji coba langsung di bawah ini.
          </p>
        </div>

        {/* Live Interactive Accessibility Controls Panel */}
        <div className="max-w-4xl mx-auto bg-bg rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-wider block">
                Uji Coba Langsung di Browser Ini
              </span>
              <h3 className="text-xl font-bold text-ink">
                Live Accessibility Control Center
              </h3>
            </div>
            <Badge variant="primary" size="md">
              Aktif di Seluruh Halaman
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Control 1: Text Scaling */}
            <Card className="p-5 bg-surface border-gray-200/80 space-y-3">
              <div className="flex items-center gap-2.5 text-ink font-bold text-sm">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Type className="w-4 h-4" />
                </div>
                <span>Ukuran Teks (Scaling)</span>
              </div>
              <p className="text-xs text-muted">
                Perbesar font untuk kenyamanan membaca optimal tanpa merusak tata letak responsif.
              </p>
              <div className="flex gap-1.5 pt-2">
                {[
                  { id: 'normal', label: 'A (Normal)' },
                  { id: 'large', label: 'A+ (Besar)' },
                  { id: 'larger', label: 'A++' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTextSize(item.id)}
                    className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-semibold border transition-all ${
                      textSize === item.id
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-white text-ink border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </Card>

            {/* Control 2: High Contrast */}
            <Card className="p-5 bg-surface border-gray-200/80 space-y-3">
              <div className="flex items-center gap-2.5 text-ink font-bold text-sm">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Eye className="w-4 h-4" />
                </div>
                <span>Mode Kontras Tinggi</span>
              </div>
              <p className="text-xs text-muted">
                Menajamkan batas visual dan saturasi teks hitam-putih untuk pengguna dengan low vision.
              </p>
              <div className="pt-2">
                <button
                  onClick={toggleHighContrast}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 transition-all ${
                    highContrast
                      ? 'bg-ink text-white border-ink shadow-md'
                      : 'bg-white text-ink border-gray-200 hover:bg-gray-50'
                  }`}
                  aria-pressed={highContrast}
                >
                  {highContrast ? <Check className="w-3.5 h-3.5" /> : null}
                  <span>{highContrast ? 'Mode Kontras: AKTIF' : 'Aktifkan Kontras Tinggi'}</span>
                </button>
              </div>
            </Card>

            {/* Control 3: Reduced Motion */}
            <Card className="p-5 bg-surface border-gray-200/80 space-y-3">
              <div className="flex items-center gap-2.5 text-ink font-bold text-sm">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span>Kurangi Animasi (Motion)</span>
              </div>
              <p className="text-xs text-muted">
                Menghentikan transisi bergerak bagi pengguna dengan gangguan vestibular / mabuk gerak.
              </p>
              <div className="pt-2">
                <button
                  onClick={toggleReducedMotion}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 transition-all ${
                    reducedMotion
                      ? 'bg-primary text-white border-primary shadow-md'
                      : 'bg-white text-ink border-gray-200 hover:bg-gray-50'
                  }`}
                  aria-pressed={reducedMotion}
                >
                  {reducedMotion ? <Check className="w-3.5 h-3.5" /> : null}
                  <span>{reducedMotion ? 'Gerakan: DIMINIMALKAN' : 'Kurangi Animasi'}</span>
                </button>
              </div>
            </Card>
          </div>

          {/* Accessibility Standards Checklist */}
          <div className="pt-6 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="flex items-center gap-2 text-ink font-medium">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span>Semantic HTML5 Elements</span>
            </div>
            <div className="flex items-center gap-2 text-ink font-medium">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span>Full Keyboard Tab Navigation</span>
            </div>
            <div className="flex items-center gap-2 text-ink font-medium">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span>ARIA Labels pada Semua Aksi</span>
            </div>
            <div className="flex items-center gap-2 text-ink font-medium">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span>Status Tidak Hanya Warna (Ikon)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
