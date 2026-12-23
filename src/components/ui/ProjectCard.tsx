import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <div className="device-pair">
          <div className="device-shell device-laptop">
            <div className="device-screen">
              <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 72vw, 42vw" />
            </div>
          </div>
          <div className="device-shell device-phone">
            <div className="device-camera" />
            <div className="device-screen">
              <Image src={project.mobileImage ?? project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 22vw, 14vw" />
            </div>
          </div>
        </div>
      </div>
      <div className="project-meta"><span>{project.category}</span><ArrowUpRight size={18} strokeWidth={1.25} aria-hidden="true" /></div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <span className="project-scope">{project.scope}</span>
    </article>
  );
}
