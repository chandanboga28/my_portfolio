import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData.js';

const PROJECT_PREVIEW_LIMIT = 2;

export default function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const hiddenCount = PROJECTS.length - PROJECT_PREVIEW_LIMIT;

  return (
    <section id="work" className="ed-section" aria-labelledby="projects-heading">
      <div className="ed-rule" />

      <div className="ed-header-split">
        <div>
          <p className="ed-eyebrow">
            <span className="hero-meta-dot" aria-hidden="true" />
            <span>04 — FEATURED WORK &amp; PROJECTS</span>
          </p>
          <h2 id="projects-heading" className="ed-title">
            ENGINEERING <span className="ed-accent">BUILDS.</span>
          </h2>
        </div>

        <div className="ed-header-aside">
          <p className="ed-lead">
            Detailed engineering overviews of verified systems covering problem scope, architecture,
            stack, individual ownership, and source documentation.
          </p>
        </div>
      </div>

      <div className="projects-editorial-list">
        {PROJECTS.map((project, idx) => {
          const isHidden = !showAllProjects && idx >= PROJECT_PREVIEW_LIMIT;
          return (
            <article
              key={project.id}
              className={`project-showcase-block${isHidden ? ' is-preview-hidden' : ''}`}
            >
              <div className="project-top-bar">
                <div className="project-id-group">
                  <span className="project-num">{project.number}</span>
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>
                </div>
                <span className="project-context-pill">{project.context}</span>
              </div>

              <div className="project-body-grid">
                <div className="project-spec-col">
                  <div className="project-spec-cell">
                    <h4 className="project-spec-label">01 · PROBLEM STATEMENT</h4>
                    <p className="project-spec-text">{project.problem}</p>
                  </div>

                  <div className="project-spec-cell">
                    <h4 className="project-spec-label">02 · SOLUTION &amp; ARCHITECTURE</h4>
                    <p className="project-spec-text">{project.architecture}</p>
                  </div>
                </div>

                <div className="project-spec-col">
                  <div className="project-spec-cell">
                    <h4 className="project-spec-label">03 · INDIVIDUAL CONTRIBUTION</h4>
                    <p className="project-spec-text">{project.contribution}</p>
                    <p className="project-team-note">{project.teamNote}</p>
                  </div>

                  <div className="project-spec-cell">
                    <h4 className="project-spec-label">04 · TECHNOLOGY STACK</h4>
                    <div className="project-tech-pills">
                      {project.stack.map((tech) => (
                        <span key={tech} className="project-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="project-links-row">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link.primary ? 'ed-solid-pill' : 'ed-cream-pill'}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {hiddenCount > 0 && (
        <div className="ed-view-all-row">
          <button
            type="button"
            className="ed-view-all-btn"
            aria-expanded={showAllProjects}
            onClick={() => setShowAllProjects((v) => !v)}
          >
            {showAllProjects
              ? 'SHOW TOP 2 PROJECTS ONLY (−)'
              : `VIEW ALL ${PROJECTS.length} PROJECTS (+${hiddenCount})`}
          </button>
        </div>
      )}
    </section>
  );
}
