import cvFile from "../assets/CV-2027-RodrigoPamoDelgado.pdf";
import Foto from "../assets/Foto.jpg";

interface SkillGroup {
  title: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Mobile",
    items: [
      "Flutter",
      "Dart",
      "BLoC",
      "GetX",
      "React Native",
      "Android (Kotlin)",
      "iOS (Swift)",
    ],
  },
  {
    title: "Frontend Web",
    items: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Vite",
    ],
  },
  {
    title: "Backend & Herramientas",
    items: [
      "REST APIs",
      "GraphQL",
      "Node.js",
      "Git / GitHub",
      "BitBucket",
      "JIRA",
      "Scrum",
    ],
  },
];

export const About = () => {
  return (
    <section id="acerca" className="section about-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Sobre mí</span>
          <h2 className="section-heading">Rodrigo Pamo Delgado</h2>
          <p className="section-subheading">
            Mobile &amp; Frontend Developer · Software Engineer
          </p>
        </div>

        <div className="about-grid">
          <div className="about-media">
            <div className="about-photo-frame">
              <img
                className="about-photo"
                src={Foto}
                alt="Retrato de Rodrigo Pamo Delgado"
              />
            </div>
          </div>

          <div className="about-copy">
            <p className="about-lead">
              Soy desarrollador de software con especialidad principal en móvil
              y sólida experiencia en Frontend web.
            </p>
            <p>
              Mi enfoque es crear aplicaciones multiplataforma escalables con{" "}
              <strong>Flutter</strong> (dominando <strong>BLoC</strong> y{" "}
              <strong>GetX</strong>), respaldado por conocimiento en desarrollo
              nativo para Android (Kotlin) e iOS (Swift). En la web construyo
              interfaces modernas, accesibles y responsivas con{" "}
              <strong>React.js</strong>, <strong>TypeScript</strong>,{" "}
              <strong>Tailwind CSS</strong> y <strong>Bootstrap</strong>.
            </p>
            <p>
              Complemento mi perfil integrando experiencias digitales con APIs
              REST y GraphQL, bases en Node.js y fundamentos en redes y
              servidores. Trabajo bajo metodologías ágiles (Scrum/Kanban)
              colaborando en equipo con GitHub y JIRA.
            </p>

            <div className="about-actions">
              <a
                className="btn btn-primary"
                href={cvFile}
                target="_blank"
                rel="noopener noreferrer"
              >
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
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Descargar CV
              </a>
              <a href="#experiencia" className="btn btn-secondary">
                Ver experiencia
              </a>
            </div>
          </div>
        </div>

        <div className="skills-wrapper">
          <h3 className="skills-heading">Stack &amp; Habilidades</h3>
          <div className="skills-groups">
            {SKILL_GROUPS.map((group) => (
              <article key={group.title} className="skill-group-card">
                <h4 className="skill-group-title">{group.title}</h4>
                <ul className="skill-pill-list">
                  {group.items.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
