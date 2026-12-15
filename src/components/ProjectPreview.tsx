import type { ProjectItem } from "../data/portfolio";

interface ProjectPreviewProps {
  project: ProjectItem;
}

const FisioAdminMockup = () => (
  <svg
    viewBox="0 0 480 300"
    className="project-card-img"
    role="img"
    aria-label="Vista previa de la plataforma FisioAdmin"
  >
    <defs>
      <linearGradient id="fisioBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#e0f2fe" />
        <stop offset="100%" stopColor="#ccfbf1" />
      </linearGradient>
    </defs>
    <rect width="480" height="300" fill="url(#fisioBg)" />
    {/* Browser / App Window */}
    <rect
      x="28"
      y="22"
      width="424"
      height="256"
      rx="14"
      fill="#ffffff"
      stroke="#cbd5e1"
      strokeWidth="1.5"
    />
    {/* Top Bar */}
    <rect x="28" y="22" width="424" height="34" rx="14" fill="#0f172a" />
    <rect x="28" y="42" width="424" height="14" fill="#0f172a" />
    <circle cx="48" cy="39" r="4" fill="#f87171" />
    <circle cx="62" cy="39" r="4" fill="#fbbf24" />
    <circle cx="76" cy="39" r="4" fill="#34d399" />
    <text
      x="96"
      y="43"
      fill="#f8fafc"
      fontSize="11"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      FisioAdmin · Panel Clínico
    </text>

    {/* Sidebar */}
    <rect x="28" y="56" width="92" height="222" fill="#f8fafc" />
    <line x1="120" y1="56" x2="120" y2="278" stroke="#e2e8f0" />
    <rect x="38" y="72" width="72" height="22" rx="6" fill="#dbeafe" />
    <text
      x="46"
      y="87"
      fill="#1d4ed8"
      fontSize="9.5"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      Estadísticas
    </text>
    <text
      x="46"
      y="112"
      fill="#475569"
      fontSize="9.5"
      fontFamily="system-ui, sans-serif"
    >
      Pacientes
    </text>
    <text
      x="46"
      y="134"
      fill="#475569"
      fontSize="9.5"
      fontFamily="system-ui, sans-serif"
    >
      Calendario
    </text>
    <text
      x="46"
      y="156"
      fill="#475569"
      fontSize="9.5"
      fontFamily="system-ui, sans-serif"
    >
      Tratamientos
    </text>
    <text
      x="46"
      y="178"
      fill="#475569"
      fontSize="9.5"
      fontFamily="system-ui, sans-serif"
    >
      Pagos / Gastos
    </text>

    {/* KPI Cards */}
    <rect
      x="134"
      y="70"
      width="94"
      height="50"
      rx="8"
      fill="#f0fdfa"
      stroke="#99f6e4"
    />
    <text
      x="144"
      y="88"
      fill="#0f766e"
      fontSize="8.5"
      fontWeight="600"
      fontFamily="system-ui, sans-serif"
    >
      Ingresos Mes
    </text>
    <text
      x="144"
      y="107"
      fill="#0f172a"
      fontSize="14"
      fontWeight="800"
      fontFamily="system-ui, sans-serif"
    >
      S/ 6,420
    </text>

    <rect
      x="238"
      y="70"
      width="94"
      height="50"
      rx="8"
      fill="#eff6ff"
      stroke="#bfdbfe"
    />
    <text
      x="248"
      y="88"
      fill="#1d4ed8"
      fontSize="8.5"
      fontWeight="600"
      fontFamily="system-ui, sans-serif"
    >
      Pacientes
    </text>
    <text
      x="248"
      y="107"
      fill="#0f172a"
      fontSize="14"
      fontWeight="800"
      fontFamily="system-ui, sans-serif"
    >
      48 activos
    </text>

    <rect
      x="342"
      y="70"
      width="94"
      height="50"
      rx="8"
      fill="#fef2f2"
      stroke="#fecaca"
    />
    <text
      x="352"
      y="88"
      fill="#b91c1c"
      fontSize="8.5"
      fontWeight="600"
      fontFamily="system-ui, sans-serif"
    >
      Gastos
    </text>
    <text
      x="352"
      y="107"
      fill="#0f172a"
      fontSize="14"
      fontWeight="800"
      fontFamily="system-ui, sans-serif"
    >
      S/ 1,180
    </text>

    {/* Chart Card */}
    <rect
      x="134"
      y="132"
      width="176"
      height="130"
      rx="8"
      fill="#f8fafc"
      stroke="#e2e8f0"
    />
    <text
      x="144"
      y="150"
      fill="#0f172a"
      fontSize="9.5"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      Tratamientos frecuentes
    </text>
    <rect x="148" y="212" width="20" height="36" rx="4" fill="#93c5fd" />
    <rect x="178" y="190" width="20" height="58" rx="4" fill="#3b82f6" />
    <rect x="208" y="172" width="20" height="76" rx="4" fill="#1d4ed8" />
    <rect x="238" y="198" width="20" height="50" rx="4" fill="#14b8a6" />
    <rect x="268" y="182" width="20" height="66" rx="4" fill="#0f766e" />

    {/* Patient List / Payments Card */}
    <rect
      x="320"
      y="132"
      width="116"
      height="130"
      rx="8"
      fill="#f8fafc"
      stroke="#e2e8f0"
    />
    <text
      x="330"
      y="150"
      fill="#0f172a"
      fontSize="9.5"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      Citas &amp; Pagos
    </text>
    <rect x="330" y="162" width="96" height="24" rx="5" fill="#ffffff" />
    <text
      x="336"
      y="177"
      fill="#334155"
      fontSize="8.5"
      fontFamily="system-ui, sans-serif"
    >
      L. Gómez · 10:00
    </text>
    <rect x="394" y="167" width="28" height="14" rx="7" fill="#dcfce7" />
    <text
      x="398"
      y="177"
      fill="#15803d"
      fontSize="7"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      Pagó
    </text>

    <rect x="330" y="192" width="96" height="24" rx="5" fill="#ffffff" />
    <text
      x="336"
      y="207"
      fill="#334155"
      fontSize="8.5"
      fontFamily="system-ui, sans-serif"
    >
      M. Torres · 11:30
    </text>
    <rect x="394" y="197" width="28" height="14" rx="7" fill="#fef3c7" />
    <text
      x="398"
      y="207"
      fill="#b45309"
      fontSize="7"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      Pend
    </text>

    <rect x="330" y="222" width="96" height="24" rx="5" fill="#ffffff" />
    <text
      x="336"
      y="237"
      fill="#334155"
      fontSize="8.5"
      fontFamily="system-ui, sans-serif"
    >
      C. Quispe · 15:00
    </text>
    <rect x="394" y="227" width="28" height="14" rx="7" fill="#dcfce7" />
    <text
      x="398"
      y="237"
      fill="#15803d"
      fontSize="7"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      Pagó
    </text>
  </svg>
);

