import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/CTASection";
import { FAQSection } from "@/components/FAQSection";
import { faqItems } from "@/data/seo";
import { getLandingPage, getSupportPage, landingPages, supportPages, type LandingPage } from "@/data/landing-pages";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://stillwater-faith.vercel.app";

export function generateStaticParams() {
  return [...landingPages, ...supportPages].map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const landingPage = getLandingPage(slug);
  const supportPage = getSupportPage(slug);
  const page = landingPage ?? supportPage;

  if (!page) {
    return {
      title: "Page not found",
    };
  }

  return {
    title: page.title,
    description: page.description,
    keywords: landingPage ? [landingPage.keyword, "Christian encouragement", "peaceful Christian lifestyle"] : undefined,
    alternates: {
      canonical: `/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `${siteUrl}/${page.slug}`,
      images: landingPage
        ? [
            {
              url: landingPage.image,
              width: 1400,
              height: 1400,
              alt: landingPage.imageAlt,
            },
          ]
        : undefined,
    },
  };
}

export default async function LandingOrSupportPage({ params }: PageProps) {
  const { slug } = await params;
  const landingPage = getLandingPage(slug);
  const supportPage = getSupportPage(slug);

  if (!landingPage && !supportPage) notFound();

  if (supportPage) {
    const faqSchema =
      supportPage.slug === "faq"
        ? {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }
        : null;

    return (
      <main>
        {faqSchema ? (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        ) : null}
        <section className="bg-[linear-gradient(180deg,#fffaf3_0%,#f8efe3_100%)] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-soft">Stillwater</p>
            <h1 className="mt-5 font-serif text-5xl leading-tight text-ink sm:text-7xl">{supportPage.title}</h1>
            <p className="mt-6 text-lg leading-9 text-slate">{supportPage.body}</p>
            <Link
              href="/#prayer"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-8 text-sm font-medium text-paper shadow-soft transition hover:bg-black"
            >
              Generate a prayer
            </Link>
          </div>
        </section>
        {supportPage.slug === "faq" ? <FAQSection items={faqItems} title="Questions about prayer and peaceful routines" /> : null}
      </main>
    );
  }

  if (!landingPage) notFound();

  const page = landingPage;
  const relatedPages = page.related
    .map((relatedSlug) => getLandingPage(relatedSlug))
    .filter((relatedPage): relatedPage is LandingPage => Boolean(relatedPage));
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: `${siteUrl}/${page.slug}`,
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-24">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#fffaf3_0%,#fff6eb_54%,#f6f2eb_100%)]" />
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-soft">{page.eyebrow}</p>
            <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-tight text-ink sm:text-7xl">{page.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-slate">{page.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#prayer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-8 text-sm font-medium text-paper shadow-soft transition hover:bg-black"
              >
                Generate a prayer
              </Link>
              <Link
                href="/christian-encouragement"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/10 bg-paper px-8 text-sm font-medium text-ink transition hover:border-ink/20"
              >
                Read encouragement
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-cream shadow-premium sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={page.image} alt={page.imageAlt} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {(page.prayer || page.verse) && (
        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {page.prayer ? (
              <article className="premium-card rounded-lg border border-ink/[0.08] bg-paper p-7 shadow-soft">
                <p className="text-sm uppercase tracking-[0.2em] text-soft">Prayer</p>
                <p className="mt-4 font-serif text-3xl leading-snug text-ink">&quot;{page.prayer}&quot;</p>
              </article>
            ) : null}
            {page.verse ? (
              <article className="premium-card rounded-lg border border-ink/[0.08] bg-mist p-7 shadow-soft">
                <p className="text-sm uppercase tracking-[0.2em] text-soft">Scripture</p>
                <p className="mt-4 font-serif text-3xl leading-snug text-ink">&quot;{page.verse}&quot;</p>
                <p className="mt-4 text-sm uppercase tracking-[0.16em] text-soft">{page.reference}</p>
              </article>
            ) : null}
          </div>
        </section>
      )}

      <section className="bg-cream px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {page.sections.map((section) => (
            <article key={section.heading} className="premium-card rounded-lg border border-ink/[0.08] bg-paper p-7 shadow-soft">
              <h2 className="font-serif text-3xl leading-tight text-ink">{section.heading}</h2>
              <p className="mt-4 text-base leading-8 text-slate">{section.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.2em] text-soft">Related guides</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">Keep building a peaceful rhythm.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {relatedPages.map((page) => (
              <Link key={page.slug} href={`/${page.slug}`} className="premium-card rounded-lg border border-ink/[0.08] bg-paper p-6 shadow-soft">
                <h3 className="font-serif text-2xl leading-tight text-ink">{page.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate">{page.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection items={page.faq} title={`Questions about ${page.keyword}`} />
      <CTASection />
    </main>
  );
}
