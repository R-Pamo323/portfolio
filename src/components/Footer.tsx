export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {year} <strong>Rodrigo Pamo Delgado</strong>. Todos los derechos
          reservados.
        </p>
        <nav className="footer-links" aria-label="Enlaces del pie de página">
          <a href="#inicio">Inicio</a>
          <a href="#acerca">Acerca</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
    </footer>
  );
};
