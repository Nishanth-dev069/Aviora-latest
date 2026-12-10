'use client';
import { useState } from 'react';
import Link from 'next/link';
import { sendGAEvent } from '@/lib/gtag';
import s from './typerating.module.css';

const AIRCRAFT = [
  { type: 'A320', num: '01', airlines: 'IndiGo · Air India · AirAsia India · Vistara · Akasa Air', desc: 'The most in-demand type rating in Indian aviation. Over 60% of Indian airline fleet seats are A320-family aircraft.' },
  { type: 'B737', num: '02', airlines: 'Air India · SpiceJet · Akasa Air (MAX)', desc: 'The world\'s best-selling jet airliner family. Boeing 737 NG and MAX operators continue expanding across India.' },
  { type: 'ATR',  num: '03', airlines: 'IndiGo · Air India Regional · Star Air · Blue Dart', desc: 'Regional aviation is India\'s fastest-growing segment. ATR type rating opens doors to regional and cargo carriers.' },
];

const ATR_PARTNERS = [
  { location: 'Vietnam', city: 'Ho Chi Minh City', flag: '🇻🇳', price: '€16,000', currency: 'EUR', authority: 'DGCA India Approved', facilities: 'Level D FFS · ATR 72-600', duration: '6–7 weeks' },
  { location: 'Madrid, Spain', city: 'Madrid', flag: '🇪🇸', price: '€15,800', currency: 'EUR', authority: 'EASA + DGCA Approved', facilities: 'Level D FFS', duration: '6–7 weeks' },
  { location: 'India', city: 'Hyderabad', flag: '🇮🇳', price: '₹13.5 Lakhs', currency: 'INR', authority: 'DGCA India', facilities: 'DGCA Approved ATO', duration: '7–8 weeks' },
];

const A320_PARTNERS = [
  { location: 'Vietnam', city: 'Ho Chi Minh City', flag: '🇻🇳', price: 'Contact us to know the pricing details.', currency: '', authority: 'DGCA India Approved', facilities: 'Level D FFS', duration: '6–8 weeks' },
  { location: 'Bangkok, Thailand', city: 'Bangkok', flag: '🇹🇭', price: 'Contact us to know the pricing details.', currency: '', authority: 'DGCA India Approved', facilities: 'Level D FFS', duration: '6–8 weeks' },
  { location: 'Dubai, UAE', city: 'Dubai', flag: '🇦🇪', price: 'Contact us to know the pricing details.', currency: '', authority: 'GCAA + DGCA Approved', facilities: 'Level D FFS', duration: '6–8 weeks' },
];

const BOEING_PARTNERS = [
  { location: 'Vietnam', city: 'Ho Chi Minh City', flag: '🇻🇳', price: '€16,000', currency: 'EUR', authority: 'DGCA India Approved', facilities: 'Level D FFS · B737 NG/MAX', duration: '6–8 weeks' },
  { location: 'Madrid, Spain', city: 'Madrid', flag: '🇪🇸', price: '€15,800', currency: 'EUR', authority: 'EASA + DGCA Approved', facilities: 'Boeing FFS', duration: '6–8 weeks' },
  { location: 'Dubai, UAE', city: 'Dubai', flag: '🇦🇪', price: '€16,500', currency: 'EUR', authority: 'GCAA + DGCA Approved', facilities: 'Level D FFS', duration: '6–8 weeks' },
];

