export default function BigCta() {
  return (
    <section className="kid-bigcta">
      <div className="kid-bigcta__bubble">
        <h2>Ready to start?</h2>
        <p>Tap the big orange button and let's go! 🎈</p>
        <button className="kid-btn kid-btn--orange kid-btn--huge" type="button">
          <span>Start the Fun!</span>
          <span className="kid-btn__icon">🎉</span>
        </button>
        <div className="kid-bigcta__chars" aria-hidden="true">
          <span>🌟</span><span>💖</span><span>🌈</span><span>🦋</span><span>🌟</span>
        </div>
      </div>
    </section>
  );
}
