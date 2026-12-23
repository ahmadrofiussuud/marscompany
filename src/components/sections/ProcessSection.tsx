import { process } from "@/data/process";

export function ProcessSection() {
  return (
    <section className="section section-process" id="process" aria-labelledby="process-heading">
      <div className="container">
        <div className="section-intro section-intro-process"><div><p className="eyebrow">04 / Cara kami bekerja</p><h2 id="process-heading">Proses terstruktur untuk hasil yang lebih baik.</h2></div></div>
        <div className="process-grid">
          {process.map((step) => <article className="process-step" key={step.number}><span className="process-number">{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}
        </div>
      </div>
    </section>
  );
}
