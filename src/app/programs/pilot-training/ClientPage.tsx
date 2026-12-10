'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { sendGAEvent } from '@/lib/gtag';
import s from './pilot.module.css';

const PILOT_PATHWAY = [
  {
    phase: 'Phase 1',
    title: 'DGCA Ground School',
    duration: '4 – 6 Months',
    detail: 'Max 15 cadets per batch · DGCA-approved instructors · 6 Subject papers',
    desc: 'Structured classroom instruction across all six DGCA CPL examination subjects — Air Navigation, Air Regulations, Aviation Meteorology, Technical General, and Technical Specific. Aviora\'s ground school follows the latest DGCA syllabus (CAR Section 7, Series B) with small cohorts. Read our complete guide on the 5 DGCA ground school papers to learn how we maintain a 95% first-attempt pass rate.',
    link: '/blog/dgca-ground-school-5-papers-guide',
    linkText: 'Explore DGCA Ground School Guide →',
  },
  {
    phase: 'Phase 2',
    title: 'FBS Simulator Training',
    duration: '2 – 3 Months',
    detail: 'DGCA-counted sim hours · IMC / IFR scenarios · Emergency drill library',
    desc: 'Hands-on time in a Fixed Based Simulator replicating the Cessna 172 cockpit — same instruments, same feel, same emergency scenarios you\'ll face in the air. FBS hours count toward total flight time under DGCA rules. Cadets train instrument approaches (ILS, VOR, NDB), crosswind landings, and ATC communication.',
    link: '/facilities',
    linkText: 'Tour Aviora Simulator Facility →',
  },
  {
    phase: 'Phase 3',
    title: 'International Flight Training — USA',
    duration: '6 – 10 Months',
    detail: 'FAA Part 141 school · Sacramento , California , USA · 200 hours minimum',
    desc: 'All practical flight hours are flown in the United States on FAA-registered Cessna 172 aircraft from our FAA Part 141-approved flight school partner in Sacramento, California. Cadets accumulate a minimum of 200 hours total time meeting DGCA CPL conversion requirements in full.',
    link: '/programs/global-training',
    linkText: 'Explore USA Global Flight Training →',
  },
  {
    phase: 'Phase 4',
    title: 'Type Rating — Airbus or Boeing',
    duration: '4 – 6 Weeks',
    detail: 'A320 / B737 · Level D Full Flight Simulator · Airline SOPs',
    desc: 'Specialised type rating on the Airbus A320 or Boeing 737, the workhorses of the Indian aviation market. Includes ground school, Fixed Based Simulator (FBS), and Level D Full Flight Simulator (FFS) training to airline standard operating procedures.',
    link: '/programs/type-rating',
    linkText: 'View Type Rating Programs →',
  },
  {
    phase: 'Phase 5',
    title: 'Airline Preparation & Mentorship',
    duration: '1 – 2 Months',
    detail: 'DGCA Skill Test prep · Psychometric coaching · 10 airline partner network',
    desc: 'The final stage transitions cadets from trained pilots to airline-ready First Officers. Includes DGCA CPL Skill Test preparation, psychometric coaching, and mock technical interviews with active airline captains who mentor you personally throughout the process.',
    link: '/mentors',
    linkText: 'Meet Our Airline Captain Mentors →',
  },
];

const DGCA_SUBJECTS = [
  {
    num: '01',
    name: 'Air Navigation',
    desc: 'Charts and map projections, magnetic variation, dead reckoning, VOR/NDB/GPS position fixing, flight planning, fuel calculations, and en-route track corrections. Typically the highest failure rate DGCA paper — Aviora allocates maximum hours here.',
    link: '/blog/dgca-air-navigation-cpl-study-guide',
    linkText: 'Read Air Navigation Guide →',
  },
  {
    num: '02',
    name: 'Air Regulations',
    desc: 'ICAO Annexes 1–19, DGCA CARs and AIC circulars, Air Traffic Services structure, airspace classification, Rules of the Air, licence requirements, aircraft registration, and accident/incident reporting under AAIB.',
    link: '/blog/dgca-ground-school-5-papers-guide',
    linkText: 'Read Regulations Strategy →',
  },
  {
    num: '03',
    name: 'Aviation Meteorology',
    desc: 'ICAO standard atmosphere, clouds, visibility and fog formation, thunderstorm structure, mountain wave turbulence, wind shear, icing, tropical weather systems, and METAR/TAF/SIGMET decoding.',
    link: '/blog/dgca-aviation-meteorology-cpl-guide',
    linkText: 'Read Meteorology Guide →',
  },
  {
    num: '04',
    name: 'Technical General',
    desc: 'Principles of flight, high-speed aerodynamics, aircraft structures, piston and turbine engine theory, propellers, carburettor icing, fuel systems, hydraulics, electrical systems, and pressurisation.',
    link: '/blog/what-is-type-rating-commercial-pilots',
    linkText: 'Read Aircraft Systems & Type Rating →',
  },
  {
    num: '05',
    name: 'Technical Specific',
    desc: 'The Cessna 172 in full — POH limitations, weight and balance, performance charts, systems descriptions, emergency checklists, and aircraft-specific DGCA regulations. Aviora uses the actual Cessna 172S POH.',
    link: '/blog/cessna-172-training-aircraft-guide',
    linkText: 'Read Cessna 172 Aircraft Guide →',
  },
  {
    num: '06',
    name: '(RTR) Radio Telephony Restricted',
    desc: 'Training for the RTR(A) exam conducted by WPC. Covers transmission techniques, standard phraseology, and emergency communication protocols required for international and domestic flight operations.',
    link: '/facilities',
    linkText: 'View ATC Simulation Facilities →',
  },
];

