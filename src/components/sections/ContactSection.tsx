import { siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow eyebrow-light">05 / Hubungi kami</p>
          <h2 id="contact-heading">Ceritakan kebutuhan digital Anda.</h2>
          <p>Membutuhkan website, aplikasi web, atau sistem informasi? Kirimkan gambaran singkatnya, lalu kami bantu menentukan langkah berikutnya.</p>
        </div>
        <div className="contact-action">
          <a className="button button-light" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
            Hubungi via WhatsApp <span aria-hidden="true">?</span>
          </a>
          <p id="contact-note" className="contact-note">Diskusikan kebutuhan proyek Anda melalui WhatsApp.</p>
          {siteConfig.email && <a className="contact-link" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
        </div>
      </div>
    </section>
  );
}

