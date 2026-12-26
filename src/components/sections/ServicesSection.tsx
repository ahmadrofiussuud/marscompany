import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="section section-services" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-intro section-intro-wide">
          <div><p className="eyebrow">02 / Layanan</p><h2 id="services-heading">Produk digital yang bisa digunakan.</h2></div>
          <p>Kami membantu menyusun kebutuhan, merancang pengalaman pengguna, dan mengembangkan sistem yang dapat dipakai dalam pekerjaan sehari-hari.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-block" key={service.number}>
              <div className="service-top"><span className="mono-number">{service.number}</span><ArrowUpRight size={20} strokeWidth={1.25} aria-hidden="true" /></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{service.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

