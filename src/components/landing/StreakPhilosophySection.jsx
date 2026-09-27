import React, { useState } from 'react';
import {
  ShieldCheck,
  Flame,
  RotateCcw,
  Sparkles,
  HeartHandshake,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function StreakPhilosophySection() {
  const [shieldTriggered, setShieldTriggered] = useState(false);

  return (
    <section id="streak-shield" className="py-16 md:py-24 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wide uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Inovasi Utama Habitly</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            Konsistensi Sejati Tanpa Rasa Bersalah
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Aplikasi lain mereset hitunganmu ke nol dan membuatmu merasa gagal saat melewatkan 1 hari.
            Habitly memperkenalkan <span className="font-semibold text-ink">Streak Shield</span> dan filosofi pemulihan.
          </p>
        </div>

        {/* Feature Grid & Interactive Shield Demo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 3 Core Pillars of Streak Philosophy */}
          <div className="lg:col-span-6 space-y-5">
            <Card className="p-6 bg-surface border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6 fill-amber-500" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">Smart Streak</h3>
                <p className="text-sm text-muted mt-1 leading-relaxed">
                  Bukan untuk pamer angka, melainkan sebagai kompas visual yang menunjukkan seberapa sering
                  kamu telah meluangkan waktu merawat dirimu.
                </p>
              </div>
            </Card>

            <Card className="p-6 bg-surface border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">Streak Shield Protection</h3>
                <p className="text-sm text-muted mt-1 leading-relaxed">
                  Saat kamu sakit atau dikejar deadline laporan praktikum sampai malam, perisai ini
                  melindungi streak-mu agar tidak hangus. Shield diperoleh kembali dengan konsistensi baru.
                </p>
              </div>
            </Card>

            <Card className="p-6 bg-surface border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">Comeback over Punishment</h3>
                <p className="text-sm text-muted mt-1 leading-relaxed">
                  "Missing one day does not mean failure. It means you have an opportunity to return."
                  Habitly mengapresiasi keberanianmu untuk mulai kembali.
                </p>
              </div>
            </Card>
          </div>

          {/* Right: Interactive Simulator of Streak Shield */}
          <div className="lg:col-span-6">
            <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div>
                  <span className="text-xs font-bold text-muted uppercase tracking-wider block">
                    Simulasi Interaktif
                  </span>
                  <h4 className="text-base font-extrabold text-ink">
                    Mekanisme Proteksi Streak Shield
                  </h4>
                </div>
                <Badge variant={shieldTriggered ? 'warning' : 'success'} size="sm">
                  {shieldTriggered ? '🛡️ Shield Terpakai' : '🛡️ Shield Siap (1/2)'}
                </Badge>
              </div>

              {/* Status Box */}
              <div className="py-6 text-center space-y-3">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-amber-500/10 text-amber-500 relative">
                  <Flame className="w-10 h-10 fill-amber-500 animate-pulse-subtle" />
                  {shieldTriggered && (
                    <div className="absolute -top-2 -right-2 bg-emerald-600 text-white p-1.5 rounded-full shadow-md animate-bounce">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-3xl font-black text-ink">5 Hari Streak</div>
                  <p className="text-xs text-muted mt-1">
                    {shieldTriggered
                      ? 'Kemarin kamu terlewat, tapi streak-mu berhasil diselamatkan oleh Shield!'
                      : 'Streak aktif berjalan lancar.'}
                  </p>
                </div>

                {/* Microcopy message */}
                <div
                  className={`p-4 rounded-2xl text-xs text-left transition-all ${
                    shieldTriggered
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                      : 'bg-gray-50 border border-gray-200 text-gray-700'
                  }`}
                >
                  <p className="font-semibold mb-1">
                    {shieldTriggered
                      ? '🛡️ Streak Shield Aktif: "Kemarin kamu terlewat karena nugas."'
                      : 'ℹ️ Kondisi Biasa: Rutinitas harian berjalan sesuai rencana.'}
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    {shieldTriggered
                      ? 'Tidak apa-apa, kamu tidak gagal. Perjalananmu tetap berlanjut. Mari ambil satu langkah kecil hari ini!'
                      : 'Jika esok hari kamu berhalangan karena urusan mendadak, Streak Shield akan otomatis melindungimu.'}
                  </p>
                </div>
              </div>

              {/* Simulation Trigger Button */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <Button
                  size="sm"
                  variant={shieldTriggered ? 'secondary' : 'outline'}
                  onClick={() => setShieldTriggered(!shieldTriggered)}
                  className="w-full text-xs font-semibold py-2.5"
                >
                  {shieldTriggered ? (
                    <span className="flex items-center justify-center gap-1.5">
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset Simulasi
                    </span>
                  ) : (
                    <span>Coba Simulasi: "Saya Melewatkan Hari Kemarin"</span>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