const RuletaMockup = () => (
  <svg
    viewBox="0 0 480 300"
    className="project-card-img"
    role="img"
    aria-label="Vista previa del juego Ruleta de Personajes"
  >
    <defs>
      <linearGradient id="ruletaBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1e1b4b" />
        <stop offset="55%" stopColor="#4c1d95" />
        <stop offset="100%" stopColor="#7c3aed" />
      </linearGradient>
    </defs>
    <rect width="480" height="300" fill="url(#ruletaBg)" />

    {/* Decorative glow */}
    <circle cx="170" cy="150" r="115" fill="rgba(255,255,255,0.08)" />

    {/* Roulette Wheel */}
    <g transform="translate(165, 150)">
      <circle r="92" fill="#0f172a" stroke="#f8fafc" strokeWidth="4" />
      <path d="M0,0 L0,-86 A86,86 0 0,1 74.5,-43 Z" fill="#f43f5e" />
      <path d="M0,0 L74.5,-43 A86,86 0 0,1 74.5,43 Z" fill="#f59e0b" />
      <path d="M0,0 L74.5,43 A86,86 0 0,1 0,86 Z" fill="#10b981" />
      <path d="M0,0 L0,86 A86,86 0 0,1 -74.5,43 Z" fill="#3b82f6" />
      <path d="M0,0 L-74.5,43 A86,86 0 0,1 -74.5,-43 Z" fill="#8b5cf6" />
      <path d="M0,0 L-74.5,-43 A86,86 0 0,1 0,-86 Z" fill="#ec4899" />
      <circle r="22" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill="#0f172a"
        fontSize="9"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        GIRAR
      </text>
      {/* Pointer */}
      <polygon points="0,-98 -9,-80 9,-80" fill="#fde047" stroke="#0f172a" strokeWidth="2" />
    </g>

    {/* Mystery Character Card */}
    <rect
      x="295"
      y="48"
      width="150"
      height="204"
      rx="16"
      fill="#ffffff"
      stroke="#ddd6fe"
      strokeWidth="2"
    />
    <rect x="309" y="64" width="122" height="24" rx="12" fill="#ede9fe" />
    <text
      x="370"
      y="80"
      textAnchor="middle"
      fill="#5b21b6"
      fontSize="9.5"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      Categoría: Anime
    </text>

    <rect x="315" y="100" width="110" height="92" rx="12" fill="#1e1b4b" />
    <text
      x="370"
      y="156"
      textAnchor="middle"
      fill="#fde047"
      fontSize="40"
      fontWeight="800"
      fontFamily="system-ui, sans-serif"
    >
      ?
    </text>

    <text
      x="370"
      y="214"
      textAnchor="middle"
      fill="#0f172a"
      fontSize="11"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
    >
      Carta Secreta
    </text>
    <text
      x="370"
      y="232"
      textAnchor="middle"
      fill="#64748b"
      fontSize="9"
      fontFamily="system-ui, sans-serif"
    >
      2 Jugadores · Web &amp; App
    </text>
  </svg>
);

export const ProjectPreview = ({ project }: ProjectPreviewProps) => {
  if (project.previewKind === "fisioadmin") {
    return <FisioAdminMockup />;
  }

  if (project.previewKind === "ruleta") {
    return <RuletaMockup />;
  }

  return (
    <img
      src={project.image}
      alt={`Captura del proyecto ${project.title}`}
      loading="lazy"
      className="project-card-img"
    />
  );
};
