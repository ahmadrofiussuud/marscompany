import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="wordmark wordmark-light" href="#top">{siteConfig.shortName}</a>
          <p className="footer-note">MARS Reka merancang dan mengembangkan software, website, serta produk digital untuk kebutuhan yang nyata.</p>
        </div>
        <div className="footer-column">
          <span className="footer-label">Navigasi</span>
          <a href="#about">Tentang</a>
          <a href="#services">Layanan</a>
          <a href="#work">Proyek</a>
          <a href="#process">Proses</a>
        </div>
        <div className="footer-column">
          <span className="footer-label">Kontak</span>
          {siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : <span className="footer-muted">Email belum dikonfigurasi</span>}
          {siteConfig.whatsapp ? <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp {siteConfig.phone}</a> : siteConfig.phone ? <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a> : <span className="footer-muted">Kanal resmi belum dikonfigurasi</span>}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span>Dibangun dengan ketelitian.</span>
      </div>
    </footer>
  );
}
