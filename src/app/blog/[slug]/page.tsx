import Link from 'next/link';
import Image from 'next/image';
import s from './blogpost.module.css';
import { getPost, getAllPosts } from '@/lib/content';
import { notFound } from 'next/navigation';
import { Metadata, ResolvingMetadata } from 'next';
import TableOfContents from '@/components/TableOfContents';

type Props = { params: Promise<{ slug: string }> };
export const dynamic = 'force-dynamic';

export async function generateMetadata(
  props: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props.params;
  try {
    const post = await getPost('blog', params.slug);
    if (!post) return {};
    
    let heroImage = (post.img as string) || '';
    if (heroImage.includes('https://images.unsplash.com')) {
      heroImage = heroImage.substring(heroImage.indexOf('https://images.unsplash.com'));
    }
    const imageUrl = heroImage.startsWith('http') ? heroImage : `https://avioraaviation.in${heroImage}`;
    
    return {
      title: {
        absolute: post.title,
      },
      description: (post.excerpt as string) || post.title,
      alternates: {
        canonical: `https://avioraaviation.in/blog/${params.slug}`,
      },
      openGraph: {
        title: post.title,
        description: (post.excerpt as string) || post.title,
        url: `https://avioraaviation.in/blog/${params.slug}`,
        siteName: 'Aviora',
        type: 'article',
        publishedTime: post.date ? new Date(post.date).toISOString() : undefined,
        authors: ['Aviora'],
        images: [{ url: imageUrl }],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: (post.excerpt as string) || post.title,
        images: [imageUrl],
      },
    };
  } catch (error) {
    return {};
  }
}

const BLOG_FAQS: Record<string, { q: string; a: string }[]> = {
  'what-is-cpl-commercial-pilot-license': [
    {
      q: 'What is a Commercial Pilot License (CPL) in India?',
      a: 'A Commercial Pilot License (CPL) issued by the DGCA legally authorizes you to fly commercial aircraft for compensation as a First Officer or charter pilot.',
    },
    {
      q: 'How long does it take to get a CPL in India?',
      a: 'Completing all 6 DGCA ground subjects and 200+ hours of flight training typically takes 18 to 24 months.',
    },
  ],
  'cpl-course-duration-and-syllabus': [
    {
      q: 'How many subjects are in the DGCA CPL syllabus?',
      a: 'The DGCA CPL syllabus covers 6 subjects: Air Navigation, Air Regulations, Aviation Meteorology, Technical General, Technical Specific, and RTR(A).',
    },
    {
      q: 'What is the total duration of a CPL course in India?',
      a: 'A full CPL course takes 18 to 24 months, including 4–6 months of DGCA ground classes and 8–12 months of flight training.',
    },
  ],
  'dgca-class-2-medical-explained': [
    {
      q: 'Who needs a DGCA Class 2 Medical certificate?',
      a: 'Every aspiring pilot in India must obtain a DGCA Class 2 Medical assessment before starting flight training or applying for a Student Pilot Licence.',
    },
    {
      q: 'How long is a DGCA Class 2 Medical valid?',
      a: 'For applicants under age 40, a DGCA Class 2 Medical certificate is valid for 24 months (2 years).',
    },
  ],
  'rtr-a-exam-format-syllabus-preparation': [
    {
      q: 'Who conducts the RTR(A) exam in India?',
      a: 'The RTR(A) (Radio Telephony Restricted - Aeronautical) exam is conducted by the Wireless Planning and Coordination (WPC) wing of the Department of Telecommunications.',
    },
    {
      q: 'What are the two parts of the RTR(A) exam?',
      a: 'Part I is a practical transmission test simulating ATC communication scenarios, and Part II is an oral viva covering radio regulations and standard phraseology.',
    },
  ],
  'can-commerce-arts-students-become-pilots': [
    {
      q: 'Can Commerce or Arts students become commercial pilots in India?',
      a: 'Yes. Commerce and Arts students can clear Physics and Mathematics at the 10+2 level through NIOS (National Institute of Open Schooling) on-demand exams to meet DGCA CPL eligibility.',
    },
  ],
  'a320-vs-boeing-737-type-rating': [
    {
      q: 'Which is better in India: A320 or Boeing 737 Type Rating?',
      a: 'Over 60% of Indian airline fleets operate Airbus A320-family aircraft (IndiGo, Air India), while Boeing 737 NG/MAX fleets are growing with Air India Express, Akasa Air, and SpiceJet. Choose based on your target airline.',
    },
  ],
};

