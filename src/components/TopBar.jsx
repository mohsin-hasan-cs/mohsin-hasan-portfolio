import { PERSONAL, RESUME_URL } from '../data';
import { openResume } from '../utils/resumeDownload';

export default function TopBar({ theme, onToggle }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleResume = () => openResume(RESUME_URL);

  return (
    <header className="topbar">
      <button className="topbar-brand" onClick={scrollToTop} aria-label="Scroll to top">
        <span className="code-bracket">&lt;</span>
        <span className="code-name">Mohsin</span>
        <span className="code-slash"> /</span>
        <span className="code-bracket">&gt;</span>
      </button>

      <span className="topbar-role">{PERSONAL.title}</span>

      <div className="topbar-actions">
        <button className="theme-toggle" onClick={onToggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          )}
        </button>
        <button className="btn-resume" onClick={handleResume}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          Resume
        </button>
      </div>
    </header>
  );
}
