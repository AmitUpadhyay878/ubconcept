import type { CSSProperties } from "react";
import type { Project } from "./projects";

export function ProjectCard({
  project,
  index,
  detailed = false,
}: {
  project: Project;
  index: number;
  detailed?: boolean;
}) {
  return (
    <a
      className={detailed ? "project project--detailed" : "project"}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="VIEW PROJECT ↗"
    >
      <div
        className="project-visual"
        style={
          {
            "--project-colour": project.colour,
            "--project-radius": project.radius,
          } as CSSProperties
        }
      >
        <span className="project-index">PROJECT / {String(index + 1).padStart(2, "0")}</span>
        <span className="project-mark">{project.mark}</span>
      </div>

      <div className="project-footer">
        <div>
          <h3 className="project-title">{project.name}</h3>
          <p className="project-domain">{project.domain}</p>
        </div>
        <span className="project-arrow">↗</span>
      </div>

      {detailed && (
        <div className="project-detail">
          <span className="step-number">{project.sector}</span>
          <p>{project.summary}</p>
          <span className="project-stack">{project.build}</span>
        </div>
      )}
    </a>
  );
}
