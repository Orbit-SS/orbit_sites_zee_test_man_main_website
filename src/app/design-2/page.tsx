'use client';

import { Cormorant_Garamond } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { useEffect } from 'react';

const font = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
});

const SERVICES = [
  { name: 'Tree Trimming & Pruning', desc: 'Crown restoration, deadwood extraction, and precision clearance pruning. We adhere to ANSI A300 arboricultural standards on every engagement — because your trees deserve nothing less than expert stewardship.', img: 'https://picsum.photos/seed/lux-trim/1200/800', cta: 'Request Consultation' },
  { name: 'Tree Removal', desc: "Whether you're reclaiming your landscape or safely removing a hazardous specimen, our ISA-certified arborists execute every removal with surgical precision. From 20-foot ornamentals to 200-foot Douglas firs — handled flawlessly.", img: 'https://picsum.photos/seed/lux-remove/1200/800', cta: 'Schedule Assessment' },
  { name: 'Stump Grinding', desc: 'Complete stump elimination to 12 inches below grade. We restore your soil profile, remove all grinding debris, and prepare the area for replanting or lawn restoration. Invisible results.', img: 'https://picsum.photos/seed/lux-stump/1200/800', cta: 'Enquire Now' },
  { name: '24/7 Emergency Response', desc: 'When storms threaten your property, we respond with urgency and expertise. Our crews are equipped and available around the clock — because emergencies respect no schedule.', img: 'https://picsum.photos/seed/lux-storm/1200/800', cta: 'Emergency Line' },
  { name: 'Deep Root Fertilization', desc: 'Precision soil injection of slow-release nutrients and mycorrhizal inoculants. A proven protocol that extends tree longevity and enhances structural resilience. For those who view their trees as a legacy.', img: 'https://picsum.photos/seed/lux-roots/1200/800', cta: 'Learn More' },
  { name: 'Landscape Design & Planting', desc: 'Bespoke landscape installations featuring Oregon native species, seasonal composition, and enduring design principles. We work with residential estates and commercial properties seeking distinction.', img: 'https://picsum.photos/seed/lux-landscape/1200/800', cta: 'Begin Design' },
];

const TRUST = [
  { num: '22', label: 'Years of Excellence' },
  { num: '4,200+', label: 'Trees Expertly Managed' },
  { num: '380+', label: 'Five-Star Reviews' },
  { num: '$2M', label: 'Liability Coverage' },
];

const CREDS = [
  'ISA Certified Arborist · PN-6472A',
  'Oregon CCB License · #201847',
  'TCIA Accredited Company',
  'OSHA 10 Certified',
  'A+ BBB Rating',
  'Family-Owned Since 2003',
  'Residential & Commercial',
  'Fully Insured + Workers\' Comp',
];

const PORTFOLIO = [
  { img: 'https://picsum.photos/seed/luxp1/1200/900', title: 'Lake Oswego Private Estate', cap: 'Fourteen-tree canopy restoration spanning two acres. Coordinated with landscape architect.' },
  { img: 'https://picsum.photos/seed/luxp2/1200/900', title: 'Pearl District Commercial', cap: 'Six story-height removals in a dense urban corridor. Zero structural damage.' },
  { img: 'https://picsum.photos/seed/luxp3/1200/900', title: 'Beaverton HOA Portfolio', cap: 'Eighty-property seasonal maintenance program. Three-year service agreement.' },
  { img: 'https://picsum.photos/seed/luxp4/1200/900', title: 'Forest Heights Storm Recovery', cap: 'Twenty-three tree clearances following the February ice storm. Completed in 48 hours.' },
];

const AREAS = ['Portland', 'Beaverton', 'Hillsboro', 'Lake Oswego', 'Tigard', 'Tualatin', 'Gresham', 'Vancouver, WA', 'Oregon City', 'Milwaukie', 'West Linn', 'Sherwood'];

