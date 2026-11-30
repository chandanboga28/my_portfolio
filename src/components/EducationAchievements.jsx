import { useState } from 'react';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolioData.js';

const EDU_PREVIEW_LIMIT = 2;
const ACH_PREVIEW_LIMIT = 2;

export default function EducationAchievements() {
  const [showAllEdu, setShowAllEdu] = useState(false);
  const [showAllAch, setShowAllAch] = useState(false);

  return (
    <section
      id="resume"
      className="ed-section"
      aria-labelledby="education-heading"
    >
      <div className="ed-rule" />

      <div className="ed-header-split">
        <div>
          <p className="ed-eyebrow">
            <span className="hero-meta-dot" aria-hidden="true" />
            <span>05 — EDUCATION &amp; ACHIEVEMENTS</span>
          </p>
          <h2 id="education-heading" className="ed-title">
            ACADEMICS &amp; <span className="ed-accent">RECORDS.</span>
          </h2>
        </div>

        <div className="ed-header-aside">
          <p className="ed-lead">
            Academic timeline, expected B.Tech graduation details, and verifiable competition and
            engineering accomplishments.
          </p>
        </div>
      </div>

      <div className="edu-ach-split">
        {/* LEFT: EDUCATION */}
        <div className="edu-column">
          <h3 className="ed-subcolumn-title">EDUCATION</h3>
          <div className="edu-list">
            {EDUCATION.map((item, idx) => {
              const isHidden = !showAllEdu && idx >= EDU_PREVIEW_LIMIT;
              return (
                <article
                  key={item.institution}
                  className={`edu-card${isHidden ? ' is-preview-hidden' : ''}`}
                >
                  <div className="edu-card-top">
                    <h4 className="edu-institution">{item.institution}</h4>
                    <span className="edu-period-badge">{item.period}</span>
                  </div>
                  <p className="edu-degree">{item.degree}</p>
                  <p className="edu-detail">{item.detail}</p>
                  <p className="edu-location">{item.location}</p>
                </article>
              );
            })}
          </div>
          {EDUCATION.length > EDU_PREVIEW_LIMIT && (
            <div className="ed-view-all-row">
              <button
                type="button"
                className="ed-view-all-btn"
                aria-expanded={showAllEdu}
                onClick={() => setShowAllEdu((v) => !v)}
              >
                {showAllEdu
                  ? 'SHOW LESS (−)'
                  : `VIEW ALL ${EDUCATION.length} EDUCATION (+${EDUCATION.length - EDU_PREVIEW_LIMIT})`}
              </button>
            </div>
          )}
        </div>

        {/* RIGHT: ACHIEVEMENTS */}
        <div className="ach-column">
          <h3 className="ed-subcolumn-title">VERIFIED ACHIEVEMENTS</h3>
          <div className="ach-list">
            {ACHIEVEMENTS.map((ach, idx) => {
              const isHidden = !showAllAch && idx >= ACH_PREVIEW_LIMIT;
              return (
                <article
                  key={ach.title}
                  className={`ach-card${isHidden ? ' is-preview-hidden' : ''}`}
                >
                  <div className="ach-card-top">
                    <h4 className="ach-title">{ach.title}</h4>
                    <span className="ach-date">{ach.date}</span>
                  </div>
                  <p className="ach-desc">{ach.description}</p>
                  {ach.evidenceNote && (
                    <p className="ach-note">{ach.evidenceNote}</p>
                  )}
                  <div className="ach-links-row">
                    {ach.links.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-pill-link"
                      >
                        {lnk.label}
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
          {ACHIEVEMENTS.length > ACH_PREVIEW_LIMIT && (
            <div className="ed-view-all-row">
              <button
                type="button"
                className="ed-view-all-btn"
                aria-expanded={showAllAch}
                onClick={() => setShowAllAch((v) => !v)}
              >
                {showAllAch
                  ? 'SHOW LESS (−)'
                  : `VIEW ALL ${ACHIEVEMENTS.length} ACHIEVEMENTS (+${ACHIEVEMENTS.length - ACH_PREVIEW_LIMIT})`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
