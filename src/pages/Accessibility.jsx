import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Type,
  Eye,
  Sparkles,
  CheckCircle,
  Sliders,
  Check,
  Keyboard,
  Contrast,
  MousePointerClick,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useHabit } from '../context/HabitContext';
import AppLayout from '../components/navigation/AppLayout';
import Card from '../components/ui/Card';

export default function AccessibilityPage() {
  const { state } = useHabit();
  const navigate = useNavigate();
  const {
    textSize,
    setTextSize,
    highContrast,
    toggleHighContrast,
    reducedMotion,
    toggleReducedMotion,
  } = useAccessibility();

  const textSizeOptions = [
    { id: 'normal', label: 'A', sublabel: 'Normal' },
    { id: 'large', label: 'A+', sublabel: 'Besar' },
    { id: 'larger', label: 'A++', sublabel: 'Sangat Besar' },
  ];

  useEffect(() => {
    document.title = 'Aksesibilitas — Habitly | INVENTION 2026';
  }, []);

  // Guard: redirect to onboarding if not set up
  useEffect(() => {
    if (!state.user.onboardingDone) {
      navigate('/onboarding', { replace: true });
    }
  }, [state.user.onboardingDone, navigate]);

  if (!state.user.onboardingDone) return null;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary-dark text-xs font-bold tracking-wide uppercase">
            <Sliders className="w-3.5 h-3.5" />
            <span>Standar INVENTION 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
            Pengaturan Aksesibilitas
          </h1>
          <p className="text-sm text-muted leading-relaxed">
            Sesuaikan tampilan Habitly agar nyaman dibaca dan digunakan. Perubahan aktif
            di seluruh halaman dan tersimpan di browser kamu.
          </p>
        </div>

        {/* Live Controls */}
        <Card className="p-6 bg-bg border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-gray-200 mb-6">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-wider block">
                Live Control Center
              </span>
              <h2 className="text-lg font-bold text-ink">Uji Coba Langsung</h2>
            </div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/10 text-primary-dark text-xs font-bold border border-primary/20">
              <Check className="w-3.5 h-3.5" />
              Aktif di Seluruh Halaman
            </span>
          </div>

          {/* Control 1: Text Scaling */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 border-b border-gray-200">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                <Type className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-ink">Ukuran Teks</span>
                <p className="text-xs text-muted leading-relaxed">
                  Perbesar font untuk kenyamanan membaca tanpa merusak tata letak responsif.
                </p>
              </div>
            </div>
            <div className="flex gap-1.5">
              {textSizeOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setTextSize(opt.id)}
                  aria-pressed={textSize === opt.id}
                  className={`flex-1 sm:w-auto px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    textSize === opt.id
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-white text-ink border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <span className="block text-base leading-none">{opt.label}</span>
                  <span className="block mt-1">{opt.sublabel}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Control 2: High Contrast */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 border-b border-gray-200">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-ink">Mode Kontras Tinggi</span>
                <p className="text-xs text-muted leading-relaxed">
                  Menajamkan batas visual dan saturasi teks hitam-putih untuk pengguna dengan low vision.
                </p>
              </div>
            </div>
            <button
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition-all ${
                highContrast
                  ? 'bg-ink text-white border-ink shadow-md'
                  : 'bg-white text-ink border-gray-200 hover:bg-gray-50'
              }`}
            >
              {highContrast ? <Check className="w-3.5 h-3.5" /> : null}
              <span>{highContrast ? 'Kontras: AKTIF' : 'Aktifkan Kontras Tinggi'}</span>
            </button>
          </div>

          {/* Control 3: Reduced Motion */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-ink">Kurangi Animasi</span>
                <p className="text-xs text-muted leading-relaxed">
                  Menghentikan transisi bergerak bagi pengguna dengan gangguan vestibular atau mabuk gerak.
                </p>
              </div>
            </div>
            <button
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition-all ${
                reducedMotion
                  ? 'bg-primary text-white border-primary shadow-md'
                  : 'bg-white text-ink border-gray-200 hover:bg-gray-50'
              }`}
            >
              {reducedMotion ? <Check className="w-3.5 h-3.5" /> : null}
              <span>{reducedMotion ? 'Gerakan: DIMINIMALKAN' : 'Kurangi Animasi'}</span>
            </button>
          </div>
        </Card>

        {/* Standards Checklist */}
        <Card className="p-6">
          <h2 className="text-sm font-extrabold text-ink mb-4">Standar Aksesibilitas yang Dipenuhi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs text-ink font-medium">Semantic HTML5 Elements</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
              <Keyboard className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs text-ink font-medium">Full Keyboard Tab Navigation</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
              <Contrast className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs text-ink font-medium">Kontras Warna yang Memadai</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
              <MousePointerClick className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs text-ink font-medium">Status Tidak Hanya Lewat Warna</span>
            </div>
          </div>

          {/* Tips */}
          <div className="mt-5 p-4 rounded-2xl bg-primary/5 border border-primary/15 text-sm text-muted leading-relaxed">
            <strong className="text-primary-dark">Tips:</strong> Gunakan tombol <kbd className="px-1.5 py-0.5 bg-white rounded border border-gray-200 text-xs font-bold">Tab</kbd> untuk
            berpindah elemen, <kbd className="px-1.5 py-0.5 bg-white rounded border border-gray-200 text-xs font-bold">Enter</kbd>/<kbd className="px-1.5 py-0.5 bg-white rounded border border-gray-200 text-xs font-bold">Space</kbd> untuk
            mengaktifkan, fokus terlihat menandakan posisi kursor saat ini.
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}