export default function Design2() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]')) as HTMLElement[];
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(36px)';
        el.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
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
      { rootMargin: '0px', threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={styles.page} style={{ fontFamily: font.style.fontFamily }}>
      <Link href="/" className={styles.back}>← Back</Link>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image src="https://picsum.photos/seed/luxhero/1920/1080" fill alt="Estate tree canopy" style={{ objectFit: 'cover' }} priority />
        </div>
        <div className={styles.heroGrad} />
        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>Portland, Oregon · Est. 2003</div>
          <h1 className={styles.heroTitle}>
            The Art of<br />
            <em>Tree Care</em>
          </h1>
          <div className={styles.heroRule} />
          <p className={styles.heroSub}>
            Cascade Tree &amp; Landscape Services brings 22 years of certified arboricultural expertise to Portland&apos;s most discerning estates and properties.
          </p>
          <div className={styles.heroCtas}>
            <a href="#contact" className={styles.ctaGold}>Request a Consultation</a>
            <a href="tel:+15038472291" className={styles.ctaGhost}>(503) 847-2291</a>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className={styles.services} id="services">
        <div className={styles.secIntro} data-reveal>
          <span className={styles.eyebrow}>Our Services</span>
          <h2 className={styles.secTitle}>Complete Arboricultural Care</h2>
          <p className={styles.secSub}>Each service is performed by ISA Certified Arborists using industry-leading standards. No corners cut. No shortcuts taken.</p>
        </div>
        {SERVICES.map((s, i) => (
          <div key={i} className={`${styles.svcPanel} ${i % 2 === 1 ? styles.svcPanelReverse : ''}`} data-reveal>
            <div className={styles.svcImgWrap}>
              <Image src={s.img} width={900} height={600} alt={s.name} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
            </div>
            <div className={styles.svcText}>
              <span className={styles.svcNum}>0{i + 1}</span>
              <h3 className={styles.svcName}>{s.name}</h3>
              <div className={styles.svcRule} />
              <p className={styles.svcDesc}>{s.desc}</p>
              <a href="#contact" className={styles.svcLink}>{s.cta} →</a>
            </div>
          </div>
        ))}
      </section>

      {/* ── WHY US ── */}
      <section className={styles.whyUs} id="why-us">
        <div className={styles.whyInner}>
          <div className={styles.whyLeft} data-reveal>
            <span className={styles.eyebrow}>Why Cascade</span>
            <h2 className={styles.secTitle}>Trust Built Over<br /><em>Two Decades</em></h2>
            <p className={styles.whyBody}>
              Since 2003, Cascade Tree &amp; Landscape has been the name Portland homeowners and commercial property managers trust for expert arboricultural care. Our ISA-certified arborists bring scientific rigor and genuine passion to every project.
            </p>
            <div className={styles.credsList}>
              {CREDS.map((c, i) => (
                <div key={i} className={styles.credItem}>
                  <span className={styles.credDot} />
                  {c}
                </div>
              ))}
            </div>
          </div>
          <div className={styles.whyRight}>
            {TRUST.map((t, i) => (
              <div key={i} className={styles.trustCircle} data-reveal>
                <span className={styles.trustNum}>{t.num}</span>
                <span className={styles.trustLabel}>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section className={styles.portfolio} id="portfolio">
        <div className={styles.secIntro} data-reveal>
          <span className={styles.eyebrow}>Portfolio</span>
          <h2 className={styles.secTitle}>Selected Projects</h2>
        </div>
        <div className={styles.portGrid}>
          <div className={styles.portMain} data-reveal>
            <div className={styles.portImgWrap}>
              <Image src={PORTFOLIO[0].img} width={900} height={700} alt={PORTFOLIO[0].title} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
            </div>
            <div className={styles.portCap}>
              <h4 className={styles.portTitle}>{PORTFOLIO[0].title}</h4>
              <p className={styles.portDesc}>{PORTFOLIO[0].cap}</p>
            </div>
          </div>
          <div className={styles.portSide}>
            {PORTFOLIO.slice(1).map((p, i) => (
              <div key={i} className={styles.portSmall} data-reveal>
                <div className={styles.portSmallImg}>
                  <Image src={p.img} width={600} height={400} alt={p.title} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                </div>
                <div className={styles.portCap}>
                  <h4 className={styles.portTitle}>{p.title}</h4>
                  <p className={styles.portDesc}>{p.cap}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section className={styles.areas} id="areas">
        <div className={styles.areasInner}>
          <div data-reveal>
            <span className={styles.eyebrow}>Service Area</span>
            <h2 className={styles.secTitle}>Serving Greater<br /><em>Portland &amp; Beyond</em></h2>
            <p className={styles.areasBody}>We proudly serve residential and commercial clients throughout the Portland metropolitan region and Clark County, Washington.</p>
          </div>
          <div className={styles.areasList} data-reveal>
            {AREAS.map((a, i) => (
              <div key={i} className={styles.areaItem}>
                <span className={styles.areaGold}>·</span>
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta} id="contact">
        <div className={styles.ctaInner} data-reveal>
          <span className={styles.eyebrow} style={{ color: '#C9A96E' }}>Begin the Conversation</span>
          <h2 className={styles.ctaTitle}>Your Trees Deserve<br /><em>Expert Care</em></h2>
          <div className={styles.ctaRule} />
          <a href="tel:+15038472291" className={styles.ctaPhoneNum}>(503) 847-2291</a>
          <p className={styles.ctaSub}>Free consultations. Licensed, bonded, and insured. Serving the Portland metro for over two decades.</p>
          <div className={styles.ctaForm}>
            <input type="text" placeholder="Your name" className={styles.ctaInput} />
            <input type="email" placeholder="Your email address" className={styles.ctaInput} />
            <textarea placeholder="Tell us about your trees and what you need..." className={styles.ctaTextarea} rows={3} />
            <button className={styles.ctaBtn}>Send Enquiry →</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footInner}>
          <div className={styles.footBrand}>
            <span className={styles.footName}>Cascade Tree &amp; Landscape Services</span>
            <span className={styles.footSub}>Portland, Oregon · Est. 2003</span>
            <a href="tel:+15038472291" className={styles.footPhone}>(503) 847-2291</a>
          </div>
          <div className={styles.footCols}>
            <div className={styles.footCol}>
              <span className={styles.footColHead}>Services</span>
              {['Tree Trimming', 'Tree Removal', 'Stump Grinding', 'Emergency Service', 'Root Fertilization', 'Landscaping'].map((s) => <span key={s}>{s}</span>)}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footColHead}>Locations</span>
              {['Portland · Beaverton', 'Hillsboro · Lake Oswego', 'Tigard · Tualatin', 'Gresham · Milwaukie', 'Oregon City · West Linn', 'Vancouver, WA'].map((a) => <span key={a}>{a}</span>)}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footColHead}>Credentials</span>
              {['ISA Arborist PN-6472A', 'Oregon CCB #201847', 'TCIA Accredited', 'A+ BBB Rating', '$2M Liability Insured'].map((c) => <span key={c}>{c}</span>)}
            </div>
          </div>
        </div>
        <div className={styles.footLine} />
        <div className={styles.footBottom}>
          <span>© 2024 Cascade Tree &amp; Landscape Services. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
