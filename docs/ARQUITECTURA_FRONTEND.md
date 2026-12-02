# Arquitectura del Frontend — FindMus

Este documento define la arquitectura de la **Capa de Presentación** (`findmus-frontend`) en la rama `frontend`, alineada con el expediente de Análisis y Diseño de Sistemas (secciones 10.1, 14.5, 15.4, 15.5 y 16) y con el catálogo de requerimientos funcionales (`RF-01` a `RF-05`, `RNF-01` a `RNF-03`, `RFX-01`) y reglas de negocio (`RN101` a `RN109`).

---

## 1. Stack Tecnológico

- **Framework UI:** React 19 (JavaScript / JSX)
- **Bundler y servidor de desarrollo:** Vite (`dist/` como artefacto de producción estático según sección 16.3)
- **Estilos:** CSS modular / Design Tokens con variables CSS personalizadas (tema oscuro violeta neón + glassmorphism, responsivo `RNF-01`)
- **Iconografía:** `lucide-react` + ilustraciones SVG personalizadas (logo FindMus, audífonos neón, ondas sonoras dinámicas)
- **Comunicación HTTP:** `fetch` nativo encapsulado en `ApiClient` con `AbortController` (timeout de 3 s en llamadas externas según `RN108` / `RNF-02`)

---

## 2. Estructura de Directorios

```text
Proyecto_ADS/
├── README.md
├── .gitignore
├── .env.example
├── index.html
├── package.json
├── vite.config.js
├── docs/
│   └── ARQUITECTURA_FRONTEND.md
├── tests/
│   └── domain.test.js                 # Pruebas unitarias de RN102, RN103, RN104, RN107, RN108, RN109
└── src/
    ├── main.jsx                       # Punto de entrada React
    ├── App.jsx                        # Contenedor principal, estado global de sesión y enrutamiento de vistas
    ├── styles/
    │   ├── tokens.css                 # Paleta violeta/neón, tipografía, espaciado, sombras y breakpoints
    │   ├── global.css                 # Reset, scrollbar, animaciones de ondas y utilidades glassmorphism
    │   └── layout.css                 # Grid principal (Sidebar + Hero + Main + Barra Reproductor)
    ├── utils/
    │   ├── coverArt.js                # Generador de portadas SVG sin dependencias y formato de tiempo
    │   ├── audioPreview.js            # Motor Web Audio API ambiental para vista previa sin backend (RN105)
    │   └── genderHelper.js            # Inferencia automática de género por nombre y flexión gramatical
    ├── domain/                        # Lógica de presentación pura y reglas de negocio del cliente
    │   ├── quizData.js                # Preguntas y opciones oficiales de RF-01 (5 preguntas)
    │   ├── seedMapper.js              # Conversión única de respuestas a EtiquetaSemilla y PerfilMusical (RN109)
    │   ├── errorHandler.js            # GestorErrores: mensajes claros para RN102, RN104 y RN108
    │   └── visitorSession.js          # Generador de visitanteId anónimo (RN101) y limpieza efímera del quiz (RN106)
    ├── services/
    │   ├── ApiClient.js               # Cliente REST (sección 15.5) con timeout, reintento y fallback automático
    │   ├── authService.js             # Gestión de inicio de sesión, registro y sesión local
    │   └── mockCatalog.js             # Catálogo musical realista + algoritmo de afinidad/novedad para modo sin backend
    ├── components/
    │   ├── Sidebar.jsx                # Navegación lateral (Inicio, Descubrir, Historial, Favoritos, CTA Quiz, Config, Sesión)
    │   ├── HeroHeader.jsx             # Cabecera dinámica con audífonos neón, ondas animadas y mood adaptado por género
    │   ├── ReproductorEmbed.jsx       # Reproductor embebido Spotify iframe + preview Web Audio/simulado (RN105, HU-04)
    │   ├── PlayerBar.jsx              # Barra reproductor inferior persistente (controles, progreso, volumen, cola)
    │   ├── SimilarPlaylistPanel.jsx   # Panel lateral derecho "Playlist similar" (RF-03, RN104)
    │   ├── TrackListRow.jsx           # Fila reutilizable con atribución RFX-01 para Playlist, Historial y Favoritos
    │   ├── ErrorBanner.jsx            # Alerta resiliente con acción "Reintentar" (RN108) o guía de pregunta faltante (RN102)
    │   └── ConfigModal.jsx            # Configuración ligera (perfil, género automático, modo API y simuladores de prueba)
    └── pages/
        ├── LoginPage.jsx              # Inicio de sesión, registro con vista previa de género y acceso como invitado
        ├── QuizPage.jsx               # HU-01 / RF-01 / RN102: cuestionario interactivo de 5 preguntas (< 2 min)
        ├── ResultadoPage.jsx          # HU-02 / HU-05 / RF-02 / RFX-01: canción única, atribución y acciones
        ├── PlaylistPage.jsx           # HU-03 / RF-03 / RN104 / RN107: playlist expandida o histórica
        ├── HistorialPage.jsx          # RF-05 / RN106: historial de metadatos y generación de playlist histórica
        └── FavoritosPage.jsx          # Mejora sobre el diseño visual: colección de temas marcados en sesión
```

---

