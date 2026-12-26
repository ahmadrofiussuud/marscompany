export function AboutSection() {
  return (
    <section className="section section-about" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-grid section-grid-about">
          <div>
            <p className="eyebrow">01 / Tentang kami</p>
            <h2 id="about-heading">Memahami masalah sebelum membangun.<br />Merancang produk yang dapat digunakan.</h2>
          </div>
          <div className="about-copy">
            <p className="lead">MARS Reka adalah software house yang membantu bisnis dan institusi merancang serta mengembangkan produk digital.</p>
            <p>Kami memulai dari memahami tujuan dan alur kerja, lalu menerjemahkannya menjadi website, aplikasi, atau sistem informasi yang mudah dipahami dan dikembangkan.</p>
          </div>
        </div>
        <div className="principles" aria-label="Prinsip kerja MARS Reka">
          <div><span>01</span><strong>Memahami masalah</strong></div>
          <div><span>02</span><strong>Menjaga alur kerja</strong></div>
          <div><span>03</span><strong>Menguji sebelum serah terima</strong></div>
        </div>
      </div>
    </section>
  );
}

