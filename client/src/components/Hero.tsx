/**
 * Hero — picture-book welcome with two kid characters + an owl mascot.
 * All illustration is inline SVG; no external assets.
 */
export default function Hero() {
  return (
    <section className="kid-hero">
      <div className="kid-hero__sky" aria-hidden="true">
        <span className="kid-cloud" style={{ ['--x' as never]: '8%', ['--s' as never]: 1 }}>☁️</span>
        <span className="kid-cloud" style={{ ['--x' as never]: '78%', ['--s' as never]: 0.7, animationDelay: '1.2s' }}>☁️</span>
        <span className="kid-cloud" style={{ ['--x' as never]: '42%', ['--s' as never]: 0.5, animationDelay: '2.4s' }}>☁️</span>
        <span className="kid-balloon" style={{ ['--x' as never]: '14%', color: 'var(--k-orange-500)' }}>🎈</span>
        <span className="kid-balloon" style={{ ['--x' as never]: '24%', color: 'var(--k-yellow-400)', animationDelay: '.4s' }}>🎈</span>
        <span className="kid-balloon" style={{ ['--x' as never]: '80%', color: 'var(--k-green-400)', animationDelay: '.8s' }}>🎈</span>
        <span className="kid-balloon" style={{ ['--x' as never]: '88%', color: 'var(--k-pink-400)', animationDelay: '1.2s' }}>🎈</span>
        <span className="kid-star" style={{ ['--x' as never]: '30%', ['--y' as never]: '20%' }}>⭐</span>
        <span className="kid-star" style={{ ['--x' as never]: '65%', ['--y' as never]: '15%', animationDelay: '.6s' }}>⭐</span>
        <span className="kid-star" style={{ ['--x' as never]: '50%', ['--y' as never]: '8%', animationDelay: '1.2s' }}>✨</span>
      </div>

      <div className="kid-hero__inner">
        <div className="kid-characters" aria-hidden="true">
          <Yara />
          <Owl />
          <Zaid />
        </div>

        <h1 className="kid-hero__title">
          <span className="kid-word" style={{ ['--d' as never]: '0s' }}>Assalamu</span>{' '}
          <span className="kid-word" style={{ ['--d' as never]: '.1s' }}>Alaikum,</span>{' '}
          <span className="kid-word" style={{ ['--d' as never]: '.2s' }}>friend!</span>
          <span className="kid-emoji-row">
            <span className="kid-emoji">👋</span>
            <span className="kid-emoji">🌟</span>
            <span className="kid-emoji">💖</span>
          </span>
        </h1>

        <p className="kid-hero__sub">
          Let's learn <strong>26 happy things</strong> about Islam — with stories, songs, and games! 🎉
        </p>

        <div className="kid-hero__ctas">
          <button className="kid-btn kid-btn--orange" type="button">
            <span>Let's Go!</span>
            <span className="kid-btn__icon">🚀</span>
          </button>
          <button className="kid-btn kid-btn--white" type="button">
            <span style={{
              display: 'inline-block', width: 18, height: 18, borderRadius: '50%',
              background: 'var(--k-orange-500)', color: '#fff', textAlign: 'center', lineHeight: '18px', fontSize: 12,
            }}>▶</span>
            <span>Watch</span>
          </button>
        </div>

        <div className="kid-hero__smile">
          <span className="kid-pill">🌈 Ages 5–14</span>
          <span className="kid-pill">🎨 26 Topics</span>
          <span className="kid-pill">🌍 16 Languages</span>
          <span className="kid-pill">🛡️ 100% Safe</span>
        </div>
      </div>

      <div className="kid-hero__ground" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" width="100%" height={120}>
          <path d="M0 120 L0 60 Q360 0 720 40 T1440 30 L1440 120 Z" fill="var(--k-green-500)" />
          <path d="M0 120 L0 90 Q360 60 720 80 T1440 70 L1440 120 Z" fill="var(--k-green-600)" />
          <g>
            <circle cx="120" cy="100" r="6" fill="var(--k-yellow-400)" />
            <circle cx="120" cy="100" r="2" fill="#fff" />
            <circle cx="380" cy="105" r="5" fill="var(--k-pink-400)" />
            <circle cx="380" cy="105" r="2" fill="#fff" />
            <circle cx="640" cy="98" r="6" fill="var(--k-yellow-400)" />
            <circle cx="640" cy="98" r="2" fill="#fff" />
            <circle cx="900" cy="104" r="5" fill="var(--k-pink-400)" />
            <circle cx="900" cy="104" r="2" fill="#fff" />
            <circle cx="1180" cy="100" r="6" fill="var(--k-yellow-400)" />
            <circle cx="1180" cy="100" r="2" fill="#fff" />
            <circle cx="1360" cy="106" r="5" fill="var(--k-pink-400)" />
            <circle cx="1360" cy="106" r="2" fill="#fff" />
          </g>
        </svg>
      </div>
    </section>
  );
}

