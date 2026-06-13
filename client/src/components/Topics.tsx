import { useMemo, useState } from 'react';

type Pillar = 'pilgrimage' | 'charity' | 'fasting' | 'celebration' | 'truth';

type Topic = {
  n: number;
  pillar: Pillar;
  icon: string;
  title: string;
  c1: string;
};

const TOPICS: Topic[] = [
  { n: 1,  pillar: 'pilgrimage', icon: '🕋', title: 'Hajj',         c1: '#fef3c7' },
  { n: 2,  pillar: 'pilgrimage', icon: '🌀', title: 'Tawaf',        c1: '#fed7aa' },
  { n: 3,  pillar: 'pilgrimage', icon: '⛰️', title: 'Arafat',       c1: '#bae6fd' },
  { n: 4,  pillar: 'pilgrimage', icon: '🌙', title: 'Umrah',        c1: '#e9d5ff' },
  { n: 5,  pillar: 'charity',    icon: '💧', title: 'Zakat',        c1: '#bbf7d0' },
  { n: 6,  pillar: 'charity',    icon: '🤲', title: 'Sadaqah',      c1: '#a7f3d0' },
  { n: 7,  pillar: 'charity',    icon: '🏛️', title: 'Waqf',         c1: '#fde68a' },
  { n: 8,  pillar: 'charity',    icon: '🧸', title: 'Orphans',      c1: '#fbcfe8' },
  { n: 9,  pillar: 'charity',    icon: '🍞', title: 'Help Others',  c1: '#fed7aa' },
  { n: 10, pillar: 'charity',    icon: '🎁', title: 'Gifts',        c1: '#fecaca' },
  { n: 11, pillar: 'fasting',    icon: '🌙', title: 'Ramadan',      c1: '#c4b5fd' },
  { n: 12, pillar: 'fasting',    icon: '🍽️', title: 'Fasting',      c1: '#bae6fd' },
  { n: 13, pillar: 'fasting',    icon: '📖', title: 'Quran Time',   c1: '#a7f3d0' },
  { n: 14, pillar: 'celebration',icon: '🎉', title: 'Eid al-Fitr',  c1: '#fde68a' },
  { n: 15, pillar: 'celebration',icon: '🐑', title: 'Eid al-Adha',  c1: '#fed7aa' },
  { n: 16, pillar: 'celebration',icon: '🌟', title: 'Eid Party',    c1: '#fbcfe8' },
  { n: 17, pillar: 'truth',      icon: '🤝', title: 'Honest',       c1: '#bae6fd' },
  { n: 18, pillar: 'truth',      icon: '🕊️', title: 'Patient',      c1: '#a7f3d0' },
  { n: 19, pillar: 'truth',      icon: '🌸', title: 'Kind',         c1: '#fbcfe8' },
  { n: 20, pillar: 'truth',      icon: '📚', title: 'Learn',        c1: '#fef3c7' },
  { n: 21, pillar: 'truth',      icon: '👨‍👩‍👧', title: 'Family',       c1: '#fed7aa' },
  { n: 22, pillar: 'truth',      icon: '🌿', title: 'Care Earth',   c1: '#bbf7d0' },
  { n: 23, pillar: 'truth',      icon: '✨', title: 'Thankful',     c1: '#e9d5ff' },
  { n: 24, pillar: 'truth',      icon: '🛡️', title: 'Brave',        c1: '#bfdbfe' },
  { n: 25, pillar: 'truth',      icon: '🪞', title: 'Think',        c1: '#fde68a' },
  { n: 26, pillar: 'truth',      icon: '🌍', title: 'Ummah',        c1: '#a7f3d0' },
];

const PILLAR_LABEL: Record<Pillar, string> = {
  pilgrimage: 'Pilgrimage',
  charity: 'Giving',
  fasting: 'Fasting',
  celebration: 'Party',
  truth: 'Good',
};

const TABS: { id: 'all' | Pillar; label: string; emoji: string }[] = [
  { id: 'all',          label: 'All',         emoji: '🌈' },
  { id: 'pilgrimage',   label: 'Pilgrimage',  emoji: '🕋' },
  { id: 'charity',      label: 'Giving',      emoji: '💚' },
  { id: 'fasting',      label: 'Fasting',     emoji: '🌙' },
  { id: 'celebration',  label: 'Parties',     emoji: '🎉' },
  { id: 'truth',        label: 'Goodness',    emoji: '⭐' },
];

export default function Topics() {
  const [filter, setFilter] = useState<'all' | Pillar>('all');

  const items = useMemo(
    () => TOPICS.filter(t => filter === 'all' || t.pillar === filter),
    [filter]
  );

  return (
    <section className="kid-section" id="topics">
      <div className="kid-section__head">
        <span className="kid-badge"><span>✨</span><span>Pick a topic!</span><span>✨</span></span>
        <h2 className="kid-title">What do you want to learn today?</h2>
        <p className="kid-sub">Tap a picture to start! Each one is a tiny adventure. 🌟</p>
      </div>

      <div className="kid-pill-tabs" role="tablist" aria-label="Filter topics">
        {TABS.map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filter === tab.id}
            className={`kid-pill-tab${filter === tab.id ? ' is-on' : ''}`}
            onClick={() => setFilter(tab.id)}
          >
            <span>{tab.emoji}</span>{tab.label}
          </button>
        ))}
      </div>

      <div className="kid-topic-grid" role="list">
        {items.map((t, i) => (
          <button
            key={t.n}
            type="button"
            role="listitem"
            className="kid-tcard"
            style={{
              ['--c1' as never]: t.c1,
              animationDelay: `${i * 30}ms`,
            }}
            data-topic={t.title}
            aria-label={`Topic ${t.n}: ${t.title}`}
          >
            <span className="kid-tcard__num">#{t.n}</span>
            <span className="kid-tcard__emoji" aria-hidden="true">{t.icon}</span>
            <span className="kid-tcard__title">{t.title}</span>
            <span className="kid-tcard__pill">{PILLAR_LABEL[t.pillar]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
