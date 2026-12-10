import { Metadata } from 'next';
import ClientPage from './ClientPage';

export const metadata: Metadata = {
  title: "Our Mentors | Aviora Aviation Academy",
  description: "Meet the airline captains who will guide you.",
  alternates: {
    canonical: "https://avioraaviation.in/mentors",
  },
};

export default function Page() {
  return <ClientPage />;
}
