type Level = {
  id: 'sprout' | 'explorer' | 'thinker';
  emoji: string;
  big: string;
  title: string;
  blurb: React.ReactNode;
  c1: string;
  star?: boolean;
  deco: [string, string, string];
  ribbon?: string;
};

const LEVELS: Level[] = [
  {
    id: 'sprout',
    emoji: '🌱',
    big: '5–7',
    title: 'Little Sprout',
    blurb: (<>Big pictures.<br/>Tiny words.<br/>Read with me!</>),
    c1: 'linear-gradient(180deg, #bef264 0%, #84cc16 100%)',
    deco: ['🌼', '🐞', '🍃'],
  },
  {
    id: 'explorer',
    emoji: '🔍',
    big: '8–11',
    title: 'Super Explorer',
    blurb: (<>Longer stories.<br/>Fun quizzes.<br/>Let's discover!</>),
    c1: 'linear-gradient(180deg, #5eead4 0%, #14b8a6 100%)',
    deco: ['🗺️', '🔭', '📚'],
    star: true,
    ribbon: '⭐ Most Kids!',
  },
  {
    id: 'thinker',
    emoji: '🧠',
    big: '12–14',
    title: 'Big Thinker',
    blurb: (<>Deeper questions.<br/>Real answers.<br/>Think with me!</>),
    c1: 'linear-gradient(180deg, #c4b5fd 0%, #8b5cf6 100%)',
    deco: ['💡', '🔬', '📖'],
  },
];

export default function AgeLevels() {
  return (
    <section className="kid-section" id="levels">
      <div className="kid-section__head">
        <span className="kid-badge"><span>🎯</span><span>Find your level!</span><span>🎯</span></span>
        <h2 className="kid-title">How old are you?</h2>
        <p className="kid-sub">Tap the door that fits you best. You can change anytime! 🚪</p>
      </div>

      <div className="kid-doors">
        {LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`kid-door${l.star ? ' kid-door--star' : ''}`}
            style={{ ['--c1' as never]: l.c1 }}
            data-level={l.id}
            aria-label={`Level: ${l.title} (ages ${l.big})`}
          >
            {l.ribbon && <div className="kid-door__ribbon">{l.ribbon}</div>}
            <div className="kid-door__chime" aria-hidden="true">{l.emoji}</div>
            <div className="kid-door__big">{l.big}</div>
            <h3>{l.title}</h3>
            <p>{l.blurb}</p>
            <div className="kid-door__cta">Tap me! 👆</div>
            <div className="kid-door__deco" aria-hidden="true">
              {l.deco.map((d, i) => <span key={i}>{d}</span>)}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
