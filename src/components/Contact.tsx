import { useEffect, useRef, useState } from "react";

export const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setLoading(true);
    setErrorMsg(null);

    const formData = new FormData(form.current);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("comment") ?? ""),
      _subject: "Nuevo mensaje desde tu Portafolio Web",
      _captcha: "false",
    };

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/f70373244acec79387c6d6b98a86067d",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error("No se pudo enviar el mensaje.");
      }

      setSent(true);
      form.current.reset();
    } catch {
      setErrorMsg(
        "Hubo un problema al enviar el mensaje. Intenta nuevamente o escríbeme directo a rodrigopamo323@gmail.com.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!sent) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSent(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sent]);

  return (
    <section id="contacto" className="section contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contacto</span>
          <h2 className="section-heading">¿Interesado en trabajar juntos?</h2>
          <p className="section-subheading">
            Disponible para proyectos freelance, aplicaciones móviles y
            desarrollo frontend.
          </p>
        </div>

        <div className="contact-cards-grid">
          <article className="contact-info-card">
            <div className="contact-icon-box" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3>Ubicación</h3>
            <p>Arequipa, AQP, Perú</p>
          </article>

          <article className="contact-info-card">
            <div className="contact-icon-box" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <h3>Teléfono</h3>
            <a href="tel:+51973694599">+51 973 694 599</a>
          </article>

          <article className="contact-info-card">
            <div className="contact-icon-box" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3>Correo</h3>
            <a href="mailto:rodrigopamo323@gmail.com">
              rodrigopamo323@gmail.com
            </a>
          </article>

          <article className="contact-info-card">
            <div className="contact-icon-box" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            </div>
            <h3>Redes Sociales</h3>
            <div className="contact-social-links">
              <a
                href="https://github.com/R-Pamo323"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de GitHub de Rodrigo Pamo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.026,2c-5.509,0-9.974,4.465-9.974,9.974c0,4.406,2.857,8.145,6.821,9.465c0.499,0.09,0.679-0.217,0.679-0.481c0-0.237-0.008-0.865-0.011-1.696c-2.775,0.602-3.361-1.338-3.361-1.338c-0.452-1.152-1.107-1.459-1.107-1.459c-0.905-0.619,0.069-0.605,0.069-0.605c1.002,0.07,1.527,1.028,1.527,1.028c0.89,1.524,2.336,1.084,2.902,0.829c0.091-0.645,0.351-1.085,0.635-1.334c-2.214-0.251-4.542-1.107-4.542-4.93c0-1.087,0.389-1.979,1.024-2.675c-0.101-0.253-0.446-1.268,0.099-2.64c0,0,0.837-0.269,2.742,1.021c0.798-0.221,1.649-0.332,2.496-0.336c0.849,0.004,1.701,0.115,2.496,0.336c1.906-1.291,2.742-1.021,2.742-1.021c0.545,1.372,0.203,2.387,0.099,2.64c0.64,0.696,1.024,1.587,1.024,2.675c0,3.833-2.33,4.675-4.552,4.922c0.355,0.308,0.675,0.916,0.675,1.846c0,1.334-0.012,2.41-0.012,2.737c0,0.267,0.178,0.577,0.687,0.479C19.146,20.115,22,16.379,22,11.974C22,6.465,17.535,2,12.026,2z"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/rodrigopamodelgado/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de LinkedIn de Rodrigo Pamo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20,3H4C3.447,3,3,3.448,3,4v16c0,0.552,0.447,1,1,1h16c0.553,0,1-0.448,1-1V4C21,3.448,20.553,3,20,3z M8.339,18.337H5.667v-8.59h2.672V18.337z M7.003,8.574c-0.856,0-1.548-0.694-1.548-1.548s0.691-1.548,1.548-1.548c0.854,0,1.548,0.693,1.548,1.548S7.857,8.574,7.003,8.574z M18.338,18.337h-2.669V14.16c0-0.996-0.018-2.277-1.388-2.277c-1.39,0-1.601,1.086-1.601,2.207v4.248h-2.667v-8.59h2.56v1.174h0.037c0.355-0.675,1.227-1.387,2.524-1.387c2.704,0,3.203,1.778,3.203,4.092V18.337z" />
                </svg>
              </a>
            </div>
          </article>
        </div>

        <form ref={form} onSubmit={handleSubmit} className="contact-form-card">
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="contact-name">Nombre</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Tu nombre completo"
                title="El nombre solo acepta letras y espacios en blanco"
                pattern="^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Correo electrónico</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="tu@correo.com"
                title="Ingresa un correo válido"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="contact-comment">Mensaje</label>
              <textarea
                id="contact-comment"
                name="comment"
                rows={5}
                placeholder="Cuéntame sobre tu proyecto, idea o consulta..."
                required
              />
            </div>
          </div>

          <div className="form-submit-row">
            {errorMsg ? (
              <p className="form-error" role="alert">
                {errorMsg}
              </p>
            ) : null}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? (
                <>
                  <span className="btn-spinner" aria-hidden="true" />
                  Enviando...
                </>
              ) : (
                "Enviar mensaje"
              )}
            </button>
          </div>
        </form>

        {sent ? (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-thanks-title"
            onClick={() => setSent(false)}
          >
            <div
              className="modal-dialog modal-dialog-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSent(false)}
                aria-label="Cerrar ventana"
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
              <div className="thanks-modal-body">
                <div className="thanks-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="32"
                    height="32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 id="contact-thanks-title">¡Muchas gracias!</h3>
                <p>
                  Tu mensaje ha sido registrado. Me pondré en contacto contigo
                  lo antes posible.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSent(false)}
                >
                  Aceptar
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};
