'use client';

import { Caveat, Lora } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { useEffect, useRef } from 'react';

const caveat = Caveat({ subsets: ['latin'], weight: ['400', '600', '700'] });
const lora = Lora({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'] });

const SERVICES = [
  { icon: '✂️', name: 'Tree Trimming & Pruning', desc: 'We shape and clean your trees the right way — following ANSI A300 standards, which just means we actually know what we\'re doing. Your trees will thank you!', cta: 'Ask about trimming →' },
  { icon: '🪚', name: 'Tree Removal', desc: 'Sometimes a tree\'s gotta go. Whether it\'s dangerous, dead, or just in the wrong spot, we handle every size — from small ornamentals to big ol\' Douglas firs.', cta: 'Get a removal quote →' },
  { icon: '🌀', name: 'Stump Grinding', desc: 'We grind stumps down 12 inches below ground, haul the chips, and leave your yard clean. No more tripping hazard, no more eyesore.', cta: 'Get rid of that stump →' },
  { icon: '⚡', name: '24/7 Emergency Service', desc: 'Storm knocked a tree onto your roof? Blocked your driveway? Call us — we pick up day or night, 365 days a year. That\'s a real promise, not just a tagline.', cta: 'Call us now →' },
  { icon: '🌱', name: 'Deep Root Fertilization', desc: 'We inject slow-release nutrients and good-for-your-soil fungi right where your tree roots need it most. Think of it as a really good meal for a really good tree.', cta: 'Boost my trees →' },
  { icon: '🌿', name: 'Landscaping & Planting', desc: 'Native plants, seasonal cleanup, fresh mulch, new garden design — we do it all, and we know what grows well here in the Pacific Northwest.', cta: 'Plan my yard →' },
];

const FACTS = [
  { num: '22', label: 'years serving Portland', sub: 'Family business since 2003' },
  { num: '4,200+', label: 'trees removed safely', sub: 'And counting!' },
  { num: '380+', label: 'five-star reviews', sub: '4.9 stars on Google' },
  { num: '$2M', label: 'liability coverage', sub: 'You\'re fully protected' },
];

const CREDS = [
  { icon: '🏅', text: 'ISA Certified Arborist on every job' },
  { icon: '📋', text: 'Oregon CCB Licensed #201847' },
  { icon: '🤝', text: 'TCIA Accredited Company' },
  { icon: '⭐', text: 'A+ BBB Rating' },
  { icon: '🛡️', text: 'Fully insured + workers\' comp' },
  { icon: '🏠', text: 'Residential & commercial jobs welcome' },
  { icon: '💰', text: 'Free estimates, always' },
  { icon: '👨‍👩‍👧', text: 'Family-owned, not a franchise' },
];

const PORTFOLIO = [
  { img: 'https://picsum.photos/seed/folk-p1/700/500', title: 'Lake Oswego Estate', note: '14 trees restored over 2 weeks — beautiful property!' },
  { img: 'https://picsum.photos/seed/folk-p2/700/500', title: 'Pearl District', note: '6 big removals in the city — not a scratch on anything' },
  { img: 'https://picsum.photos/seed/folk-p3/700/500', title: 'Beaverton HOA', note: '80 homes, 3-year maintenance deal — our biggest contract yet' },
  { img: 'https://picsum.photos/seed/folk-p4/700/500', title: 'Forest Heights Storm', note: '23 trees after the ice storm — cleared in 48 hours' },
];

const AREAS = ['Portland', 'Beaverton', 'Hillsboro', 'Lake Oswego', 'Tigard', 'Tualatin', 'Gresham', 'Vancouver, WA', 'Oregon City', 'Milwaukie', 'West Linn', 'Sherwood'];

export default function Design3() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = Array.from(cardsRef.current.querySelectorAll('[data-card]')) as HTMLElement[];
    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        card.style.opacity = '0';
        card.style.transform = `rotate(${(i % 2 === 0 ? -2 : 2)}deg) translateY(30px)`;
        card.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
      }
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            const idx = cards.indexOf(el);
            const rot = idx % 3 === 0 ? '-1.5deg' : idx % 3 === 1 ? '1deg' : '-0.5deg';
            el.style.opacity = '1';
            el.style.transform = `rotate(${rot})`;
            io.unobserve(el);
          }
        });
      },
      { rootMargin: '0px', threshold: 0.1 }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back} style={{ fontFamily: caveat.style.fontFamily }}>← Back home</Link>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image src="https://picsum.photos/seed/folk-hero/1920/1080" fill alt="Cascade crew at work" style={{ objectFit: 'cover' }} priority />
        </div>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <div className={styles.badge} style={{ fontFamily: caveat.style.fontFamily }}>Portland&apos;s friendly tree crew</div>
          <h1 className={styles.heroTitle} style={{ fontFamily: caveat.style.fontFamily }}>
            We Love<br />Your Trees<br />(Seriously)
          </h1>
          <p className={styles.heroSub} style={{ fontFamily: lora.style.fontFamily }}>
            Cascade Tree &amp; Landscape has been taking care of Portland-area trees since 2003. Family owned, neighbor trusted, ISA certified.
          </p>
          <div className={styles.heroCtas}>
            <a href="#contact" className={styles.btnGreen} style={{ fontFamily: caveat.style.fontFamily }}>Get a free estimate 🌲</a>
            <a href="tel:+15038472291" className={styles.btnOutline} style={{ fontFamily: caveat.style.fontFamily }}>(503) 847-2291</a>
          </div>
        </div>
        <div className={styles.waveDivider}>
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 60 C360 0 1080 60 1440 20 L1440 60 L0 60 Z" fill="#F2E8D0" />
          </svg>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className={styles.services} id="services">
        <h2 className={styles.secTitle} style={{ fontFamily: caveat.style.fontFamily }}>What We Do</h2>
        <p className={styles.secSub} style={{ fontFamily: lora.style.fontFamily }}>Six services, one crew, twenty-two years of getting it right.</p>
        <div className={styles.cardsGrid} ref={cardsRef}>
          {SERVICES.map((s, i) => (
            <div key={i} className={styles.card} data-card style={{ transform: `rotate(${i % 3 === 0 ? '-1.5deg' : i % 3 === 1 ? '1deg' : '-0.5deg'})` }}>
              <span className={styles.cardIcon}>{s.icon}</span>
              <h3 className={styles.cardTitle} style={{ fontFamily: caveat.style.fontFamily }}>{s.name}</h3>
              <p className={styles.cardDesc} style={{ fontFamily: lora.style.fontFamily }}>{s.desc}</p>
              <a href="#contact" className={styles.cardLink} style={{ fontFamily: caveat.style.fontFamily }}>{s.cta}</a>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className={styles.whyUs} id="why-us">
        <div className={styles.whyHeader}>
          <h2 className={styles.secTitle} style={{ fontFamily: caveat.style.fontFamily }}>Why choose us?</h2>
          <p className={styles.secSub} style={{ fontFamily: lora.style.fontFamily }}>
            We&apos;re not a big franchise — we&apos;re your neighbors. Here&apos;s what that means for you:
          </p>
        </div>
        <div className={styles.factsRow}>
          {FACTS.map((f, i) => (
            <div key={i} className={styles.factCard}>
              <span className={styles.factNum} style={{ fontFamily: caveat.style.fontFamily }}>{f.num}</span>
              <span className={styles.factLabel} style={{ fontFamily: lora.style.fontFamily }}>{f.label}</span>
              <span className={styles.factSub} style={{ fontFamily: lora.style.fontFamily }}>{f.sub}</span>
            </div>
          ))}
        </div>
        <div className={styles.credsGrid}>
          {CREDS.map((c, i) => (
            <div key={i} className={styles.credItem}>
              <span className={styles.credIcon}>{c.icon}</span>
              <span className={styles.credText} style={{ fontFamily: lora.style.fontFamily }}>{c.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section className={styles.portfolio} id="portfolio">
        <h2 className={styles.secTitle} style={{ fontFamily: caveat.style.fontFamily }}>Some of our work</h2>
        <p className={styles.secSub} style={{ fontFamily: lora.style.fontFamily }}>Every job is someone&apos;s home or business. We treat it that way.</p>
        <div className={styles.portGrid}>
          {PORTFOLIO.map((p, i) => (
            <div key={i} className={styles.polaroid} style={{ transform: `rotate(${[-2, 1.5, -1, 2.5][i]}deg)` }}>
              <div className={styles.polaroidImg}>
                <Image src={p.img} width={700} height={500} alt={p.title} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
              <div className={styles.polaroidCap} style={{ fontFamily: caveat.style.fontFamily }}>
                <strong>{p.title}</strong>
                <span>{p.note}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section className={styles.areas} id="areas">
        <div className={styles.areasInner}>
          <div className={styles.areasLeft}>
            <h2 className={styles.secTitle} style={{ fontFamily: caveat.style.fontFamily }}>Where we work</h2>
            <p className={styles.areaBody} style={{ fontFamily: lora.style.fontFamily }}>
              We serve most of the Portland metro area — if you&apos;re not sure if we cover your neighborhood, just give us a call! Chances are we&apos;ve already worked on your street.
            </p>
          </div>
          <div className={styles.areasList}>
            {AREAS.map((a, i) => (
              <div key={i} className={styles.areaChip} style={{ fontFamily: caveat.style.fontFamily }}>
                📍 {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta} id="contact">
        <div className={styles.ctaWrap}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle} style={{ fontFamily: caveat.style.fontFamily }}>
              Ready to give<br />your trees some love?
            </h2>
            <p className={styles.ctaBody} style={{ fontFamily: lora.style.fontFamily }}>
              Give us a call or fill out the form and we&apos;ll get back to you the same day. Free estimates, no pressure, no fine print.
            </p>
            <a href="tel:+15038472291" className={styles.ctaPhone} style={{ fontFamily: caveat.style.fontFamily }}>
              📞 (503) 847-2291
            </a>
          </div>
          <div className={styles.ctaForm}>
            <input type="text" placeholder="Your name" className={styles.inp} style={{ fontFamily: lora.style.fontFamily }} />
            <input type="tel" placeholder="Phone number" className={styles.inp} style={{ fontFamily: lora.style.fontFamily }} />
            <select className={styles.inp} style={{ fontFamily: lora.style.fontFamily }}>
              <option value="">What do you need help with?</option>
              <option>Tree Trimming</option>
              <option>Tree Removal</option>
              <option>Stump Grinding</option>
              <option>Emergency Service</option>
              <option>Fertilization</option>
              <option>Landscaping</option>
            </select>
            <textarea placeholder="Tell us about your tree situation..." className={styles.textarea} rows={3} style={{ fontFamily: lora.style.fontFamily }} />
            <button className={styles.submitBtn} style={{ fontFamily: caveat.style.fontFamily }}>Send my request 🌳</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footInner}>
          <div className={styles.footBrand}>
            <strong style={{ fontFamily: caveat.style.fontFamily }}>Cascade Tree &amp; Landscape Services</strong>
            <span style={{ fontFamily: lora.style.fontFamily }}>Portland, Oregon · Family-owned since 2003</span>
            <a href="tel:+15038472291" style={{ fontFamily: caveat.style.fontFamily }}>(503) 847-2291</a>
          </div>
          <div className={styles.footCols}>
            <div className={styles.footCol}>
              <span className={styles.footHead} style={{ fontFamily: caveat.style.fontFamily }}>Services</span>
              {['Tree Trimming', 'Tree Removal', 'Stump Grinding', 'Emergency Service', 'Root Fertilization', 'Landscaping'].map((s) => (
                <span key={s} style={{ fontFamily: lora.style.fontFamily }}>{s}</span>
              ))}
            </div>
            <div className={styles.footCol}>
              <span className={styles.footHead} style={{ fontFamily: caveat.style.fontFamily }}>We serve</span>
              {['Portland', 'Beaverton', 'Lake Oswego', 'Tigard', 'Gresham', 'Vancouver, WA'].map((a) => (
                <span key={a} style={{ fontFamily: lora.style.fontFamily }}>{a}</span>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.footBottom} style={{ fontFamily: lora.style.fontFamily }}>
          © 2024 Cascade Tree &amp; Landscape Services · Oregon CCB #201847 · ISA Certified Arborist PN-6472A
        </div>
      </footer>
    </div>
  );
}
