import Image from "next/image";

const shots = [
  { id: "eke-tr", url: "eketr.com", title: "EKE TR" },
  { id: "huminex-website", url: "huminex", title: "Huminex" },
] as const;

export default function HeroSolutionVisual() {
  return (
    <figure className="hero-showcase">
      <div className="hero-showcase-stage">
        {shots.map((shot, index) => (
          <div className={`hero-frame hero-frame-${index === 0 ? "back" : "front"}`} key={shot.id}>
            <div className="hero-frame-bar" aria-hidden="true">
              <span className="hero-frame-dots"><i /><i /><i /></span>
              <span className="hero-frame-url">{shot.url}</span>
            </div>
            <Image
              src={`/images/projects/${shot.id}.webp`}
              alt={`${shot.title} web sitesinin ana sayfası`}
              width={2400}
              height={1500}
              quality={90}
              priority={index === 1}
              sizes="(max-width: 760px) 90vw, 480px"
            />
          </div>
        ))}
      </div>
      <figcaption className="hero-showcase-caption">Yayındaki projelerimden: EKE TR ve Huminex</figcaption>
    </figure>
  );
}
