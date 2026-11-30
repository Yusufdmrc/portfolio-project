import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import QuoteRequestForm from "@/components/forms/QuoteRequestForm";

export const metadata: Metadata = {
  title: "Teklif Al | Yusuf Demirci",
  description:
    "Projenizin hizmet, bütçe ve teslimat ihtiyaçlarını paylaşın; ücretsiz ön görüşme için teklif talebi gönderin.",
  alternates: { canonical: "/teklif-al" },
  openGraph: {
    title: "Teklif Al | Yusuf Demirci",
    description:
      "Projenizi konuşalım. İhtiyaçlarınızı ve hedeflerinizi paylaşarak ücretsiz ön görüşme talep edin.",
    url: "/teklif-al",
    locale: "tr_TR",
    type: "website",
  },
};

const helpfulDetails = [
  "İhtiyacınız olan hizmet ve öncelikler",
  "Yaklaşık bütçe ve hedef teslimat süresi",
  "Projenizin çözmesini istediğiniz konu",
];

export default function QuotePage() {
  return (
    <div className="site-page page-width quote-page">
      <header className="page-heading">
        <span className="eyebrow">
          Teklif al <span className="eyebrow-divider">/</span> Ücretsiz ön görüşme
        </span>
        <h1>
          Projenizi konuşalım<span className="hero-period">.</span>
        </h1>
        <p>
          İhtiyaçlarınızı kısaca paylaşın. Kapsamı ve sonraki adımları birlikte
          değerlendirelim.
        </p>
      </header>

      <div className="quote-layout">
        <aside className="quote-intro" aria-labelledby="quote-intro-title">
          <span className="eyebrow">Başlangıç için</span>
          <h2 id="quote-intro-title">Ön görüşmeyi verimli kılacak bilgiler</h2>
          <p>
            Kesinleşmemiş detayları daha sonra netleştirebiliriz. İlk değerlendirme
            için projenizin amacı ve öncelikleri yeterli.
          </p>
          <ul>
            {helpfulDetails.map((item) => (
              <li key={item}>
                <Check size={16} aria-hidden="true" /> {item}
              </li>
            ))}
          </ul>
          <Link href="/hizmetler" className="quote-services-link">
            Hizmetleri inceleyin <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </aside>

        <section className="quote-form-panel" aria-labelledby="quote-form-title">
          <div className="quote-form-heading">
            <span className="eyebrow">Proje bilgileri</span>
            <h2 id="quote-form-title">Teklif talebi formu</h2>
            <p><span aria-hidden="true">*</span> Zorunlu alan</p>
          </div>
          <QuoteRequestForm />
        </section>
      </div>
    </div>
  );
}
