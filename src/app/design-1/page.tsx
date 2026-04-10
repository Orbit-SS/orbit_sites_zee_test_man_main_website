'use client';

import { Space_Grotesk } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

const font = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '700'] });

const SERVICES = [
  { id: '01', name: 'TREE TRIMMING & PRUNING', desc: 'Crown cleaning, deadwood removal, and clearance pruning for structures and utilities. Every cut follows ANSI A300 standards. No butchering, no guessing, no excuses.', img: 'https://picsum.photos/seed/brutaltrim/800/500', cta: 'GET A TRIM QUOTE' },
  { id: '02', name: 'TREE REMOVAL', desc: 'Safe, efficient removal of hazardous, dead, or unwanted trees. We handle 20-foot ornamentals and 200-foot Douglas firs. Full debris cleanup. No stump left behind unless you say so.', img: 'https://picsum.photos/seed/brutalremove/800/500', cta: 'SCHEDULE REMOVAL' },
  { id: '03', name: 'STUMP GRINDING', desc: 'Complete removal to 12 inches below grade. We grind, we clean up, we leave your yard ready for whatever comes next. Grinding chips hauled away or spread as mulch — your call.', img: 'https://picsum.photos/seed/brutalstump/800/500', cta: 'GET STUMP QUOTE' },
  { id: '04', name: '24/7 EMERGENCY SERVICE', desc: 'Storm damage, fallen trees on roofs, utility line threats. We respond when you call. Day or night, 365 days a year. The Portland metro is our backyard and we take that seriously.', img: 'https://picsum.photos/seed/brutalstorm/800/500', cta: 'CALL EMERGENCY LINE' },
  { id: '05', name: 'DEEP ROOT FERTILIZATION', desc: 'Soil injection of slow-release nutrients and mycorrhizal fungi. Proven to extend tree life and improve structural integrity. Your trees are an investment — treat them accordingly.', img: 'https://picsum.photos/seed/brutalroots/800/500', cta: 'BOOK FERTILIZATION' },
  { id: '06', name: 'LANDSCAPING & PLANTING', desc: 'Native plant installation, seasonal cleanup, mulching, and full landscape design for residential and commercial properties. We know Oregon\'s soil, climate, and native species.', img: 'https://picsum.photos/seed/brutalscape/800/500', cta: 'PLAN MY LANDSCAPE' },
];

const STATS = [
  { num: '22', label: 'YEARS IN BUSINESS' },
  { num: '4,200+', label: 'TREES SAFELY REMOVED' },
  { num: '$2M', label: 'LIABILITY COVERAGE' },
  { num: '4.9★', label: 'GOOGLE RATING (380 REVIEWS)' },
];

const CERTS = [
  'ISA CERTIFIED ARBORIST PN-6472A',
  'OREGON CCB LICENSE #201847',
  'TCIA ACCREDITED COMPANY',
  'OSHA 10 CERTIFIED CREW',
  'A+ BBB RATING',
  "WORKERS' COMP INCLUDED",
  'FAMILY-OWNED SINCE 2003',
  'RESIDENTIAL & COMMERCIAL',
];

const PORTFOLIO = [
  { img: 'https://picsum.photos/seed/bpf1/800/600', title: 'LAKE OSWEGO ESTATE', cap: '14-TREE CANOPY RESTORATION — 2 WEEKS, ZERO DAMAGE' },
  { img: 'https://picsum.photos/seed/bpf2/800/600', title: 'PEARL DISTRICT COMMERCIAL', cap: '6 STORY-HEIGHT REMOVALS — TIGHT URBAN ACCESS' },
  { img: 'https://picsum.photos/seed/bpf3/800/600', title: 'BEAVERTON HOA CONTRACT', cap: '80-PROPERTY SEASONAL MAINTENANCE — 3-YEAR AGREEMENT' },
  { img: 'https://picsum.photos/seed/bpf4/800/600', title: 'FOREST HEIGHTS ICE STORM', cap: '23 TREES CLEARED POST-STORM — 48-HOUR RESPONSE' },
];

const AREAS = ['PORTLAND', 'BEAVERTON', 'HILLSBORO', 'LAKE OSWEGO', 'TIGARD', 'TUALATIN', 'GRESHAM', 'VANCOUVER, WA', 'OREGON CITY', 'MILWAUKIE', 'WEST LINN', 'SHERWOOD'];

