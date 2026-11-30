import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Code2,
  Gauge,
  Smartphone,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/services";

const serviceIcons: Record<string, LucideIcon> = {
  "web-gelistirme": Code2,
  otomasyon: Workflow,
  "mobil-uygulama": Smartphone,
  "ozel-yazilim": Wrench,
  "yapay-zeka": Bot,
  "yazilim-testi": Gauge,
};

export const metadata: Metadata = {
  title: "Hizmetler | Yusuf Demirci",
  description:
    "Web sitesi, özel yazılım, mobil uygulama, işletme otomasyonu, yapay zekâ ve yazılım testi hizmetleri.",
  alternates: { canonical: "/hizmetler" },
  openGraph: {
    title: "Hizmetler | Yusuf Demirci",
    description:
      "İşletmeniz için web, mobil, otomasyon, özel yazılım, yapay zekâ ve kalite çözümleri.",
    url: "/hizmetler",
    locale: "tr_TR",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <div className="site-page page-width services-page">
      <header className="page-heading">
        <span className="eyebrow">
          Hizmetler <span className="eyebrow-divider">/</span> Dijital çözümler
        </span>
        <h1>
          İşletmeniz için dijital çözümler<span className="hero-period">.</span>
        </h1>
        <p>
          Modern web siteleri, özel yazılımlar ve akıllı otomasyon sistemleriyle
          işletmenizi dijital dünyada bir adım ileriye taşıyın.
        </p>
      </header>

      <section className="services-grid" aria-label="Sunulan hizmetler">
        {services.map((service) => {
          const Icon = serviceIcons[service.slug];

          return (
            <article className="service-card" key={service.slug}>
              <div className="service-card-icon" aria-hidden="true">
                <Icon size={21} strokeWidth={1.7} />
              </div>
              <h2>{service.title}</h2>
              <p>{service.summary}</p>
              <Link
                className="service-card-link"
                href={`/hizmetler/${service.slug}`}
                aria-label={`${service.title}: detaylı bilgi`}
              >
                Detaylı bilgi <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </section>

      <section className="services-cta" aria-labelledby="services-cta-title">
        <div>
          <span className="eyebrow">İlk adım birlikte</span>
          <h2 id="services-cta-title">Bir projeniz mi var?</h2>
          <p>İhtiyaçlarınızı birlikte değerlendirelim.</p>
        </div>
        <Link className="button button-dark" href="/teklif-al">
          Ücretsiz Ön Görüşme <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
