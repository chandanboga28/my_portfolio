import { useState } from 'react';
import { PROFILE } from '../data/portfolioData.js';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get('name')?.toString().trim() || '';
    const email = fd.get('email')?.toString().trim() || '';
    const subject = fd.get('subject')?.toString().trim() || 'Portfolio Inquiry';
    const message = fd.get('message')?.toString().trim() || '';
    const mailSubject = encodeURIComponent(`[Portfolio] ${subject} — ${name}`);
    const mailBody = encodeURIComponent(
      `Hello Chandan,\n\n${message}\n\n---\nFrom: ${name}\nReply to: ${email}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="ed-section ed-section-contact" aria-labelledby="contact-heading">
      <div className="ed-rule" />

      <div className="contact-split">
        <div className="contact-left">
          <p className="ed-eyebrow">
            <span className="hero-meta-dot" aria-hidden="true" />
            <span>06 — CONTACT</span>
          </p>
          <h2 id="contact-heading" className="ed-title">
            LET&apos;S <span className="ed-accent">CONNECT.</span>
          </h2>
          <p className="ed-lead contact-lead">
            Open to software engineering and AI/ML internships, open-source collaboration, and
            building practical developer products. GitHub handle matches all course S&amp;AI pull
            request submissions ({PROFILE.githubHandle}).
          </p>

          <div className="contact-actions-grid">
            <a href={`mailto:${PROFILE.email}`} className="ed-solid-pill">
              EMAIL: {PROFILE.email} ↗
            </a>
            <button type="button" className="ed-cream-pill" onClick={handleCopyEmail}>
              {copied ? 'EMAIL COPIED' : 'COPY EMAIL ADDRESS'}
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-cream-pill"
            >
              GITHUB ({PROFILE.githubHandle}) ↗
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-cream-pill"
            >
              LINKEDIN ↗
            </a>
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="contact-name">YOUR NAME</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your full name"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">YOUR EMAIL</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@domain.com"
                required
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-subject">SUBJECT</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Internship opportunity or technical collaboration"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">MESSAGE</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Write your note here"
              required
            />
          </div>

          <button type="submit" className="ed-solid-pill contact-submit-btn">
            OPEN IN EMAIL CLIENT →
          </button>
        </form>
      </div>

      <footer className="ed-footer">
        <span>CHANDAN BOGA · B.TECH CSE · NEWTON SCHOOL OF TECHNOLOGY, PUNE</span>
        <div className="ed-footer-links">
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#contributions">S&amp;AI PRs</a>
          <a href="#work">PROJECTS</a>
          <a href="#resume">EDUCATION</a>
        </div>
      </footer>
    </section>
  );
}
