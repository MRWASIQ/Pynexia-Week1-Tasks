import { useState } from 'react';

const LINKS = ['Home', 'Courses', 'Training', 'About', 'Contact'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');

  const handleLinkClick = (link) => {
    setActive(link);
    setMenuOpen(false);
  };

  return (
    <div className="page">
      <header className="navbar">
        <div className="logo">Brand</div>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {LINKS.map((link) => (
            <button
              key={link}
              className={`nav-link ${active === link ? 'active' : ''}`}
              onClick={() => handleLinkClick(link)}
            >
              {link}
            </button>
          ))}
        </nav>
      </header>

      <main className="content">
        <h1>Current page: {active}</h1>
        <p>Resize the window to see the mobile drawer. Tap the hamburger button to open it.</p>
      </main>
    </div>
  );
}
