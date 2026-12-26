import Image from "next/image";

export function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <Image className="hero-image" src="/images/hero.jpg" alt="MARS Reka - website, aplikasi web, dan sistem informasi" fill priority sizes="100vw" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="eyebrow eyebrow-light">MARS Reka � Website, aplikasi web, dan sistem informasi</p>
        <h1 id="hero-heading">MARS Reka membangun produk digital yang siap digunakan.</h1>
        <p className="hero-description">Kami membantu bisnis dan institusi merancang serta mengembangkan website, aplikasi web, dan sistem informasi yang mengikuti alur kerja penggunanya.</p>
        <div className="hero-actions">
          <a className="button button-light" href="#contact">Diskusikan kebutuhan <span aria-hidden="true">?</span></a>
          <a className="button button-outline-light" href="#work">Lihat proyek <span aria-hidden="true"></span></a>
        </div>
      </div>
      <div className="hero-index" aria-hidden="true">01 - 06</div>
    </section>
  );
}

