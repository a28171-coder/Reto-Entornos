# Documentación de la API SportZone

## Dirección principal

http://localhost:3000

## 1. Noticias

### Obtener todas las noticias
- Método: GET
- Ruta: /noticias
- Respuesta: 200 OK

### Obtener una noticia
- Método: GET
- Ruta: /noticias/:id
- Respuesta: 200 OK
- Error: 400 ID no válido, 404 noticia no encontrada.

### Crear una noticia
- Método: POST
- Ruta: /noticias
- Datos necesarios: titulo, descripcion y deporte_id.
- Respuesta: 201 Created.
- Error: 400 datos incorrectos.

### Actualizar una noticia
- Método: PUT
- Ruta: /noticias/:id
- Respuesta: 200 OK.
- Error: 400 datos incorrectos, 404 noticia no encontrada.

### Eliminar una noticia
- Método: DELETE
- Ruta: /noticias/:id
- Respuesta: 200 OK.
- Error: 400 ID no válido, 404 noticia no encontrada.

## 2. Deportes

### Obtener todos los deportes
- Método: GET
- Ruta: /deportes
- Respuesta: 200 OK.

### Obtener un deporte
- Método: GET
- Ruta: /deportes/:id
- Respuesta: 200 OK.
- Error: 400 ID no válido, 404 deporte no encontrado.

### Crear un deporte
- Método: POST
- Ruta: /deportes
- Datos necesarios: nombre.
- Respuesta: 201 Created.

### Actualizar un deporte
- Método: PUT
- Ruta: /deportes/:id
- Respuesta: 200 OK.

### Eliminar un deporte
- Método: DELETE
- Ruta: /deportes/:id
- Respuesta: 200 OK.
- Error: 404 deporte no encontrado, 409 deporte con noticias asociadas.
