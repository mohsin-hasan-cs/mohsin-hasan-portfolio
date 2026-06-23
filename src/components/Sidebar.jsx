import { PERSONAL, NAV_ITEMS } from '../data';

export default function Sidebar({ activeId }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className="sidebar" aria-label="Site navigation">
      <nav className="sidebar-nav">
        <p className="sidebar-nav-label">Navigate</p>
        <ul role="list">
          {NAV_ITEMS.map(({ id, label, icon }) => (
            <li key={id}>
              <button
                className={`nav-item ${activeId === id ? 'active' : ''}`}
                onClick={() => scrollTo(id)}
                aria-current={activeId === id ? 'true' : undefined}
              >
                <svg
                  className="nav-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={icon} />
                </svg>
                <span>{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-divider" />

      <div className="sidebar-stack">
        <p className="sidebar-nav-label">Stack</p>
        <div className="stack-tags">
          <span className="stack-tag blue">Angular</span>
          <span className="stack-tag purple">MFE</span>
          <span className="stack-tag teal">NgRx</span>
          <span className="stack-tag blue">RxJS</span>
          <span className="stack-tag neutral">TypeScript</span>
        </div>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-meta">
        <div className="sidebar-location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{PERSONAL.location}</span>
        </div>
        <div className="open-badge">
          <span className="pulse-dot" aria-hidden="true" />
          <span>{PERSONAL.openTo}</span>
        </div>
      </div>
    </aside>
  );
}
