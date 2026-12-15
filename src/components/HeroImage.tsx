import { ReactTyped } from "react-typed";

const TYPED_STRINGS = [
  "欢迎光临",
  "Welcome",
  "Bienvenidos a mi<br/>espacio web",
];

export const HeroImage = () => {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-overlay">
        <div className="hero-content">
          <span className="hero-eyebrow">
            Rodrigo Pamo Delgado · Arequipa, Perú
          </span>
          <h1 className="hero-title">
            <ReactTyped
              strings={TYPED_STRINGS}
              typeSpeed={75}
              backSpeed={45}
              backDelay={1600}
              loop
            />
          </h1>
          <p className="hero-subtitle">
            Desarrollador Mobile &amp; Frontend creando aplicaciones
            multiplataforma con <strong>Flutter</strong>, desarrollo nativo
            <strong> Android</strong> (Kotlin) e <strong>iOS</strong> (Swift) y
            experiencias web modernas con <strong>React</strong> y{" "}
            <strong>TypeScript</strong>.
          </p>
          <div className="hero-actions">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos
            </a>
            <a href="#contacto" className="btn btn-ghost">
              Contáctame
            </a>
          </div>
        </div>
        <a
          href="#acerca"
          className="hero-scroll-cue"
          aria-label="Desplazarse a la sección Acerca de mí"
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </a>
      </div>
    </section>
  );
};
