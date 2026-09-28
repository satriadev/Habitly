import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Home, BookOpen, TrendingUp, Trophy, Library, User,
  Bell, Menu, X, Settings, LogOut, Sparkles, Star,
  ChevronRight, ShieldCheck,
} from 'lucide-react';
import { useHabit } from '../../context/HabitContext';
import { getLevelFromXp } from '../../data/habits';
import { useAccessibility } from '../../context/AccessibilityContext';
import { clearSession } from '../../data/dummyAccounts';

// ---- Logout confirmation modal ----
function LogoutModal({ open, onClose, onConfirm }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Konfirmasi logout"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-sm shadow-2xl text-center"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center mb-4">
          <LogOut className="w-6 h-6 text-rose-500" />
        </div>
        <h2 className="text-lg font-extrabold text-ink">Yakin ingin logout?</h2>
        <p className="text-sm text-muted mt-2 leading-relaxed">
          Kamu akan kembali ke halaman utama. Data demo di browser ini akan direset
          agar perjalanan bisa dimulai dari awal.
        </p>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl text-sm font-bold border border-gray-200 bg-white text-ink hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-2xl text-sm font-bold bg-rose-500 text-white hover:bg-rose-600 shadow-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

// ---- Nav items ----
const navItems = [
  { path: '/dashboard',     label: 'Beranda',      icon: Home },
  { path: '/habits',        label: 'Habitku',      icon: BookOpen },
  { path: '/progress',      label: 'Progress',     icon: TrendingUp },
  { path: '/achievements',  label: 'Pencapaian',   icon: Trophy },
  { path: '/library',       label: 'Perpustakaan', icon: Library },
  { path: '/profile',       label: 'Profil',       icon: User },
];

// ---- Sidebar for desktop ----
function Sidebar({ activePath, onOpenLogout }) {
  const navigate = useNavigate();
  const { state } = useHabit();
  const { streak, xp, user } = state;
  const level = getLevelFromXp(xp);

  return (
    <aside className="hidden lg:flex flex-col w-64 xl:w-72 bg-white border-r border-gray-100 h-screen sticky top-0 overflow-y-auto">
      {/* Brand */}
      <div className="p-6 border-b border-gray-100">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform">
            <img
              src="/src/assets/Logo.png"
              alt="Habitly"
              className="w-8 h-8 object-contain"
              onError={e => { e.target.style.display = 'none'; }}
            />
          </div>
          <div>
            <div className="font-extrabold text-ink text-base leading-none">Habitly</div>
            <div className="text-[11px] text-muted">Small habits. Better days.</div>
          </div>
        </button>
      </div>

      {/* User mini profile */}
      <div className="px-4 py-4 border-b border-gray-50">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-primary/5 border border-primary/10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-emerald-500 flex items-center justify-center text-white font-bold text-sm">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-ink truncate">{user.name}</div>
            <div className="flex items-center gap-1.5">
              <Star className="w-3 h-3 text-primary fill-primary" />
              <span className="text-xs text-primary font-semibold">Lv.{level.level} {level.name}</span>
            </div>
          </div>
        </div>

        {/* Streak mini badge */}
        {streak.current > 0 && (
          <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-100">
            <span className="text-lg">🔥</span>
            <div>
              <div className="text-xs font-bold text-amber-800">{streak.current} Hari Streak</div>
              <div className="text-[10px] text-amber-600">Shield: {streak.shieldsAvailable}/2</div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1" aria-label="Navigasi utama">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activePath === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-ink/70 hover:bg-gray-100 hover:text-ink'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{item.label}</span>
              {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="p-4 border-t border-gray-100 space-y-2">
        <Link to="/accessibility" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-ink/60 hover:text-ink hover:bg-gray-100 transition-colors">
          <Settings className="w-4 h-4" />
          <span>Aksesibilitas</span>
        </Link>
        <button
          onClick={onOpenLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-rose-500 hover:bg-rose-50 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

// ---- Bottom navigation for mobile ----
function BottomNav({ activePath }) {
  const mobileNav = navItems.slice(0, 4); // Home, Habits, Progress, Profile
  const finalNav = [
    navItems[0], // Home
    navItems[1], // Habits
    navItems[2], // Progress
    navItems[5], // Profile
  ];

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40 safe-area-inset-bottom"
      aria-label="Navigasi bawah"
    >
      <div className="flex">
        {finalNav.map(item => {
          const Icon = item.icon;
          const isActive = activePath === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex-1 flex flex-col items-center gap-1 py-3 px-2 transition-colors ${
                isActive ? 'text-primary' : 'text-muted'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-primary/10' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-bold ${isActive ? 'text-primary' : 'text-muted'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

// ---- Top header bar (mobile) ----
function MobileHeader({ onMenuOpen }) {
  const { state } = useHabit();
  const level = getLevelFromXp(state.xp);
  return (
    <header className="lg:hidden sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
          <img src="/src/assets/Logo.png" alt="Habitly" className="w-6 h-6 object-contain" onError={e => { e.target.style.display = 'none'; }} />
        </div>
        <div>
          <div className="font-extrabold text-ink text-sm leading-none">Habitly</div>
          <div className="flex items-center gap-1">
            <Star className="w-2.5 h-2.5 text-primary fill-primary" />
            <span className="text-[10px] text-primary font-semibold">Lv.{level.level} {level.name}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Link to="/notifications" className="p-2 rounded-xl text-ink/70 hover:bg-gray-100 transition-colors">
          <Bell className="w-5 h-5" />
        </Link>
        <button onClick={onMenuOpen} className="p-2 rounded-xl text-ink/70 hover:bg-gray-100 transition-colors" aria-label="Buka menu">
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}

// ---- Mobile Drawer ----
function MobileDrawer({ isOpen, onClose, activePath, onOpenLogout }) {
  const { state } = useHabit();
  const { user, streak, xp } = state;
  const level = getLevelFromXp(xp);

  if (!isOpen) return null;

  return (
    <div
      className="lg:hidden fixed inset-0 z-50 flex"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative ml-auto w-72 bg-white h-full flex flex-col shadow-2xl animate-in slide-in-from-right"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <span className="font-extrabold text-ink">Menu</span>
          <button onClick={onClose} aria-label="Tutup menu" className="p-2 rounded-xl hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile mini */}
        <div className="px-4 py-3 border-b border-gray-50">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-primary/5 border border-primary/10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-emerald-500 flex items-center justify-center text-white font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-bold text-ink">{user.name}</div>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-primary fill-primary" />
                <span className="text-xs text-primary font-semibold">Lv.{level.level} {level.name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-4 py-3 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activePath === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive ? 'bg-primary text-white' : 'text-ink/70 hover:bg-gray-100 hover:text-ink'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-gray-100 space-y-2">
          <Link to="/accessibility" onClick={onClose} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-ink/60 hover:text-ink hover:bg-gray-100 transition-colors">
            <Settings className="w-4 h-4" />
            <span>Aksesibilitas</span>
          </Link>
          <button
            onClick={onOpenLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-rose-500 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ---- Main AppLayout ----
export default function AppLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const { resetAll } = useHabit();

  const handleLogout = () => {
    setLogoutOpen(false);
    clearSession();
    navigate('/', { replace: true });
    setTimeout(() => resetAll(), 0);
  };

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Desktop sidebar */}
      <Sidebar activePath={location.pathname} onOpenLogout={() => setLogoutOpen(true)} />

      {/* Mobile drawer */}
      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activePath={location.pathname}
        onOpenLogout={() => { setDrawerOpen(false); setLogoutOpen(true); }}
      />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Mobile top bar */}
        <MobileHeader onMenuOpen={() => setDrawerOpen(true)} />

        {/* Page content */}
        <main id="main-content" className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 pb-28 lg:pb-8">
            {children}
          </div>
        </main>

        {/* Mobile bottom nav */}
        <BottomNav activePath={location.pathname} />
      </div>

      {/* Logout confirmation */}
      <LogoutModal
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={handleLogout}
      />
    </div>
  );
}
