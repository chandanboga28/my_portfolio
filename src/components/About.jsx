import { useEffect, useRef, useState } from 'react';

const ABOUT_META = [
  { label: 'LOCATION', value: 'PUNE, INDIA' },
  { label: 'DEGREE & YEAR', value: 'B.TECH CSE (AI & ML) · YEAR 1 · NEWTON SCHOOL OF TECHNOLOGY, PUNE' },
];

const JOURNEY_STOPS = [
  { stage: 'NURSERY – CLASS 10', place: 'Godavarikhani, Telangana', current: false },
  { stage: 'CLASS 11 & 12', place: 'Hyderabad, Telangana', current: false },
  { stage: 'B.TECH CSE (AI & ML)', place: 'Pune, Maharashtra', current: true },
];

const QUICK_SECTIONS = [
  { label: '02 SKILLS', href: '#skills' },
  { label: '03 S&AI PRs (10)', href: '#contributions' },
  { label: '04 PROJECTS', href: '#work' },
  { label: '05 EDUCATION', href: '#resume' },
  { label: '06 CONTACT', href: '#contact' },
];

export default function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = Math.max(window.innerHeight, 1);
      const ratio = Math.max(-1, Math.min(1, (vh * 0.5 - rect.top) / vh));
      el.style.setProperty('--about-scroll', ratio.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`about-stage${visible ? ' is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="about-rule" aria-hidden="true" />

      <div className="about-header-row">
        <p className="about-eyebrow">
          <span className="hero-meta-dot" aria-hidden="true" />
          <span>01 — ABOUT ME</span>
        </p>

        <div className="about-geo-mark" aria-hidden="true">
          <svg viewBox="0 0 64 16" fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="8" cy="8" r="5.5" />
            <line x1="20" y1="8" x2="44" y2="8" />
            <rect x="50" y="2.5" width="11" height="11" />
          </svg>
        </div>
      </div>

      <div className="about-grid">
        {/* LEFT COLUMN */}
        <div className="about-left">
          <h2 id="about-heading" className="about-heading">
            <span className="about-heading-line">NOT JUST</span>
            <br />
            <span className="about-heading-line">
              ANOTHER <span className="about-heading-accent">DEVELOPER.</span>
            </span>
          </h2>

          <div className="about-left-meta-wrap">
            <div className="about-geo-axis" aria-hidden="true">
              <span className="geo-cross">+</span>
              <span className="geo-hairline" />
              <span className="geo-square" />
            </div>

            <dl className="about-facts-list">
              {ABOUT_META.map((item) => (
                <div key={item.label} className="about-fact-row">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="about-journey-block">
            <p className="about-journey-heading">JOURNEY · CHILDHOOD TO PRESENT</p>
            <ol className="about-journey-list" aria-label="Educational journey timeline">
              {JOURNEY_STOPS.map((stop) => (
                <li
                  key={stop.stage}
                  className={`about-journey-item${stop.current ? ' is-current' : ''}`}
                >
                  <span className="journey-node" aria-hidden="true" />
                  <div className="journey-copy">
                    <span className="journey-stage">{stop.stage}</span>
                    <span className="journey-place">{stop.place}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="about-right">
          <p className="about-name-kicker">CHANDAN BOGA</p>

          <div className="about-copy-stack">
            <p className="about-paragraph about-lead">
              I&apos;m Chandan Boga, a first-year undergraduate pursuing a B.Tech in{' '}
              <span className="about-inline-mark">Computer Science and Engineering</span> at
              Newton School of Technology, Pune.
            </p>

            <p className="about-paragraph">
              My technical focus centers on AI/ML applications, backend and full-stack software
              development, Data Structures and Algorithms, and competitive programming. Through
              10 open-source API verification pull requests in <code>S-AI-Projects/public-apis</code>{' '}
              and hackathon builds including AMENDMENT, SwapStudy, and SolveLog, I focus on turning
              ideas into tested, schema-validated software. My current objective is securing
              software engineering and AI-related internship opportunities to build reliable developer
              tools and user-facing products.
            </p>
          </div>

          <blockquote className="about-quote-card">
            <span className="about-quote-bar" aria-hidden="true" />
            <p className="about-quote-text">
              &ldquo;Curiosity drives the build.{' '}
              <span className="about-quote-accent">Consistency drives the growth.</span>&rdquo;
            </p>
          </blockquote>

          <nav className="about-index-nav" aria-label="Portfolio section directory">
            {QUICK_SECTIONS.map((s) => (
              <a key={s.label} href={s.href} className="about-index-link">
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
