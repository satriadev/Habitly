export function downloadPng(dataUrl, filename) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  link.click();
}

export function blobToFile(blob, filename) {
  return new File([blob], filename, { type: blob.type });
}

export function supportsShareFiles() {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [new File([], 'test.png', { type: 'image/png' })] })
  );
}

export function canNativeShare() {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

export async function shareStreakFile(blob, filename, title, text) {
  if (!canNativeShare()) return false;
  const file = blobToFile(blob, filename);
  if (supportsShareFiles()) {
    try {
      await navigator.share({ files: [file], title, text });
      return true;
    } catch (e) {
      if (e && e.name === 'AbortError') return true;
      return false;
    }
  }
  try {
    await navigator.share({ title, text });
    return true;
  } catch (e) {
    if (e && e.name === 'AbortError') return true;
    return false;
  }
}