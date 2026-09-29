import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';
import Button from '../ui/Button';

export default function CtaSection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-bg relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">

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
            onClick={() => navigate('/signup')}
            className="w-full sm:w-auto gap-2.5 text-base shadow-xl shadow-primary/25 px-8 py-4"
          >
            <span>Mulai Perjalanan Saya Sekarang</span>
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
