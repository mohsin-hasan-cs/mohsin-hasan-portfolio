import { SKILLS } from '../../data';

const CATEGORY_ICONS = {
  'Core framework':       'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  'Architecture':         'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  'State management':     'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z',
  'UI & styling':         'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
  'Testing & quality':    'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3',
  'Tools & workflow':     'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  'Leadership & practices':'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Skills</span>
        <h2 className="section-title">What I work with</h2>
      </div>

      {SKILLS.some(s => s.category === 'Tools & workflow') && (
        <p className="skills-note">✦ Docker &amp; Kubernetes — basics, actively expanding</p>
      )}

      <div className="skills-grid">
        {SKILLS.map(({ category, color, items }) => (
          <div className="skill-card card" key={category}>
            <div className={`skill-card-accent ${color}`} aria-hidden="true" />
            <div className="skill-card-body">
              <div className="skill-card-header">
                <svg className={`skill-card-icon ${color}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={CATEGORY_ICONS[category]} />
                </svg>
                <p className="skill-group-label">{category}</p>
              </div>
              <div className="skill-tags">
                {items.map((item) => (
                  <span className={`tag ${color}`} key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
