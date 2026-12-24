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

function ProjectCard({ project }: { project: Project }) {
  const index = projects.indexOf(project);
  return (
    <article
      className={`project-card project-${project.id}${index < 2 ? " flagship" : ""}`}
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
        {project.id === "oris" && (
          <p className="byline">Sole developer · Jhakeem Moultrie</p>
        )}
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
          {(project.id === "oris" || project.id === "helios") && (
            <Link
              href={"/work/" + project.id + "#walkthrough"}
              aria-label={"Try walkthrough for " + project.title}
            >
              Try walkthrough <Icon name="down" width="16" height="16" />
            </Link>
          )}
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
  const visible = filterProjects(projects, filter);
  return (
    <>
      <div className="project-toolbar">
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects by platform"
        >
          {projectFilters.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={item === filter}
              aria-controls="project-results"
              onClick={() => setFilter(item)}
            >
              {item}
              <span>
                {String(filterProjects(projects, item).length).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
        <p className="project-count mono" role="status" aria-live="polite">
          {String(visible.length).padStart(2, "0")} SELECTED{" "}
          {visible.length === 1 ? "PROJECT" : "PROJECTS"}
        </p>
      </div>
      <div
        id="project-results"
        key={filter}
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
