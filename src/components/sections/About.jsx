import { ABOUT_PARAGRAPHS, STATS } from '../../data';

const STAT_ICONS = [
  // clock
  'M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm1-8h4v2h-6V7h2v5z',
  // globe
  'M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 14.93V15a1 1 0 0 0-1-1H7v-2l2-2V8H7.5A7.5 7.5 0 0 1 19.43 11H17a1 1 0 0 0-1 1v2h-4v2.93z',
  // layers
  'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  // users
  'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-header">
        <span className="section-eyebrow">About me</span>
        <h2 className="section-title">A bit about me</h2>
      </div>

      <div className="about-layout">
        <div className="about-text">
          {ABOUT_PARAGRAPHS.map((para, i) => (
            <p key={i} className="about-para">{para}</p>
          ))}
        </div>

        <div className="about-metrics">
          {STATS.map(({ value, label }, i) => (
            <div className="metric-card card" key={label}>
              <svg className="metric-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d={STAT_ICONS[i]} />
              </svg>
              <span className="metric-value">{value}</span>
              <span className="metric-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
