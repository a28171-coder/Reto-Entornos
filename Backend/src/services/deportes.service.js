const db = require('../database/database');

function obtenerTodos() {
    return db.prepare('SELECT * FROM deportes').all();
}

function obtenerPorId(id) {
    return db.prepare('SELECT * FROM deportes WHERE id = ?').get(id);
}

function crear(deporte) {
    const sql = db.prepare(`
        INSERT INTO deportes (nombre, descripcion, categoria, imagen)
        VALUES (?, ?, ?, ?)
    `);

    return sql.run(
        deporte.nombre,
        deporte.descripcion,
        deporte.categoria,
        deporte.imagen
    );
}

function eliminar(id) {
    return db.prepare('DELETE FROM deportes WHERE id = ?').run(id);
}

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    eliminar
};