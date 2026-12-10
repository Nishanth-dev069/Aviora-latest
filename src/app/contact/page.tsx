import { Metadata } from 'next';
import ClientPage from './ClientPage';

export const metadata: Metadata = {
  title: {
    absolute: "Contact Aviora Aviation Academy Hyderabad | Defence Colony, Karmanghat",
  },
  description: "Get in touch with Aviora Aviation Academy in Defence Colony, Kharmanghat, Hyderabad for DGCA CPL ground classes, simulator training, USA flight hours, and Cabin Crew admissions.",
  alternates: {
    canonical: "https://avioraaviation.in/contact",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["EducationalOrganization", "LocalBusiness"],
            "name": "Aviora Aviation Academy",
            "image": "https://avioraaviation.in/logos/Aviora%20Footer%20Logo.png",
            "url": "https://avioraaviation.in",
            "telephone": "+91-6309342416",
            "email": "Admissions@avioraacademy.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Block No 5, 8-5-255/66, Inner Ring Road, Defence Colony, Kharmanghat",
              "addressLocality": "Hyderabad",
              "addressRegion": "Telangana",
              "postalCode": "500079",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "09:00",
                "closes": "17:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "09:00",
                "closes": "15:00"
              }
            ]
          })
        }}
      />
      <ClientPage />
    </>
  );
}
