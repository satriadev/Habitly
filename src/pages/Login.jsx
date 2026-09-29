import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  LogIn,
  Sparkles,
  User,
  Lock,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useHabit } from '../context/HabitContext';
import { DUMMY_ACCOUNTS, setSession } from '../data/dummyAccounts';
import Button from '../components/ui/Button';
import logo from '../assets/Logo.png';

export default function Login() {
  const { state, updateUserName, setStreak } = useHabit();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const completeLogin = (name) => {
    setError('');
    updateUserName(name);
    setStreak(99);
    setSession({ id: 'guest', name, username: name.toLowerCase().replace(/\s+/g, '') });
    navigate(state.user.onboardingDone ? '/dashboard' : '/onboarding', { replace: true });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const name = identifier.trim();
    if (!name) {
      setError('Masukkan nama dulu ya.');
      return;
    }
    if (!password) {
      setError('Masukkan password (bebas, selama kamu ingat).');
      return;
    }
    completeLogin(name);
  };

  const handleQuickLogin = (account) => {
    completeLogin(account.name);
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Top nav */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 px-4 py-4 sticky top-0 z-10">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Kembali ke Beranda</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
              <img src={logo} alt="Habitly" className="w-6 h-6 object-contain" onError={e => { e.target.style.display = 'none'; }} />
            </div>
            <span className="font-extrabold text-ink text-base">Habitly</span>
          </div>
          <span className="w-8" />
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-start px-4 py-8 sm:py-12">
        <div className="w-full max-w-xl space-y-6">
          {/* Intro */}
          <div className="text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">
              Masuk ke Habitly
            </h1>
            <p className="text-sm text-muted">
              Lanjutkan perjalanan kebiasaan sehatmu!
            </p>
          </div>

          {/* Login card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Identifier */}
              <div>
                <label htmlFor="identifier" className="block text-xs font-bold text-ink mb-1.5">
                  Nama
                </label>
                <div className="flex items-center gap-2 px-3.5 py-3 rounded-xl border-2 border-gray-200 focus-within:border-primary bg-white transition-colors">
                  <User className="w-4 h-4 text-muted shrink-0" />
                  <input
                    id="identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => { setIdentifier(e.target.value); setError(''); }}
                    placeholder="mis. Satria"
                    autoComplete="username"
                    className="w-full text-sm text-ink placeholder:text-gray-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-xs font-bold text-ink mb-1.5">
                  Password
                </label>
                <div className="flex items-center gap-2 px-3.5 py-3 rounded-xl border-2 border-gray-200 focus-within:border-primary bg-white transition-colors">
                  <Lock className="w-4 h-4 text-muted shrink-0" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full text-sm text-ink placeholder:text-gray-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(s => !s)}
                    className="text-muted hover:text-ink transition-colors shrink-0"
                    aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-600">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full gap-2">
                <LogIn className="w-4 h-4" />
                <span>Masuk</span>
              </Button>
            </form>
          </div>

          {/* Switch to signup */}
          <p className="text-center text-sm text-muted">
            Belum punya akun?{' '}
            <Link to="/signup" className="font-bold text-primary hover:text-primary-dark transition-colors">
              Daftar di sini
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}