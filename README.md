# 🦷 VitalDent — Clínica Dental

Sitio web corporativo de una clínica dental moderna, construido como **SPA en React + Vite**. Incluye landing page con animaciones avanzadas de scroll, catálogo de servicios con fichas detalladas, equipo médico, testimonios, FAQ, formulario de contacto y acciones flotantes (WhatsApp y volver arriba).

> **Slogan:** *Tu sonrisa, nuestra pasión*

---

## ✨ Características

- **Pantalla de carga (Preloader)** de marca con logo, barra de progreso 0→100 y tagline. Se muestra solo la primera vez por sesión (`sessionStorage`) y desliza hacia arriba para revelar el sitio.
- **Efecto Scroll Split Card** en la sección *"Por qué VitalDent"*: una foto se divide en 3 paneles y gira 180° al hacer scroll, revelando 3 tarjetas de colores con la propuesta de valor.
- **Galería acordeón** de servicios con efecto 3D (hover/touch para expandir paneles, click para ir al detalle).
- **Contadores animados** de estadísticas (15+ años, 12k+ pacientes, 4.9/5, 98%).
- **Marquee** de especialidades en el navbar y **marquee de testimonios** con tarjetas que fluyen en dos direcciones.
- **Páginas internas** de catálogo y detalle de cada servicio (proceso, beneficios, precio, FAQ propia).
- **Sección "Agenda tu cita"** de 2 columnas: columna visual con imagen de la clínica, badges flotantes, chips e información, y formulario funcional con confirmación de envío.
- **Botones flotantes**: WhatsApp con mensaje precargado y "volver arriba" que aparece al hacer scroll.
- **Accesibilidad**: todo el sitio respeta `prefers-reduced-motion` (desactiva o simplifica animaciones) y navegación con anclas (`#nosotros`, `#equipo`, `#opiniones`, `#contacto`).
- **Diseño 100% responsive** con breakpoints en 1024px, 768px y 480px.

---

