const LINKS = [
  { label: '👨‍👩‍👧 For Parents', href: '#' },
  { label: '🛡️ Privacy',       href: '#' },
  { label: '📜 Terms',         href: '#' },
  { label: '💌 Contact',       href: '#' },
  { label: '💚 Donate',        href: '#' },
  { label: '🌟 About',         href: '#' },
];

export default function Footer() {
  return (
    <footer className="kid-footer">
      <div className="kid-footer__inner">
        <div className="kid-footer__brand">
          <span className="kid-logo__bubble" aria-hidden="true">
            <span className="kid-logo__bubble-emoji">🌙</span>
          </span>
          <strong>ABC of Islam</strong>
          <p>A big, happy garden of stories for Muslim kids everywhere. 💚</p>
        </div>
        <div className="kid-footer__cols">
          {LINKS.map(l => (
            <a key={l.label} href={l.href}>{l.label}</a>
          ))}
        </div>
        <p className="kid-footer__love">
          Made with <span className="kid-heart">♥</span> for little Muslims everywhere.
        </p>
      </div>
    </footer>
  );
}
