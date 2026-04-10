'use client';

import { Inter } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { useEffect, useRef, useState } from 'react';

const font = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

const SERVICES = [
  { icon: '✂', name: 'Tree Trimming & Pruning', desc: 'Crown cleaning, structural pruning, and deadwood removal performed to ANSI A300 standards by ISA Certified Arborists. Detailed work orders and before/after documentation provided.', cta: 'Request Scope of Work' },
  { icon: '🪵', name: 'Tree Removal', desc: 'Safe, efficient removal with full site protection protocols. We handle complex access scenarios, utility coordination, and complete debris removal. Serving residential and commercial sites.', cta: 'Get Project Quote' },
  { icon: '⚙', name: 'Stump Grinding', desc: 'Complete below-grade stump elimination with grinding to 12" depth. Site cleanup and chip removal or spreading included. Area prepped for landscaping or hardscaping.', cta: 'Schedule Assessment' },
  { icon: '⚡', name: '24/7 Emergency Response', desc: 'Rapid dispatch for storm damage, fallen trees, and utility conflicts. We maintain on-call crews 365 days a year. Priority response for commercial accounts and long-term service partners.', cta: 'Register for Priority Response' },
  { icon: '🧪', name: 'Deep Root Fertilization', desc: 'Precision soil injection of slow-release macro/micro nutrients and mycorrhizal inoculants. Includes pre/post soil analysis and documented tree health reporting for your records.', cta: 'Start Health Program' },
  { icon: '🌿', name: 'Landscaping & Planting', desc: 'Turnkey landscape solutions including native Oregon plant installation, seasonal maintenance programs, mulching, and custom design. HOA and multi-property commercial contracts available.', cta: 'Request Design Consultation' },
];

const CERTIFICATIONS = [
  { title: 'ISA Certified Arborist', sub: 'PN-6472A', note: 'Industry gold standard — on every job' },
  { title: 'Oregon CCB Licensed', sub: '#201847', note: 'State contractor license — verified & current' },
  { title: 'TCIA Accredited', sub: 'Company', note: 'Top 1% of tree care operations nationwide' },
  { title: 'OSHA 10 Certified', sub: 'Full crew', note: 'Safety-first operations on every site' },
];

const STATS_DATA = [
  { end: 22, suffix: '', label: 'Years in Business', sub: 'Est. 2003' },
  { end: 4200, suffix: '+', label: 'Trees Managed', sub: 'Residential & commercial' },
  { end: 380, suffix: '+', label: 'Five-Star Reviews', sub: '4.9 Google rating' },
  { end: 2, suffix: 'M', label: 'Liability Coverage', sub: 'Fully insured' },
];

const TRUST = [
  'Family-owned & operated since 2003',
  'A+ rating with Better Business Bureau',
  'Free estimates on all projects',
  'Residential & commercial service',
  '$2M general liability insurance',
  'Workers\' compensation included',
  'Detailed work orders provided',
  'Post-project site inspection',
];

const PORTFOLIO = [
  { img: 'https://picsum.photos/seed/corp-p1/900/640', title: 'Lake Oswego Private Estate', scope: '14-tree canopy restoration', detail: 'Full project management, ISA arborist oversight, landscape coordination' },
  { img: 'https://picsum.photos/seed/corp-p2/900/640', title: 'Pearl District Commercial', scope: '6 large-scale removals', detail: 'Urban access logistics, utility coordination, zero site damage' },
  { img: 'https://picsum.photos/seed/corp-p3/900/640', title: 'Beaverton HOA District', scope: '80-property maintenance', detail: 'Multi-year service agreement, quarterly reporting, priority response' },
  { img: 'https://picsum.photos/seed/corp-p4/900/640', title: 'Forest Heights Storm Recovery', scope: '23 emergency clearances', detail: 'Mobilized within 4 hours, full clearance completed in 48 hours' },
];

const AREAS = [
  { name: 'Portland', type: 'Metro Hub' },
  { name: 'Beaverton', type: 'Washington County' },
  { name: 'Hillsboro', type: 'Washington County' },
  { name: 'Lake Oswego', type: 'Clackamas County' },
  { name: 'Tigard', type: 'Washington County' },
  { name: 'Tualatin', type: 'Washington County' },
  { name: 'Gresham', type: 'Multnomah County' },
  { name: 'Oregon City', type: 'Clackamas County' },
  { name: 'Milwaukie', type: 'Clackamas County' },
  { name: 'West Linn', type: 'Clackamas County' },
  { name: 'Sherwood', type: 'Washington County' },
  { name: 'Vancouver, WA', type: 'Clark County, WA' },
];

