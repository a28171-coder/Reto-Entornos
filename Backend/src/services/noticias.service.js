const db = require('../database/database');

function obtenerTodos() {
    return db.prepare(`
        SELECT noticias.*, deportes.nombre AS deporte
        FROM noticias
        JOIN deportes ON noticias.deporte_id = deportes.id
    `).all();
}

function obtenerPorId(id) {
    return db.prepare(`
        SELECT noticias.*, deportes.nombre AS deporte
        FROM noticias
        JOIN deportes ON noticias.deporte_id = deportes.id
        WHERE noticias.id = ?
    `).get(id);
}

function crear(noticia) {
    const sql = db.prepare(`
        INSERT INTO noticias (
            titulo, descripcion, contenido, deporte_id,
            autor, fuente, fecha_publicacion, imagen,
            enlace, destacado, valoracion
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    return sql.run(
        noticia.titulo,
        noticia.descripcion,
        noticia.contenido,
        noticia.deporte_id,
        noticia.autor,
        noticia.fuente,
        noticia.fecha_publicacion,
        noticia.imagen,
        noticia.enlace,
        noticia.destacado ? 1 : 0,
        noticia.valoracion
    );
}

function actualizar(id, noticia) {
    return db.prepare(`
        UPDATE noticias SET
            titulo = ?,
            descripcion = ?,
            contenido = ?,
            deporte_id = ?,
            autor = ?,
            fuente = ?,
            fecha_publicacion = ?,
            imagen = ?,
            enlace = ?,
            destacado = ?,
            valoracion = ?
        WHERE id = ?
    `).run(
        noticia.titulo,
        noticia.descripcion,
        noticia.contenido,
        noticia.deporte_id,
        noticia.autor,
        noticia.fuente,
        noticia.fecha_publicacion,
        noticia.imagen,
        noticia.enlace,
        noticia.destacado ? 1 : 0,
        noticia.valoracion,
        id
    );
}

function eliminar(id) {
    return db.prepare('DELETE FROM noticias WHERE id = ?').run(id);
}

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};