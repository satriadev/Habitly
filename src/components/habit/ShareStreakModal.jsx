import { useEffect, useRef, useState } from 'react';
import { toPng, toBlob } from 'html-to-image';
import { X, Download, Share2, Loader2 } from 'lucide-react';
import { useHabit } from '../../context/HabitContext';
import StreakShareCard from './StreakShareCard';
import { downloadPng, shareStreakFile } from '../../utils/share';

function buildFilename(name) {
  const safeName = (name || 'pengguna').toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '');
  const datePart = new Date().toISOString().split('T')[0];
  return `habitly-streak-${safeName || 'pengguna'}-${datePart}.png`;
}

export default function ShareStreakModal({ open, onClose }) {
  const { state } = useHabit();
  const { user } = state;
  const captureRef = useRef(null);
  const previewRef = useRef(null);
  const [scale, setScale] = useState(0.25);
  const [busy, setBusy] = useState(null);

  useEffect(() => {
    if (!open) return;
    const measure = () => {
      const el = previewRef.current;
      if (el) setScale(el.clientWidth / 1080);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [open]);

  if (!open) return null;

  const filename = buildFilename(user.name);

  const capture = async () => {
    if (!captureRef.current) throw new Error('Kartu belum siap');
    await document.fonts.ready;
    return captureRef.current;
  };

  const handleDownload = async () => {
    setBusy('download');
    try {
      const node = await capture();
      const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true });
      downloadPng(dataUrl, filename);
    } catch (e) {
      console.error('Gagal membuat gambar:', e);
      window.alert('Gagal membuat gambar. Coba lagi.');
    } finally {
      setBusy(null);
    }
  };

  const handleShare = async () => {
    setBusy('share');
    try {
      const node = await capture();
      const blob = await toBlob(node, { pixelRatio: 2, cacheBust: true });
      if (!blob) throw new Error('Blob kosong');
      const shared = await shareStreakFile(
        blob,
        filename,
        `Streak ${user.name} di Habitly`,
        `Aku punya streak ${state.streak.current} hari di Habitly! Gabung bareng — Small habits. Better days.`
      );
      if (!shared) {
        downloadPng(URL.createObjectURL(blob), filename);
      }
    } catch (e) {
      console.error('Gagal membagikan gambar:', e);
      window.alert('Gagal membagikan gambar. Coba lagi.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Bagikan streak"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-5 sm:p-6 w-full max-w-md shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-ink">Bagikan Streak</h2>
            <p className="text-xs text-muted">Export kartu streak-mu sebagai gambar.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-muted hover:text-ink hover:bg-gray-100 transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preview (scaled) */}
        <div
          ref={previewRef}
          className="w-full rounded-2xl border border-gray-200 overflow-hidden bg-surface"
          style={{ height: 1080 * scale }}
        >
          <div
            style={{ width: 1080, height: 1080, transform: `scale(${scale})`, transformOrigin: 'top left' }}
          >
            <StreakShareCard />
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button
            onClick={handleDownload}
            disabled={busy !== null}
            className="flex-1 py-3 rounded-2xl text-sm font-bold border border-gray-200 bg-white text-ink hover:bg-gray-50 transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-2"
          >
            {busy === 'download' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            <span>Unduh Gambar</span>
          </button>
          <button
            onClick={handleShare}
            disabled={busy !== null}
            className="flex-1 py-3 rounded-2xl text-sm font-bold bg-primary text-white hover:bg-primary-dark shadow-sm transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-2"
          >
            {busy === 'share' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />}
            <span>Bagikan</span>
          </button>
        </div>

        <p className="text-[11px] text-muted text-center mt-3">
          Gambar dihasilkan di browser kamu. Jika perangkat tidak mendukung share sheet,
          gambar otomatis diunduh.
        </p>
      </div>

      {/* Capture source (offscreen, unscaled) */}
      <div
        className="fixed"
        style={{ left: -9999, top: 0, width: 1080, height: 1080, pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <StreakShareCard ref={captureRef} />
      </div>
    </div>
  );
}