import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  UserPlus,
  Sparkles,
  User,
  Mail,
  AtSign,
  Lock,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useHabit } from '../context/HabitContext';
import { createAccount, getAccounts, setSession } from '../data/dummyAccounts';
import Button from '../components/ui/Button';

export default function SignUp() {
  const { updateUserName, setStreak } = useHabit();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = () => {
    if (!name.trim()) return 'Nama tidak boleh kosong.';
    if (!EMAIL_REGEX.test(email.trim())) return 'Masukkan email yang valid.';
    if (!/^[a-z0-9._-]{3,}$/i.test(username.trim())) return 'Username minimal 3 karakter (huruf/angka).';
    if (password.length < 6) return 'Password minimal 6 karakter.';
    if (password !== confirmPassword) return 'Konfirmasi password tidak cocok.';
    if (getAccounts().some((a) => a.username.toLowerCase() === username.trim().toLowerCase())) {
      return 'Username sudah dipakai. Coba yang lain.';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }
    const account = createAccount({ name, email, username, password });
    setSession(account);
    updateUserName(account.name);
    setStreak(99);
    navigate('/onboarding', { replace: true });
  };

  const fieldClass =
    'flex items-center gap-2 px-3.5 py-3 rounded-xl border-2 border-gray-200 focus-within:border-primary bg-white transition-colors';
  const inputClass = 'w-full text-sm text-ink placeholder:text-gray-400 focus:outline-none';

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
              <img src="/src/assets/Logo.png" alt="Habitly" className="w-6 h-6 object-contain" onError={e => { e.target.style.display = 'none'; }} />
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
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mulai Perjalananmu</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">
              Buat Akun Habitly
            </h1>
            <p className="text-sm text-muted">
              Isi nama kamu — nanti otomatis tampil di dashboard sebagai panggilan
              perjalanan sehatmu.
            </p>
          </div>

          {/* Signup card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-ink mb-1.5">
                  Nama
                </label>
                <div className={fieldClass}>
                  <User className="w-4 h-4 text-muted shrink-0" />
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setError(''); }}
                    placeholder="mis. Satria"
                    autoComplete="name"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-ink mb-1.5">
                  Email
                </label>
                <div className={fieldClass}>
                  <Mail className="w-4 h-4 text-muted shrink-0" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="nama@email.com"
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Username */}
              <div>
                <label htmlFor="username" className="block text-xs font-bold text-ink mb-1.5">
                  Username
                </label>
                <div className={fieldClass}>
                  <AtSign className="w-4 h-4 text-muted shrink-0" />
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => { setUsername(e.target.value); setError(''); }}
                    placeholder="mis. satria"
                    autoComplete="username"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="new-password" className="block text-xs font-bold text-ink mb-1.5">
                  Password
                </label>
                <div className={fieldClass}>
                  <Lock className="w-4 h-4 text-muted shrink-0" />
                  <input
                    id="new-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    placeholder="Minimal 6 karakter"
                    autoComplete="new-password"
                    className={inputClass}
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

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirm-password" className="block text-xs font-bold text-ink mb-1.5">
                  Konfirmasi Password
                </label>
                <div className={fieldClass}>
                  <Lock className="w-4 h-4 text-muted shrink-0" />
                  <input
                    id="confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                    placeholder="Ulangi password"
                    autoComplete="new-password"
                    className={inputClass}
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-600">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full gap-2">
                <UserPlus className="w-4 h-4" />
                <span>Buat Akun & Mulai</span>
              </Button>
            </form>

            <p className="text-[11px] text-muted leading-relaxed text-center">
              Akun dibuat secara lokal untuk keperluan demo prototype. Data tersimpan
              di browser kamu masing-masing.
            </p>
          </div>

          {/* Switch to login */}
          <p className="text-center text-sm text-muted">
            Sudah punya akun?{' '}
            <Link to="/login" className="font-bold text-primary hover:text-primary-dark transition-colors">
              Masuk di sini
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}