import { useEffect, useState } from "react";

type Screen = "onboarding" | "login" | "home" | "map" | "search" | "route" | "stop" | "profile";

type IconName =
  | "home"
  | "map"
  | "search"
  | "person"
  | "bell"
  | "pin"
  | "route"
  | "location"
  | "filter"
  | "arrow"
  | "back"
  | "swap"
  | "bookmark"
  | "share"
  | "chevron"
  | "favorite"
  | "info"
  | "help"
  | "privacy"
  | "moon"
  | "mail"
  | "lock"
  | "external"
  | "clock"
  | "walk";

const iconPaths: Record<IconName, React.ReactNode> = {
  home: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
    </>
  ),
  map: (
    <>
      <path d="m3 6 5-2 8 3 5-2v14l-5 2-8-3-5 2Z" />
      <path d="M8 4v14M16 7v14" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21c.5-5 3-7 7.5-7s7 2 7.5 7" />
    </>
  ),
  bell: (
    <>
      <path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 7H3s3 0 3-7" />
      <path d="M10 20h4" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M6 17V9c0-2 1-3 3-3h5M12 18h4c2 0 3-1 3-3v-3" />
    </>
  ),
  location: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      <circle cx="12" cy="12" r="7" />
    </>
  ),
  filter: (
    <>
      <path d="M4 5h16M7 12h10M10 19h4" />
      <circle cx="8" cy="5" r="1" />
      <circle cx="15" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14M14 7l5 5-5 5" />
    </>
  ),
  back: (
    <>
      <path d="m15 18-6-6 6-6" />
    </>
  ),
  swap: (
    <>
      <path d="M7 7h11l-3-3M17 17H6l3 3" />
    </>
  ),
  bookmark: <path d="M6 3h12v18l-6-4-6 4Z" />,
  share: (
    <>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8 11 8-5M8 13l8 5" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  favorite: (
    <path d="M20.5 9c0 5-8.5 11-8.5 11S3.5 14 3.5 9A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20.5 9Z" />
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.8 9a2.5 2.5 0 1 1 3.1 2.4c-.9.3-.9 1.1-.9 2.1M12 17h.01" />
    </>
  ),
  privacy: (
    <>
      <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6Z" />
      <path d="m9 12 2 2 4-5" />
    </>
  ),
  moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v5H5V6h5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  walk: (
    <>
      <circle cx="14" cy="4" r="2" />
      <path d="m12 8-3 5 4 2 2 6M12 8l4 4 4 1M9 13l-3 7" />
    </>
  ),
};