## 🛠️ Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| [Vite](https://vitejs.dev) | ^5.4 | Bundler y dev server |
| [React](https://react.dev) | ^18.3 | UI |
| [React Router DOM](https://reactrouter.com) | ^7.18 | Enrutamiento SPA |
| [Framer Motion](https://www.framer.com/motion/) | ^13 | Animaciones (scroll split, preloader, transiciones) |
| [GSAP](https://gsap.com) | ^3.15 | Animaciones avanzadas |
| [lucide-react](https://lucide.dev) | ^0.454 | Iconografía |
| CSS puro | — | Sistema de diseño (sin Tailwind ni preprocesadores) |

**Node**: el proyecto usa módulos ESM (`"type": "module"`) y requiere Node 18+.

---

## 📁 Estructura del proyecto

```
DentistaWeb/
├── index.html                  # Shell HTML (metadatos SEO, fuentes, favicon SVG)
├── package.json
├── vite.config.js
├── README.md
├── .gitignore
├── dist/                       # Build de producción
└── src/
    ├── main.jsx                # Entry point (ReactDOM + StrictMode)
    ├── App.jsx                 # Router + Preloader + gate del contenido
    ├── styles.css              # Sistema de diseño completo (tokens, secciones, responsive)
    ├── data.js                 # TODOS los datos del sitio (marca, servicios, equipo, testimonios, FAQ)
    ├── pages/
    │   ├── HomePage.jsx        # Portada: Hero → WhyVitaldent → Servicios → Equipo → Opiniones → FAQ → Contacto
    │   ├── ServicesPage.jsx    # Catálogo de servicios (/servicios)
    │   └── ServiceDetailPage.jsx # Ficha de servicio (/servicios/:slug)
    └── components/
        ├── layout/
        │   ├── AppShell.jsx        # Shell: Navbar + Marquee + <main> + Footer + FloatingActions
        │   ├── ScrollManager.jsx   # Scroll-to-top / ancla al cambiar de ruta
        │   └── FloatingActions.jsx # Botones flotantes (WhatsApp + volver arriba)
        ├── ui/
        │   └── SectionHeader.jsx   # Encabezado reutilizable (eyebrow + título + subtítulo)
        ├── Navbar.jsx              # Barra fija con menú responsive
        ├── Marquee.jsx             # Cinta animada de especialidades
        ├── Hero.jsx                # Hero con video/ foto y barra de estadísticas
        ├── WhyVitaldent.jsx        # Sección "Por qué VitalDent" (ScrollSplitCard)
        ├── ScrollSplitCard.jsx/.css # Efecto scroll-driven de 3 paneles que giran
        ├── Services.jsx            # Sección de especialidades con AccordionGallery
        ├── AccordionGallery.jsx/.css # Galería acordeón 3D
        ├── Team.jsx                # Equipo médico (4 especialistas)
        ├── Testimonials.jsx        # Opiniones en marquee
        ├── Faq.jsx                 # Preguntas frecuentes
        ├── FaqAccordion.jsx        # Acordeón accesible de FAQ
        ├── Contact.jsx             # "Agenda tu cita": columna visual (imagen + badges + chips) + formulario
        ├── Footer.jsx              # CTA + columnas + horarios + bottom
        ├── Preloader.jsx/.css      # Pantalla de carga inicial
        ├── Reveal.jsx              # Wrapper de reveal on-scroll (IntersectionObserver)
        ├── AnimatedCounter.jsx     # Contador animado (15+, 12k+, 4.9/5, 98%)
        └── serviceIcons.js         # Mapa de iconos por servicio
```

> ▶️ Versión visual en la sección [Diagramas](#-diagramas).

---

## 📊 Diagramas

> Los diagramas están escritos en **Mermaid** y se renderizan automáticamente en GitHub, GitLab y editores con soporte Mermaid.

### Arquitectura general de la app

```mermaid
flowchart TD
    HTML["index.html<br/>(Shell · SEO · fuentes)"] --> MAIN["main.jsx<br/>(ReactDOM + StrictMode)"]
    MAIN --> APP["App.jsx<br/>(BrowserRouter + Preloader)"]
    APP --> PL["Preloader<br/>(pantalla de carga)"]
    APP -->|"onFinish → ready=true"| SHELL["AppShell<br/>(Navbar · Marquee · main · Footer · FloatingActions)"]
    SHELL --> ROUTES{"Router"}
    ROUTES -->|"/"| HOME["HomePage"]
    ROUTES -->|"/servicios"| SP["ServicesPage"]
    ROUTES -->|"/servicios/:slug"| SD["ServiceDetailPage"]
    ROUTES -->|"*"| REDIR["Navigate → /"]
```

### Árbol de componentes de la home

```mermaid
flowchart TD
    HOME["HomePage"]
    HOME --> HERO["Hero<br/>(video + stats)"]
    HOME --> WHY["WhyVitaldent"]
    WHY --> SSC["ScrollSplitCard<br/>(efecto scroll 3D)"]
    HOME --> SV["Services"]
    SV --> AG["AccordionGallery<br/>(acordeón 3D)"]
    HOME --> TM["Team"]
    HOME --> TS["Testimonials"]
    HOME --> FAQ["Faq"]
    FAQ --> FA["FaqAccordion"]
    HOME --> CT["Contact"]
```

### Ciclo del Preloader

```mermaid
flowchart LR
    A["Carga inicial"] --> B{"¿Ya se mostró<br/>en esta sesión?"}
    B -->|"Sí · sessionStorage"| D["Montar el sitio directo"]
    B -->|"No"| C["Pantalla de carga<br/>progreso 0 → 100%"]
    C --> E["Animación de salida<br/>(desliza hacia arriba)"]
    E --> F["onFinish → ready = true"]
    F --> D
```

### Navegación: rutas y anclas

```mermaid
flowchart LR
    NAV["Navbar"]
    NAV -->|"Inicio"| R1["/"]
    NAV -->|"Servicios"| R2["/servicios"]
    NAV -->|"Nosotros"| A1["/#nosotros"]
    NAV -->|"Equipo"| A2["/#equipo"]
    NAV -->|"Opiniones"| A3["/#opiniones"]
    NAV -->|"Contacto"| A4["/#contacto"]
    R2 --> SP["ServicesPage"]
    SP -->|"click en servicio"| R3["/servicios/:slug"]
    R3 --> SD["ServiceDetailPage"]
    A1 --> W["WhyVitaldent"]
    A2 --> TM["Equipo"]
    A3 --> TS["Opiniones"]
    A4 --> CT["Contacto"]
```

### Efecto Scroll Split Card

```mermaid
flowchart LR
    S1["Scroll 0%<br/>(foto completa)"] --> S2["Scroll ~50%<br/>la foto se divide en 3 paneles"]
    S2 --> S3["Scroll 100%<br/>los paneles giran 180°<br/>y revelan 3 tarjetas de color"]
    S3 --> S4["Cierre:<br/>¿Te unes a nuestra familia de pacientes?"]
```

### Modelo de datos → secciones

```mermaid
flowchart LR
    DATA["data.js"]
    DATA --> BRAND["brand<br/>(contacto · horarios)"]
    DATA --> STATS["stats"]
    DATA --> SVC["services<br/>(6 especialidades)"]
    DATA --> TEAM["team<br/>(4 especialistas)"]
    DATA --> TEST["testimonials<br/>(6 opiniones)"]
    DATA --> FAQS["faqs"]
    DATA --> CLINIC["clinicPhoto"]
    BRAND --> FOOTER["Footer"]
    BRAND --> FA["FloatingActions<br/>(WhatsApp)"]
    STATS --> HERO["Hero · stats-bar"]
    SVC --> AG["Services · AccordionGallery"]
    SVC --> SD["ServiceDetailPage<br/>(beneficios · proceso · FAQ)"]
    TEAM --> TM["Team"]
    TEST --> TS["Testimonials"]
    FAQS --> FAQ["Faq"]
    BRAND --> CT["Contacto<br/>(formulario + info)"]
    CLINIC --> CT
```

---

## 🚀 Inicio rápido

```bash
# Instalar dependencias
npm install

# Entorno de desarrollo (hot reload)
npm run dev

# Build de producción → dist/
npm run build

# Previsualizar el build localmente
npm run preview
```

---

## 🧭 Enrutamiento

| Ruta | Página |
|---|---|
| `/` | HomePage (portada) |
| `/servicios` | ServicesPage (catálogo de especialidades) |
| `/servicios/:slug` | ServiceDetailPage (ficha de un servicio) |
| `*` | Redirección a `/` |

**Anclas de la home** (accesibles desde el navbar como `/##nosotros`, etc.):

- `#nosotros` → sección "Por qué VitalDent"
- `#equipo` → equipo médico
- `#opiniones` → testimonios
- `#contacto` → formulario de contacto

`ScrollManager` se encarga de hacer scroll suave a la ancla tras la navegación (o volver arriba si no hay hash).

---

## 🧩 Componentes destacados

### Preloader
Pantalla de carga con el logo (cuadrado azul con icono de sonrisa), el nombre **VitalDent** ("Vital" oscuro + "Dent" azul), barra de progreso con porcentaje 0→100 y el tagline. Lógica:

- Se muestra **una sola vez por sesión** (se marca en `sessionStorage` al terminar).
- Respeta `prefers-reduced-motion` (aparece el contenido de inmediato).
- Bloquea el scroll del fondo mientras está visible.
- Al terminar, anima salida hacia arriba (`AnimatePresence`) y dispara `onFinish`, que monta el sitio (`App.jsx`).

### ScrollSplitCard (`WhyVitaldent`)
Puerto del componente *Scroll Split Card* de Componentry, adaptado a CSS puro:

- El contenedor ocupa `500vh` y el viewport es `position: sticky`.
- Al hacer scroll, la imagen se divide en **3 paneles** que se separan y giran 180° (`rotateY`), revelando 3 tarjetas de colores:
  1. 💠 **Tecnología 3D de punta** (azul claro)
  2. 🏆 **Especialistas certificados** (verde azulado)
  3. 🤝 **Atención sin dolor** (azul tinta)
- Texto inicial *"Desliza para descubrir"* (en el subtítulo de la sección) y cierre *"¿Te unes a nuestra familia de pacientes?"*.
- Fallback estático para `prefers-reduced-motion` (muestra las tarjetas ya volteadas).

### AccordionGallery
Galería de servicios tipo acordeón con perspectiva 3D: al pasar el mouse (o tocar) cada panel se expande mostrando la foto del tratamiento; al hacer click navega a la ficha del servicio. Configurable vía props: `height`, `radius`, `gap`, `overlayColor`, `accentColor`, `duration`.

### Reveal
Wrapper que revela su contenido (opacity + translate + blur) cuando entra al viewport usando `IntersectionObserver`. Acepta `delay` para escalonar animaciones.

### AnimatedCounter
Anima la parte numérica de valores como `"15+"`, `"12k+"`, `"4.9/5"` o `"98%"` con easing `easeOutCubic`; conserva el sufijo textual. Si el usuario pide `prefers-reduced-motion`, muestra el valor final directamente.

### Contact ("Agenda tu cita")
Sección de 2 columnas con cabecera centrada:

- **Columna visual**: imagen vertical de la clínica con degradado, pill de valoración (★ 4.9/5), 2 tarjetas de vidrio flotantes (12k+ pacientes, 15+ años), panel de vidrio oscuro con dirección, horario, teléfono y correo, y chips de confianza (Respuesta en 30 min, Tecnología 3D, Atención sin dolor).
- **Columna formulario**: formulario controlado (nombre, teléfono, servicio, mensaje) con estado de éxito al enviar.

---

## 📦 Modelo de datos (`src/data.js`)

Toda la información del sitio vive en un único archivo con exports tipados por objeto:

| Export | Contenido |
|---|---|
| `brand` | Nombre, tagline, teléfono, email, dirección, horarios, WhatsApp |
| `navLinks` | Enlaces del navbar |
| `stats` | 4 estadísticas de la barra del hero |
| `services` | 6 servicios: limpieza, ortodoncia, implantes, blanqueamiento, endodoncia, odontopediatría |
| `getServiceBySlug(slug)` | Helper para buscar un servicio por su slug |
| `team` | 4 especialistas del equipo |
| `testimonials` | 6 opiniones de pacientes |
| `faqs` | 5 preguntas frecuentes globales |
| `heroPhoto` | Foto del hero |
| `clinicPhoto` | Foto vertical de la clínica (columna visual de Contacto) |

Cada servicio incluye: `slug`, `icon` (clave de `serviceIcons`), `title`, `description`, `longDescription`, `color`, `photo`, `galleryPhoto`, `duration`, `price`, `benefits[]`, `process[]` (paso a paso) y `faq[]` propia.

> 📝 Para agregar un servicio, editar el equipo o cambiar los datos de contacto: **todo se modifica en `src/data.js`**, sin tocar componentes.

---

## 🎨 Sistema de diseño

**Paleta** (tokens CSS en `:root` dentro de `src/styles.css`):

| Token | Valor | Uso |
|---|---|---|
| `--primary` | `#7AB8E5` | Azul VitalDent |
| `--primary-deep` | `#1c527c` | Azul tinta |
| `--primary-soft` | `#ebf4fa` | Fondos azul suave |
| `--accent` | `#f59e0b` | Ámbar (estrellas, acentos) |
| `--bg-soft` | `#f0fdfa` | Fondo menta de secciones alternas |
| `--ink` | `#0f172a` | Texto principal |
| `--nav-h` | `76px` | Altura del navbar fijo |

**Tipografía** (Google Fonts):

- `Plus Jakarta Sans` → titulares (`--font-display`)
- `Inter` → cuerpo (`--font-body`)

**Detalles visuales:**

- Gradiente animado en títulos (`gradient-text`) y sheen en eyebrows.
- Bordes con gradiente en tarjetas de equipo, sombras glaseadas, blur/backdrop-filter.
- Botones con efecto shine (`btn-primary`) y elevación en hover.
- Scrollbar personalizada en tonos azules.
- Layout responsive: `container` de 1140px, secciones con padding `6.5rem` (home compacta: `4.5rem` / móvil `3.5rem`).

---

## ♿ Accesibilidad

- Soporte global de `prefers-reduced-motion`: se desactivan o simplifican las animaciones (reveal, contadores, marquees, sheens, gradientes y el efecto scroll split muestran su estado final).
- `scroll-margin-top` en secciones con id para que el navbar fijo no tape los anclajes.
- Atributos `aria-label`, `aria-expanded`, `aria-controls`, `aria-hidden` en componentes interactivos (FAQ, menú móvil, botones flotantes).
- Contraste y tamaños de fuente ajustados; navegación por teclado posible en acordeones y galería.

---

## 🌍 Despliegue

El build genera un sitio **100% estático** en `dist/`, listo para cualquier hosting.

### Vercel (recomendado)

El proyecto ya incluye un `vercel.json` con los **rewrites SPA** necesarios para que las rutas de React Router (`/servicios/:slug`) funcionen en producción.

```bash
npm run build
npx vercel --prod
```

### Otros hosting estáticos

- **Netlify**: build command `npm run build`, publish directory `dist`, con redirect `/* /index.html 200`.
- **GitHub Pages / servidores Nginx**: subir `dist/` y configurar el fallback a `index.html` para rutas SPA.

> 🔄 Recuerda hacer `npm run build` antes de desplegar para que `dist/` incluya los últimos cambios.

---

## 📌 Notas

- El sitio es **demo/plantilla**: los datos (teléfono, dirección, precios, fotos) son ficticios y reemplazables desde `src/data.js` y `index.html`.
- Las fotos provienen de Unsplash y RandomUser (CDN externo); se recomienda reemplazarlas por imágenes propias para producción.
- `index.html` incluye metadatos SEO (`description`, `theme-color`) y un favicon SVG de la marca "V".
