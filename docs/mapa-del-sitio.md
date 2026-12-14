# Mapa del sitio — Churana (`v1`)

> Especificación funcional de las rutas, secciones y criterios de aceptación de **Churana**, el showroom de materiales de **1903 Arquitectos** (derivada del `BRIEF.md` aprobado y de las decisiones acordadas para la primera versión).
> Cualquier dato pendiente por entregar por el estudio o por las marcas se indica explícitamente entre `[corchetes]` y nunca se inventa.
> **Regla entre propuesta interna y publicación:** en el prototipo local (sin publicar) se incluirán todas las marcas con información o archivos reales (`Dcormural`, `SPAUTOM`, `Admosfera` y `Jardines verticales`), pero ninguna marca sin sus 4 autorizaciones legales (`7_Showroom`) ni ningún proyecto sin permiso confirmado saldrá publicado en línea.

---

## 1. Resumen de rutas (`v1`)

La primera versión del sitio funciona en **Astro** como un sitio multipágina en español (español de Perú), centrando los productos y proyectos dentro de cada ficha de marca (sin buscador global), además de la página de error `/404.html`.

| Ruta | Propósito | Idioma | Enlaces hacia el sitio principal del estudio |
|---|---|---|---|
| `/` | Página principal de Churana: presentar el showroom, los espacios y rubros (estilo Porcelanosa), las marcas aliadas (estilo Decorlux) y facilitar la visita o cita | Español | Sí (en el pie de página hacia **1903 Arquitectos**, `[pendiente de dominio definitivo]`) |
| `/marcas/` | Directorio general de marcas aliadas filtrable por rubro con acceso a cada ficha | Español | Sí (en el pie de página fijo) |
| `/marcas/{marca}/` | Ficha individual de marca: historia, diferenciales, **productos propios con filtro por línea**, catálogos PDF, **proyectos de referencia propios** y condiciones comerciales | Español | Sí (en el pie de página fijo) |
| `/404.html` | Página de error cuando una dirección no existe (`noindex`); ofrece volver al inicio y al directorio de marcas | Español | Sí (en el pie de página fijo) |

*Leyenda: «Ruta» es la dirección web relativa al subdominio (`churana.<dominio>`), donde `{marca}` cambia según el identificador de cada marca. «Propósito» resume qué resuelve esa página para el visitante. «Idioma» indica el idioma publicado en `v1` (primera versión del sitio). «Enlaces hacia el sitio principal del estudio» señala la conexión con 1903 Arquitectos. «PDF» es documento portable; `noindex` es una indicación en `HTML` para que los buscadores como Google no muestren la página de error en resultados.*

---

## 2. Elementos fijos en todo el sitio

Estos bloques aparecen en todas las rutas del sitio, siempre con la paleta sobria de Churana (**rojo vino `#53090a`**, **vino medio `#721a1c`**, **marfil `#faf7f2`**, **beige suave `#f3ede4`** y **beige cálido `#e8d8c5`**, sin naranja ni amarillo) y las fuentes **Cormorant Garamond** (titulares) y **Jost** (cuerpo e interfaz).

| Bloque fijo | Contenido y comportamiento | Prioridad (`MoSCoW`) |
|---|---|---|
| Enlace `Saltar al contenido` | Primer elemento enfocable con teclado (`Tab`); lleva directo al contenido principal (`<main tabindex="-1">`). Solo es visible al enfocarlo | `Must` |
| Barra de navegación dinámica | En `/` inicia transparente sobre la portada con tinta marfil y línea base sutil; al hacer scroll (`> 72 px`) o en páginas internas se transforma suavemente en una **isla flotante editorial traslúcida** centrada, con micro-barra de progreso de lectura y **indicador deslizante activo** acelerado por GPU (`transform`). Al cruzar la franja rojo vino `#marcas`, adapta automáticamente su contraste a vidrio vino oscuro (`rgba(83, 9, 10, 0.90)`). Incluye **`CHURANA`** a la izquierda, 3 enlaces al centro (`Espacios`, `Marcas`, `Visítanos`) y botón primario `Agendar visita` a la derecha. En pantallas `<= 900 px` despliega un menú accesible cerrable con `Escape`. Respeta `prefers-reduced-motion: reduce` | `Must` |
| Pie de página | Fondo beige suave `#f3ede4` con tinta rojo vino `#53090a` y `#721a1c`. Contiene: (1) marca `CHURANA` y subtítulo *Showroom de materiales · 1903 Arquitectos*, (2) enlaces de navegación (`Inicio`, `Espacios`, `Marcas`, `Visítanos`), (3) datos del showroom (`Jr. Amancaes 262, Cajamarca`, WhatsApp `924 285 500`, `1903arq@gmail.com` y horario `lunes a viernes de 8:30 a 13:00 y de 15:00 a 19:00 · sábados de 8:30 a 13:00`), (4) enlaces a la web de **1903 Arquitectos**, al `Aviso de privacidad` y a la `Declaración de accesibilidad` del estudio (`[pendiente de dominio definitivo]`), (5) redes sociales de 1903 (`Instagram @1903_arq` y `Facebook`), y (6) pie legal con `© 2026 Churana · 1903 Arquitectos S.A.C.` y enlace `Volver arriba ↑` | `Must` |

