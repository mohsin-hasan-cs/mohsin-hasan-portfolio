import { useState } from 'react';
import { PROJECTS, COMPANIES } from '../../data';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.company === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Projects</span>
        <h2 className="section-title">Things I've built</h2>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Filter projects by company">
        {COMPANIES.map((company) => (
          <button
            key={company}
            className={`filter-tab ${activeFilter === company ? 'active' : ''}`}
            onClick={() => setActiveFilter(company)}
            role="tab"
            aria-selected={activeFilter === company}
          >
            {company}
            <span className="filter-count">
              {company === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.company === company).length}
            </span>
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map((project) => (
          <article className={`project-card card ${project.featured ? 'project-card--featured' : ''}`} key={project.id}>
            <div className="project-card-inner">
              <div className="project-card-top">
                <div className="project-title-row">
                  <h3 className="project-name">{project.name}</h3>
                  <span className={`client-badge ${project.clientColor}`}>{project.clientLabel}</span>
                </div>
                <p className="project-domain">{project.domain}</p>
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="project-stack">
                {project.stack.map(({ label, color }) => (
                  <span className={`tag ${color}`} key={label}>{label}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
