import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Sparkles, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-12 text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Concept */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <img
                  src="/src/assets/Logo.png"
                  alt="Habitly Logo"
                  className="w-7 h-7 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <span className="hidden text-primary font-bold">H</span>
              </div>
              <div>
                <span className="text-xl font-black text-ink tracking-tight">Habitly</span>
                <span className="block text-[11px] text-muted">Healthy Habit Journey for Students</span>
              </div>
            </div>

            <p className="text-sm text-muted max-w-sm leading-relaxed">
              Website pendamping kebiasaan sehat untuk mahasiswa. Membangun rutinitas bertahap melalui
              micro-habits, smart streak, dan konsistensi yang fleksibel.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/10 text-primary-dark text-xs font-semibold">
              <Award className="w-4 h-4 text-primary" />
              <span>INVENTION 2026 Web Design Competition</span>
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
              Navigasi
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#how-it-works" className="text-muted hover:text-primary transition-colors">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="#categories" className="text-muted hover:text-primary transition-colors">
                  Kategori Kebiasaan
                </a>
              </li>
              <li>
                <a href="#streak-shield" className="text-muted hover:text-primary transition-colors">
                  Streak Shield
                </a>
              </li>
              <li>
                <a href="#problem" className="text-muted hover:text-primary transition-colors">
                  Mengapa Habitly
                </a>
              </li>
              <li>
                <a href="#accessibility" className="text-muted hover:text-primary transition-colors">
                  Fitur Aksesibilitas
                </a>
              </li>
            </ul>
          </div>

          {/* 6 Pilar Kebiasaan */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
              Pilar Kesehatan
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>💧 Hidrasi Harian</li>
              <li>🚶 Aktivitas Fisik</li>
              <li>😴 Kualitas Tidur</li>
              <li>🧘 Kesejahteraan Mental</li>
              <li>🥗 Nutrisi Seimbang</li>
              <li>📱 Manajemen Layar</li>
            </ul>
          </div>

          {/* Kepatuhan & Subtema */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
              Informasi Lomba
            </h4>
            <p className="text-xs text-muted leading-relaxed">
              <strong>Subtema:</strong> Designing a Healthier Society Through the Web
            </p>
            <p className="text-xs text-muted leading-relaxed">
              <strong>Target Pengguna:</strong> Mahasiswa usia 18–24 tahun dengan jadwal dinamis.
            </p>
            <p className="text-xs text-muted leading-relaxed">
              <strong>Arsitektur:</strong> Static Web &bull; Client-side State &bull; LocalStorage
            </p>
          </div>
        </div>

        {/* Disclaimer Medis & Hak Cipta */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p className="max-w-2xl text-center md:text-left leading-relaxed">
            <strong>Catatan Edukatif:</strong> Habitly bukan merupakan aplikasi diagnosis medis dan
            tidak menyediakan diagnosis atau instruksi klinis. Konten kebiasaan ditujukan sebagai edukasi
            dan panduan gaya hidup sehat harian.
          </p>
          <p className="shrink-0 text-center md:text-right">
            &copy; 2026 Habitly. Dibuat untuk INVENTION 2026.
          </p>
        </div>
      </div>
    </footer>
  );
}
