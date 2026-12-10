import { Metadata } from 'next';
import ClientPage from './ClientPage';

export const metadata: Metadata = {
  title: "Explore Aviora | Aviora Aviation Academy",
  description: "Discover life at Aviora Aviation Academy.",
  alternates: {
    canonical: "https://avioraaviation.in/explore",
  },
};

export default function Page() {
  return <ClientPage />;
}