function Yara() {
  return (
    <div className="kid-char kid-char--y" title="Hi! I'm Yara">
      <svg viewBox="0 0 100 120" width="100%" height="100%">
        <ellipse cx="50" cy="115" rx="28" ry="4" fill="rgba(0,0,0,.12)" />
        <path d="M50 18 c-14 0-22 12-22 24 v40 c0 14 8 22 22 22 s22-8 22-22 V42 c0-12-8-24-22-24z" fill="#fcd7b6" />
        <path d="M22 30 Q20 8 50 6 Q80 8 78 30 L82 70 Q70 60 50 60 Q30 60 18 70 Z" fill="var(--k-pink-400)" />
        <circle cx="22" cy="30" r="4" fill="var(--k-pink-400)" />
        <circle cx="78" cy="30" r="4" fill="var(--k-pink-400)" />
        <path d="M22 30 Q14 50 18 78" stroke="#ec4899" strokeWidth="2" fill="none" />
        <path d="M78 30 Q86 50 82 78" stroke="#ec4899" strokeWidth="2" fill="none" />
        <ellipse cx="40" cy="58" rx="4" ry="6" fill="#1f2937" />
        <ellipse cx="60" cy="58" rx="4" ry="6" fill="#1f2937" />
        <circle cx="41" cy="56" r="1.5" fill="#fff" />
        <circle cx="61" cy="56" r="1.5" fill="#fff" />
        <circle cx="34" cy="70" r="4" fill="#fda4af" opacity=".7" />
        <circle cx="66" cy="70" r="4" fill="#fda4af" opacity=".7" />
        <path d="M42 76 Q50 84 58 76" stroke="#1f2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function Zaid() {
  return (
    <div className="kid-char kid-char--z" title="And I'm Zaid!">
      <svg viewBox="0 0 100 120" width="100%" height="100%">
        <ellipse cx="50" cy="115" rx="28" ry="4" fill="rgba(0,0,0,.12)" />
        <path d="M28 80 L72 80 L78 118 L22 118 Z" fill="var(--k-green-400)" />
        <path d="M50 78 L50 118" stroke="var(--k-green-600)" strokeWidth="2" />
        <circle cx="50" cy="48" r="22" fill="#fcd7b6" />
        <ellipse cx="50" cy="32" rx="22" ry="10" fill="var(--k-green-700)" />
        <ellipse cx="50" cy="30" rx="22" ry="8" fill="var(--k-green-500)" />
        <ellipse cx="42" cy="50" rx="3.5" ry="5" fill="#1f2937" />
        <ellipse cx="58" cy="50" rx="3.5" ry="5" fill="#1f2937" />
        <circle cx="43" cy="48" r="1.2" fill="#fff" />
        <circle cx="59" cy="48" r="1.2" fill="#fff" />
        <circle cx="36" cy="60" r="3.5" fill="#fda4af" opacity=".7" />
        <circle cx="64" cy="60" r="3.5" fill="#fda4af" opacity=".7" />
        <path d="M40 64 Q50 74 60 64" stroke="#1f2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="26" cy="78" r="6" fill="#fcd7b6" />
      </svg>
    </div>
  );
}

function Owl() {
  return (
    <div className="kid-char kid-char--o" title="Hoot!">
      <svg viewBox="0 0 100 110" width="100%" height="100%">
        <ellipse cx="50" cy="106" rx="26" ry="4" fill="rgba(0,0,0,.12)" />
        <ellipse cx="50" cy="60" rx="34" ry="38" fill="#a78bfa" />
        <ellipse cx="50" cy="64" rx="22" ry="26" fill="#ddd6fe" />
        <path d="M22 32 L28 16 L34 30 Z" fill="#a78bfa" />
        <path d="M78 32 L72 16 L66 30 Z" fill="#a78bfa" />
        <circle cx="38" cy="52" r="14" fill="#fff" />
        <circle cx="62" cy="52" r="14" fill="#fff" />
        <circle cx="38" cy="52" r="7" fill="#1f2937" />
        <circle cx="62" cy="52" r="7" fill="#1f2937" />
        <circle cx="40" cy="50" r="2.5" fill="#fff" />
        <circle cx="64" cy="50" r="2.5" fill="#fff" />
        <path d="M50 60 L46 70 L54 70 Z" fill="var(--k-yellow-400)" />
        <circle cx="50" cy="80" r="3" fill="#a78bfa" opacity=".5" />
        <circle cx="42" cy="86" r="2.5" fill="#a78bfa" opacity=".5" />
        <circle cx="58" cy="86" r="2.5" fill="#a78bfa" opacity=".5" />
      </svg>
    </div>
  );
}
