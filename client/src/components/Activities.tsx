type Activity = {
  icon: string;
  title: string;
  blurb: string;
  cls: 'orange' | 'blue' | 'pink' | 'green' | 'purple' | 'yellow';
};

const ACTIVITIES: Activity[] = [
  { icon: '🎨', title: 'Color',     blurb: 'Pretty pictures to make', cls: 'orange' },
  { icon: '🧩', title: 'Puzzles',   blurb: 'Match and find',          cls: 'blue' },
  { icon: '🎵', title: 'Songs',     blurb: 'Sing and dance',          cls: 'pink' },
  { icon: '📝', title: 'Quizzes',   blurb: 'Test what you know',      cls: 'green' },
  { icon: '📚', title: 'Read',      blurb: 'Stories and books',       cls: 'purple' },
  { icon: '🎬', title: 'Watch',     blurb: 'Cute little videos',      cls: 'yellow' },
];

export default function Activities() {
  return (
    <section className="kid-section">
      <div className="kid-section__head">
        <span className="kid-badge"><span>🎮</span><span>Activities!</span><span>🎮</span></span>
        <h2 className="kid-title">What do you want to do?</h2>
        <p className="kid-sub">Tap a tile and start playing! 🕹️</p>
      </div>

      <div className="kid-tiles">
        {ACTIVITIES.map((a) => (
          <button
            key={a.title}
            type="button"
            className={`kid-tile kid-tile--${a.cls}`}
            aria-label={`${a.title}: ${a.blurb}`}
          >
            <div className="kid-tile__icon" aria-hidden="true">{a.icon}</div>
            <h3>{a.title}</h3>
            <p>{a.blurb}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
