import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import HeroSolutionVisual from "@/components/sections/HeroSolutionVisual";

export default function HeroSection() {
  return (
    <section className="hero-section page-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title-statement">
          Fikirleri güçlü dijital çözümlere dönüştürüyorum<span className="hero-period">.</span>
        </h1>
        <p className="hero-lede">İşletmelere özel web siteleri, mobil uygulamalar ve otomasyon sistemleri geliştiren yazılım mühendisiyim.</p>
        <div className="hero-actions">
          <Link href="/projects" className="button button-dark">Projelerimi İncele <ArrowUpRight size={17} /></Link>
          <Link href="/hizmetler" className="button button-quiet">Hizmetler</Link>
        </div>
        <div className="hero-socials" aria-label="Sosyal profiller">
          <a href="https://github.com/Yusufdmrc" target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>
          <a href="https://www.linkedin.com/in/yusuf-demirci-9846141bb/" target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a>
          <a href="mailto:yusuffdemirci10@gmail.com"><Mail size={16} /> E-posta</a>
        </div>
      </div>

      <HeroSolutionVisual />
    </section>
  );
}
