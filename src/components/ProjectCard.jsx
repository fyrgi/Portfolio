import { useState } from "react";
import "./ProjectCard.scss";

function ProjectImage({ image, title }) {
  const [unavailable, setUnavailable] = useState(!image);

  if (unavailable) {
    return (
      <div
        className="project-card__image-placeholder"
        role="img"
        aria-label={`${title} image placeholder`}
      >
        <svg aria-hidden="true" viewBox="0 0 48 48">
          <path
            d="M8 10h32v28H8zM8 31l9-9 7 7 5-5 11 10"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <circle cx="18" cy="18" r="3" fill="currentColor" />
        </svg>
      </div>
    );
  }

  return (
    <img
      className="project-card__image"
      src={image.startsWith("/") ? `${import.meta.env.BASE_URL}${image.slice(1)}` : image}
      alt={title}
      onError={() => setUnavailable(true)}
    />
  );
}

function TechnologyIcon({ technology }) {
  const [unavailable, setUnavailable] = useState(!technology.icon);

  if (unavailable) {
    return (
      <span
        className="project-card__technology-fallback"
        role="img"
        aria-label={technology.name}
        title={technology.name}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path
            d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      </span>
    );
  }

  return (
    <img
      className="project-card__technology-icon"
      src={technology.icon}
      alt={technology.name}
      title={technology.name}
      onError={() => setUnavailable(true)}
    />
  );
}

export default function ProjectCard({ project, labels }) {
  const projectType = labels.projectTypes[project.type] ?? project.type;

  return (
    <article className="project-card">
      <ProjectImage
        key={project.image}
        image={project.image}
        title={project.title}
      />
      <div className="project-card__content">
        <span className="project-card__type">{projectType}</span>
        <h3 className="project-card__title" title={project.title}>
          {project.title}
        </h3>
        <p className="project-card__description" tabIndex={0}>
          {project.description}
        </p>
        <ul
          className="project-card__technologies"
          aria-label={labels.technologyListLabel}
        >
          {project.technologies.map((technology) => (
            <li key={technology.name}>
              <TechnologyIcon
                key={`${technology.name}-${technology.icon}`}
                technology={technology}
              />
            </li>
          ))}
        </ul>
        <div className="project-card__links">
          {project.link && (
            <a
              className="project-card__link"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {labels.viewProject}
            </a>
          )}
          {project.liveDemo && (
            <a
              className="project-card__link"
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              {labels.liveDemo}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}