import { EXPERIENCE } from '../../data';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">Where I've worked</h2>
      </div>

      <div className="exp-list">
        {EXPERIENCE.map((job) => (
          <div className={`exp-card card exp-card--${job.accentColor}`} key={job.company}>
            <div className="exp-card-top">
              <div>
                <div className="exp-company-row">
                  <span className="exp-company">{job.company}</span>
                  {job.badge && <span className="company-badge green">{job.badge}</span>}
                </div>
                <div className="exp-meta">
                  <span className="exp-role">{job.role}</span>
                  <span className="exp-sep" aria-hidden="true">·</span>
                  <span className="exp-period">{job.period}</span>
                  <span className="exp-sep" aria-hidden="true">·</span>
                  <span className="exp-location">{job.location}</span>
                </div>
              </div>
            </div>
            <ul className="exp-highlights">
              {job.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
