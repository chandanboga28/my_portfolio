import { useEffect, useRef } from 'react';
import MagneticDotGrid from './MagneticDotGrid.jsx';
import PillNav from './PillNav.jsx';
import portraitImg from '../assets/chandan-hero.webp';

const META_ITEMS = [
  'PUNE, INDIA',
  'COMPUTER SCIENCE STUDENT',
  'AI · DEVELOPMENT · PROBLEM SOLVING',
];

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
      el.style.setProperty('--scroll-shift', progress.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollExplore = () => {
    const aboutSection = document.getElementById('about');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    window.scrollBy({
      top: window.innerHeight * 0.85,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      className="hero-stage"
      aria-label="Chandan Boga — Portfolio Hero"
    >
      <MagneticDotGrid />
      <PillNav />

      {/* Studio portrait cutout layered between filled (z:1) and outlined (z:3) wordmark */}
      <figure className="hero-portrait-wrap" aria-hidden="true">
        <img
          src={portraitImg}
          alt=""
          className="hero-portrait-img"
          width="1122"
          height="1402"
          decoding="async"
        />
      </figure>

      <div className="hero-layout">
        <div className="hero-center-band">
          <ul className="hero-meta-list" aria-label="Profile highlights">
            {META_ITEMS.map((text, idx) => (
              <li
                key={text}
                className="hero-meta-item"
                style={{ '--stagger': idx }}
              >
                <span className="hero-meta-dot" aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <h1 className="hero-wordmark" aria-label="CHANDAN">
            <span className="hero-wordmark-fill">CHANDAN</span>
            <span className="hero-wordmark-outline" aria-hidden="true">
              CHANDAN
            </span>
          </h1>
        </div>

        <div className="hero-bottom-block">
          <p className="hero-tagline">
            <span className="tagline-dark">Building things that</span>
            <br />
            <span className="tagline-accent">make a difference.</span>
          </p>

          <button
            type="button"
            className="hero-scroll-trigger"
            onClick={handleScrollExplore}
          >
            <svg
              className="scroll-arrow-icon"
              viewBox="0 0 12 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="6" y1="1" x2="6" y2="12" />
              <polyline points="2.5 8.5 6 12 9.5 8.5" />
            </svg>
            <span>SCROLL TO EXPLORE</span>
          </button>
        </div>
      </div>
    </section>
  );
}
