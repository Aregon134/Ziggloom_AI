import projects from "@/content/PortfolioItems.json";

export function ProjectLinks({ project, detail = false }) {
  return (
    <div className="zg-actions">
      {!detail && (
        <a href={`/portfolio/${project.id}/`} className="zg-pill">
          View project
        </a>
      )}
      <a
        className={detail ? "zg-pill" : "zg-link"}
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit live store
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {detail && (
        <a className="zg-link" href="/#contact">
          Discuss a Shopify project
        </a>
      )}
    </div>
  );
}

export function PortfolioCards({ featured = false }) {
  const items = featured ? projects.slice(0, 1) : projects;
  return (
    <div className="zg-projects">
      {items.map((project) => (
        <article
          key={project.id}
          className="zg-project"
          aria-labelledby={project.id}
        >
          <a
            href={`/portfolio/${project.id}/`}
            aria-label={`View ${project.title} project`}
            className="zg-project-cover"
          >
            <img
              alt={project.alt}
              src={project.cover}
              width="1080"
              height="1080"
              loading={featured ? "lazy" : "eager"}
              decoding="async"
            />
          </a>
          <div className="zg-project-info">
            <div className="zg-eyebrow">
              {project.kind === "client" ? "Client project" : project.kind}
            </div>
            <div>
              <h2 id={project.id}>{project.title}</h2>
              <p className="zg-summary">{project.summary}</p>
            </div>
            <p className="zg-discipline">
              {project.service} <span> / </span> {project.market}
            </p>
            <ProjectLinks project={project} />
          </div>
        </article>
      ))}
    </div>
  );
}