export default function Design1() {
  return (
    <div className={styles.page} style={{ fontFamily: font.style.fontFamily }}>
      <Link href="/" className={styles.back}>← BACK</Link>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image src="https://picsum.photos/seed/brutalhero/1920/1080" fill alt="Forest canopy" style={{ objectFit: 'cover' }} priority />
        </div>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <div className={styles.redLine} />
          <h1 className={styles.heroTitle}>
            CASCADE<br />
            <span className={styles.redWord}>TREE</span><br />
            &amp; LANDSCAPE<br />
            <span className={styles.dimWord}>SERVICES</span>
          </h1>
          <div className={styles.redLine} />
          <p className={styles.heroTag}>
            PORTLAND&apos;S TREE COMPANY. EST. 2003.
            <span className={styles.cursor}>_</span>
          </p>
          <div className={styles.heroCtas}>
            <a href="#contact" className={styles.btnRed}>GET FREE ESTIMATE →</a>
            <a href="tel:+15038472291" className={styles.btnOutline}>(503) 847-2291</a>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className={styles.services} id="services">
        <div className={styles.secHead}>
          <span className={styles.secLabel}>// SERVICES</span>
          <span className={styles.secMeta}>06 TOTAL — RESIDENTIAL &amp; COMMERCIAL</span>
        </div>
        {SERVICES.map((s) => (
          <div key={s.id} className={styles.svcRow}>
            <span className={styles.svcNum}>{s.id}</span>
            <div className={styles.svcMain}>
              <h3 className={styles.svcName}>{s.name}</h3>
              <p className={styles.svcDesc}>{s.desc}</p>
            </div>
            <div className={styles.svcImg}>
              <Image src={s.img} width={260} height={160} alt={s.name} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
            </div>
            <a href="#contact" className={styles.svcLink}>{s.cta} →</a>
          </div>
        ))}
      </section>

      {/* ── WHY US ── */}
      <section className={styles.whyUs} id="why-us">
        <div className={styles.secHead}>
          <span className={styles.secLabel}>// WHY CASCADE</span>
        </div>
        <div className={styles.statsGrid}>
          {STATS.map((s, i) => (
            <div key={i} className={styles.statBlock}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
        <div className={styles.certsWrap}>
          {CERTS.map((c, i) => (
            <span key={i} className={styles.cert}>{c}</span>
          ))}
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section className={styles.portfolio} id="portfolio">
        <div className={styles.secHead}>
          <span className={styles.secLabel}>// RECENT WORK</span>
        </div>
        <div className={styles.portGrid}>
          {PORTFOLIO.map((p, i) => (
            <div key={i} className={styles.portItem}>
              <div className={styles.portImgWrap}>
                <Image src={p.img} width={800} height={600} alt={p.title} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                <div className={styles.portHover} />
                <span className={styles.portNum}>0{i + 1}</span>
              </div>
              <div className={styles.portCap}>
                <strong>{p.title}</strong>
                <span>{p.cap}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section className={styles.areas} id="areas">
        <div className={styles.secHead}>
          <span className={styles.secLabel}>// SERVICE AREA</span>
          <span className={styles.secMeta}>GREATER PORTLAND METRO + VANCOUVER, WA</span>
        </div>
        <div className={styles.areaGrid}>
          {AREAS.map((a, i) => (
            <div key={i} className={styles.areaItem}>
              <span className={styles.areaDot} />
              {a}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta} id="contact">
        <div className={styles.ctaInner}>
          <span className={styles.ctaOver}>READY TO GET STARTED?</span>
          <a href="tel:+15038472291" className={styles.ctaPhone}>(503) 847-2291</a>
          <p className={styles.ctaCopy}>FREE ESTIMATES. LICENSED &amp; INSURED. NO COMMITMENT REQUIRED.</p>
          <div className={styles.form}>
            <input type="text" placeholder="YOUR NAME" className={styles.inp} />
            <input type="tel" placeholder="PHONE NUMBER" className={styles.inp} />
            <input type="text" placeholder="SERVICE NEEDED" className={styles.inp} />
            <button className={styles.formBtn}>SEND REQUEST →</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footTop}>
          <div className={styles.footBrand}>
            <strong>CASCADE TREE &amp; LANDSCAPE SERVICES</strong>
            <span>PORTLAND, OR — FAMILY-OWNED SINCE 2003</span>
            <a href="tel:+15038472291">(503) 847-2291</a>
          </div>
          <div className={styles.footCols}>
            <div className={styles.footCol}>
              <span className={styles.footHead}>SERVICES</span>
              {['Tree Trimming', 'Tree Removal', 'Stump Grinding', 'Emergency Service', 'Root Fertilization', 'Landscaping'].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footHead}>SERVICE AREA</span>
              {['Portland / Beaverton', 'Hillsboro / Lake Oswego', 'Tigard / Tualatin', 'Gresham / Milwaukie', 'Oregon City / West Linn', 'Vancouver, WA'].map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footHead}>CREDENTIALS</span>
              {['Oregon CCB #201847', 'ISA Arborist PN-6472A', 'TCIA Accredited', 'A+ BBB Rating', '$2M Liability', 'Workers\' Comp'].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.footBottom}>
          © 2024 CASCADE TREE &amp; LANDSCAPE SERVICES. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}
