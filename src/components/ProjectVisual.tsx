import Image from "next/image";
import { ArrowRight, Braces, Layers, Monitor, Smartphone } from "lucide-react";
import type { ProjectVisualKind } from "@/data/projects";

type ProjectVisualProps = { kind: ProjectVisualKind; title?: string; image?: string };

/** Real homepage screenshots for live web projects; editorial illustrations of project domains; these are not execution reports. */
export default function ProjectVisual({ kind, title = "Web projesi", image }: ProjectVisualProps) {
  if (image) {
    return (
      <div className="project-shot">
        <Image src={image} alt={`${title} web sitesinin ana sayfası`} width={2400} height={1500} quality={90} sizes="(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 380px" />
      </div>
    );
  }
  return (
    <div className={`project-visual visual-${kind}`} aria-hidden="true">
      {kind === "web" ? (
        <div className="visual-window">
          <div className="visual-window-top"><i /><i /><i /></div>
          <div className="visual-window-content"><strong>{title}</strong><Layers size={34} strokeWidth={1.2} /></div>
        </div>
      ) : kind === "mobile" ? (
        <div className="visual-phone"><div className="visual-phone-device"><Smartphone size={27} strokeWidth={1.2} /></div><div className="visual-phone-copy">Mobil kalite.<small>Appium · test otomasyonu</small></div></div>
      ) : (
        <div className="visual-flow"><div className="visual-node"><Braces size={25} strokeWidth={1.3} /><span>{kind === "api" ? "İstek" : "Senaryo"}</span></div><ArrowRight size={16} /><div className="visual-node"><Monitor size={25} strokeWidth={1.3} /><span>{kind === "api" ? "Yanıt" : "Tarayıcı"}</span></div><ArrowRight size={16} /><div className="visual-node"><ScanIcon /><span>Doğrulama</span></div></div>
      )}
    </div>
  );
}

function ScanIcon() {
  return <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 12h10M12 7v10" /></svg>;
}
