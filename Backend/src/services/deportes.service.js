const db = require('../database/database');

function obtenerTodos() {
    return db.prepare('SELECT * FROM deportes').all();
}

function obtenerPorId(id) {
    return db.prepare('SELECT * FROM deportes WHERE id = ?').get(id);
}

function crear(deporte) {
    return db.prepare(`
        INSERT INTO deportes (nombre, descripcion, categoria, imagen)
        VALUES (?, ?, ?, ?)
    `).run(
        deporte.nombre,
        deporte.descripcion,
        deporte.categoria,
        deporte.imagen
    );
}

function actualizar(id, deporte) {
    return db.prepare(`
        UPDATE deportes SET
            nombre = ?,
            descripcion = ?,
            categoria = ?,
            imagen = ?,
            activo = ?
        WHERE id = ?
    `).run(
        deporte.nombre,
        deporte.descripcion,
        deporte.categoria,
        deporte.imagen,
        deporte.activo ? 1 : 0,
        id
    );
}

function eliminar(id) {
    return db.prepare('DELETE FROM deportes WHERE id = ?').run(id);
}

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};