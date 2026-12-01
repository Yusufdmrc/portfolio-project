import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";

const focusAreas = ["Web geliştirme", "Mobil uygulama geliştirme", "Test otomasyonu"];

export default function HeroSection() {
  return (
    <section className="hero-section page-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><span className="status-dot" /> İstanbul, Türkiye <span className="eyebrow-divider">/</span> Yazılım mühendisi</div>
        <h1 id="hero-title" className="hero-title-statement">
          Fikirleri güçlü<br />dijital çözümlere<br />dönüştürüyorum<span className="hero-period">.</span>
        </h1>
        <p className="hero-name">Yusuf Demirci</p>
        <p className="hero-lede">İşletmelere özel modern web siteleri, mobil uygulamalar ve akıllı otomasyon sistemleri geliştiriyorum.</p>
        <p className="hero-description">Yazılım geliştirme ve kalite mühendisliği deneyimimi bir araya getirerek güvenilir, kullanıcı dostu ve işletmenize değer katan dijital çözümler sunuyorum.</p>
        <div className="hero-actions">
          <Link href="/projects" className="button button-dark">Projelerimi İncele <ArrowUpRight size={17} /></Link>
          <Link href="/hizmetler" className="button button-quiet">Hizmetlerimi Keşfet <ArrowUpRight size={17} /></Link>
        </div>
        <div className="hero-socials" aria-label="Sosyal profiller">
          <a href="https://github.com/Yusufdmrc" target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub</a>
          <a href="https://www.linkedin.com/in/yusuf-demirci-9846141bb/" target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn</a>
          <a href="mailto:yusuffdemirci10@gmail.com">E-posta <ArrowUpRight size={14} /></a>
        </div>
      </div>

      <div className="hero-portrait-wrap">

        <div className="portrait-frame">
          <Image src="/images/yusuf-profile.jpeg" alt="Yusuf Demirci" fill priority sizes="(max-width: 760px) 80vw, 420px" className="portrait-image" />
        </div>
        <div className="portrait-caption"><span>Yazılım mühendisi</span><span>İstanbul, TR</span></div>
      </div>

      <div className="hero-bottomline">
        <span className="eyebrow">Odak alanlarım</span>
        <div className="focus-list">{focusAreas.map((area) => <span key={area}>{area}</span>)}</div>
        <a href="#selected-work" className="scroll-cue">Aşağı kaydır <ArrowDown size={15} /></a>
      </div>
    </section>
  );
}
