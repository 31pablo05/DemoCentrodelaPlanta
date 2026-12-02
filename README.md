# Centro Médico De La Planta — sitio institucional

Sitio one-page para el **Centro Médico De La Planta** (Trelew, Chubut): cannabis
medicinal con indicación clínica, seguimiento y gestión del REPROCANN.

Stack: **Astro + React Islands + Tailwind CSS v3**, deploy en **Vercel**.
Desarrollo: DevCraft · Identidad: Media Design.

---

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview
```

Node >= 22.12.

---

## 👉 Lo único que hay que editar para completar el sitio

**`src/data/sitio.js`** es la fuente única de datos. Ahí están el número de
WhatsApp, los horarios, la dirección, las redes y el equipo. No hace falta tocar
ningún componente.

Lo que falta confirmar con el centro:

| Dato | Dónde | Estado |
|---|---|---|
| Número de WhatsApp real | `centro.whatsapp` y `centro.whatsappVisible` | pendiente |
| Días y horarios de atención | `centro.horarios` | pendiente |
| Dirección del consultorio | `centro.direccion` | pendiente (hoy el sitio comunica atención virtual) |
| Instagram y Facebook | `centro.redes` | pendiente |
| Nombres, especialidades y matrículas | `equipo` | pendiente |
| Dominio definitivo | `astro.config.mjs` → `site` | pendiente |

Los datos sin confirmar se muestran **marcados visualmente** (recuadro punteado
en terracota) para que nadie los confunda con información real durante la demo.
Cuando estén todos cargados, esos recuadros desaparecen solos al reemplazar el
texto entre corchetes.

### Dirección y mapa

Mientras `centro.direccion` sea `null`, la sección de contacto comunica
*atención virtual* y avisa que el espacio presencial está en preparación —
tal como lo describe el manual de marca. Al cargar la dirección y
`centro.mapaEmbed` (URL de Google Maps embed), el mapa aparece
automáticamente.

---

## Sistema visual

Todo sale del **Manual de Marca (Media Design · Octubre 2026)**.

### Color — distribución 60 / 25 / 10 / 5

| Token Tailwind | Hex | Uso |
|---|---|---|
| `verde` | `#173C31` | Institucional, confianza |
| `crema` | `#F4F2EF` | Luz, aire, claridad |
| `oliva` | `#68773E` | Apoyo, naturaleza |
| `terracota` | `#BB5401` | Detalle, diferenciación |
| `terracota-claro` | `#E4B19A` | Terracota sobre fondo verde |
| `oliva-claro` | `#A8B88A` | Oliva sobre fondo verde |

> Los dos tintes claros existen por contraste: terracota puro sobre verde da
> 2,5:1 y es ilegible. `#E4B19A` lo usa el propio manual en la numeración sobre
> fondo verde y da 6,4:1. Todas las combinaciones de texto del sitio cumplen
> WCAG AA.

### Tipografía

| Familia | Token | Uso |
|---|---|---|
| Cormorant Garamond | `font-display` | Títulos |
| Lexend Deca | `font-body` | Subtítulos, textos y datos |
| Courier Prime | `font-mono` | Detalles breves |

Se cargan **autohospedadas** con `@fontsource` (sin pedidos a Google Fonts).

> `Courier Prime` sustituye a **Lumios Typewriter New**, que es comercial y no
> tiene versión web libre. Si el centro compra la licencia: self-hostear la
> fuente y cambiar la familia `mono` en `tailwind.config.mjs`.

> Los números grandes (01, 02, 03…) van en Lexend Deca, no en Cormorant: esa
> serif usa cifras de estilo antiguo y el "01" se confunde con "OI". Está
> resuelto con la clase `.numeral`.

### Recursos gráficos

El manual prohíbe redibujar el cogollo, así que la decoración del sitio usa solo
los recursos permitidos:

- `src/components/deco/Arco.astro` — arco y puntos (derivado de la variante A)
- `src/components/deco/Molecula.astro` — estructura molecular
- Líneas finas (`.regla`) y el trazo corto terracota (`.trazo`)

El cogollo aparece únicamente dentro del logotipo oficial.
Ver `public/imagenes/marca/LEEME.txt`.

---

## Estructura

```
src/
├── data/sitio.js            ← TODO lo editable
├── layouts/Layout.astro     fuentes, SEO, JSON-LD, animaciones
├── pages/index.astro        orden de las secciones
├── styles/global.css        sistema visual (tokens, botones, tarjetas)
└── components/
    ├── Logo.astro           lockup de marca
    ├── Nav.astro            barra + menú mobile
    ├── Hero.astro
    ├── Confianza.astro      franja verde de respaldo
    ├── ElCentro.astro       esencia, historia y naming
    ├── Esencia.astro        misión, visión y valores
    ├── Tratamientos.astro
    ├── Reprocann.astro      ficha de 4 pasos + marco legal
    ├── Profesionales.astro
    ├── Faq.jsx              React Island (acordeón)
    ├── Contacto.astro
    ├── Footer.astro
    └── deco/                recursos gráficos de marca
```

### Clases útiles de `global.css`

`.contenedor` `.seccion` `.etiqueta` `.etiqueta-clara` `.etiqueta-acento`
`.regla` `.regla-clara` `.trazo` `.numeral` `.tarjeta` `.tarjeta-hover`
`.tarjeta-clara` `.marco-foto` `.btn-solido` `.btn-contorno` `.btn-claro`
`.btn-contorno-claro` `.enlace-flecha` `.pendiente` `.pendiente-titulo`
`.chip-pendiente` `.reveal`

---

## Fotografía

El manual pide: *luz natural, personas reales, instalaciones verificables y
tratamiento visual sobrio. Evitar imágenes que sugieran consumo recreativo o
prometan resultados clínicos.*

Los `.marco-foto` del sitio son placeholders a la espera de fotos reales:

- Consultorio y espacios del centro
- Equipo médico (retratos en blanco y negro)
- La imagen del hero (`public/imagenes/heros/`) es provisoria y generada por IA:
  **antes de publicar hay que reemplazarla por una propia o con licencia.**

---

## Accesibilidad y SEO

- Contraste AA verificado en todas las combinaciones de texto.
- Enlace "Saltar al contenido", foco visible, `aria-expanded` en nav y FAQ.
- `prefers-reduced-motion` respetado.
- JSON-LD `MedicalClinic` con especialidad, servicios y zona de cobertura.
- Metadatos Open Graph con imagen propia, canonical y `robots.txt`.

---

## Pendientes antes de publicar

1. Cargar los datos reales en `src/data/sitio.js`.
2. Reemplazar los logos por los SVG originales (`public/imagenes/marca/LEEME.txt`).
3. Reemplazar la foto del hero y cargar las fotos reales del centro.
4. Comprar el dominio y actualizar `site` en `astro.config.mjs` y `robots.txt`.
5. Conectar Google Search Console.
