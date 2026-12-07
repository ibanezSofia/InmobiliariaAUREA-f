# AUREA Properties

Sitio web multipágina para una inmobiliaria ficticia orientada a propiedades residenciales de gama alta. Presenta inmuebles en venta y alquiler, permite explorar listados y ofrece formularios y una estimación inmobiliaria orientativa.

## Funcionalidades

- **Inicio:** presentación de AUREA, propiedades destacadas y búsqueda por operación, tipo y ubicación.
- **Comprar y Alquilar:** listados con filtros por ubicación, tipo, precio máximo y dormitorios; orden por fecha, precio o superficie.
- **Favoritos:** permite guardar propiedades en el navegador mediante `localStorage`.
- **Vender y Contacto:** formularios con validación del navegador y confirmación visual.
- **Tasaciones:** calcula un rango de referencia según la zona y los metros cuadrados ingresados.
- **Navegación adaptable:** menú móvil, enlaces entre páginas y elementos con animación de entrada.

### Alcance actual

Es un prototipo estático de frontend. Las propiedades y los valores de tasación son datos de demostración definidos en `front/assets/js/data.js` y `front/assets/js/tasaciones.js`. Los formularios no envían información a un servidor: solo muestran una confirmación en pantalla. No hay API, base de datos, autenticación ni panel de administración.

Las imágenes y las fuentes tipográficas se cargan desde servicios externos (Unsplash y Google Fonts), por lo que requieren conexión a Internet. Las páginas incluyen `noindex, nofollow` y `front/public/robots.txt` bloquea el rastreo; revisar esta configuración antes de publicar el sitio para indexación pública. `front/sitemap.xml` existe, pero actualmente no contiene URLs.

## Tecnologías

- **HTML5**, **CSS3** y módulos **JavaScript** para el sitio multipágina.
- **Vite 8** para desarrollo y compilación multipágina.
- **Node.js 22** y **pnpm 10.34.3** como entorno y gestor de paquetes, según `.mise.toml`.
- **Tailwind CSS 4** está disponible mediante el plugin de Vite; los estilos principales actuales están escritos en CSS propio (`front/assets/css/`).
- **React 19**, TypeScript y `@vitejs/plugin-react` están instalados para el scaffold en `src/`, pero no forman parte del recorrido multipágina compilado desde `front/`.

## Requisitos

- Node.js 22.
- pnpm 10.34.3 (o una versión compatible).

Si usás [Mise](https://mise.jdx.dev/), las versiones están declaradas en `.mise.toml`.

## Instalación y comandos

```bash
pnpm install
pnpm dev
```

Comandos disponibles:

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo de Vite. |
| `pnpm build` | Compila el sitio estático en `dist/`. |
| `pnpm preview` | Sirve localmente la compilación de `dist/`. |
| `pnpm format` | Formatea los archivos con oxfmt. |

El servidor de desarrollo y la vista previa usan el puerto `8443` por defecto y fallan si ya está ocupado. Se puede cambiar mediante la variable de entorno `PORT`.

### Variables de entorno

| Variable | Uso | Valor predeterminado |
| --- | --- | --- |
| `PORT` | Puerto para Vite dev y preview. | `8443` |
| `HOST` | Interfaz de red para el servidor. | `0.0.0.0` |
| `BASE_PATH` | Prefijo de URL para publicar bajo un subdirectorio. | `/` |

Por ejemplo, para servir el sitio bajo `/aurea/`, configurar `BASE_PATH=/aurea`.

## Estructura del proyecto

```text
.
├── front/                  # Raíz del sitio multipágina servido por Vite
│   ├── index.html          # Página de inicio
│   ├── pages/              # Comprar, alquilar, vender, tasaciones,
│   │                       # nosotros y contacto
│   ├── components/         # Fragmentos HTML compartidos: navegación y pie
│   ├── assets/
│   │   ├── css/            # Estilos y tokens visuales
│   │   └── js/             # Datos, listados, filtros, formularios y UI
│   ├── public/             # Archivos estáticos copiados a la compilación
│   └── sitemap.xml         # Sitemap (urlset actualmente vacío)
├── src/                    # Scaffold React/TypeScript independiente
├── public/                 # Recursos heredados; Vite no los copia con la config actual
├── vite.config.ts          # Entradas multipágina, plugins y opciones de Vite
├── package.json            # Dependencias y scripts
├── pnpm-lock.yaml          # Versiones fijadas de dependencias
├── .mise.toml              # Versiones de Node.js y pnpm
└── dist/                   # Salida generada por `pnpm build`
```

Vite usa `front/` como raíz y compila las siete entradas HTML definidas en `vite.config.ts`. `dist/` es contenido generado: no editarlo manualmente. El archivo `server.js` ofrece un servidor HTTP estático alternativo sobre `front/` (puerto `3000` por defecto); los comandos `pnpm dev` y `pnpm preview` usan Vite.