*Leyenda: «Bloque fijo» identifica los componentes compartidos en toda la web. «Contenido y comportamiento» detalla qué lleva cada bloque y cómo responde en escritorio y móvil (`<= 900 px` indica pantallas de celular o tableta angosta). «GPU» es aceleración gráfica del navegador para evitar saltos al animar. «Prioridad (`MoSCoW`)» clasifica su importancia: `Must` = imprescindible para lanzar `v1`; `Should` = importante pero no bloqueante; `Could` = opcional; `Won't` = fuera de esta versión.*

---

## 3. Página principal — `/`

**Para quién y qué debe lograr:** para clientes finales, arquitectos y constructores de Cajamarca que buscan ver acabados, tecnología y materiales en persona. Que perciban sobriedad y elegancia, exploren rubros y marcas reales, entren a la marca que les interesa y agenden una visita por WhatsApp o ubiquen el local sin fricción.

**Título de pestaña (`<title>`):** `Churana | Showroom de materiales`
**Descripción (`SEO`):** `Churana, el showroom de materiales y acabados de 1903 Arquitectos en Cajamarca. Conoce nuestros espacios, marcas aliadas y visítanos en Jr. Amancaes 262.`

### Secciones de la página principal (de arriba abajo)

| Orden | Sección | Contenido y referencia visual | Estado de datos reales | Prioridad (`MoSCoW`) |
|---|---|---|---|---|
| 1 | **Portada** | Vista amplia principal del showroom (render panorámico de `RENDERS OFICINA.pdf` con etiqueta visible **«Proyección»** mientras no haya fotografía real) con velo oscuro suave para asegurar lectura, titular principal en **Cormorant Garamond** marfil, subtítulo breve (*Showroom de materiales de 1903 Arquitectos en Cajamarca*) y dos acciones: botón primario `Agendar visita` (WhatsApp) y secundario `Explorar marcas` hacia `/marcas/` | Render panorámico extraído del PDF `[por obtener sin sellos de esquina antes de publicar]` | `Must` |
| 2 | **Espacios y materiales** (`#espacios`) | Inspirada en **Porcelanosa (`virtual-showrooms/`)**: sobre fondo marfil `#faf7f2`, cabecera editorial minimalista y composición de **1 bloque ancho protagonista** seguido de una **grilla asimétrica de 2 columnas** con tarjetas oscurecidas, etiqueta **«Proyección»** en cada render y título + subtítulo claro centrado. Cada tarjeta enlaza directamente a la página de la marca correspondiente (`/marcas/{marca}/`) | Basada en los 4 rubros con material real (`Dcormural`, `SPAUTOM`, `Admosfera`, `Jardines verticales`) | `Must` |
| 3 | **Marcas aliadas** (`#marcas`) | Inspirada en **Decorlux (`decorlux.pe/`)**: banda con fondo **rojo vino `#53090a`**, título editorial en marfil y **grilla de 5 columnas** en escritorio (carrusel horizontal o grilla compacta en móvil `<= 900 px`). Cada logotipo se muestra en blanco monocromo tenue (`~30 %` de opacidad) en reposo y, al pasar el cursor (`:hover`) o enfocar con teclado (`:focus-visible`), **se ilumina al `100 %` marfil** revelando debajo su rubro en beige cálido `#e8d8c5` *(en móvil la categoría queda siempre visible)*; cada tarjeta enlaza a `/marcas/{marca}/` | En propuesta interna: **Dcormural**, **SPAUTOM**, **Admosfera** y **Jardines verticales**, más tarjetas `[próximamente]` para **Suvinil** y **Pelicano** | `Must` |
| 4 | **Visítanos** (`#visitanos`) | Sobre fondo marfil `#faf7f2` o tarjeta beige `#f3ede4`: a la izquierda, dirección (`Jr. Amancaes 262, Cajamarca, Perú` — mismo espacio del estudio), horario (`Lunes a viernes de 8:30 a 13:00 y de 15:00 a 19:00 · Sábados de 8:30 a 13:00`), nota *También te recibimos sin cita*, fecha prevista de apertura (*inicios de enero*, `[fecha exacta por confirmar]`) y accesos directos a **WhatsApp (`924 285 500`)** y **Gmail (`1903arq@gmail.com`)**; a la derecha, el **mapa ilustrado propio en rojo vino reutilizado de 1903 Arquitectos** (`mapa-estudio.png`) junto al botón destacado `Cómo llegar ↗` hacia Google Maps | Dirección, teléfono, correo, horario y mapa **listos**; fecha exacta de apertura `[por confirmar]` | `Must` |

