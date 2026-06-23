/**
 * Converts any Google Drive URL to a direct download URL.
 *
 * Handles these formats:
 *   https://drive.google.com/file/d/FILE_ID/view?usp=sharing  (share link)
 *   https://drive.google.com/open?id=FILE_ID
 *   https://drive.google.com/uc?export=download&id=FILE_ID    (already correct)
 *
 * For non-Google-Drive URLs, returns the URL unchanged.
 */
export function getResumeDownloadUrl(url) {
  if (!url || url === '#') return url;
  if (url.includes('uc?export=download')) return url;

  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) {
    return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
  }

  const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch) {
    return `https://drive.google.com/uc?export=download&id=${idMatch[1]}`;
  }

  return url;
}

export function openResume(url) {
  const downloadUrl = getResumeDownloadUrl(url);
  if (!downloadUrl || downloadUrl === '#') {
    alert('Resume link coming soon — check back shortly!');
    return;
  }
  window.open(downloadUrl, '_blank', 'noopener,noreferrer');
}
