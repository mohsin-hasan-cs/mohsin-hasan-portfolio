import { EDUCATION } from '../../data';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Education</span>
        <h2 className="section-title">Academic background</h2>
      </div>

      <div className="edu-list">
        {EDUCATION.map((edu, i) => (
          <div className="edu-card card" key={i}>
            <div className="edu-icon-col">
              <div className="edu-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
            </div>
            <div className="edu-content">
              <div className="edu-top">
                <div>
                  <h3 className="edu-institution">{edu.institution}</h3>
                  {edu.location && (
                    <p className="edu-location">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{display:'inline', verticalAlign:'middle', marginRight:'3px', marginBottom:'1px'}}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                      </svg>
                      {edu.location}
                    </p>
                  )}
                  <p className="edu-degree">{edu.degree}{edu.field ? ` — ${edu.field}` : ''}</p>
                </div>
                <span className="edu-period">{edu.period}</span>
              </div>
              {edu.grade && <p className="edu-grade">{edu.grade}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
