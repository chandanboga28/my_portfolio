const PRIMARY_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'RESUME', href: '#resume' },
];

export default function PillNav() {
  return (
    <header className="hero-topbar">
      <nav className="pill-nav" aria-label="Primary navigation">
        <div className="pill-group" role="list">
          {PRIMARY_LINKS.map((item) => (
            <a key={item.label} href={item.href} className="pill-link" role="listitem">
              {item.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="pill-cta">
          LET&apos;S TALK
        </a>
      </nav>
    </header>
  );
}
