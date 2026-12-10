import { Metadata } from 'next';
import ClientPage from './ClientPage';

export const metadata: Metadata = {
  title: {
    absolute: "Pilot Training in USA & DGCA License Conversion | Aviora Hyderabad",
  },
  description: "FAA Part 141 flight training in the United States with 320+ flying days and hassle-free DGCA Commercial Pilot License conversion guided by Aviora Aviation Academy in Hyderabad.",
  alternates: {
    canonical: "https://avioraaviation.in/programs/global-training",
  },
  openGraph: {
    title: "Pilot Training in USA & DGCA License Conversion | Aviora Hyderabad",
    description: "FAA Part 141 flight training in the United States with 320+ flying days and hassle-free DGCA Commercial Pilot License conversion guided by Aviora Aviation Academy in Hyderabad.",
    url: "https://avioraaviation.in/programs/global-training",
    type: "website",
  },
};

export default function Page() {
  return <ClientPage />;
}
