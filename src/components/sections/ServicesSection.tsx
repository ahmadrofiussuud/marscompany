import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="section section-services" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-intro section-intro-wide">
          <div><p className="eyebrow">02 / Keahlian kami</p><h2 id="services-heading">Teknologi yang dibangun sesuai kebutuhan.</h2></div>
          <p>Dari konsep awal hingga implementasi, kami menyediakan layanan pengembangan digital yang disesuaikan dengan kebutuhan bisnis dan organisasi.</p>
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
