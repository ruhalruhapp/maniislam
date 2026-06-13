export default function Story() {
  return (
    <section className="kid-section" id="story">
      <div className="kid-section__head">
        <span className="kid-badge"><span>📖</span><span>Story Time!</span><span>📖</span></span>
        <h2 className="kid-title">Tonight's bedtime story</h2>
        <p className="kid-sub">A little story you can listen to with mom or dad. 🌙</p>
      </div>

      <article className="kid-storybook">
        <div className="kid-storybook__page kid-storybook__page--left">
          <div className="kid-story-illu" aria-hidden="true">
            <div className="kid-story-sky">
              <span>🌙</span>
              <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
              <span>✨</span><span>✨</span>
            </div>
            <div className="kid-story-mosque">
              <svg viewBox="0 0 200 160" width="100%" height="100%">
                <circle cx="160" cy="30" r="14" fill="var(--k-yellow-400)" />
                <circle cx="166" cy="26" r="11" fill="var(--k-yellow-300)" />
                <rect x="40" y="80" width="120" height="70" fill="#a78bfa" />
                <path d="M40 80 Q100 50 160 80" fill="#c4b5fd" />
                <path d="M70 80 Q100 30 130 80" fill="#c4b5fd" />
                <circle cx="100" cy="30" r="4" fill="var(--k-yellow-400)" />
                <rect x="98" y="18" width="4" height="12" fill="var(--k-yellow-400)" />
                <rect x="30" y="60" width="14" height="90" fill="#c4b5fd" />
                <path d="M28 60 L46 60 L37 44 Z" fill="#a78bfa" />
                <rect x="156" y="60" width="14" height="90" fill="#c4b5fd" />
                <path d="M154 60 L172 60 L163 44 Z" fill="#a78bfa" />
                <path d="M88 110 Q100 100 112 110 L112 150 L88 150 Z" fill="var(--k-yellow-400)" />
                <circle cx="60" cy="100" r="4" fill="var(--k-yellow-400)" />
                <circle cx="80" cy="100" r="4" fill="var(--k-yellow-400)" />
                <circle cx="120" cy="100" r="4" fill="var(--k-yellow-400)" />
                <circle cx="140" cy="100" r="4" fill="var(--k-yellow-400)" />
              </svg>
            </div>
            <div className="kid-story-ground" />
          </div>
        </div>

        <div className="kid-storybook__page">
          <div className="kid-story-tag">Topic 11 · Ramadan</div>
          <h3 className="kid-story-title">The night the moon wrote a letter ✉️🌙</h3>
          <p className="kid-story-text">
            Little Yara couldn't sleep. The moon was <strong>too bright</strong>. The world was <strong>too quiet</strong>.
          </p>
          <p className="kid-story-text">
            Then — a whisper came through the window. A letter, written in <em>moonlight</em>! ✨
          </p>
          <p className="kid-story-quote">
            "Dear Yara, did you know that patience is a kind of love? Tonight, I'll wait with you." 💌
          </p>
          <div className="kid-story-actions">
            <button className="kid-btn kid-btn--green" type="button">
              <span className="kid-btn__icon">🔊</span>
              <span>Read to me!</span>
            </button>
            <button className="kid-btn kid-btn--white" type="button">
              <span className="kid-btn__icon">⭐</span>
              <span>Save</span>
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
