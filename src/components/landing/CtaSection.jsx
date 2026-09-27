import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';
import Button from '../ui/Button';

export default function CtaSection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-bg relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-dark text-xs sm:text-sm font-semibold">
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Langkah Kecil, Hari Lebih Baik</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black text-ink tracking-tight max-w-3xl mx-auto leading-tight">
          Siap Membangun Kebiasaan Sehat yang Realistis?
        </h2>

        <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
          Kamu tidak perlu mengubah segalanya hari ini. Cukup mulai dari satu micro-habit yang mudah,
          dan biarkan Habitly mendampingi perjalanan sehatmu.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            size="lg"
            variant="primary"
            onClick={() => navigate('/onboarding')}
            className="w-full sm:w-auto gap-2.5 text-base shadow-xl shadow-primary/25 px-8 py-4"
          >
            <span>Mulai Perjalanan Saya Sekarang</span>
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        <p className="text-xs text-muted flex items-center justify-center gap-1.5 pt-2">
          <span>Dibuat dengan</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>untuk mahasiswa Indonesia &bull; Kategori Web Design INVENTION 2026</span>
        </p>
      </div>
    </section>
  );
}
