import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Sparkles, Award } from 'lucide-react';
import logo from '../../assets/Logo.png';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-12 text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-between gap-10">
          {/* Brand & Concept */}
          <div className="w-full lg:w-auto max-w-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
              <img
                src={logo}
                alt="Habitly Logo"
                className="w-32 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <span className="text-[11px] text-muted tracking-tight hidden sm:block">
                Small habits. Better days.
              </span>
            </div>
            </div>

            <p className="text-sm text-muted max-w-sm leading-relaxed">
              Website pendamping kebiasaan sehat untuk mahasiswa. Membangun rutinitas bertahap melalui
              micro-habits, smart streak, dan konsistensi yang fleksibel.
            </p>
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
            </ul>
          </div>

          {/* 6 Pilar Kebiasaan */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
              Pilar Kesehatan
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>Hidrasi Harian</li>
              <li>Aktivitas Fisik</li>
              <li>Kualitas Tidur</li>
              <li>Kesejahteraan Mental</li>
              <li>Nutrisi Seimbang</li>
              <li>Manajemen Layar</li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Medis & Hak Cipta */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p className="max-w-2xl text-center md:text-left leading-relaxed">
            <strong>Catatan:</strong> Habitly bukan merupakan aplikasi diagnosis medis dan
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
