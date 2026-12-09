# Reto-Entornos
# SportZone
#Andres Ariza y Victor Foz

## Qué incluye el proyecto

- Una página web con secciones de fútbol, Fórmula 1, MotoGP y UFC.
- Una API REST con operaciones para crear, consultar, modificar y borrar deportes y noticias.
- Una base de datos SQLite que se prepara al iniciar el servidor.
- Una colección de Postman con peticiones para probar la API.

## Tecnologías

La página está hecha con HTML y CSS. El servidor usa Node.js y Express, y guarda los datos en SQLite mediante `better-sqlite3`. El código del backend también incluye ESLint y la configuración de EditorConfig.

## Archivos principales

```text
Reto-Entornos-main/
├── Untitled-1.html              # Página web
├── styles.css                   # Estilos de la página
├── README.md
└── Backend/
    ├── package.json
    ├── package-lock.json
    ├── .editorconfig
    ├── eslint.config.js
    ├── SportsZoneAPI.postman_collection.json
    ├── documentos/
    │   └── API.md
    └── src/
        ├── app.js
        ├── controllers/          # Validación y respuestas HTTP
        ├── routes/               # Rutas de la API
        ├── services/             # Consultas a la base de datos
        └── database/             # Conexión, esquema y datos iniciales
```

## Cómo ponerlo en marcha
### API
Necesitas tener Node.js y npm instalados. Abre una terminal en la carpeta principal del proyecto y ejecuta:
```bash
cd Backend
npm install
npm start
```
El servidor queda disponible en `http://localhost:3000`. Al arrancar, crea las tablas si todavía no existen y añade cuatro deportes iniciales. El archivo de SQLite está en `Backend/src/database/sportzone.db`.

Para trabajar en modo desarrollo, con reinicio automático cuando cambian los archivos, puedes usar:

```bash
npm run dev
```

Y para revisar el código con ESLint:

```bash
npm run lint
```

Cuando quieras parar el servidor, pulsa `Ctrl+C` en la terminal.

### Página web

Abre `Untitled-1.html` con un navegador. Los estilos se cargan desde `styles.css`. No hace falta compilar el frontend ni iniciar otro servidor. Algunas imágenes se cargan desde Internet.

## Cómo está organizada la API

El backend está separado en capas para que cada carpeta tenga una tarea concreta:

- En `routes/` se definen las direcciones y los métodos HTTP disponibles.
- En `controllers/` se revisan los datos recibidos y se preparan las respuestas.
- En `services/` se ejecutan las consultas para crear, leer, actualizar y borrar registros.
- En `database/` se abre SQLite y se crean las tablas.
- `app.js` configura Express, conecta las rutas y pone en marcha el servidor.

La dirección base es `http://localhost:3000`. Si visitas `/`, recibirás un mensaje de bienvenida en JSON.

## Datos guardados

La base de datos tiene dos tablas relacionadas. Cada noticia apunta a un deporte mediante `deporte_id`.

### Deportes (`deportes`)

| Campo | Tipo | Para qué sirve |
|---|---|---|
| `id` | INTEGER | Identificador único, generado automáticamente. |
| `nombre` | TEXT | Nombre del deporte. Es obligatorio y no se puede repetir. |
| `descripcion` | TEXT | Breve descripción. |
| `categoria` | TEXT | Categoría, como Motor o Equipo. |
| `imagen` | TEXT | Referencia de la imagen. |
| `activo` | INTEGER | Indica si está activo; empieza en `1`. |

### Noticias (`noticias`)

| Campo | Tipo | Para qué sirve |
|---|---|---|
| `id` | INTEGER | Identificador único, generado automáticamente. |
| `titulo` | TEXT | Título de la noticia. Es obligatorio. |
| `descripcion` | TEXT | Descripción. Es obligatoria. |
| `contenido` | TEXT | Texto ampliado de la noticia. |
| `deporte_id` | INTEGER | Deporte relacionado; referencia a `deportes.id`. |
| `autor` | TEXT | Autor de la noticia. |
| `fuente` | TEXT | Fuente de la información. |
| `fecha_publicacion` | TEXT | Fecha de publicación. |
| `imagen` | TEXT | Referencia de la imagen. |
| `enlace` | TEXT | Enlace relacionado con la noticia. |
| `destacado` | INTEGER | Indica si está destacada; empieza en `0`. |
| `valoracion` | REAL | Valoración numérica; empieza en `0`. |

Al iniciar una base de datos nueva se añaden Fútbol, Fórmula 1, MotoGP y UFC. Aunque el código contiene una lista de noticias de ejemplo, no la inserta en la tabla.

## Rutas disponibles

### Deportes

| Método | Ruta | Qué hace |
|---|---|---|
| `GET` | `/deportes` | Devuelve todos los deportes. |
| `GET` | `/deportes/:id` | Devuelve un deporte concreto. |
| `POST` | `/deportes` | Crea un deporte. |
| `PUT` | `/deportes/:id` | Actualiza un deporte. |
| `DELETE` | `/deportes/:id` | Elimina un deporte. |

Para crear o actualizar un deporte, el nombre es obligatorio. También se pueden enviar descripción, categoría e imagen. En una actualización se puede enviar `activo` como `true` o `false`; la base de datos lo guarda como `1` o `0`.

Ejemplo para `POST /deportes` o `PUT /deportes/:id`:

```json
{
  "nombre": "Baloncesto",
  "descripcion": "Noticias de baloncesto",
  "categoria": "Equipo",
  "imagen": "img/baloncesto.jpg",
  "activo": true
}
```

### Noticias

| Método | Ruta | Qué hace |
|---|---|---|
| `GET` | `/noticias` | Devuelve todas las noticias. |
| `GET` | `/noticias/:id` | Devuelve una noticia concreta. |
| `POST` | `/noticias` | Crea una noticia. |
| `PUT` | `/noticias/:id` | Actualiza una noticia. |
| `DELETE` | `/noticias/:id` | Elimina una noticia. |

Para crear o actualizar una noticia hacen falta el título, la descripción y el identificador de un deporte existente. La valoración es opcional y debe estar entre `0` y `10`.

Ejemplo para `POST /noticias` o `PUT /noticias/:id`:

```json
{
  "titulo": "Victoria en la final",
  "descripcion": "Resumen de la competición.",
  "deporte_id": 1,
  "valoracion": 8.5
}
```

Los identificadores de las rutas deben ser enteros positivos. Las operaciones responden con códigos HTTP para indicar el resultado: por ejemplo, `201` al crear, `400` si los datos no son válidos y `404` si no existe el registro. Si se intenta borrar un deporte que todavía tiene noticias asociadas, la API responde `409`.

> Las operaciones de noticias trabajan con título, descripción, deporte y valoración. Aunque la tabla incluye otros campos, actualmente no se pueden gestionar desde estas rutas.

## Probar la API con Postman

La colección está en `Backend/SportsZoneAPI.postman_collection.json`. Para usarla, inicia primero el servidor, abre Postman, pulsa **Import** e importa ese archivo. Las peticiones apuntan a `http://localhost:3000` e incluyen ejemplos de éxito y de error.

También puedes consultar `Backend/documentos/API.md`, donde se describen las rutas.

## Sobre la página web

La página tiene un menú para moverse entre las secciones deportivas. En `styles.css` se usan Flexbox, Grid y varios breakpoints para adaptar el diseño a distintos tamaños de pantalla; el HTML incluye la etiqueta `viewport` para móviles.

El contenido de la página está escrito directamente en el HTML. No se carga desde SQLite ni desde la API, y el frontend todavía no incluye formularios para gestionar los registros.
