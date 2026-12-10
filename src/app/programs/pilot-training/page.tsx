import { Metadata } from 'next';
import ClientPage from './ClientPage';

export const metadata: Metadata = {
  title: {
    absolute: "Commercial Pilot License (CPL) & DGCA Ground Classes in Hyderabad | Aviora",
  },
  description: "Complete CPL training and DGCA exam preparation in Hyderabad covering all 6 DGCA subjects, Fixed Based Simulator training, and FAA-recognized USA flight hours.",
  alternates: {
    canonical: "https://avioraaviation.in/programs/pilot-training",
  },
  openGraph: {
    title: "Commercial Pilot License (CPL) & DGCA Ground Classes in Hyderabad | Aviora",
    description: "Complete CPL training and DGCA exam preparation in Hyderabad covering all 6 DGCA subjects, Fixed Based Simulator training, and FAA-recognized USA flight hours.",
    url: "https://avioraaviation.in/programs/pilot-training",
    type: "website",
  },
};

const PILOT_FAQS = [
  {
    q: "What is covered in Aviora's DGCA Ground Classes in Hyderabad?",
    a: "Aviora covers all six DGCA Commercial Pilot License (CPL) subjects: Air Navigation, Air Regulations, Aviation Meteorology, Technical General, Technical Specific (Cessna 172), and RTR(A) Radio Telephony preparation in small batches of up to 15 cadets."
  },
  {
    q: "What is the difference between Commercial Pilot License and Commercial Pilot Licence?",
    a: "Both terms refer to the same qualification (CPL). 'Commercial Pilot Licence' is the British/DGCA spelling used in Indian regulatory documents, while 'Commercial Pilot License' is the US/FAA spelling."
  },
  {
    q: "How long does the Commercial Pilot License (CPL) training take?",
    a: "The complete Zero-to-CPL pathway takes 18 to 24 months, including 4–6 months of DGCA ground classes in Hyderabad, 2–3 months of Fixed Based Simulator (FBS) training, and 6–10 months of FAA-recognized flight training in the USA."
  },
  {
    q: "Are FAA flight hours from the USA valid for a DGCA Commercial Pilot Licence?",
    a: "Yes. Flight hours logged at our FAA Part 141 partner school in Sacramento, California (200+ hours minimum) are fully recognized by DGCA for Commercial Pilot Licence conversion in India."
  }
];

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": PILOT_FAQS.map((item) => ({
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
