import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Type,
  Sun,
  Moon,
  Shield,
  Sparkles,
  ArrowRight,
  Eye,
  SlidersHorizontal,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import Button from '../ui/Button';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showA11yMenu, setShowA11yMenu] = useState(false);
  const navigate = useNavigate();

  const {
    textSize,
    cycleTextSize,
    highContrast,
    toggleHighContrast,
    reducedMotion,
    toggleReducedMotion,
  } = useAccessibility();

  const navLinks = [
    { name: 'Cara Kerja', href: '#how-it-works' },
    { name: 'Kategori', href: '#categories' },
    { name: 'Streak Shield', href: '#streak-shield' },
    { name: 'Mengapa Habitly', href: '#problem' },
    { name: 'Aksesibilitas', href: '#accessibility' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-gray-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Tagline */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-primary rounded-xl p-1"
            aria-label="Habitly Beranda"
          >
            <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-primary/10 overflow-hidden group-hover:scale-105 transition-transform duration-200">
              <img
                src="/src/assets/Logo.png"
                alt="Habitly Logo"
                className="w-8 h-8 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <span className="hidden text-primary font-bold text-lg">H</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-ink">
                  Habitly
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-primary/10 text-primary-dark">
                  INVENTION 2026
                </span>
              </div>
              <span className="text-[11px] text-muted tracking-tight hidden sm:block">
                Small habits. Better days.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Navigasi Utama">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-2 text-sm font-medium text-ink/80 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action & Accessibility Quick Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Accessibility Button (Desktop) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowA11yMenu(!showA11yMenu)}
                className={`p-2 rounded-xl text-ink/70 hover:text-ink hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                  highContrast || textSize !== 'normal' || reducedMotion
                    ? 'bg-primary/10 text-primary-dark border border-primary/30'
                    : 'border border-gray-200'
                }`}
                title="Pengaturan Aksesibilitas Cepat"
                aria-label="Menu Aksesibilitas"
                aria-expanded={showA11yMenu}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>

              {/* A11y Quick Dropdown Panel */}
              {showA11yMenu && (
                <div
                  className="absolute right-0 mt-2 w-72 bg-surface rounded-2xl shadow-xl border border-gray-100 p-4 z-50"
                  role="dialog"
                  aria-label="Panel Aksesibilitas Cepat"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted">
                      Aksesibilitas
                    </span>
                    <button
                      onClick={() => setShowA11yMenu(false)}
                      className="text-gray-400 hover:text-ink text-xs"
                      aria-label="Tutup panel aksesibilitas"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-3">
                    {/* Text Size Cycle */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink font-medium flex items-center gap-1.5">
                        <Type className="w-3.5 h-3.5 text-muted" /> Ukuran Teks
                      </span>
                      <button
                        onClick={cycleTextSize}
                        className="px-2 py-1 text-xs font-semibold rounded-lg bg-gray-100 hover:bg-primary/10 hover:text-primary transition-colors border border-gray-200"
                        aria-label={`Ubah ukuran teks saat ini: ${textSize}`}
                      >
                        {textSize === 'normal' && 'A (Normal)'}
                        {textSize === 'large' && 'A+ (Besar)'}
                        {textSize === 'larger' && 'A++ (Sangat Besar)'}
                      </button>
                    </div>

                    {/* High Contrast */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink font-medium flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-muted" /> Kontras Tinggi
                      </span>
                      <button
                        onClick={toggleHighContrast}
                        className={`px-2 py-1 text-xs font-semibold rounded-lg transition-colors border ${
                          highContrast
                            ? 'bg-ink text-white border-ink'
                            : 'bg-gray-100 text-ink border-gray-200'
                        }`}
                        aria-pressed={highContrast}
                      >
                        {highContrast ? 'ON' : 'OFF'}
                      </button>
                    </div>

                    {/* Reduced Motion */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink font-medium flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-muted" /> Kurangi Gerakan
                      </span>
                      <button
                        onClick={toggleReducedMotion}
                        className={`px-2 py-1 text-xs font-semibold rounded-lg transition-colors border ${
                          reducedMotion
                            ? 'bg-primary text-white border-primary'
                            : 'bg-gray-100 text-ink border-gray-200'
                        }`}
                        aria-pressed={reducedMotion}
                      >
                        {reducedMotion ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <Button
              size="md"
              variant="primary"
              onClick={() => navigate('/onboarding')}
              className="gap-2 text-xs sm:text-sm shadow-md"
            >
              <span>Mulai Perjalanan</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-ink hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label={mobileMenuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface border-b border-gray-200 px-4 pt-3 pb-6 space-y-4 shadow-lg animate-in slide-in-from-top">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-2.5 text-sm font-medium text-ink hover:text-primary hover:bg-primary/5 rounded-xl transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Accessibility Bar */}
          <div className="p-3 bg-gray-50 rounded-xl space-y-2.5 border border-gray-200">
            <span className="text-xs font-bold text-muted uppercase tracking-wider block">
              Aksesibilitas
            </span>
            <div className="flex items-center justify-between text-xs">
              <span>Ukuran Teks:</span>
              <button
                onClick={cycleTextSize}
                className="px-2.5 py-1 bg-surface font-semibold rounded border border-gray-300"
              >
                {textSize.toUpperCase()}
              </button>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span>Kontras Tinggi:</span>
              <button
                onClick={toggleHighContrast}
                className={`px-2.5 py-1 font-semibold rounded border ${
                  highContrast ? 'bg-ink text-white' : 'bg-surface text-ink'
                }`}
              >
                {highContrast ? 'AKTIF' : 'NONAKTIF'}
              </button>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span>Kurangi Gerakan:</span>
              <button
                onClick={toggleReducedMotion}
                className={`px-2.5 py-1 font-semibold rounded border ${
                  reducedMotion ? 'bg-primary text-white' : 'bg-surface text-ink'
                }`}
              >
                {reducedMotion ? 'AKTIF' : 'NONAKTIF'}
              </button>
            </div>
          </div>

          <Button
            size="lg"
            variant="primary"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/onboarding');
            }}
            className="w-full gap-2 text-sm shadow-md"
          >
            <span>Mulai Perjalanan Saya</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </header>
  );
}
