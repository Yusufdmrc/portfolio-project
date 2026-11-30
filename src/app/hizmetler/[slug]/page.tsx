import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { getServiceBySlug, services } from "@/data/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) return {};

  const url = `/hizmetler/${service.slug}`;

  return {
    title: `${service.title} | Yusuf Demirci`,
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.title} | Yusuf Demirci`,
      description: service.metaDescription,
      url,
      locale: "tr_TR",
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const currentIndex = services.findIndex((item) => item.slug === service.slug);
  const relatedServices = [
    services[(currentIndex + 1) % services.length],
    services[(currentIndex + 2) % services.length],
  ];

  return (
    <div className="site-page page-width service-detail-page">
      <nav className="breadcrumb" aria-label="İçerik yolu">
        <Link href="/hizmetler">
          <ArrowLeft size={15} aria-hidden="true" /> Tüm hizmetler
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{service.title}</span>
      </nav>

      <header className="page-heading service-detail-heading">
        <span className="eyebrow">
          Hizmetler <span className="eyebrow-divider">/</span> {service.title}
        </span>
        <h1>
          {service.heading}<span className="hero-period">.</span>
        </h1>
        <p>{service.intro}</p>
      </header>

      <div className="service-detail-layout">
        <div className="service-detail-content">
          <section className="service-scope" aria-labelledby="service-scope-title">
            <span className="eyebrow">Hizmet kapsamı</span>
            <h2 id="service-scope-title">{service.scopeHeading}</h2>
            <ul>
              {service.scope.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="service-approach" aria-labelledby="service-approach-title">
            <span className="eyebrow">Nasıl ilerliyoruz?</span>
            <h2 id="service-approach-title">{service.approachHeading}</h2>
            <ol>
              {service.approach.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="service-detail-aside" aria-labelledby="service-aside-title">
          <span className="eyebrow">İhtiyacınıza göre</span>
          <h2 id="service-aside-title">{service.outcomeHeading}</h2>
          <p>{service.outcome}</p>
          <Link className="button button-dark" href={`/teklif-al?hizmet=${encodeURIComponent(service.inquiryLabel)}`}>
            Ücretsiz Ön Görüşme <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </aside>
      </div>

      <nav className="service-related" aria-label="Diğer hizmetler">
        <div>
          <span className="eyebrow">Diğer hizmetler</span>
          <h2>Farklı bir ihtiyacınız mı var?</h2>
        </div>
        <div className="service-related-links">
          {relatedServices.map((item) => (
            <Link href={`/hizmetler/${item.slug}`} key={item.slug}>
              {item.title} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
          <Link href="/hizmetler">
            Tüm hizmetler <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </div>
  );
}
