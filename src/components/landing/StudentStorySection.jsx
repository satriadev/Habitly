import React from 'react';
import { Quote, Flame, ShieldCheck, Trophy, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function StudentStorySection() {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary-dark text-xs font-bold tracking-wide uppercase">
            <span>Studi Kasus Pengguna</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Kisah Nyata Mahasiswa Bersama Habitly
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Bagaimana Raka, mahasiswa semester 5, mengubah kebiasaan hidupnya tanpa stres.
          </p>
        </div>

        {/* Story Card */}
        <div className="bg-surface rounded-3xl p-6 sm:p-12 border border-gray-100 shadow-xl max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Avatar & Profile */}
            <div className="md:col-span-4 text-center md:text-left space-y-4">
              <div className="w-24 h-24 mx-auto md:mx-0 rounded-3xl bg-gradient-to-tr from-primary to-emerald-400 p-1 shadow-lg">
                <div className="w-full h-full bg-surface rounded-[22px] flex items-center justify-center text-4xl">
                  👨‍🎓
                </div>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-ink">Raka Pratama</h3>
                <p className="text-xs text-muted">20 Tahun &bull; Mahasiswa Teknik Informatika</p>
              </div>
              <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
                <Badge variant="primary" size="sm">
                  Aktif Kuliah
                </Badge>
                <Badge variant="warning" size="sm">
                  Organisasi BEM
                </Badge>
              </div>
            </div>

            {/* Right: The Journey Experience */}
            <div className="md:col-span-8 space-y-4 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
              <Quote className="w-8 h-8 text-primary/30" />
              <p className="text-base text-ink/90 leading-relaxed italic">
                "Sebelumnya saya selalu pasang target ekstrem seperti olahraga 1 jam setiap hari.
                Waktu ada tugas kelompok mendadak atau praktikum, target itu langsung berantakan dan
                saya merasa gagal.
                <br /><br />
                Di Habitly, saya cuma mulai dari{' '}
                <strong className="text-primary font-bold">jalan kaki 10 menit</strong> dan{' '}
                <strong className="text-primary font-bold">minum air setelah bangun</strong>. Waktu
                saya sempat terlewat karena deadline tugas, Streak Shield melindungi saya. Sekarang saya
                sudah konsisten 21 hari tanpa rasa terbebani."
              </p>

              {/* Achievements earned */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 text-xs font-semibold border border-amber-200">
                  <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>21 Days Streak</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                  <Trophy className="w-4 h-4 text-emerald-600" />
                  <span>Level 4: Habit Builder</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-800 text-xs font-semibold border border-blue-200">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Comeback Hero</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
