import { EXPERIENCES } from "../data/portfolio";

export const Experience = () => {
  return (
    <section id="experiencia" className="section experience-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Trayectoria</span>
          <h2 className="section-heading">Experiencia Destacada</h2>
          <p className="section-subheading">
            Desarrollo freelance, proyectos personales lanzados al público y
            aplicaciones móviles y web en producción.
          </p>
        </div>

        <div className="experience-timeline">
          {EXPERIENCES.map((item) => (
            <article key={item.id} className="experience-card">
              <div className="experience-marker" aria-hidden="true" />
              <div className="experience-card-top">
                <div>
                  <span className={`modality-badge modality-${item.modality.toLowerCase()}`}>
                    {item.modalityLabel}
                  </span>
                  <h3 className="experience-title">{item.title}</h3>
                  <p className="experience-subtitle">{item.role}</p>
                </div>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="experience-link"
                    aria-label={`Visitar ${item.title}`}
                  >
                    <span>Visitar</span>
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
                ) : null}
              </div>

              <p className="experience-description">{item.description}</p>

              <ul className="experience-highlights">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="experience-tags">
                {item.stack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
