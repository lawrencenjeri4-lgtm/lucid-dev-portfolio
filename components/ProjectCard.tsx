
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`project-card ${project.featured ? "project-featured" : ""}`}
    >
      <div className={`project-art ${project.accent}`}>
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />

        <span className="art-symbol">{project.symbol}</span>
        <span className="art-index">{project.number}</span>
        <span className="art-type">{project.type}</span>
      </div>

      <div className="project-copy">
        <div className="project-heading">
          <h3>{project.name}</h3>

          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} on GitHub`}
          >
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <p>{project.description}</p>

        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
