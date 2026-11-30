import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData.js';

const SKILL_PREVIEW_LIMIT = 2;

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedCats, setExpandedCats] = useState(() => new Set());

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const toggleCategoryExpand = (catId) => {
    setExpandedCats((prev) => {
      const next = new Set(prev);
      if (next.has(catId)) next.delete(catId);
      else next.add(catId);
      return next;
    });
  };

  return (
    <section id="skills" className="ed-section" aria-labelledby="skills-heading">
      <div className="ed-rule" />

      <div className="ed-header-split">
        <div>
          <p className="ed-eyebrow">
            <span className="hero-meta-dot" aria-hidden="true" />
            <span>02 — TECHNICAL SKILLS</span>
          </p>
          <h2 id="skills-heading" className="ed-title">
            EVIDENCE-BACKED <span className="ed-accent">STACK.</span>
          </h2>
        </div>

        <div className="ed-header-aside">
          <p className="ed-lead">
            Every listed skill links directly to verified repository code, pull requests, or
            problem-solving records—no unsubstantiated claims.
          </p>
          <div className="ed-filter-pills" role="tablist" aria-label="Filter skill category">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`ed-filter-pill${activeCategory === 'all' ? ' is-active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              ALL
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`ed-filter-pill${activeCategory === cat.id ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="skills-categories">
        {visibleCategories.map((cat, cIdx) => {
          const isCatExpanded =
            activeCategory !== 'all' || expandedCats.has(cat.id);
          const hasOverflow = cat.items.length > SKILL_PREVIEW_LIMIT && activeCategory === 'all';
          const hiddenCount = cat.items.length - SKILL_PREVIEW_LIMIT;

          return (
            <div key={cat.id} className="skills-category-block">
              <div className="skills-cat-head">
                <span className="skills-cat-index">0{cIdx + 1}</span>
                <h3 className="skills-cat-title">{cat.title}</h3>
              </div>

              <div className="skills-table">
                {cat.items.map((skill, sIdx) => {
                  const isHidden = !isCatExpanded && sIdx >= SKILL_PREVIEW_LIMIT;
                  return (
                    <article
                      key={skill.name}
                      className={`skill-row${isHidden ? ' is-preview-hidden' : ''}`}
                    >
                      <div className="skill-name-col">
                        <h4 className="skill-name">{skill.name}</h4>
                        <span className="skill-evidence-tag">{skill.evidenceLabel}</span>
                      </div>
                      <p className="skill-app-col">{skill.application}</p>
                      <a
                        href={skill.evidenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-pill-link"
                      >
                        VERIFY CODE ↗
                      </a>
                    </article>
                  );
                })}
              </div>

              {hasOverflow && (
                <div className="ed-view-all-row">
                  <button
                    type="button"
                    className="ed-view-all-btn"
                    aria-expanded={isCatExpanded}
                    onClick={() => toggleCategoryExpand(cat.id)}
                  >
                    {isCatExpanded
                      ? `SHOW LESS (${cat.title})`
                      : `VIEW ALL ${cat.items.length} IN ${cat.title} (+${hiddenCount})`}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