*Leyenda: «Orden» marca la secuencia vertical de los bloques. «Sección» incluye su nombre y el identificador de ancla (`#...`). «Contenido y referencia visual» describe el diseño basado en Porcelanosa, Decorlux y el mapa propio en rojo vino. «Estado de datos reales» distingue qué ya existe y qué queda pendiente o marcado `[próximamente]`. «Prioridad (`MoSCoW`)» indica obligatoriedad en `v1` (`Must` = imprescindible). «`SEO`» es optimización para buscadores (`<title>` y `<meta description>`); «`EXIF`» son metadatos ocultos de cámara o ubicación dentro de una foto.*

### Criterios de aceptación de `/`

- `[auto]` Todas las imágenes del sitio compilan optimizadas y no llevan metadatos `EXIF` ocultos; ninguna URL apunta a imágenes de stock ni a archivos con rutas rotas.
- `[auto]` El título (`<title>`), `<meta name="description">`, metadatos Open Graph y el idioma `<html lang="es">` están presentes y válidos.
- `[auto]` Ningún estilo del sitio usa el naranja (`#f5700b` / `#bf4d00`) ni el amarillo (`#ffde58` / `#ffd203`).
- `[auto]` Los enlaces de WhatsApp (`924 285 500`), Gmail (`1903arq@gmail.com`), Google Maps, rutas internas (`/marcas/`, `/marcas/{marca}/`) y redes (`@1903_arq`) construyen URLs válidas; ningún enlace interno devuelve error `404`.
- `[auto]` La verificación automática de accesibilidad (`WCAG 2.2 AA`) termina con `0` errores en escritorio y móvil.
- `[manual]` Todos los renders mostrados mientras no existan fotografías reales exhiben visiblemente la etiqueta **«Proyección»** sin marcas de agua residuales del PDF.
- `[manual]` En la grilla de marcas estilo Decorlux en escritorio, los logos en blanco monocromo pasan suavemente de tono tenue a blanco/marfil `100 %` al pasar el cursor o enfocar con teclado y muestran el rubro debajo; en celular (`<= 900 px`), las categorías siguen siendo legibles sin necesitar hover.
- `[manual]` La barra de navegación dinámica cambia limpiamente a isla flotante al hacer scroll, adapta su contraste sobre `#marcas`, desactiva movimiento bajo `prefers-reduced-motion: reduce` y permite navegar todo con teclado.

---

## 4. Marcas — `/marcas/` y `/marcas/{marca}/`

**Para quién y qué debe lograr:** para arquitectos, constructores y clientes que quieren conocer cada marca respaldante y explorar **dentro de esa misma página** sus productos (filtrables por línea), catálogos PDF, proyectos reales de referencia y condiciones comerciales.

**Título de pestaña (`/marcas/`):** `Marcas | Churana`
**Título de pestaña (`/marcas/{marca}/`):** `{Marca} | Churana`
**Descripción (`SEO`):** `Conoce las marcas aliadas del showroom Churana en Cajamarca: acabados, domótica, perfumería ambiental y jardines verticales con sus productos y proyectos de referencia.`

