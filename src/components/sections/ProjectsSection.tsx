import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function ProjectsSection() {
  return (
    <section className="section section-work" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-intro section-intro-wide">
          <div><p className="eyebrow">03 / Proyek</p><h2 id="work-heading">Beberapa produk yang telah kami kerjakan.</h2></div>
          <p>Setiap proyek berangkat dari kebutuhan yang berbeda. Berikut beberapa website, platform, dan produk digital dalam portofolio MARS Reka.</p>
        </div>
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      </div>
    </section>
  );
}

