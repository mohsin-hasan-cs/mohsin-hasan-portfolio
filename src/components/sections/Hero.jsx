import { PERSONAL, STATS, RESUME_URL } from '../../data';

export default function Hero() {
  const handleResume = () => {
    if (RESUME_URL === '#') { alert('Resume link coming soon!'); return; }
    window.open(RESUME_URL, '_blank');
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="section hero-section">
      <div className="hero-left">
        <div className="open-status">
          <span className="pulse-dot" aria-hidden="true" />
          <span>{PERSONAL.openTo}</span>
        </div>

        <p className="hero-prefix">Hi, I'm</p>
        <h1 className="hero-name">{PERSONAL.name}.</h1>
        <p className="hero-tagline">
          I build enterprise frontends that{' '}
          <span className="tagline-highlight">scale.</span>
        </p>

        <p className="hero-bio">
          Senior frontend engineer at <strong>Publicis Sapient</strong> with 10+ years of experience architecting
          scalable, modular web applications. I specialize in <strong>Angular</strong> and{' '}
          <strong>Microfrontend Architecture</strong> — building platforms that handle real-world complexity.
          Previously shipped features for <strong>Google&apos;s Blogger.com</strong> and enterprise shipping
          systems for <strong>UPS</strong>.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={scrollToProjects}>
            View my work
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </button>
          <a href={`mailto:${PERSONAL.email}`} className="btn-secondary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" />
            </svg>
            Get in touch
          </a>
          <button className="btn-ghost" onClick={handleResume}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download Resume
          </button>
        </div>

        <div className="hero-info-row">
          <span className="hero-info-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {PERSONAL.location}
          </span>
          <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="hero-info-item hero-info-link">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            LinkedIn
          </a>
          <a href={`mailto:${PERSONAL.email}`} className="hero-info-item hero-info-link">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6"/></svg>
            {PERSONAL.email}
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="avatar-scene">
          <div className="avatar-circle">
            <span className="avatar-initials">{PERSONAL.initials}</span>
          </div>

          <div className="avatar-tag avatar-tag-1">
            <span className="avatar-tag-dot blue" aria-hidden="true" />
            Angular · TypeScript
          </div>
          <div className="avatar-tag avatar-tag-2">
            <span className="avatar-tag-dot purple" aria-hidden="true" />
            MFE · NgRx
          </div>
        </div>

        <div className="hero-stats">
          {STATS.map(({ value, label }) => (
            <div className="stat-chip" key={label}>
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
