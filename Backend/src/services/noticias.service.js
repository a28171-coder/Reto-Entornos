const db = require('../database/database');

function obtenerTodos() {
    return db.prepare('SELECT * FROM noticias').all();
}

function obtenerPorId(id) {
    return db.prepare('SELECT * FROM noticias WHERE id = ?').get(id);
}

function crear(noticia) {
    return db.prepare(`
        INSERT INTO noticias (titulo, descripcion, deporte_id, valoracion)
        VALUES (?, ?, ?, ?)
    `).run(
        noticia.titulo,
        noticia.descripcion,
        noticia.deporte_id,
        noticia.valoracion ?? null
    );
}

function actualizar(id, noticia) {
    return db.prepare(`
        UPDATE noticias SET
                            titulo = ?,
                            descripcion = ?,
                            deporte_id = ?,
                            valoracion = ?
        WHERE id = ?
    `).run(
        noticia.titulo,
        noticia.descripcion,
        noticia.deporte_id,
        noticia.valoracion ?? null,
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
