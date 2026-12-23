import { siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow eyebrow-light">05 / Mulai percakapan</p>
          <h2 id="contact-heading">Mari bangun sesuatu yang berarti.</h2>
          <p>Punya proyek yang ingin dikembangkan? Ceritakan tujuanmu, lalu kita cari cara agar teknologi bisa membantu mewujudkannya.</p>
        </div>
        <div className="contact-action">
          <a className="button button-light" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
            Hubungi via WhatsApp <span aria-hidden="true">?</span>
          </a>
          <p id="contact-note" className="contact-note">Ceritakan kebutuhan website atau produk digitalmu melalui WhatsApp.</p>
          {siteConfig.email && <a className="contact-link" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
        </div>
      </div>
    </section>
  );
}