const STEPS = [
  { num: '01', title: 'Eligibility Verification', desc: 'Hold a valid DGCA CPL with Instrument Rating and Multi-Engine Rating. Valid DGCA Class 1 Medical Certificate. ICAO Level 4 English proficiency. Aviora verifies all documents within 48 hours.', link: '/programs/pilot-training', linkText: 'Explore Commercial Pilot Pathway →' },
  { num: '02', title: 'Aircraft Type Selection', desc: 'Choose your aircraft type — A320, B737, or ATR — based on your target airline, market demand, and budget. Aviora counsellors guide this decision with current airline hiring intelligence.', link: '/blog/what-is-type-rating-commercial-pilots', linkText: 'Read Type Rating Guide →' },
  { num: '03', title: 'Location & Partner Assignment', desc: 'Select your training location from our global partner network: Vietnam, Madrid Spain, Bangkok, Dubai, or India. Aviora handles all enrolment, documentation, and coordination with the partner ATO.', link: '/programs/global-training', linkText: 'Explore Global Training Network →' },
  { num: '04', title: 'Ground School (Theory Phase)', desc: '3–4 weeks of intensive aircraft systems theory. Covers all DGCA-required subjects for the specific aircraft type. Conducted at the partner facility or partially online before departure.', link: '/blog/first-officer-to-captain-career-timeline', linkText: 'Airline Career Timeline & Progression →' },
  { num: '05', title: 'Full Flight Simulator Training', desc: 'Minimum 32 hours in a Level D Full Flight Simulator — the highest certification standard. Real-world emergency scenarios, line operations, and cross-crew coordination under TRI-certified instructors.', link: '/facilities', linkText: 'View Simulator & Training Infrastructure →' },
  { num: '06', title: 'DGCA Licence Skill Test', desc: 'Final assessment conducted by a DGCA-authorised Type Rating Examiner (TRE). Upon pass, DGCA endorses your CPL with the specific type rating. Aviora provides post-test placement assistance.', link: '/mentors', linkText: 'Meet Airline Mentors & Instructors →' },
];

const ELIGIBILITY = [
  'Valid DGCA Commercial Pilot Licence (CPL)',
  'Instrument Rating (IR) and Multi-Engine Rating (MER)',
  'Valid DGCA Class 1 Medical Certificate',
  'Minimum 200 total logged flight hours',
  'ICAO English Proficiency — Level 4 or above',
  'Valid Indian passport (for overseas training)',
  'No active DGCA suspension or enforcement action',
];

const STATS = [
  { num: '85', label: 'Max cadets per year', sub: 'Quality-controlled intake' },
  { num: '3', label: 'Aircraft types', sub: 'A320 · B737 · ATR' },
  { num: '3+', label: 'Global locations', sub: 'Vietnam · Spain · Bangkok · Dubai · India' },
  { num: '6–10', label: 'Weeks to type rated', sub: 'Industry-standard duration' },
];

