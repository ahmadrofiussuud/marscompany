import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function ProjectsSection() {
  return (
    <section className="section section-work" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-intro section-intro-wide">
          <div><p className="eyebrow">03 / Proyek pilihan</p><h2 id="work-heading">Karya yang menunjukkan prosesnya.</h2></div>
          <p>Portofolio produk digital MARS Reka disusun dengan presentasi yang tenang, terukur, dan berorientasi pada kebutuhan pengguna.</p>
        </div>
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      </div>
    </section>
  );
}