function Counter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const step = end / steps;
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, end);
            setCount(Math.round(current));
            if (current >= end) clearInterval(timer);
          }, duration / steps);
        }
      },
      { rootMargin: '0px', threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Design5() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]')) as HTMLElement[];
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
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
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={styles.page} style={{ fontFamily: font.style.fontFamily }}>
      <Link href="/" className={styles.back}>← Back</Link>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.heroPill}>ISA Certified · Licensed · Insured</div>
          <h1 className={styles.heroTitle}>
            Professional Tree Care<br />
            <span className={styles.heroBlue}>for Portland&apos;s</span><br />
            Properties
          </h1>
          <p className={styles.heroSub}>
            Cascade Tree &amp; Landscape Services has delivered expert arboricultural care to residential and commercial properties across the Portland metro since 2003. Licensed, certified, and fully insured.
          </p>
          <div className={styles.heroCtas}>
            <a href="#contact" className={styles.btnPrimary}>Request Free Estimate</a>
            <a href="tel:+15038472291" className={styles.btnSecondary}>(503) 847-2291</a>
          </div>
          <div className={styles.heroTrust}>
            <div className={styles.heroTrustItem}>
              <strong>4.9★</strong>
              <span>Google Rating</span>
            </div>
            <div className={styles.heroTrustDivider} />
            <div className={styles.heroTrustItem}>
              <strong>A+</strong>
              <span>BBB Rating</span>
            </div>
            <div className={styles.heroTrustDivider} />
            <div className={styles.heroTrustItem}>
              <strong>22 yrs</strong>
              <span>In Business</span>
            </div>
          </div>
        </div>
        <div className={styles.heroRight}>
          <div className={styles.heroImgWrap}>
            <Image src="https://picsum.photos/seed/corp-hero/900/1100" width={900} height={1100} alt="Certified arborist at work" style={{ objectFit: 'cover', width: '100%', height: '100%' }} priority />
          </div>
          <div className={styles.heroImgBadge}>
            <strong>Est. 2003</strong>
            <span>Oregon CCB #201847</span>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className={styles.services} id="services">
        <div className={styles.secTop} data-reveal>
          <div>
            <span className={styles.eyebrow}>Our Services</span>
            <h2 className={styles.secTitle}>Complete Tree &amp; Landscape Solutions</h2>
          </div>
          <p className={styles.secSub}>Every service is delivered by ISA Certified Arborists with documented work orders, site protection protocols, and clear communication throughout.</p>
        </div>
        <div className={styles.svcGrid}>
          {SERVICES.map((s, i) => (
            <div key={i} className={styles.svcCard} data-reveal>
              <span className={styles.svcIcon}>{s.icon}</span>
              <h3 className={styles.svcName}>{s.name}</h3>
              <p className={styles.svcDesc}>{s.desc}</p>
              <a href="#contact" className={styles.svcLink}>{s.cta} →</a>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className={styles.whyUs} id="why-us">
        <div className={styles.whyTop} data-reveal>
          <span className={styles.eyebrow}>Why Cascade</span>
          <h2 className={styles.secTitle}>Credentials That Matter</h2>
        </div>
        <div className={styles.statsRow} data-reveal>
          {STATS_DATA.map((s, i) => (
            <div key={i} className={styles.statCard}>
              <span className={styles.statNum}>
                <Counter end={s.end} suffix={s.suffix} />
              </span>
              <span className={styles.statLabel}>{s.label}</span>
              <span className={styles.statSub}>{s.sub}</span>
            </div>
          ))}
        </div>
        <div className={styles.certRow} data-reveal>
          {CERTIFICATIONS.map((c, i) => (
            <div key={i} className={styles.certCard}>
              <div className={styles.certBadge}>✓</div>
              <div>
                <strong className={styles.certTitle}>{c.title}</strong>
                <span className={styles.certSub}>{c.sub}</span>
                <span className={styles.certNote}>{c.note}</span>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.trustGrid} data-reveal>
          {TRUST.map((t, i) => (
            <div key={i} className={styles.trustItem}>
              <span className={styles.trustCheck}>✓</span>
              {t}
            </div>
          ))}
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section className={styles.portfolio} id="portfolio">
        <div className={styles.secTop} data-reveal>
          <div>
            <span className={styles.eyebrow}>Portfolio</span>
            <h2 className={styles.secTitle}>Recent Projects</h2>
          </div>
        </div>
        <div className={styles.portGrid}>
          {PORTFOLIO.map((p, i) => (
            <div key={i} className={styles.portCard} data-reveal>
              <div className={styles.portImgWrap}>
                <Image src={p.img} width={900} height={640} alt={p.title} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                <div className={styles.portOverlay} />
                <div className={styles.portImgTag}>{p.scope}</div>
              </div>
              <div className={styles.portInfo}>
                <h4 className={styles.portTitle}>{p.title}</h4>
                <p className={styles.portDetail}>{p.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section className={styles.areas} id="areas">
        <div className={styles.areasTop} data-reveal>
          <span className={styles.eyebrow}>Service Area</span>
          <h2 className={styles.secTitle}>Portland Metro &amp; Clark County, WA</h2>
          <p className={styles.areasSub}>We serve residential and commercial clients throughout the greater Portland region. Multi-property and HOA contracts welcome.</p>
        </div>
        <div className={styles.areaGrid} data-reveal>
          {AREAS.map((a, i) => (
            <div key={i} className={styles.areaItem}>
              <span className={styles.areaCheck}>✓</span>
              <div>
                <strong>{a.name}</strong>
                <span>{a.type}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta} id="contact">
        <div className={styles.ctaInner} data-reveal>
          <div className={styles.ctaLeft}>
            <span className={styles.eyebrow} style={{ color: '#60A5E0' }}>Get Started</span>
            <h2 className={styles.ctaTitle}>Request Your<br />Free Estimate</h2>
            <a href="tel:+15038472291" className={styles.ctaPhone}>(503) 847-2291</a>
            <p className={styles.ctaSub}>Available Monday–Saturday, 7am–6pm. Emergency line available 24/7.</p>
            <div className={styles.ctaMeta}>
              <div className={styles.ctaMetaItem}><span>✓</span> No-obligation estimate</div>
              <div className={styles.ctaMetaItem}><span>✓</span> Same-day response</div>
              <div className={styles.ctaMetaItem}><span>✓</span> ISA Certified Arborist on-site</div>
              <div className={styles.ctaMetaItem}><span>✓</span> Written work order provided</div>
            </div>
          </div>
          <div className={styles.ctaRight}>
            <div className={styles.ctaForm}>
              <h3 className={styles.formTitle}>Contact Us</h3>
              <div className={styles.formRow}>
                <input type="text" placeholder="First name" className={styles.inp} />
                <input type="text" placeholder="Last name" className={styles.inp} />
              </div>
              <input type="email" placeholder="Email address" className={styles.inp} />
              <input type="tel" placeholder="Phone number" className={styles.inp} />
              <select className={styles.inp}>
                <option value="">Select service needed</option>
                <option>Tree Trimming & Pruning</option>
                <option>Tree Removal</option>
                <option>Stump Grinding</option>
                <option>Emergency Service</option>
                <option>Root Fertilization</option>
                <option>Landscaping & Planting</option>
                <option>Other / Multiple Services</option>
              </select>
              <textarea placeholder="Tell us about your project..." className={styles.textarea} rows={3} />
              <button className={styles.formBtn}>Request Free Estimate →</button>
              <p className={styles.formNote}>Oregon CCB #201847 · Licensed · Insured · Free Estimates</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footInner}>
          <div className={styles.footBrand}>
            <strong className={styles.footName}>Cascade Tree &amp; Landscape Services</strong>
            <span>Portland, Oregon · Serving the metro since 2003</span>
            <a href="tel:+15038472291">(503) 847-2291</a>
            <a href="mailto:info@cascadetreepdx.com">info@cascadetreepdx.com</a>
          </div>
          <div className={styles.footCols}>
            <div className={styles.footCol}>
              <span className={styles.footHead}>Services</span>
              {['Tree Trimming', 'Tree Removal', 'Stump Grinding', 'Emergency Response', 'Root Fertilization', 'Landscaping'].map((s) => <span key={s}>{s}</span>)}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footHead}>Service Area</span>
              {['Portland · Beaverton', 'Hillsboro · Lake Oswego', 'Tigard · Tualatin', 'Gresham · Milwaukie', 'Oregon City · West Linn', 'Vancouver, WA'].map((a) => <span key={a}>{a}</span>)}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footHead}>Credentials</span>
              {['ISA Certified Arborist PN-6472A', 'Oregon CCB #201847', 'TCIA Accredited', 'OSHA 10 Certified', 'A+ BBB Rating', '$2M Liability Insurance'].map((c) => <span key={c}>{c}</span>)}
            </div>
          </div>
        </div>
        <div className={styles.footBottom}>
          <span>© 2024 Cascade Tree &amp; Landscape Services. All rights reserved.</span>
          <span>Licensed · Bonded · Insured · Oregon CCB #201847</span>
        </div>
      </footer>
    </div>
  );
}
