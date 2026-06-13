import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="kid-topbar">
        <a className="kid-logo" href="#top" aria-label="ABC of Islam home">
          <span className="kid-logo__bubble" aria-hidden="true">
            <span className="kid-logo__bubble-emoji">🌙</span>
          </span>
          <span className="kid-logo__text">ABC of <em>Islam</em></span>
        </a>

        <button className="kid-icon-btn kid-icon-btn--y" aria-label="Sound on" type="button">
          <span>🔊</span>
        </button>
        <button className="kid-icon-btn kid-icon-btn--p" aria-label="Language" type="button">
          <span>🌍</span>
        </button>
        <button
          className="kid-icon-btn kid-icon-btn--g kid-hamburger"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          type="button"
        >
          <span></span><span></span><span></span>
        </button>
      </header>

      <nav className="kid-drawer" hidden={!open} aria-label="Primary">
        <a href="#topics" onClick={() => setOpen(false)}>🎪 Topics</a>
        <a href="#levels" onClick={() => setOpen(false)}>🌱 My Level</a>
        <a href="#story" onClick={() => setOpen(false)}>📖 Story Time</a>
        <a href="#parents" onClick={() => setOpen(false)}>👨‍👩‍👧 Grown-Ups</a>
        <button
          className="kid-btn kid-btn--orange"
          style={{ justifyContent: 'center' }}
          type="button"
        >
          <span>Let's Go!</span>
          <span className="kid-btn__icon">✨</span>
        </button>
      </nav>
    </>
  );
}