function Icon({
  name,
  size = 24,
  filled = false,
}: {
  name: IconName;
  size?: number;
  filled?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? "brand-compact" : ""}`}>
      <div className="brand-mark" aria-hidden="true">
        <span>L</span>
        <i />
      </div>
      {!compact && (
        <div>
          <strong>Litoral</strong>
          <small>MÓVIL</small>
        </div>
      )}
    </div>
  );
}

function MapArt({
  routeOnly = false,
  stopOnly = false,
}: {
  routeOnly?: boolean;
  stopOnly?: boolean;
}) {
  return (
    <div className="map-art" aria-label="Mapa ilustrativo de La Paz">
      <svg className="terrain" viewBox="0 0 360 420" preserveAspectRatio="none">
        <path d="M-20 70C45 20 100 125 163 72s117-30 220 24M-20 112c67-47 118 55 194 4s132-9 203 13M-10 172c82-62 126 32 211-12s114 7 172 5M-20 229c74-49 137 18 205-20s128-7 199 29M-20 282c82-38 139 31 223-18s114 12 173 23M-9 343c65-49 135 8 202-22s119-7 185 19" />
        <path
          className="roads"
          d="M26 418C57 331 102 286 94 204S137 74 192-4M-12 305c72-23 118-8 177-64s114-57 208-41M32 36c55 55 81 98 150 118s117 68 185 128M-15 119c67 24 112 32 148 92s99 124 166 181"
        />
        {!stopOnly && (
          <>
            <path
              className="route-line yellow"
              d="M16 352c57-22 77-77 83-128s57-66 78-107 67-62 132-74"
            />
            <path
              className="route-line blue"
              d="M42 54c39 37 69 69 89 123s55 91 104 111 66 54 84 104"
            />
          </>
        )}
      </svg>
      <span className="map-label label-1">Sopocachi</span>
      <span className="map-label label-2">San Jorge</span>
      <span className="map-label label-3">Centro</span>
      <span className="map-label label-4">Obrajes</span>
      {!routeOnly && (
        <>
          <button className="map-pin pin-a" aria-label="Parada San Jorge">
            <Icon name="pin" size={18} filled />
          </button>
          <button className="map-pin pin-b" aria-label="Parada Plaza San Pedro">
            <Icon name="pin" size={18} filled />
          </button>
          <button className="map-pin pin-c" aria-label="Parada Obrajes">
            <Icon name="pin" size={18} filled />
          </button>
        </>
      )}
      {stopOnly && (
        <div className="stop-focus">
          <span>
            <Icon name="pin" size={30} filled />
          </span>
          <i />
        </div>
      )}
      <div className="map-attribution">© OpenStreetMap</div>
    </div>
  );
}

const navItems: Array<{ screen: Screen; icon: IconName; label: string }> = [
  { screen: "home", icon: "home", label: "Inicio" },
  { screen: "map", icon: "map", label: "Mapa" },
  { screen: "search", icon: "search", label: "Buscar" },
  { screen: "profile", icon: "person", label: "Perfil" },
];

function BottomNav({ screen, navigate }: { screen: Screen; navigate: (s: Screen) => void }) {
  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      {navItems.map((item) => (
        <button
          key={item.screen}
          className={screen === item.screen ? "active" : ""}
          onClick={() => navigate(item.screen)}
        >
          <span>
            <Icon name={item.icon} size={21} filled={screen === item.screen} />
          </span>
          <small>{item.label}</small>
        </button>
      ))}
    </nav>
  );
}

function TopBar({
  title,
  subtitle,
  back,
  action,
}: {
  title: string;
  subtitle?: string;
  back?: () => void;
  action?: React.ReactNode;
}) {
  return (
    <header className="top-bar">
      {back && (
        <button className="icon-button" onClick={back} aria-label="Volver">
          <Icon name="back" />
        </button>
      )}
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && <div className="top-action">{action}</div>}
    </header>
  );
}

function Onboarding({ onDone }: { onDone: () => void }) {
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      icon: "pin" as IconName,
      title: "Encuentra cada parada",
      text: "Consulta paradas georreferenciadas y referencias claras para orientarte mejor.",
    },
    {
      icon: "route" as IconName,
      title: "Explora los recorridos",
      text: "Visualiza las rutas del Sindicato Litoral en las zonas Sur y Central.",
    },
    {
      icon: "location" as IconName,
      title: "Información clara y confiable",
      text: "Mostramos rutas y paradas estáticas. No realizamos seguimiento en tiempo real.",
    },
  ];
  return (
    <main className="onboarding">
      <div className="onboard-top">
        <Logo />
        <button onClick={onDone}>Omitir</button>
      </div>
      <div className={`onboard-visual slide-${slide}`}>
        <div className="city-lines" />
        <div className="onboard-icon">
          <Icon name={slides[slide].icon} size={52} />
        </div>
        <span className="mini-pin one">
          <Icon name="pin" size={18} filled />
        </span>
        <span className="mini-pin two">
          <Icon name="pin" size={18} filled />
        </span>
      </div>
      <section className="onboard-copy">
        <span className="eyebrow">TU VIAJE, MÁS SIMPLE</span>
        <h1>{slides[slide].title}</h1>
        <p>{slides[slide].text}</p>
        {slide === 0 && <p className="tagline">Encuentra tu parada y planifica tu viaje.</p>}
      </section>
      <div className="onboard-bottom">
        <div className="dots">
          {slides.map((_, i) => (
            <i key={i} className={slide === i ? "active" : ""} />
          ))}
        </div>
        <button
          className="primary round"
          onClick={() => (slide < 2 ? setSlide(slide + 1) : onDone)}
        >
          {slide < 2 ? "Siguiente" : "Comenzar"} <Icon name="arrow" size={20} />
        </button>
      </div>
    </main>
  );
}

function Login({ onGuest }: { onGuest: () => void }) {
  return (
    <main className="login-screen">
      <div className="login-hero">
        <Logo />
        <div className="route-swoop" />
      </div>
      <section className="login-sheet">
        <span className="eyebrow">BIENVENIDO</span>
        <h1>
          Muévete por La Paz
          <br />
          con confianza
        </h1>
        <p>Accede para guardar tus rutas y paradas favoritas.</p>
        <label>
          Correo electrónico
          <div className="input-wrap">
            <Icon name="mail" size={20} />
            <input type="email" placeholder="nombre@correo.com" />
          </div>
        </label>
        <label>
          Contraseña
          <div className="input-wrap">
            <Icon name="lock" size={20} />
            <input type="password" placeholder="••••••••" />
          </div>
        </label>
        <button className="forgot">¿Olvidaste tu contraseña?</button>
        <button className="primary full" onClick={onGuest}>
          Iniciar sesión
        </button>
        <div className="divider">
          <span>o</span>
        </div>
        <button className="secondary full" onClick={onGuest}>
          Continuar como invitado
        </button>
        <p className="register">
          ¿Aún no tienes cuenta? <button>Regístrate</button>
        </p>
      </section>
    </main>
  );
}

function Home({ navigate }: { navigate: (s: Screen) => void }) {
  return (
    <main className="app-screen with-nav">
      <header className="home-header">
        <div className="home-brand">
          <Logo compact />
          <div>
            <p>Buenos días</p>
            <h1>Hola, Daniela</h1>
          </div>
        </div>
        <button className="icon-button notification" aria-label="Notificaciones">
          <Icon name="bell" />
          <i />
        </button>
      </header>
      <section className="home-content">
        <button className="destination-search" onClick={() => navigate("search")}>
          <span>
            <Icon name="search" size={22} />
          </span>
          <div>
            <small>PLANIFICA TU VIAJE</small>
            <strong>¿A dónde quieres ir?</strong>
          </div>
          <Icon name="arrow" size={20} />
        </button>
        <div className="section-heading">
          <div>
            <span className="eyebrow">ACCESOS RÁPIDOS</span>
            <h2>¿Qué necesitas?</h2>
          </div>
        </div>
        <div className="quick-grid">
          <button onClick={() => navigate("map")}>
            <span className="blue">
              <Icon name="pin" />
            </span>
            <strong>
              Paradas
              <br />
              cercanas
            </strong>
            <small>Ver en mapa</small>
          </button>
          <button onClick={() => navigate("search")}>
            <span className="yellow">
              <Icon name="route" />
            </span>
            <strong>
              Rutas
              <br />
              frecuentes
            </strong>
            <small>3 guardadas</small>
          </button>
          <button onClick={() => navigate("map")}>
            <span className="cyan">
              <Icon name="map" />
            </span>
            <strong>Zona Sur</strong>
            <small>12 rutas</small>
          </button>
          <button onClick={() => navigate("map")}>
            <span className="coral">
              <Icon name="map" />
            </span>
            <strong>Zona Central</strong>
            <small>8 rutas</small>
          </button>
        </div>
        <div className="section-heading routes-title">
          <div>
            <span className="eyebrow">PARA COMENZAR</span>
            <h2>Rutas destacadas</h2>
          </div>
          <button onClick={() => navigate("search")}>Ver todas</button>
        </div>
        <div className="route-scroll">
          <button className="route-card" onClick={() => navigate("route")}>
            <div className="route-card-top">
              <span className="route-number yellow-bg">L1</span>
              <span className="status">
                <i />
                Activa
              </span>
            </div>
            <strong>San Pedro → Chasquipampa</strong>
            <p>
              <Icon name="pin" size={16} /> Centro · San Jorge · Obrajes
            </p>
            <div className="route-meta">
              <span>
                <Icon name="clock" size={16} /> 45 min aprox.
              </span>
              <span>12 paradas</span>
            </div>
          </button>
          <button className="route-card secondary-route" onClick={() => navigate("route")}>
            <div className="route-card-top">
              <span className="route-number blue-bg">L3</span>
              <span className="status">
                <i />
                Activa
              </span>
            </div>
            <strong>Plaza Abaroa → Irpavi</strong>
            <p>
              <Icon name="pin" size={16} /> Sopocachi · Calacoto
            </p>
            <div className="route-meta">
              <span>
                <Icon name="clock" size={16} /> 38 min aprox.
              </span>
              <span>9 paradas</span>
            </div>
          </button>
        </div>
        <aside className="data-note">
          <Icon name="info" size={20} />
          <div>
            <strong>Información verificada</strong>
            <p>Datos actualizados el 12 de junio de 2025</p>
          </div>
        </aside>
      </section>
      <BottomNav screen="home" navigate={navigate} />
    </main>
  );
}

function MapScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <main className="app-screen map-screen with-nav">
      <div className="map-layer">
        <MapArt />
      </div>
      {loading && (
        <div className="map-loading">
          <span />
          <strong>Cargando mapa…</strong>
          <small>Preparando rutas y paradas</small>
        </div>
      )}
      <header className="map-header">
        <div>
          <span className="eyebrow">EXPLORA LA PAZ</span>
          <h1>Mapa de rutas</h1>
        </div>
        <button className="avatar" onClick={() => navigate("profile")}>
          DI
        </button>
      </header>
      <div className="update-badge">
        <span />
        <div>
          <small>INFORMACIÓN ACTUALIZADA</small>
          <strong>12 JUN 2025</strong>
        </div>
      </div>
      <div className="map-tools">
        <button onClick={() => setFilter(!filter)} className={filter ? "selected" : ""}>
          <Icon name="filter" size={20} />
          <span>Filtrar rutas</span>
        </button>
        <button aria-label="Mi ubicación">
          <Icon name="location" size={22} />
        </button>
      </div>
      {filter && (
        <div className="filter-pop">
          <strong>Mostrar en el mapa</strong>
          <label>
            <input type="checkbox" defaultChecked /> Paradas
          </label>
          <label>
            <input type="checkbox" defaultChecked /> Línea 1
          </label>
          <label>
            <input type="checkbox" defaultChecked /> Línea 3
          </label>
        </div>
      )}
      <div className="map-legend">
        <strong>Rutas</strong>
        <span>
          <i className="line-yellow" />
          Línea 1
        </span>
        <span>
          <i className="line-blue" />
          Línea 3
        </span>
      </div>
      <section className="stop-sheet">
        <div className="handle" />
        <div className="stop-title">
          <span className="stop-symbol">
            <Icon name="pin" size={22} filled />
          </span>
          <div>
            <small>PARADA SELECCIONADA</small>
            <h2>Plaza San Pedro</h2>
            <p>Frente a la plaza, Av. Colombia</p>
          </div>
          <button className="icon-button" onClick={() => navigate("stop")}>
            <Icon name="chevron" />
          </button>
        </div>
        <div className="passing">
          <small>RUTAS QUE PASAN AQUÍ</small>
          <div>
            <span>
              <b className="yellow-bg">L1</b> Línea 1
            </span>
            <span>
              <b className="blue-bg">L3</b> Línea 3
            </span>
          </div>
        </div>
        <button className="primary full" onClick={() => navigate("stop")}>
          Ver detalle de parada <Icon name="arrow" size={19} />
        </button>
      </section>
      <BottomNav screen="map" navigate={navigate} />
    </main>
  );
}

const routeResults = [
  {
    id: "L1",
    name: "Línea 1 · Litoral",
    via: "Plaza San Pedro → Calacoto",
    distance: "7,8 km",
    time: "45 min",
    color: "yellow-bg",
  },
  {
    id: "L3",
    name: "Línea 3 · Litoral",
    via: "San Jorge → Obrajes",
    distance: "6,2 km",
    time: "38 min",
    color: "blue-bg",
  },
];

function SearchScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [empty, setEmpty] = useState(false);
  const search = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmpty(query.toLowerCase().includes("el alto"));
    }, 700);
  };
  return (
    <main className="app-screen with-nav search-screen">
      <TopBar title="Planifica tu viaje" subtitle="Encuentra la ruta que más te conviene" />
      <section className="search-panel">
        <div className="journey-inputs">
          <span className="journey-line">
            <i />
            <i />
          </span>
          <label>
            <small>ORIGEN</small>
            <input defaultValue="Plaza San Pedro" />
          </label>
          <label>
            <small>DESTINO</small>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="¿A dónde quieres ir?"
              onKeyDown={(e) => e.key === "Enter" && search()}
            />
          </label>
          <button className="swap" aria-label="Intercambiar origen y destino">
            <Icon name="swap" size={20} />
          </button>
        </div>
        <button className="primary full" onClick={search}>
          <Icon name="search" size={19} /> Buscar rutas
        </button>
      </section>
      <section className="results">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{query ? "MEJORES OPCIONES" : "RUTAS SUGERIDAS"}</span>
            <h2>{query ? "Resultados para tu viaje" : "Explora rutas populares"}</h2>
          </div>
          <span className="result-count">{empty ? 0 : 2}</span>
        </div>
        {loading ? (
          <div className="skeleton-list">
            {[1, 2, 3].map((i) => (
              <div className="skeleton-card" key={i}>
                <i />
                <div>
                  <b />
                  <span />
                  <span />
                </div>
              </div>
            ))}
          </div>
        ) : empty ? (
          <div className="empty-state">
            <div>
              <Icon name="search" size={38} />
              <span>?</span>
            </div>
            <h3>
              No encontramos rutas
              <br />
              para ese destino
            </h3>
            <p>Intenta con otra parada o revisa el nombre del destino.</p>
            <button
              className="secondary"
              onClick={() => {
                setEmpty(false);
                setQuery("");
              }}
            >
              Limpiar búsqueda
            </button>
          </div>
        ) : (
          <div className="results-list">
            {routeResults.map((r, index) => (
              <article className="result-card" key={r.id}>
                <div className="result-head">
                  <span className={`route-number ${r.color}`}>{r.id}</span>
                  <div>
                    <strong>{r.name}</strong>
                    <p>{index === 0 ? "Ruta directa" : "1 conexión corta"}</p>
                  </div>
                  <button aria-label="Guardar">
                    <Icon name="bookmark" size={20} />
                  </button>
                </div>
                <div className="via">
                  <span />
                  <div>
                    <small>PASA POR</small>
                    <p>{r.via}</p>
                  </div>
                </div>
                <div className="result-footer">
                  <span>
                    <Icon name="clock" size={16} /> {r.time}
                  </span>
                  <span>
                    <Icon name="route" size={16} /> {r.distance}
                  </span>
                  <button onClick={() => navigate("route")}>
                    Ver en mapa <Icon name="arrow" size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <BottomNav screen="search" navigate={navigate} />
    </main>
  );
}

const stops = [
  "Plaza San Pedro",
  "Av. Pando",
  "Plaza del Estudiante",
  "San Jorge",
  "Curva de Holguín",
  "Obrajes",
  "Calle 21 de Calacoto",
  "Chasquipampa",
];

function RouteDetail({ navigate }: { navigate: (s: Screen) => void }) {
  const [saved, setSaved] = useState(false);
  return (
    <main className="app-screen detail-screen">
      <div className="detail-map">
        <MapArt routeOnly />
        <button className="map-back" onClick={() => navigate("stop")}>
          <Icon name="back" />
        </button>
        <span className="map-route-label">
          <b>L1</b> Recorrido completo
        </span>
      </div>
      <section className="detail-content">
        <div className="route-detail-head">
          <span className="route-number yellow-bg">L1</span>
          <div>
            <small>RUTA DEL SINDICATO LITORAL</small>
            <h1>Línea 1 · Litoral</h1>
            <p>San Pedro → Chasquipampa</p>
          </div>
        </div>
        <div className="detail-stats">
          <span>
            <Icon name="clock" size={19} />
            <b>45 min</b>
            <small>Duración aprox.</small>
          </span>
          <span>
            <Icon name="route" size={19} />
            <b>7,8 km</b>
            <small>Distancia</small>
          </span>
          <span>
            <Icon name="pin" size={19} />
            <b>12</b>
            <small>Paradas</small>
          </span>
        </div>
        <div className="detail-actions">
          <button className={saved ? "saved" : ""} onClick={() => setSaved(!saved)}>
            <Icon name="bookmark" size={19} filled={saved} />
            {saved ? "Ruta guardada" : "Guardar ruta"}
          </button>
          <button onClick={() => navigator.clipboard?.writeText("Ruta L1 · Litoral")}>
            <Icon name="share" size={19} />
            Compartir
          </button>
        </div>
        <div className="timeline-heading">
          <div>
            <span className="eyebrow">RECORRIDO</span>
            <h2>Paradas de la ruta</h2>
          </div>
          <span>Dirección Sur</span>
        </div>
        <ol className="timeline">
          {stops.map((stop, i) => (
            <li key={stop} className={i === 0 ? "current" : ""}>
              <i>{i === 0 && <Icon name="pin" size={14} filled />}</i>
              <button onClick={() => navigate("stop")}>
                <small>PARADA {i + 1}</small>
                <strong>{stop}</strong>
                {i === 0 && <span>Estás viendo esta parada</span>}
              </button>
            </li>
          ))}
        </ol>
        <button className="primary full route-search-next" onClick={() => navigate("search")}>
          Buscar otra ruta <Icon name="arrow" size={18} />
        </button>
      </section>
    </main>
  );
}

function StopDetail({ navigate }: { navigate: (s: Screen) => void }) {
  const [favorite, setFavorite] = useState(false);
  return (
    <main className="app-screen detail-screen stop-detail">
      <div className="detail-map stop-map">
        <MapArt stopOnly />
        <button className="map-back" onClick={() => navigate("map")}>
          <Icon name="back" />
        </button>
        <button
          className={`map-favorite ${favorite ? "active" : ""}`}
          onClick={() => setFavorite(!favorite)}
          aria-label="Guardar parada"
        >
          <Icon name="favorite" filled={favorite} />
        </button>
      </div>
      <section className="detail-content">
        <span className="eyebrow">DETALLE DE PARADA</span>
        <h1>Plaza San Pedro</h1>
        <p className="stop-reference">
          <Icon name="pin" size={18} /> Frente a la Plaza San Pedro, sobre Av. Colombia
        </p>
        <div className="coordinates">
          <span>COORDENADAS</span>
          <strong>−16.5008, −68.1401</strong>
          <button aria-label="Copiar coordenadas">Copiar</button>
        </div>
        <button className="primary full directions">
          <Icon name="external" size={19} /> Cómo llegar
        </button>
        <div className="section-heading stop-routes">
          <div>
            <span className="eyebrow">CONEXIONES</span>
            <h2>Rutas en esta parada</h2>
          </div>
          <span className="result-count">2</span>
        </div>
        <article className="stop-route-card" onClick={() => navigate("route")}>
          <span className="route-number yellow-bg">L1</span>
          <div>
            <strong>Línea 1 · Litoral</strong>
            <p>Hacia Chasquipampa</p>
            <small>
              <i /> Ruta directa · 45 min
            </small>
          </div>
          <Icon name="chevron" />
        </article>
        <article className="stop-route-card" onClick={() => navigate("route")}>
          <span className="route-number blue-bg">L3</span>
          <div>
            <strong>Línea 3 · Litoral</strong>
            <p>Hacia Irpavi</p>
            <small>
              <i /> Ruta directa · 38 min
            </small>
          </div>
          <Icon name="chevron" />
        </article>
        <aside className="accuracy-note">
          <Icon name="info" size={21} />
          <div>
            <strong>Referencia verificada</strong>
            <p>La ubicación de esta parada fue actualizada el 12 de junio de 2025.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}

function Profile({ navigate }: { navigate: (s: Screen) => void }) {
  const [dark, setDark] = useState(false);
  const items: Array<[IconName, string, string?]> = [
    ["bookmark", "Rutas guardadas", "3 rutas"],
    ["favorite", "Paradas favoritas", "5 paradas"],
    ["info", "Acerca del Sindicato Litoral"],
    ["help", "Ayuda y soporte"],
    ["privacy", "Política de privacidad"],
  ];
  return (
    <main className={`app-screen with-nav profile-screen ${dark ? "dark-profile" : ""}`}>
      <TopBar title="Perfil e información" />
      <section className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">DI</div>
          <div>
            <small>CUENTA DE USUARIO</small>
            <h2>Daniela I.</h2>
            <p>daniela@correo.com</p>
          </div>
          <button>Editar</button>
        </div>
        <span className="menu-label">TU INFORMACIÓN</span>
        <div className="profile-menu">
          {items.slice(0, 2).map(([icon, label, meta]) => (
            <button
              key={label}
              onClick={() => (icon === "bookmark" ? navigate("search") : navigate("map"))}
            >
              <span>
                <Icon name={icon} size={21} />
              </span>
              <div>
                <strong>{label}</strong>
                {meta && <small>{meta}</small>}
              </div>
              <Icon name="chevron" size={19} />
            </button>
          ))}
        </div>
        <span className="menu-label">ACERCA DE LA APP</span>
        <div className="profile-menu">
          {items.slice(2).map(([icon, label]) => (
            <button key={label}>
              <span>
                <Icon name={icon} size={21} />
              </span>
              <div>
                <strong>{label}</strong>
              </div>
              <Icon name="chevron" size={19} />
            </button>
          ))}
        </div>
        <span className="menu-label">PREFERENCIAS</span>
        <div className="profile-menu">
          <button onClick={() => setDark(!dark)}>
            <span>
              <Icon name="moon" size={21} />
            </span>
            <div>
              <strong>Modo oscuro</strong>
              <small>Reduce el brillo de la pantalla</small>
            </div>
            <i className={`toggle ${dark ? "on" : ""}`}>
              <b />
            </i>
          </button>
        </div>
        <p className="version">
          Litoral Móvil · Versión 1.0
          <br />
          Proyecto académico — La Paz, Bolivia
        </p>
      </section>
      <BottomNav screen="profile" navigate={navigate} />
    </main>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const navigate = (next: Screen) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="prototype-shell">
      <div className="phone">
        {screen === "onboarding" && <Onboarding onDone={() => navigate("login")} />}
        {screen === "login" && <Login onGuest={() => navigate("home")} />}
        {screen === "home" && <Home navigate={navigate} />}
        {screen === "map" && <MapScreen navigate={navigate} />}
        {screen === "search" && <SearchScreen navigate={navigate} />}
        {screen === "route" && <RouteDetail navigate={navigate} />}
        {screen === "stop" && <StopDetail navigate={navigate} />}
        {screen === "profile" && <Profile navigate={navigate} />}
      </div>
    </div>
  );
}
