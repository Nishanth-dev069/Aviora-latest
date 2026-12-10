import { Metadata } from 'next';
import ClientPage from './ClientPage';

export const metadata: Metadata = {
  title: {
    absolute: "Aviora Aviation Academy | Pilot Training & DGCA Ground Classes in Hyderabad",
  },
  description: "Join Aviora Aviation Academy in Hyderabad for Commercial Pilot License (CPL) training, all 6 DGCA ground classes, Cessna 172 simulator sessions, USA flight training, and Cabin Crew courses led by active airline captains.",
  alternates: {
    canonical: "https://avioraaviation.in/",
  },
  openGraph: {
    title: "Aviora Aviation Academy | Pilot Training & DGCA Ground Classes in Hyderabad",
    description: "Join Aviora Aviation Academy in Hyderabad for Commercial Pilot License (CPL) training, all 6 DGCA ground classes, Cessna 172 simulator sessions, USA flight training, and Cabin Crew courses led by active airline captains.",
    url: "https://avioraaviation.in/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aviora Aviation Academy | Pilot Training & DGCA Ground Classes in Hyderabad",
    description: "Join Aviora Aviation Academy in Hyderabad for Commercial Pilot License (CPL) training, all 6 DGCA ground classes, Cessna 172 simulator sessions, USA flight training, and Cabin Crew courses led by active airline captains.",
  },
};

export default function Page() {
  return <ClientPage />;
}
