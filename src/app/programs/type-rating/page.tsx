import { Metadata } from 'next';
import ClientPage from './ClientPage';

export const metadata: Metadata = {
  title: {
    absolute: "Type Rating in India (A320 & B737 Preparation) | Aviora Aviation Academy",
  },
  description: "Prepare for A320 and Boeing 737 Type Rating in India with active airline captains. Technical ground prep, SOPs, and airline selection mentorship in Hyderabad.",
  alternates: {
    canonical: "https://avioraaviation.in/programs/type-rating",
  },
  openGraph: {
    title: "Type Rating in India (A320 & B737 Preparation) | Aviora Aviation Academy",
    description: "Prepare for A320 and Boeing 737 Type Rating in India with active airline captains. Technical ground prep, SOPs, and airline selection mentorship in Hyderabad.",
    url: "https://avioraaviation.in/programs/type-rating",
    type: "website",
  },
};

const TYPE_RATING_FAQS = [
  {
    q: "What is a Type Rating course in India and why is it mandatory?",
    a: "A Type Rating course qualifies a Commercial Pilot Licence (CPL) holder to fly a specific multi-crew jet or turboprop aircraft above 5,700 kg MTOW, such as the Airbus A320, Boeing 737, or ATR 72-600. Indian airlines require a valid type rating before hiring First Officers."
  },
  {
    q: "Should I choose an Airbus A320 or Boeing 737 Type Rating in India?",
    a: "Both aircraft offer strong career paths in India. Over 60% of Indian airline fleets (IndiGo, Air India, Akasa Air/AirAsia) operate A320-family jets, while Boeing 737 NG and MAX fleets are expanding rapidly with Air India Express, Akasa Air, and SpiceJet. Your choice depends on your target airline."
  },
  {
    q: "How long does the A320 or B737 Type Rating course take?",
    a: "A DGCA-approved Type Rating course typically takes 6 to 10 weeks, comprising 3–4 weeks of technical aircraft systems ground school and a minimum of 32 hours in a Level D Full Flight Simulator (FFS), followed by the DGCA Licence Skill Test."
  },
  {
    q: "What are the eligibility requirements for Type Rating in India?",
    a: "You must hold a valid DGCA CPL with Instrument Rating (IR) and Multi-Engine Rating (MER), a valid DGCA Class 1 Medical Certificate, at least 200 logged flight hours, and ICAO Level 4+ English proficiency."
  }
];

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": TYPE_RATING_FAQS.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ClientPage />
    </>
  );
}
