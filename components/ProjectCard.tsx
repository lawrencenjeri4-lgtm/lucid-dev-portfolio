type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  tags: string[];
  href: string;
  accent: string;
  symbol: string;
  featured?: boolean;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card ${project.featured ? "project-featured" : ""}`}>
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
          <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}>↗</a>
        </div>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  );
}
