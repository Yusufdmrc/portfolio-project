import { AppWindow, ArrowDown, Bot, Smartphone } from "lucide-react";

export default function HeroSolutionVisual() {
  return (
    <div
      className="hero-solution-art"
      role="img"
      aria-label="Web, mobil uygulama ve otomasyon çözümlerini anlatan dijital ürün şeması"
    >
      <div className="solution-art-heading">
        <span className="solution-art-kicker">Dijital ürünler</span>
        <span className="solution-art-index">01 <span>/</span> 03</span>
      </div>

      <div className="solution-art-canvas" aria-hidden="true">
        <div className="solution-browser">
          <div className="solution-browser-bar">
            <span className="solution-browser-dots"><i /><i /><i /></span>
            <span className="solution-browser-url">isletmeniz.com</span>
            <AppWindow size={15} strokeWidth={1.7} />
          </div>
          <div className="solution-browser-content">
            <div className="solution-web-copy">
              <span className="solution-overline">WEB / 01</span>
              <strong>İşiniz için<br />güçlü bir başlangıç.</strong>
              <span className="solution-copy-line" />
              <span className="solution-copy-line short" />
              <span className="solution-mini-button" />
            </div>
            <div className="solution-web-layout">
              <span className="solution-layout-bar" />
              <span className="solution-layout-block" />
              <span className="solution-layout-block small" />
            </div>
          </div>
        </div>

        <span className="solution-connector-stem" />
        <span className="solution-connector-branch" />
        <div className="solution-nodes">
          <div className="solution-node">
            <span className="solution-node-icon"><Smartphone size={17} strokeWidth={1.7} /></span>
            <span><small>MOBİL / 02</small><strong>Uygulama</strong></span>
          </div>
          <div className="solution-node">
            <span className="solution-node-icon"><Bot size={18} strokeWidth={1.7} /></span>
            <span><small>İŞ AKIŞI / 03</small><strong>Otomasyon</strong></span>
          </div>
        </div>
      </div>

      <div className="solution-art-footer">
        <span>İhtiyaca göre tasarlanır</span>
        <ArrowDown size={15} strokeWidth={1.7} />
      </div>
    </div>
  );
}
