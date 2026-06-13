const PIECES = [
  { x: '6%',  d: '0s',   c: '#ff7a3d', g: '✦' },
  { x: '18%', d: '1.2s', c: '#fbbf24', g: '★' },
  { x: '32%', d: '.4s',  c: '#34d399', g: '✿' },
  { x: '48%', d: '2.1s', c: '#f472b6', g: '♥' },
  { x: '62%', d: '.9s',  c: '#60a5fa', g: '✦' },
  { x: '76%', d: '1.6s', c: '#fbbf24', g: '★' },
  { x: '88%', d: '.2s',  c: '#34d399', g: '✿' },
  { x: '94%', d: '1.9s', c: '#ff7a3d', g: '♥' },
];

export default function Confetti() {
  return (
    <div className="kid-confetti" aria-hidden="true">
      {PIECES.map((p, i) => (
        <span
          key={i}
          style={{
            ['--x' as never]: p.x,
            ['--d' as never]: p.d,
            ['--c' as never]: p.c,
          }}
        >
          {p.g}
        </span>
      ))}
    </div>
  );
}
