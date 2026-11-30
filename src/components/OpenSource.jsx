import { useState } from 'react';
import { PROFILE, SAI_PULL_REQUESTS } from '../data/portfolioData.js';

const PR_PREVIEW_LIMIT = 3;

export default function OpenSource() {
  const [showAllPrs, setShowAllPrs] = useState(false);
  const [expandedIds, setExpandedIds] = useState(() => new Set(['R02-T021']));

  const allDetailsExpanded = expandedIds.size === SAI_PULL_REQUESTS.length;

  const togglePrDetails = (taskId) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
  };

  const toggleAllDetails = () => {
    if (allDetailsExpanded) {
      setExpandedIds(new Set());
    } else {
      setShowAllPrs(true);
      setExpandedIds(new Set(SAI_PULL_REQUESTS.map((pr) => pr.taskId)));
    }
  };

  const hiddenCount = SAI_PULL_REQUESTS.length - PR_PREVIEW_LIMIT;

  return (
    <section
      id="contributions"
      className="ed-section"
      aria-labelledby="opensource-heading"
    >
      <div className="ed-rule" />

      <div className="ed-header-split">
        <div>
          <p className="ed-eyebrow">
            <span className="hero-meta-dot" aria-hidden="true" />
            <span>03 — S&amp;AI OPEN-SOURCE CONTRIBUTIONS</span>
          </p>
          <h2 id="opensource-heading" className="ed-title">
            10 VERIFIED <span className="ed-accent">PULL REQUESTS.</span>
          </h2>
        </div>

        <div className="ed-header-aside">
          <p className="ed-lead">
            Submitted to{' '}
            <a
              href={PROFILE.saiRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-inline-link"
            >
              S-AI-Projects/public-apis
            </a>{' '}
            under GitHub handle{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-inline-link"
            >
              {PROFILE.githubHandle}
            </a>
            . Showing the first {PR_PREVIEW_LIMIT} entries below—use View All to inspect all 10 pull
            requests with changed files and rationales.
          </p>
          <div className="oss-toolbar">
            <a
              href={PROFILE.saiRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-solid-pill"
            >
              S-AI-PROJECTS/PUBLIC-APIS ↗
            </a>
            <button
              type="button"
              className="ed-cream-pill"
              onClick={toggleAllDetails}
            >
              {allDetailsExpanded ? 'COLLAPSE DETAILS (−)' : 'EXPAND ALL 10 (+)'}
            </button>
          </div>
        </div>
      </div>

      <div className="oss-list" role="list" aria-label="S&AI Pull Requests">
        {SAI_PULL_REQUESTS.map((pr, idx) => {
          const isHidden = !showAllPrs && idx >= PR_PREVIEW_LIMIT;
          const isOpen = expandedIds.has(pr.taskId);
          return (
            <article
              key={pr.taskId}
              className={`oss-item${isOpen ? ' is-open' : ''}${isHidden ? ' is-preview-hidden' : ''}`}
              role="listitem"
            >
              <div className="oss-summary-row">
                <div className="oss-id-cluster">
                  <span className="oss-task-id">{pr.taskId}</span>
                  <span className="oss-pr-num">PR {pr.prNumber}</span>
                  <span className="oss-status-badge">{pr.status.toUpperCase()}</span>
                </div>

                <div className="oss-title-cluster">
                  <h3 className="oss-pr-title">{pr.title}</h3>
                  <p className="oss-pr-brief">{pr.modifications}</p>
                </div>

                <div className="oss-actions-cluster">
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-pill-link"
                  >
                    OPEN PR ↗
                  </a>
                  <button
                    type="button"
                    className="oss-expand-btn"
                    aria-expanded={isOpen}
                    onClick={() => togglePrDetails(pr.taskId)}
                  >
                    {isOpen ? 'LESS −' : 'DETAILS +'}
                  </button>
                </div>
              </div>

              <div className={`oss-details-panel${isOpen ? '' : ' is-preview-hidden'}`}>
                <div className="oss-detail-grid">
                  <div className="oss-detail-cell">
                    <span className="oss-detail-label">PROBLEM ADDRESSED</span>
                    <p>{pr.problem}</p>
                  </div>
                  <div className="oss-detail-cell">
                    <span className="oss-detail-label">TECHNICAL RATIONALE</span>
                    <p>{pr.rationale}</p>
                  </div>
                  <div className="oss-detail-cell">
                    <span className="oss-detail-label">CODE MODIFICATIONS</span>
                    <p>{pr.modifications}</p>
                  </div>
                  <div className="oss-detail-cell">
                    <span className="oss-detail-label">MODIFIED FILES</span>
                    <ul className="oss-file-list">
                      {pr.files.map((f) => (
                        <li key={f}>
                          <code>{f}</code>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="ed-view-all-row">
        <button
          type="button"
          className="ed-view-all-btn"
          aria-expanded={showAllPrs}
          onClick={() => setShowAllPrs((v) => !v)}
        >
          {showAllPrs
            ? 'SHOW TOP 3 PULL REQUESTS ONLY (−)'
            : `VIEW ALL ${SAI_PULL_REQUESTS.length} PULL REQUESTS (+${hiddenCount})`}
        </button>
      </div>
    </section>
  );
}