| Ruta | Bloque | Contenido y comportamiento | Prioridad (`MoSCoW`) |
|---|---|---|---|
| `/marcas/` | Directorio de marcas | Filtro por rubro dentro de marcas, tarjetas con logotipo, nombre comercial, rubro, descripción corta, conteo de productos/proyectos y enlace a `/marcas/{marca}/`. Las marcas sin datos (`Suvinil`, `Pelicano`) se muestran marcadas como `[Próximamente]` sin inventar catálogo | `Must` |
| `/marcas/{marca}/` | Cabecera de marca | Migas de pan (`Inicio / Marcas / {Marca}`), logotipo oficial, rubro, eslogan, país, año de fundación y aviso claro cuando sea marca en estado de propuesta interna | `Must` |
| `/marcas/{marca}/` | Historia y diferenciales | Descripción corta/larga, lista de diferenciales y certificaciones declaradas | `Must` |
| `/marcas/{marca}/` | Productos de la marca | Filtro interno por **línea/categoría dentro de esa marca** (ej. `Zócalos`, `Cornisas`, `Molduras`, `Wallpanel` en Dcormural; `Paneles domóticos`, `Parlantes`, `Smart door lock` en SPAUTOM), tarjetas con foto real, medidas/acabado, precio referencial exacto (`S/ ... / varilla` o `Consultar`) y botón de consulta directo (sin carrito ni pagos) | `Must` |
| `/marcas/{marca}/` | Catálogos PDF | Lista de catálogos o fichas técnicas declaradas cuando existan (`[Enlace pendiente]` o descarga directa cuando se carguen los archivos al sitio) | `Should` |
| `/marcas/{marca}/` | Proyectos de la marca | Galería de proyectos de referencia propios de esa marca dentro de la misma página, con visor ampliado (*lightbox*), ciudad, año, tipo de espacio y crédito del arquitecto/estudio | `Must` |
| `/marcas/{marca}/` | Condiciones comerciales y contacto | Plazo de entrega, cobertura, garantía, instalación, política de cambios, modalidad de atención (Churana o derivación directa) y botón de contacto correspondiente | `Must` |

*Leyenda: «Ruta» distingue el listado general (`/marcas/`) de la página propia de cada marca (`/marcas/{marca}/`). «Bloque» ordena las secciones visibles dentro de la página. «Contenido y comportamiento» detalla cómo se muestran los productos y proyectos dentro de cada marca sin buscador global. «Prioridad (`MoSCoW`)» señala obligatoriedad en `v1` (`Must` = obligatorio; `Should` = deseable si hay datos disponibles).*

### Criterios de aceptación de `/marcas/` y `/marcas/{marca}/`

- `[auto]` Cada marca activa genera su propia ruta estática (`/marcas/dcormural/`, `/marcas/spautom/`, `/marcas/admosfera/`, `/marcas/jardines-verticales/` en propuesta interna) sin enlaces rotos.
- `[auto]` Ningún producto muestra botones de compra, carrito ni pasarela de pago; los precios muestran la moneda y unidad exactas de la ficha o `Consultar`.
- `[manual]` Antes de publicar en producción, solo permanecen visibles públicamente las marcas con las **4 autorizaciones legales de `7_Showroom` en «Sí»**, con sus proyectos autorizados (`Autoriza = Sí`) y sin exponer obras de terceros sin permiso.
- `[auto]` Supera `WCAG 2.2 AA` con `0` errores en escritorio y móvil.

---

## 5. Página de error — `/404.html`

**Para quién y qué debe lograr:** para quien entra a una URL equivocada dentro del subdominio. Explicar en una línea que la página no existe y ofrecer volver a la portada o al directorio de marcas.

**Título de pestaña:** `Página no encontrada | Churana`
**Indexación:** `<meta name="robots" content="noindex" />`

| Sección | Contenido | Prioridad (`MoSCoW`) |
|---|---|---|
| Mensaje central | Etiqueta `Error 404`, titular corto en Cormorant Garamond, texto de respaldo en una línea, botón primario en rojo vino `Volver al inicio` hacia `/` y enlace secundario `Ver marcas` hacia `/marcas/` | `Must` |

*Leyenda: «Sección» nombra el único bloque central entre la barra superior y el pie de página. «Contenido» detalla los textos y acciones incluidos. «Prioridad (`MoSCoW`)» señala que es obligatorio (`Must`) para cubrir rutas inexistentes.*

---

## 6. Exclusiones explícitas de la `v1`

Quedan fuera de esta primera versión (para evaluarse en fases posteriores solo si el estudio lo pide):
- Buscador global o página de catálogo/proyectos unificada fuera de cada marca.
- Carrito de compras, cotizador automático, pasarela de pago o gestión de pedidos en línea (*e-commerce*).
- Recorrido virtual interactivo 360° (requiere vistas panorámicas 360° o cámara 360°).
- Versión en inglés (`/en/`).
- Panel de administración o gestor de contenidos (`CMS`).
- Blog, newsletter, estadísticas ficticias o testimonios inventados.