## 3. Correspondencia con el Diagrama de Clases de Presentación (Sección 14.5)

| Clase UML (Doc 14.5) | Archivo | Responsabilidades Clave | Trazabilidad |
|---|---|---|---|
| `App` | `src/App.jsx` | Enruta entre vistas (`Inicio`, `Quiz`, `Resultado`, `Playlist`, `Historial`, `Favoritos`) y coordina reproductor y sesión anónima. | `HU-01`..`HU-05`, `RN101` |
| `QuizPage` | `src/pages/QuizPage.jsx` | Administra `respuestas` en memoria (`RN106`), paso actual `preguntaActual`, validación `validarCompleto()` (`RN102`) y `enviarQuiz()`. | `RF-01`, `HU-01`, `RN102`, `RN109` |
| `ResultadoPage` | `src/pages/ResultadoPage.jsx` | Muestra exactamente 1 canción principal (`RN103`) con atribución (`RFX-01`), acciones `expandirPlaylist()` y `reiniciarQuiz()`. | `RF-02`, `RF-04`, `HU-02`, `HU-05` |
| `PlaylistPage` | `src/pages/PlaylistPage.jsx` | Renderiza playlist derivada de `trackId` semilla (`RN107`) o histórica (`RF-05`), valida mínimo 5 canciones (`RN104`) y permite `reintentar()`. | `RF-03`, `HU-03`, `RN104`, `RN107` |
| `HistorialPage` | `src/pages/HistorialPage.jsx` | Lista metadatos históricos (`cargarHistorial()`) sin guardar respuestas del quiz (`RN106`) y dispara `generarPlaylistHistorica()`. | `RF-05`, `RN106` |
| `ReproductorEmbed` | `src/components/ReproductorEmbed.jsx` | Renderiza el iframe embebido (`embedUrl`) del proveedor externo (`RN105`) y sincroniza la previsualización en la barra inferior. | `HU-04`, `RN105` |
| `ApiClient` | `src/services/ApiClient.js` | Encapsula las 5 rutas REST de la sección 15.5 con timeout de 3 s y modo respaldo local cuando no hay backend activo. | `RNF-02`, `RNF-03`, `RN108` |

---

## 4. Contrato de Endpoints REST (Sección 15.5)

`ApiClient` consume la API configurada en `VITE_API_BASE_URL` (por defecto `/api` o `http://localhost:3000/api`) y aplica fallback automático transparente si el backend aún no está levantado (o modo estricto si se configura en ajustes para probar `RN108`):

| Método | Endpoint | Entrada | Salida esperada | Reglas aplicables |
|---|---|---|---|---|
| `GET` | `/api/cuestionario` | — | Lista de preguntas (`id`, `numero`, `enunciado`, `categoria`, `opciones`) | `RF-01` |
| `POST` | `/api/recomendaciones` | `{ quizId, visitanteId, respuestas, perfilSemilla }` | `{ cancion, playlistPreview?, modo }` (1 canción principal) | `RF-02`, `RN102`, `RN103`, `RN109` |
| `POST` | `/api/playlists/expandir` | `{ trackId, visitanteId }` | `{ playlistId, tipo: 'DERIVADA', semillaTrackId, canciones[] }` (`>= 5`) | `RF-03`, `RN104`, `RN107` |
| `GET` | `/api/historial` | Query `?visitanteId=...` | `{ registros: RegistroHistorial[] }` | `RF-05`, `RN101`, `RN106` |
| `POST` | `/api/playlists/historica` | `{ visitanteId }` | `{ playlistId, tipo: 'HISTORICA', canciones[] }` | `RF-05` |

---

## 5. Mejoras de Diseño respecto al Mockup de Referencia

1. **Flujo completo Quiz -> Recomendación -> Playlist -> Historial:** El mockup mostraba únicamente el estado posterior a la recomendación (*Dusk — The Marías*). La implementación convierte esa vista en el estado vivo de `Inicio / Resultado`, conectado con el quiz interactivo de 5 preguntas, la vista expandida de playlist y el historial real de descubrimientos.
2. **Mood Dinámico en el Hero:** El encabezado *"Hoy te sientes... Tranquila"* cambia dinámicamente su palabra clave luminosa, gradiente sutil y frase descriptiva según el perfil calculado por el quiz (p. ej. *Tranquila*, *Rebelde*, *Festiva*, *Sofisticada*, *Melancólica*, *Visionaria*).
3. **Atribución Legal Explícita (`RFX-01`):** Cada tarjeta y fila de canción incluye título, artista, álbum y plataforma de origen (`Spotify` / `Last.fm`) con enlace externo de atribución.
4. **Reproductor Dual (`RN105` + `HU-04`):** Combina la barra reproductora inferior continua del mockup con un panel/modal de **Reproductor Embebido (Spotify Embed)** y sintetizador Web Audio/preview de 30 s funcional incluso sin conexión a backend.
5. **Resiliencia y Accesibilidad (`RNF-01`, `RN102`, `RN108`):** Validación visual con enfoque automático a preguntas sin responder, estados de carga `< 5 s`, banner de error con botón **Reintentar** sin perder respuestas del quiz, y diseño totalmente responsivo (desktop, tablet y móvil con navegación colapsable).
