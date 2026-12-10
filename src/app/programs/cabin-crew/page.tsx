import { Metadata } from 'next';
import ClientPage from './ClientPage';

export const metadata: Metadata = {
  title: {
    absolute: "Cabin Crew Training Institute in Hyderabad | Air Hostess Course – Aviora",
  },
  description: "6-month intensive Cabin Crew training in Hyderabad covering airline grooming, safety drills, mock cabin training, and IndiGo/airline interview preparation.",
  alternates: {
    canonical: "https://avioraaviation.in/programs/cabin-crew",
  },
  openGraph: {
    title: "Cabin Crew Training Institute in Hyderabad | Air Hostess Course – Aviora",
    description: "6-month intensive Cabin Crew training in Hyderabad covering airline grooming, safety drills, mock cabin training, and IndiGo/airline interview preparation.",
    url: "https://avioraaviation.in/programs/cabin-crew",
    type: "website",
  },
};

const CABIN_CREW_FAQS = [
  {
    q: "What is the duration of the Cabin Crew & Air Hostess course in Hyderabad?",
    a: "Aviora's Cabin Crew training program is a 6-month intensive course covering aviation safety, emergency drills, in-flight hospitality, airline grooming, mock cabin simulations, and airline interview preparation."
  },
  {
    q: "What are the eligibility criteria for Cabin Crew training in India?",
    a: "Candidates must have completed 10+2 in any stream from a recognized board, be between 18 and 27 years old, meet airline height standards (157 cm for females / 170 cm for males), have no visible tattoos, and be fluent in English."
  },
  {
    q: "Does Aviora prepare students for IndiGo and international airline interviews?",
    a: "Yes. Phase 4 includes 9 weeks of dedicated mock drills, group discussions, grooming checks, and 1-on-1 interview coaching tailored to IndiGo, Air India, Akasa Air, Emirates, and Qatar Airways selection processes."
  }
];

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": CABIN_CREW_FAQS.map((item) => ({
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
