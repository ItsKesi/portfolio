import { useEffect, useRef, useState } from "react";
import { ProjectArt } from "./Visuals.jsx";
import { projects } from "./projects.js";

const filters = [
  { id: "vision", label: "Computer vision" },
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
];

function ProjectCard({ project, featured, onOpen }) {
  return (
    <article
      className={featured ? "project-card featured-project" : "project-card"}
    >
      <div className="project-image" aria-hidden="true">
        <ProjectArt type={project.id} />
        <span className="project-open">
          Project details <span>+</span>
        </span>
      </div>
      <div className="project-meta mono">
        <span>{project.kind}</span>
        <span>{project.stack.slice(0, 2).join(" / ")}</span>
      </div>
      <h3 className="project-title">
        <button
          className="project-title-button"
          onClick={() => onOpen(project)}
        >
          {project.title}
          <span aria-hidden="true">+</span>
        </button>
      </h3>
      <p>{project.summary}</p>
    </article>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) dialog.showModal();
  }, [project]);

  function closeDialog() {
    dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
    >
      {project && (
        <div className="dialog-content">
          <div className="dialog-top">
            <span className="mono">{project.kind}</span>
            <button
              className="close-button"
              onClick={closeDialog}
              aria-label="Close project details"
            >
              ×
            </button>
          </div>
          <ProjectArt type={project.id} />
          <h2 id="project-title">{project.title}</h2>
          <p className="dialog-intro">{project.summary}</p>
          <div className="project-stack">
            {project.stack.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
          <div className="project-story">
            {project.notes.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          {project.repo ? (
            <a
              className="button button-orange"
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              View code on GitHub
            </a>
          ) : (
            <a
              className="button button-orange"
              href="#lab"
              onClick={closeDialog}
            >
              Try the gravity experiment
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("vision");
  const [openProject, setOpenProject] = useState(null);
  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="work" className="work section-shell">
      <div className="section-heading">
        <h2>
          Things <em>I’ve built</em>
        </h2>
        <div className="work-intro">
          <div
            className="work-filters"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                aria-pressed={filter === id}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="projects-grid" aria-live="polite">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={filter === "vision" && project.id === "backdrop"}
            onOpen={setOpenProject}
          />
        ))}
      </div>
      <ProjectDialog
        project={openProject}
        onClose={() => setOpenProject(null)}
      />
    </section>
  );
}
