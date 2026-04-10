'use client';

import { Oswald } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { useEffect, useRef } from 'react';

const font = Oswald({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

const SERVICES = [
  { num: '01', name: 'TREE TRIMMING & PRUNING', desc: 'Crown cleaning, directional pruning, deadwood removal. ANSI A300 standards, every time. We follow the science of arboriculture — not just what looks good.', img: 'https://picsum.photos/seed/trail-trim/1200/700', tag: 'SEASONAL & YEAR-ROUND' },
  { num: '02', name: 'TREE REMOVAL', desc: 'Safe, calculated removal of any tree — 20-foot ornamentals to 200-foot old-growth Douglas firs. Full debris haul. We\'ve logged more terrain than most operations twice our size.', img: 'https://picsum.photos/seed/trail-remove/1200/700', tag: 'RESIDENTIAL & COMMERCIAL' },
  { num: '03', name: 'STUMP GRINDING', desc: 'Down to 12 inches below grade. Grinding chips spread or hauled away. Your site is left clean, graded, and ready for what\'s next.', img: 'https://picsum.photos/seed/trail-stump/1200/700', tag: 'FULL CLEANUP INCLUDED' },
  { num: '04', name: '24/7 EMERGENCY RESPONSE', desc: 'When the storm hits, we move. Fallen trees on structures, downed lines, blocked access — our crews respond fast, day or night. Pacific Northwest weather waits for no one.', img: 'https://picsum.photos/seed/trail-storm/1200/700', tag: 'DAY OR NIGHT' },
  { num: '05', name: 'DEEP ROOT FERTILIZATION', desc: 'High-pressure soil injection of balanced nutrients and mycorrhizal fungi. Proven to extend canopy life and structural integrity. Science-backed, results-driven.', img: 'https://picsum.photos/seed/trail-roots/1200/700', tag: 'TREE HEALTH PROGRAM' },
  { num: '06', name: 'LANDSCAPING & PLANTING', desc: 'Native Oregon plant installation, mulching, seasonal cleanup, and custom landscape design. We know this terrain. We\'ve worked every watershed in the Portland metro.', img: 'https://picsum.photos/seed/trail-land/1200/700', tag: 'NATIVE SPECIES SPECIALISTS' },
];

const STATS = [
  { num: '22', label: 'Years in the Field', icon: '⛰' },
  { num: '4,200+', label: 'Trees Tackled', icon: '🌲' },
  { num: '380+', label: 'Five-Star Reviews', icon: '★' },
  { num: '$2M', label: 'Liability Coverage', icon: '🛡' },
];

const CREDS = [
  'ISA Certified Arborist · PN-6472A',
  'TCIA Accredited Company',
  'Oregon CCB License #201847',
  'OSHA 10 Certified Crews',
  'A+ BBB Rating',
  'Fully Insured + Workers\' Comp',
  'Family-Owned Since 2003',
  'Residential & Commercial',
];

const PORTFOLIO = [
  { img: 'https://picsum.photos/seed/trail-p1/1400/900', title: 'Lake Oswego Estate', cap: '14-tree canopy restoration — 2 weeks, zero collateral damage' },
  { img: 'https://picsum.photos/seed/trail-p2/1400/900', title: 'Pearl District Urban', cap: '6 story-height removals in a dense corridor — surgical access' },
  { img: 'https://picsum.photos/seed/trail-p3/1400/900', title: 'Beaverton HOA', cap: '80-property maintenance contract — three-year engagement' },
  { img: 'https://picsum.photos/seed/trail-p4/1400/900', title: 'Forest Heights Ice Storm', cap: '23 emergency clearances post-ice storm — mobilized in 4 hours' },
];

const AREAS = ['Portland', 'Beaverton', 'Hillsboro', 'Lake Oswego', 'Tigard', 'Tualatin', 'Gresham', 'Vancouver, WA', 'Oregon City', 'Milwaukie', 'West Linn', 'Sherwood'];

export default function Design4() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax
    const handleScroll = () => {
      if (!heroBgRef.current) return;
      const scrollY = window.scrollY;
      heroBgRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Scroll reveal
    const reveals = Array.from(document.querySelectorAll('[data-reveal]')) as HTMLElement[];
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      }
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            io.unobserve(el);
          }
        });
      },
      { rootMargin: '0px', threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      io.disconnect();
    };
  }, []);

  return (
    <div className={styles.page} style={{ fontFamily: font.style.fontFamily }}>
      <Link href="/" className={styles.back}>← BACK</Link>

      {/* ── HERO ── */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroBg} ref={heroBgRef}>
          <Image src="https://picsum.photos/seed/trail-hero/1920/1080" fill alt="Pacific Northwest forest" style={{ objectFit: 'cover' }} priority />
        </div>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <div className={styles.heroTag}>PORTLAND, OR · EST. 2003 · ISA CERTIFIED</div>
          <h1 className={styles.heroTitle}>
            CASCADE<br />
            <span className={styles.heroAmber}>TREE</span><br />
            &amp; LANDSCAPE
          </h1>
          <p className={styles.heroSub}>
            22 years cutting, climbing, and caring for the Pacific Northwest&apos;s trees. Licensed arborists. Certified crew. Zero shortcuts.
          </p>
          <div className={styles.heroCtas}>
            <a href="#contact" className={styles.btnAmber}>GET FREE ESTIMATE</a>
            <a href="tel:+15038472291" className={styles.btnGhost}>(503) 847-2291</a>
          </div>
        </div>
        <div className={styles.heroScroll}>SCROLL</div>
      </section>

      {/* ── SERVICES ── */}
      <section className={styles.services} id="services">
        <div className={styles.secHeader} data-reveal>
          <span className={styles.secTag}>WHAT WE DO</span>
          <h2 className={styles.secTitle}>Six Services.<br />One Certified Crew.</h2>
        </div>
        {SERVICES.map((s, i) => (
          <div key={i} className={`${styles.svcStrip} ${i % 2 === 0 ? styles.svcStripDark : ''}`} data-reveal>
            <div className={styles.svcImgCol}>
              <Image src={s.img} width={900} height={600} alt={s.name} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              <div className={styles.svcImgOverlay} />
            </div>
            <div className={styles.svcTextCol}>
              <span className={styles.svcNum}>{s.num}</span>
              <span className={styles.svcServiceTag}>{s.tag}</span>
              <h3 className={styles.svcName}>{s.name}</h3>
              <p className={styles.svcDesc}>{s.desc}</p>
              <a href="#contact" className={styles.svcCta}>REQUEST THIS SERVICE →</a>
            </div>
          </div>
        ))}
      </section>

      {/* ── WHY US ── */}
      <section className={styles.whyUs} id="why-us">
        <div className={styles.whyBg}>
          <Image src="https://picsum.photos/seed/trail-why/1920/1000" fill alt="Team at work" style={{ objectFit: 'cover' }} />
        </div>
        <div className={styles.whyOverlay} />
        <div className={styles.whyContent}>
          <div className={styles.secHeader} data-reveal>
            <span className={styles.secTag}>OUR CREDENTIALS</span>
            <h2 className={styles.secTitle} style={{ color: '#F2E8D0' }}>Built for the Field.</h2>
          </div>
          <div className={styles.statsRow} data-reveal>
            {STATS.map((s, i) => (
              <div key={i} className={styles.statBox}>
                <span className={styles.statIcon}>{s.icon}</span>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
          <div className={styles.credsGrid} data-reveal>
            {CREDS.map((c, i) => (
              <div key={i} className={styles.credItem}>
                <span className={styles.credCheck}>✓</span>
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section className={styles.portfolio} id="portfolio">
        <div className={styles.secHeader} data-reveal>
          <span className={styles.secTag}>TRAIL LOG</span>
          <h2 className={styles.secTitle}>Work in the Field</h2>
        </div>
        <div className={styles.portStrip}>
          {PORTFOLIO.map((p, i) => (
            <div key={i} className={styles.portItem} data-reveal>
              <div className={styles.portImgWrap}>
                <Image src={p.img} width={900} height={640} alt={p.title} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                <div className={styles.portOverlay} />
                <div className={styles.portCap}>
                  <strong>{p.title}</strong>
                  <span>{p.cap}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section className={styles.areas} id="areas">
        <div className={styles.areasInner}>
          <div data-reveal>
            <span className={styles.secTag}>OUR TERRITORY</span>
            <h2 className={styles.secTitle}>Portland Metro<br />&amp; Beyond</h2>
            <p className={styles.areasBody}>We operate throughout greater Portland and into Clark County, Washington. If it&apos;s within the watershed, we&apos;ve probably worked there.</p>
          </div>
          <div className={styles.areasList} data-reveal>
            {AREAS.map((a, i) => (
              <div key={i} className={styles.areaItem}>
                <span className={styles.areaIcon}>▲</span>
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta} id="contact">
        <div className={styles.ctaBg}>
          <Image src="https://picsum.photos/seed/trail-cta/1920/700" fill alt="Tree canopy" style={{ objectFit: 'cover' }} />
        </div>
        <div className={styles.ctaOverlay} />
        <div className={styles.ctaContent} data-reveal>
          <span className={styles.secTag}>MAKE YOUR MOVE</span>
          <h2 className={styles.ctaTitle}>Your Trees Are<br />Waiting.</h2>
          <a href="tel:+15038472291" className={styles.ctaPhone}>(503) 847-2291</a>
          <p className={styles.ctaSub}>Free estimates · Licensed arborists · Portland metro + Vancouver, WA</p>
          <div className={styles.ctaForm}>
            <input type="text" placeholder="NAME" className={styles.ctaInp} />
            <input type="tel" placeholder="PHONE" className={styles.ctaInp} />
            <input type="text" placeholder="SERVICE NEEDED" className={styles.ctaInp} />
            <button className={styles.ctaBtn}>SEND →</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footTop}>
          <div className={styles.footBrand}>
            <strong>CASCADE TREE &amp; LANDSCAPE</strong>
            <span>Portland, OR · Since 2003</span>
            <a href="tel:+15038472291">(503) 847-2291</a>
          </div>
          <div className={styles.footCols}>
            <div className={styles.footCol}>
              <span className={styles.footHead}>SERVICES</span>
              {['Tree Trimming', 'Tree Removal', 'Stump Grinding', 'Emergency', 'Fertilization', 'Landscaping'].map((s) => <span key={s}>{s}</span>)}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footHead}>AREA</span>
              {['Portland', 'Beaverton', 'Lake Oswego', 'Tigard', 'Gresham', 'Vancouver, WA'].map((a) => <span key={a}>{a}</span>)}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footHead}>LICENSED</span>
              {['CCB #201847', 'ISA PN-6472A', 'TCIA Accredited', 'A+ BBB', '$2M Insured'].map((c) => <span key={c}>{c}</span>)}
            </div>
          </div>
        </div>
        <div className={styles.footBottom}>
          © 2024 CASCADE TREE &amp; LANDSCAPE SERVICES — ALL RIGHTS RESERVED
        </div>
      </footer>
    </div>
  );
}
