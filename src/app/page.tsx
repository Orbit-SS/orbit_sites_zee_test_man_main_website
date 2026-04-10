import { JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import styles from './page.module.css';

const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700'] });

const designs = [
  {
    num: '01',
    slug: 'design-1',
    name: 'BRUTALIST MANIFESTO',
    concept: 'Brutalist',
    desc: 'Raw, confrontational, zero marketing fluff. Black, red, and the unvarnished truth about trees.',
    accent: '#FF0000',
  },
  {
    num: '02',
    slug: 'design-2',
    name: 'EDITORIAL LUXURY',
    concept: 'Editorial / Luxury',
    desc: 'Architectural-grade design for Portland\'s discerning estates. Serif type, champagne gold, and silence.',
    accent: '#C9A96E',
  },
  {
    num: '03',
    slug: 'design-3',
    name: 'NEIGHBORHOOD BOARD',
    concept: 'Local / Folksy',
    desc: 'Warm, hand-made, deeply rooted in community. The most-trusted recommendation from your neighbor.',
    accent: '#8B9E60',
  },
  {
    num: '04',
    slug: 'design-4',
    name: 'PACIFIC TRAIL',
    concept: 'Outdoor / Adventure',
    desc: 'Adventure-brand energy for a crew that genuinely loves the forest. Bold, dramatic, elemental.',
    accent: '#F4A228',
  },
  {
    num: '05',
    slug: 'design-5',
    name: 'CORPORATE SUITE',
    concept: 'Corporate / Professional',
    desc: 'Clean, credentialed, and immediately approvable by any property manager or HOA board.',
    accent: '#2B7FD4',
  },
];

export default function Portal() {
  return (
    <div className={styles.portal} style={{ fontFamily: mono.style.fontFamily }}>
      <header className={styles.header}>
        <p className={styles.meta}>INTERNAL DESIGN REVIEW — CASCADE TREE &amp; LANDSCAPE SERVICES — NOT FOR DISTRIBUTION</p>
        <h1 className={styles.title}>5 DESIGN DIRECTIONS</h1>
        <p className={styles.sub}>Select a concept to preview the full landing page experience.</p>
      </header>

      <main className={styles.grid}>
        {designs.map((d) => (
          <Link key={d.num} href={`/${d.slug}`} className={styles.card}>
            <div className={styles.accentBar} style={{ backgroundColor: d.accent }} />
            <span className={styles.num}>{d.num}</span>
            <h2 className={styles.cardName}>{d.name}</h2>
            <span className={styles.tag}>{d.concept}</span>
            <p className={styles.cardDesc}>{d.desc}</p>
            <span className={styles.arrow}>VIEW DESIGN →</span>
          </Link>
        ))}
      </main>

      <footer className={styles.foot}>
        <span>© 2024 CASCADE TREE &amp; LANDSCAPE SERVICES · PORTLAND, OR · (503) 847-2291</span>
      </footer>
    </div>
  );
}