export default async function BlogPostPage(props: Props) {
  const params = await props.params;
  const post = await getPost('blog', params.slug);

  if (!post) {
    notFound();
  }

  // Fetch all posts for 'related' section
  const allPosts = getAllPosts('blog');
  const related = allPosts
    .filter((p: any) => p && p.slug !== params.slug && p.tag === post.tag)
    .slice(0, 3);

  const formattedDate = post.date ? new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : 'Unknown Date';

  let heroImage = (post.img as string) || '';
  if (heroImage.includes('https://images.unsplash.com')) {
    heroImage = heroImage.substring(heroImage.indexOf('https://images.unsplash.com'));
  }

  return (
    <main className={s.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": post.title,
            "datePublished": post.date ? new Date(post.date).toISOString() : undefined,
            "dateModified": post.date ? new Date(post.date).toISOString() : undefined,
            "author": { "@type": "Person", "name": "Aviora" },
            "publisher": { 
              "@type": "Organization", 
              "name": "Aviora", 
              "logo": { "@type": "ImageObject", "url": "https://avioraaviation.in/logos/Aviora%20Footer%20Logo.png" } 
            },
            "image": heroImage.startsWith('http') ? heroImage : `https://avioraaviation.in${heroImage}`,
            "url": `https://avioraaviation.in/blog/${params.slug}`
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://avioraaviation.in/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://avioraaviation.in/blog" },
              { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://avioraaviation.in/blog/${params.slug}` }
            ]
          })
        }}
      />
      {BLOG_FAQS[params.slug] && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": BLOG_FAQS[params.slug].map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": item.a,
                },
              })),
            }),
          }}
        />
      )}

      {/* HERO */}
      <section className={s.hero}>
        {heroImage && <Image src={heroImage} alt={post.title || 'Blog post hero image'} className={s.heroImg} fill style={{ objectFit: 'cover' }} priority unoptimized referrerPolicy="no-referrer" />}
        <div className={s.heroOverlay} />
        <div className={s.heroContainer}>
          <nav className={s.breadcrumb} aria-label="Breadcrumb">
            <Link href="/" className={s.bcLink}>Home</Link>
            <span className={s.bcSep}>›</span>
            <Link href="/blog" className={s.bcLink}>Blog</Link>
            <span className={s.bcSep}>›</span>
            <span className={s.bcCurrent}>{post.tag as string}</span>
          </nav>
          <div className={s.heroMeta}>
            <span className={s.postTag}>{post.tag as string}</span>
            <span className={s.postDate}>{formattedDate}</span>
            <span className={s.postRead}>{post.readTime as string} read</span>
          </div>
          <h1 className={s.heroH1}>{post.title}</h1>
        </div>
      </section>

      {/* ARTICLE */}
      <section className={s.articleWrap}>
        <div className={s.articleContainer}>
          <div className={s.mainColumn}>
            <p className={s.lead}>{post.excerpt as string}</p>
            <hr className={s.divider} />

            <div 
              className={s.markdownBody}
              dangerouslySetInnerHTML={{ __html: post.contentHtml || '' }}
            />

            <hr className={s.divider} />

            <div className={s.inlineCta}>
              <p className={s.inlineCtaText}>
                Ready to start the process? Aviora&apos;s admissions team responds within 48 hours.
              </p>
              <Link href="/admissions" className={s.inlineCtaBtn}>Enroll Now →</Link>
            </div>
          </div>

          <aside className={s.sidebarColumn}>
            <TableOfContents />
            <div className={s.sidebarCard}>
              <span className={s.sidebarCtaTag}>Pilot Career Guidance</span>
              <h4 className={s.sidebarCtaTitle}>Become a Commercial Pilot</h4>
              <p className={s.sidebarCtaText}>
                Get end-to-end guidance from DGCA ground classes to CPL flight training and Type Rating.
              </p>
              <Link href="/admissions" className={s.sidebarCtaBtn}>Apply Now →</Link>
              <Link href="/contact" className={s.sidebarCtaLink}>Talk to a Flight Advisor</Link>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className={s.relatedSection}>
          <div className={s.relatedInner}>
            <p className={s.relatedEye}>Continue Reading</p>
            <h2 className={s.relatedH2}>Related Articles</h2>
            <div className={s.relatedGrid}>
              {related.map(p => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className={s.relatedCard}>
                  <div className={s.relatedCardAccent} />
                  <span className={s.relatedTag}>{p.tag as string}</span>
                  <h3 className={s.relatedTitle}>{p.title}</h3>
                  <span className={s.relatedArrow}>Read →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

    </main>
  );
}

