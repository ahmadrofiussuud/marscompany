import Image from "next/image";

export function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <Image className="hero-image" src="/images/hero.jpg" alt="MARS Reka - studio rekayasa perangkat lunak dan produk digital" fill priority sizes="100vw" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="eyebrow eyebrow-light">MARS Reka · Rekayasa perangkat lunak & solusi digital</p>
        <h1 id="hero-heading">Membangun solusi digital yang berarti.</h1>
        <p className="hero-description">Kami merancang dan mengembangkan produk digital, perangkat lunak khusus, serta solusi teknologi yang dapat diandalkan untuk bisnis dan institusi.</p>
        <div className="hero-actions">
          <a className="button button-light" href="#contact">Diskusikan proyekmu <span aria-hidden="true">↗</span></a>
          <a className="button button-outline-light" href="#work">Lihat proyek kami <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="hero-index" aria-hidden="true">01 — 06</div>
    </section>
  );
}
