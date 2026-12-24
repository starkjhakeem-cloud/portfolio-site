"use client";

import Link from "next/link";
import { ProjectVisual } from "./project-visual";
import { useState } from "react";
import { projects, type Project } from "@/app/data/portfolio";
import { Icon } from "./ui-icon";
import {
  filterProjects,
  projectFilters,
  type ProjectFilter,
} from "@/app/lib/project-filter";

const features = {
  helios: {
    platform: "macOS",
    status: "Research prototype",
    tagline: "How a saved note shapes an AI reply.",
  },
  oris: {
    platform: "iOS",
    status: "Private testing",
    tagline: "Email summaries that stay on your iPhone.",
  },
};

function Spotlight({ project }: { project: Project }) {
  const feature = features[project.id as keyof typeof features];
  const path = "/work/" + project.id;
  return (
    <article
      className={"project-card spotlight feature-" + project.id}
      aria-labelledby={"project-" + project.id + "-title"}
    >
      <div className="feature-art" aria-hidden="true">
        <div />
      </div>
      <div className="feature-info">
        <p className="feature-status">
          {feature.platform} <span>/</span> {feature.status}
        </p>
        <h3 id={"project-" + project.id + "-title"}>
          <Link href={path} aria-label={project.title + " case study"}>
            {project.title}
          </Link>
        </h3>
        <p className="feature-tagline">{feature.tagline}</p>
        <p className="sr-only">
          {project.id === "oris"
            ? "Sole developer · Jhakeem Moultrie. "
            : "CONCEPT VISUAL. "}
          Private source. {project.description}
        </p>
        <div className="feature-actions">
          <Link
            className="feature-primary"
            href={path + "#walkthrough"}
            aria-label={"Try walkthrough for " + project.title}
          >
            Try walkthrough <Icon name="arrow" width="17" height="17" />
          </Link>
          <Link
            className="feature-read"
            href={path}
            aria-label={"Case study for " + project.title}
          >
            Case study <Icon name="northeast" width="15" height="15" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  if (project.id === "oris" || project.id === "helios")
    return <Spotlight project={project} />;
  const index = projects.indexOf(project);
  return (
    <article
      className={`project-card project-${project.id}`}
      aria-labelledby={`project-${project.id}-title`}
    >
      <ProjectVisual project={project} />
      <div className="project-content">
        <div className="project-overline mono">
          <span>
            0{index + 1} / {project.category.toUpperCase()}
          </span>
          <span>{project.status}</span>
        </div>
        <h3 id={`project-${project.id}-title`}>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="project-links">
          <Link
            href={`/work/${project.id}`}
            aria-label={`Read case study for ${project.title}`}
          >
            Read case study <Icon name="arrow" width="17" height="17" />
          </Link>
          {project.access === "public" ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source for ${project.title} on GitHub`}
            >
              <Icon name="github" width="16" height="16" /> View source
            </a>
          ) : (
            <span className="private-label">
              <Icon name="lock" width="14" height="14" />
              Private source
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectShowcase() {
  const [filter, setFilter] = useState<ProjectFilter>("All projects");
  const [publicOnly, setPublicOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const visible = publicOnly
    ? projects.filter((p) => p.access === "public")
    : filterProjects(projects, filter);
  const toggleCode = () => {
    setPublicOnly(!publicOnly);
    setFilter("All projects");
    setShowFilters(false);
  };
  return (
    <>
      <div className="work-heading">
        <h2 id="projects-title">
          {publicOnly ? "Public code" : "Selected work"}
        </h2>
        <button
          type="button"
          className="filter-toggle"
          aria-label="Filter projects"
          aria-expanded={showFilters}
          aria-controls="work-filters"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Icon name="down" width="16" height="16" />
        </button>
        <button
          className="code-toggle"
          type="button"
          aria-controls="project-results"
          onClick={toggleCode}
        >
          {publicOnly ? "All projects" : "Public code"}{" "}
          <Icon
            name={publicOnly ? "close" : "northeast"}
            width="15"
            height="15"
          />
        </button>
        <div id="work-filters" className="work-filters" data-open={showFilters}>
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects by platform"
          >
            {projectFilters.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={!publicOnly && item === filter}
                aria-controls="project-results"
                onClick={() => {
                  setPublicOnly(false);
                  setFilter(item);
                }}
              >
                {item}
                <span>
                  {String(filterProjects(projects, item).length).padStart(
                    2,
                    "0",
                  )}
                </span>
              </button>
            ))}
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            {String(visible.length).padStart(2, "0")} SELECTED{" "}
            {visible.length === 1 ? "PROJECT" : "PROJECTS"}
          </p>
        </div>
      </div>
      <div
        id="project-results"
        key={publicOnly ? "public" : filter}
        data-result-count={visible.length}
        className="project-grid"
      >
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}