export default function TypeRatingPage() {
  const [tab, setTab] = useState<'A320' | 'ATR' | 'Boeing'>('A320');

  return (
    <main className={s.page}>

      {/* HERO */}
      <section className={s.hero}>
        <div className={s.heroBg}>
          <img src="/programs/type-rating.png" alt="Level D Simulator" className={s.heroBgImg} />
          <div className={s.heroOverlay} />
        </div>
        <div className={s.heroContent}>
          <nav className={s.breadcrumb}>
            <Link href="/programs" className={s.bcLink}>← Programs</Link>
            <span className={s.bcSep}>/</span>
            <span className={s.bcCurrent}>Type Rating</span>
          </nav>
          <div className={s.heroTag}>04 — Licence Endorsement</div>
          <h1 className={s.heroH1}>Fly the Jet.<br /><em>Not Just the Licence.</em></h1>
          <p className={s.heroSub}>A type rating is what separates a CPL holder from an airline First Officer. Level D Full Flight Simulator training across three continents — DGCA India approved in every location.</p>
          <div className={s.heroBadges}>
            {['A320 · B737 · ATR', '6–10 Weeks', 'Level D FFS Only', 'DGCA Approved'].map((b, i) => (
              <span className={s.badge} key={i}>{b}</span>
            ))}
          </div>
          <div className={s.heroCtas}>
            <Link href="/admissions" className={s.btnPrimary} onClick={() => sendGAEvent('cta_button_click', { cta_name: 'Enroll Now', program: 'Type Rating' })}>Enroll Now →</Link>
            <Link href="/contact" className={s.btnOutline}>Talk to a Pilot</Link>
          </div>
        </div>

        <div className={s.heroStats}>
          {STATS.map((st, i) => (
            <div className={s.heroStat} key={i}>
              <span className={s.heroStatNum}>{st.num}</span>
              <span className={s.heroStatLabel}>{st.label}</span>
              <span className={s.heroStatSub}>{st.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* AIRCRAFT TYPES */}
      <section className={s.aircraftSection}>
        <div className={s.aircraftHead}>
          <span className={s.eyebrow}>Fleet Options</span>
          <h2 className={s.sectionH2}>Choose Your<br /><em>Aircraft Type.</em></h2>
        </div>
        <div className={s.aircraftGrid}>
          {AIRCRAFT.map(a => (
            <div className={s.aircraftCard} key={a.type}>
              <div className={s.aircraftCardTop}>
                <span className={s.aircraftNum}>{a.num}</span>
                <span className={s.aircraftType}>{a.type}</span>
              </div>
              <p className={s.aircraftDesc}>{a.desc}</p>
              <div className={s.aircraftAirlines}>
                <span className={s.aircraftAirlinesLabel}>Operates at</span>
                <span className={s.aircraftAirlinesVal}>{a.airlines}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPLAINER */}
      <section className={s.explainerSection}>
        <div className={s.explainerInner}>
          <div className={s.explainerLeft}>
            <span className={s.eyebrow}>What Is a Type Rating</span>
            <h2 className={s.explainerH2}>The Bridge Between<br /><em>CPL and the Cockpit.</em></h2>
          </div>
          <div className={s.explainerRight}>
            <p className={s.explainerPara}>A Commercial Pilot Licence authorises you to fly, while a Type Rating course in India qualifies you to command a specific multi-crew jet above 5,700 kg MTOW. Every major Indian airline hiring today requires an Airbus A320, Boeing 737, or ATR type rating before a pilot can enter First Officer line training.</p>
            <p className={s.explainerPara}>Choosing between an A320 and Boeing 737 career path depends on your target carriers: over 60% of Indian domestic fleets (led by IndiGo and Air India) operate A320-family aircraft, while Boeing 737 NG and MAX fleets are expanding rapidly across Air India Express, Akasa Air, and SpiceJet.</p>
            <p className={s.explainerPara}>Your Type Rating in India begins with active airline captain mentorship in Hyderabad—covering technical ground prep, airline Standard Operating Procedures (SOPs), and selection coaching—followed by Level D Full Flight Simulator training at vetted DGCA-approved partner ATOs.</p>
          </div>
        </div>
      </section>

      {/* PARTNER LOCATIONS */}
      <section className={s.partnersSection}>
        <div className={s.sectionHead}>
          <div className={s.eyebrowLight}>Global Partner Network</div>
          <h2 className={s.sectionTitle}>Train Where the <em>Airlines Train</em></h2>
        </div>
        <div className={s.partnerTabs}>
          {(['A320', 'ATR', 'Boeing'] as const).map(t => (
            <button key={t} className={`${s.tabBtn} ${tab === t ? s.tabActive : ''}`} onClick={() => setTab(t)}>
              {t === 'A320' ? 'A320 Programme' : t === 'ATR' ? 'ATR Programme' : 'Boeing B737 Programme'}
            </button>
          ))}
        </div>
        <div className={s.partnerGrid}>
          {(tab === 'A320' ? A320_PARTNERS : tab === 'ATR' ? ATR_PARTNERS : BOEING_PARTNERS).map((p, i) => (
            <div className={s.partnerCard} key={i}>
              <div className={s.partnerTop}>
                <div className={s.partnerLocation}>
                  <span className={s.partnerCity}>{p.city}</span>
                  <span className={s.partnerCountry}>{p.location}</span>
                </div>
                <span className={s.partnerDuration}>{p.duration}</span>
              </div>
              {p.price.startsWith('Contact') ? (
                <div className={s.partnerContactText}>{p.price}</div>
              ) : (
                <>
                  <div className={s.partnerPrice}>{p.price}</div>
                  <div className={s.partnerCurrency}>{p.currency}</div>
                </>
              )}
              <span className={s.partnerBadge}>{p.authority}</span>
              <p className={s.partnerFacilities}>{p.facilities}</p>
              <Link href="/admissions" className={s.partnerCta}>Apply for This Location →</Link>
            </div>
          ))}
        </div>
        <p className={s.partnersNote}></p>
      </section>

      {/* PROCESS */}
      <section className={s.processSection}>
        <div className={s.processHead}>
          <span className={s.eyebrow}>Step by Step</span>
          <h2 className={s.sectionH2}>Six Steps to<br /><em>Your Type Rating.</em></h2>
        </div>
        <div className={s.timeline}>
          {STEPS.map((step, i) => (
            <div className={s.step} key={i}>
              <div className={s.stepLeft}>
                <div className={s.stepCircle}>{step.num}</div>
                {i < STEPS.length - 1 && <div className={s.stepLine} />}
              </div>
              <div className={s.stepBody}>
                <h3 className={s.stepTitle}>{step.title}</h3>
                <p className={s.stepDesc}>{step.desc}</p>
                {step.link && (
                  <div style={{ marginTop: '12px' }}>
                    <Link href={step.link} style={{ color: '#C9A84C', textDecoration: 'underline', fontSize: '13px', fontWeight: 600, letterSpacing: '0.04em' }}>
                      {step.linkText}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ELIGIBILITY + CTA */}
      <section id="eligibility" className={s.eligSection}>
        <div className={s.eligInner}>
          <div className={s.eligCard}>
            <span className={s.eyebrow}>Who Can Apply</span>
            <h3 className={s.eligH3}>Eligibility<br /><em>Requirements</em></h3>
            <ul className={s.eligList}>
              {ELIGIBILITY.map((item, i) => (
                <li className={s.eligItem} key={i}>
                  <span className={s.eligArrow}>→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.ctaCard}>
            <div className={s.ctaCardEye}>Max 85 Cadets · Annual Intake</div>
            <h3 className={s.ctaCardH3}>Ready to Fly<br /><em>the Jet?</em></h3>
            <p className={s.ctaCardP}>Seats are allocated on a first-come basis. Aviora&apos;s admissions team reviews all applications within 72 hours and provides an eligibility confirmation before any financial commitment.</p>
            <div className={s.ctaCardBtns}>
              <Link href="/admissions" className={s.btnPrimary} onClick={() => sendGAEvent('cta_button_click', { cta_name: 'Enroll Now', program: 'Type Rating' })}>Enroll Now →</Link>
              <Link href="/contact" className={s.btnOutline}>Talk to a Pilot</Link>
            </div>
            <div className={s.ctaTrust}>
              <span>DGCA Approved Partners</span>
              <span className={s.dot}>·</span>
              <span>Level D FFS Only</span>
              <span className={s.dot}>·</span>
              <span>First-Come Allocation</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className={s.aircraftSection}>
        <div className={s.aircraftHead}>
          <span className={s.eyebrow}>Frequently Asked Questions</span>
          <h2 className={s.sectionH2}>Type Rating in India:<br /><em>A320 &amp; B737 FAQs</em></h2>
        </div>
        <div className={s.aircraftGrid}>
          {[
            { num: '01', title: "What is a Type Rating course in India and why is it mandatory?", desc: "A Type Rating course qualifies a Commercial Pilot Licence (CPL) holder to fly a specific multi-crew jet or turboprop aircraft above 5,700 kg MTOW, such as the Airbus A320, Boeing 737, or ATR 72-600. Indian airlines require a valid type rating before hiring First Officers." },
            { num: '02', title: "Should I choose an Airbus A320 or Boeing 737 Type Rating in India?", desc: "Both aircraft offer strong career paths in India. Over 60% of Indian airline fleets (IndiGo, Air India, AirAsia) operate A320-family jets, while Boeing 737 NG and MAX fleets are expanding rapidly with Air India Express, Akasa Air, and SpiceJet." },
            { num: '03', title: "How long does the A320 or B737 Type Rating course take?", desc: "A DGCA-approved Type Rating course typically takes 6 to 10 weeks, comprising 3–4 weeks of technical aircraft systems ground school and a minimum of 32 hours in a Level D Full Flight Simulator (FFS), followed by the DGCA Licence Skill Test." },
            { num: '04', title: "What are the eligibility requirements for Type Rating in India?", desc: "You must hold a valid DGCA CPL with Instrument Rating (IR) and Multi-Engine Rating (MER), a valid DGCA Class 1 Medical Certificate, at least 200 logged flight hours, and ICAO Level 4+ English proficiency." },
          ].map((faq, i) => (
            <div className={s.aircraftCard} key={i}>
              <div className={s.aircraftCardTop}>
                <span className={s.aircraftNum}>{faq.num}</span>
                <span className={s.aircraftType} style={{ fontSize: '18px', lineHeight: 1.35 }}>{faq.title}</span>
              </div>
              <p className={s.aircraftDesc}>{faq.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
