import { useEffect, useState } from "react";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "../data/portfolio";
import { ProjectPreview } from "./ProjectPreview";

interface FilterOption {
  id: ProjectCategory;
  label: string;
}

const FILTERS: FilterOption[] = [
  { id: "all", label: "Todos" },
  { id: "mobile", label: "Apps Móviles" },
  { id: "web", label: "Web" },
  { id: "freelance", label: "Freelance" },
  { id: "personal", label: "Personales" },
];

export const Proyects = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="proyectos" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Portafolio</span>
          <h2 className="section-heading">Mis Proyectos</h2>
          <p className="section-subheading">
            Selección de aplicaciones móviles, plataformas web freelance y
            proyectos personales desarrollados de principio a fin.
          </p>
        </div>

        <div
          className="project-filters"
          role="group"
          aria-label="Filtrar proyectos por categoría"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-btn ${
                activeFilter === filter.id ? "is-active" : ""
              }`}
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              <div
                className={`project-card-media ${
                  project.mediaMode === "cover" ? "cover-mode" : ""
                }`}
                style={{ background: project.accentBg }}
              >
                <ProjectPreview project={project} />
              </div>

              <div className="project-card-body">
                <div className="project-card-meta">
                  <span className="project-type-chip">{project.type}</span>
                  <span
                    className={`modality-badge modality-${project.modality.toLowerCase()}`}
                    style={{ marginBottom: 0 }}
                  >
                    {project.modality}
                  </span>
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.shortDesc}</p>

                <div className="project-card-footer">
                  <span>Ver detalles</span>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProject ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedProject(null)}
              aria-label="Cerrar detalle del proyecto"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="project-modal-grid">
              <div
                className={`project-modal-media ${
                  selectedProject.mediaMode === "cover" ? "cover-mode" : ""
                }`}
                style={{ background: selectedProject.accentBg }}
              >
                <ProjectPreview project={selectedProject} />
              </div>

              <div className="project-modal-info">
                <div className="project-card-meta">
                  <span className="project-type-chip">
                    {selectedProject.type}
                  </span>
                  <span
                    className={`modality-badge modality-${selectedProject.modality.toLowerCase()}`}
                    style={{ marginBottom: 0 }}
                  >
                    {selectedProject.modality}
                  </span>
                </div>

                <h3 id="project-modal-title" className="project-modal-title">
                  {selectedProject.title}
                </h3>

                <p className="project-modal-desc">{selectedProject.fullDesc}</p>

                <ul className="project-modal-features">
                  {selectedProject.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <dl className="project-modal-details">
                  <dt>Tipo</dt>
                  <dd>{selectedProject.type}</dd>
                  <dt>Modalidad</dt>
                  <dd>{selectedProject.modality}</dd>
                  <dt>Herramientas</dt>
                  <dd>{selectedProject.tools.join(" · ")}</dd>
                </dl>

                {selectedProject.link ? (
                  <div>
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      {selectedProject.linkLabel ?? "Visitar proyecto"}
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
