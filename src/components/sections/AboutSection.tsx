export function AboutSection() {
  return (
    <section className="section section-about" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-grid section-grid-about">
          <div>
            <p className="eyebrow">01 / Tentang kami</p>
            <h2 id="about-heading">Dibangun dengan tujuan.<br />Dirancang untuk berdampak.</h2>
          </div>
          <div className="about-copy">
            <p className="lead">MARS Reka adalah studio rekayasa perangkat lunak dan produk digital yang berfokus mengubah tantangan kompleks menjadi solusi teknologi yang praktis dan dapat diandalkan.</p>
            <p>Kami memadukan desain yang terarah, pengembangan yang terstruktur, dan keahlian teknis untuk membangun sistem digital yang menjawab kebutuhan organisasi secara nyata.</p>
          </div>
        </div>
        <div className="principles" aria-label="Company principles">
          <div><span>01</span><strong>Ketelitian rekayasa</strong></div>
          <div><span>02</span><strong>Pemahaman kebutuhan</strong></div>
          <div><span>03</span><strong>Keandalan jangka panjang</strong></div>
        </div>
      </div>
    </section>
  );
}
