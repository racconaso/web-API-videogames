# Personajes de videojuegos: API de imágenes + web

Proyecto final de React + React Router con una API propia.

- **`api/`**: API REST en Node.js (sin dependencias) con personajes e imágenes.
- **`web/`**: aplicación React + Vite con lista, búsqueda, filtros, detalle, "¿Quiénes somos?" y página 404.

## Requisitos

- **Node.js 20.19 o superior** (o 22.12 o superior). Vite 8 no funciona con versiones anteriores.

## 1. Levantar la API

```bash
cd api
node server.js
```

Corre en `http://localhost:3000`.

### Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/characters` | Lista de personajes. Parámetros: `q`, `franchise`, `game`, `page`, `limit` (1-50, por defecto 10) |
| GET | `/api/characters/random` | Un personaje al azar |
| GET | `/api/characters/:id` | Detalle de un personaje |
| GET | `/api/games` | Juegos disponibles |
| GET | `/api/franchises` | Franquicias disponibles |
| GET | `/images/:id` | Imagen del personaje (archivo propio o portada generada) |

### Imágenes

Las imágenes están en `api/images/` con el id del personaje como nombre: `1.webp`, `3.png`, etc. Formatos aceptados: `.png`, `.jpg`, `.jpeg`, `.webp`. Si un personaje no tiene imagen, la API genera una portada SVG.

## 2. Levantar la web

```bash
cd web
npm install
npm run dev
```

Abre `http://localhost:5173`.

Si la API corre en otra dirección, crea `web/.env`:

```
VITE_API_URL=http://localhost:3000
```

## 3. Despliegue

La web se publica en **Vercel** y la API en un servicio de Node.js (por ejemplo Render o Railway), porque Vercel publica la parte estática.

1. Publica la carpeta `api/` en Render o Railway y copia su URL pública.
2. Publica la carpeta `web/` en Vercel.
3. En Vercel, en *Settings → Environment Variables*, agrega `VITE_API_URL` con la URL pública de la API y vuelve a desplegar.
4. El archivo `web/vercel.json` hace que las rutas como `/character/1` funcionen al recargar.

## Estructura

```
api/
  server.js          Servidor HTTP, rutas e imágenes
  characters.json    Datos de los personajes
  images/            Imágenes de los personajes
web/
  src/
    App.jsx          Rutas y estado (búsqueda, filtros, límite)
    components/      Header, CharacterCard, FilterInput
    pages/           home, character-details, quienes-somos, not-found
    team.js          Datos del equipo y del proyecto
  vercel.json        Reescritura de rutas para Vercel
```

## Nota sobre las imágenes

Las imágenes de personajes de videojuegos pueden tener derechos de autor. Usa este proyecto con fines educativos.
