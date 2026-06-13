type Card = { icon: string; title: string; blurb: string };

const CARDS: Card[] = [
  { icon: '🛡️', title: 'Safe by design', blurb: 'No chat. No strangers. No ads. Just stories.' },
  { icon: '📚', title: 'Print & read',   blurb: 'Take it offline! Worksheets and eBooks for the road.' },
  { icon: '🔊', title: '16 languages',   blurb: 'From Arabic to Urdu. Listen in the language of home.' },
  { icon: '💚', title: 'Free for all',   blurb: 'Pay it forward. Sadaqah Jariyah, one child at a time.' },
];

export default function Parents() {
  return (
    <section className="kid-section kid-grown" id="parents">
      <div className="kid-section__head">
        <span className="kid-badge kid-badge--dark"><span>👨‍👩‍👧</span><span>Hey, grown-ups!</span><span>👨‍👩‍👧</span></span>
        <h2 className="kid-title">A safe place for your child</h2>
        <p className="kid-sub">We built this with love — and with your trust in mind.</p>
      </div>

      <div className="kid-grown-grid">
        {CARDS.map(c => (
          <div key={c.title} className="kid-grown-card">
            <div className="kid-grown-card__icon" aria-hidden="true">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.blurb}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