const HIGHLIGHTS = [
  { num: '200+', label: 'Flight Hours', sub: 'Minimum total time toward DGCA CPL' },
  { num: '95%', label: 'First-Attempt Pass', sub: 'DGCA ground school target' },
  { num: '10+', label: 'Airline Partners', sub: 'Active placement coordination' },
  { num: '15', label: 'Max Batch Size', sub: 'Small cohorts, personal attention' },
];

export default function PilotTrainingPage() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add(s.visible); obs.unobserve(e.target); }
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(`.${s.reveal}`).forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main className={s.page}>

      {/* HERO */}
      <section className={s.hero}>
        <div className={s.heroBg}>
          <img src="/programs/cessna-training.png" alt="Cockpit view" className={s.heroBgImg} />
          <div className={s.heroOverlay} />
        </div>
        <div className={s.heroContent}>
          <nav className={s.breadcrumb}>
            <Link href="/programs" className={s.bcLink}>← Programs</Link>
            <span className={s.bcSep}>/</span>
            <span className={s.bcCurrent}>Pilot Training</span>
          </nav>
          <div className={s.heroTag}>01 — Commercial Aviation</div>
          <h1 className={s.heroH1}>Commercial Pilot<br /><em>Training Program</em></h1>
          <p className={s.heroSub}>DGCA ground school · FBS simulator · International flight training in the USA. The complete Zero to CPL pathway — guided by airline captains who have sat in every seat you are about to occupy.</p>
          <div className={s.heroBadges}>
            {['18–24 Months', '10+2 Physics & Maths', 'DGCA CPL Outcome', 'Min. Age 17'].map((b, i) => (
              <span className={s.badge} key={i}>{b}</span>
            ))}
          </div>
          <div className={s.heroCtas}>
            <Link href="/admissions" className={s.btnPrimary} onClick={() => sendGAEvent('cta_button_click', { cta_name: 'Enroll Now', program: 'Pilot Training' })}>Enroll Now →</Link>
            <Link href="/contact" className={s.btnOutline}>Talk to a Pilot</Link>
          </div>
        </div>

        {/* STATS STRIP */}
        <div className={s.heroStats}>
          {HIGHLIGHTS.map((h, i) => (
            <div className={s.heroStat} key={i}>
              <span className={s.heroStatNum}>{h.num}</span>
              <span className={s.heroStatLabel}>{h.label}</span>
              <span className={s.heroStatSub}>{h.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO STRIP */}
      <div className={s.introStrip}>
        <div className={s.introText}>
          The Aviora Commercial Pilot License (CPL) training program is structured in four sequential phases — each one building upon the last, each one non-negotiable. There are no shortcuts here.
        </div>
        <div className={s.introDivider} />
        <div className={s.introDetail}>
          Designed to meet DGCA Commercial Pilot Licence requirements in full, while exceeding them in every dimension that matters to airlines. Our cadets graduate with the technical knowledge and psychological composure that airline selection panels look for.
        </div>
      </div>

      {/* PHASE TIMELINE */}
      <section className={s.phaseSection}>
        <div className={s.phaseSectionHead + ' ' + s.reveal}>
          <span className={s.eyebrow}>Training Pathway</span>
          <h2 className={s.sectionH2}>Your Journey From<br /><em>Zero To The Cockpit</em></h2>
        </div>

        <div className={s.timeline}>
          {PILOT_PATHWAY.map((step, i) => (
            <div className={`${s.step} ${s.reveal}`} key={i} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className={s.stepLeft}>
                <div className={s.stepCircle}>{String(i + 1).padStart(2, '0')}</div>
                {i < PILOT_PATHWAY.length - 1 && <div className={s.stepLine} />}
              </div>
              <div className={s.stepBody}>
                <div className={s.stepPhaseTag}>{step.phase}</div>
                <h3 className={s.stepTitle}>{step.title}</h3>
                <div className={s.stepMetas}>
                  <span className={s.stepMeta}>⏱ {step.duration}</span>
                  <span className={s.stepMeta}>◆ {step.detail}</span>
                </div>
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

      {/* DGCA SUBJECTS */}
      <section className={s.dgcaSection}>
        <div className={s.dgcaHead + ' ' + s.reveal}>
          <span className={s.eyebrow}>Ground School</span>
          <h2 className={s.sectionH2}>Six DGCA Subjects.<br /><em>Zero Compromise.</em></h2>
          <p className={s.sectionSub}>Aviora&apos;s ground school is structured around the DGCA CPL written examination — all six papers, taught in sequence, tested rigorously throughout.</p>
        </div>
        <div className={s.subjectsGrid}>
          {DGCA_SUBJECTS.map((sub, i) => (
            <div className={`${s.subjectCard} ${s.reveal}`} key={i} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className={s.subjectNum}>{sub.num}</div>
              <h3 className={s.subjectName}>{sub.name}</h3>
              <p className={s.subjectDesc}>{sub.desc}</p>
              {sub.link && (
                <div style={{ marginTop: '14px' }}>
                  <Link href={sub.link} style={{ color: '#4A90D9', textDecoration: 'underline', fontSize: '13px', fontWeight: 600, letterSpacing: '0.03em' }}>
                    {sub.linkText}
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <div className={s.gallery}>
        {[
          { src: '/gallery/SIV03073.webp', cap: 'Pre-flight · Cessna 172' },
          { src: '/gallery/SIV03075.webp', cap: 'Instrument flying · IFR training' },
          { src: '/gallery/SIV03079.webp', cap: 'USA training · Open airspace' },
        ].map((g, i) => (
          <div className={s.galleryItem} key={i}>
            <img src={g.src} alt={g.cap} className={s.galleryImg} loading="lazy" />
            <div className={s.galleryFade} />
            <span className={s.galleryCap}>{g.cap}</span>
          </div>
        ))}
      </div>

      {/* ELIGIBILITY */}
      <section className={s.eligSection}>
        <div className={s.eligInner}>
          <div className={`${s.eligCard} ${s.reveal}`}>
            <span className={s.eyebrow}>Who Can Apply</span>
            <h3 className={s.eligH3}>Eligibility<br /><em>Requirements</em></h3>
            <ul className={s.eligList}>
              {[
                '10+2 with Physics and Mathematics (minimum 50%)',
                'Minimum age 17 years at time of enrollment',
                'Valid Class 2 DGCA Medical Certificate (Class 1 before solo)',
                'ICAO English Proficiency — Level 4 or above',
                'Indian nationality or valid OCI/PIO for DGCA CPL',
              ].map((item, i) => (
                <li className={s.eligItem} key={i}>
                  <span className={s.eligArrow}>→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${s.ctaCard} ${s.reveal}`}>
            <div className={s.ctaCardEye}>Limited Intake · 2026 Batch</div>
            <h3 className={s.ctaCardH3}>Ready to Begin?</h3>
            <p className={s.ctaCardP}>Our admissions team reviews all applications within 72 hours. Speak with an active airline captain before you commit — no pressure, just honest guidance.</p>
            <div className={s.ctaCardBtns}>
              <Link href="/admissions" className={s.btnPrimary} onClick={() => sendGAEvent('cta_button_click', { cta_name: 'Enroll Now', program: 'Pilot Training' })}>Enroll Now →</Link>
              <Link href="/contact" className={s.btnOutline}>Talk to a Pilot</Link>
            </div>
            <div className={s.ctaCardTrust}>
              <span>South India&apos;s Biggest Aviation Facility</span>
              <span className={s.dot}>·</span>
              <span>10 Airline Partners</span>
              <span className={s.dot}>·</span>
              <span>98% Placement</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className={s.dgcaSection}>
        <div className={s.dgcaHead}>
          <span className={s.eyebrow}>Frequently Asked Questions</span>
          <h2 className={s.sectionH2}>Commercial Pilot License &amp; <em>DGCA Ground Classes</em></h2>
        </div>
        <div className={s.subjectsGrid}>
          {[
            { num: '01', name: "What is covered in Aviora's DGCA Ground Classes in Hyderabad?", desc: "Aviora covers all six DGCA Commercial Pilot License (CPL) subjects: Air Navigation, Air Regulations, Aviation Meteorology, Technical General, Technical Specific (Cessna 172), and RTR(A) Radio Telephony preparation in small batches of up to 15 cadets." },
            { num: '02', name: "What is the difference between Commercial Pilot License and Commercial Pilot Licence?", desc: "Both terms refer to the same qualification (CPL). 'Commercial Pilot Licence' is the British/DGCA spelling used in Indian regulatory documents, while 'Commercial Pilot License' is the US/FAA spelling." },
            { num: '03', name: "How long does the Commercial Pilot License (CPL) training take?", desc: "The complete Zero-to-CPL pathway takes 18 to 24 months, including 4–6 months of DGCA ground classes in Hyderabad, 2–3 months of Fixed Based Simulator (FBS) training, and 6–10 months of FAA-recognized flight training in the USA." },
            { num: '04', name: "Are FAA flight hours from the USA valid for a DGCA Commercial Pilot Licence?", desc: "Yes. Flight hours logged at our FAA Part 141 partner school in Sacramento, California (200+ hours minimum) are fully recognized by DGCA for Commercial Pilot Licence conversion in India." },
          ].map((faq, i) => (
            <div className={s.subjectCard} key={i}>
              <div className={s.subjectNum}>{faq.num}</div>
              <h3 className={s.subjectName}>{faq.name}</h3>
              <p className={s.subjectDesc}>{faq.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
