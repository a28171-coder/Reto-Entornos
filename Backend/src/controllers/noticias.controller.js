const db = require('../database/database');
const noticiasService = require('../services/noticias.service');
function validarNoticia(noticia) {
    if (!noticia.titulo || !noticia.titulo.trim()) {
        return 'El título es obligatorio';
    }

    if (!noticia.descripcion || !noticia.descripcion.trim()) {
        return 'La descripción es obligatoria';
    }

    if (!Number.isInteger(Number(noticia.deporte_id))) {
        return 'El deporte no es válido';
    }

    const deporte = db.prepare('SELECT id FROM deportes WHERE id = ?')
        .get(noticia.deporte_id);

    if (!deporte) {
        return 'El deporte no existe';
    }

    if (noticia.valoracion !== undefined &&
        (isNaN(noticia.valoracion) || noticia.valoracion < 0 || noticia.valoracion > 10)) {
        return 'La valoración debe estar entre 0 y 10';
    }

    return null;
}
function obtenerTodas(req, res) {
    const noticias = noticiasService.obtenerTodos();
    res.json(noticias);
}

function obtenerPorId(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'ID no válido' });
    }

    const noticia = noticiasService.obtenerPorId(id);

    if (!noticia) {
        return res.status(404).json({ error: 'Noticia no encontrada' });
    }

    res.json(noticia);
}

function crear(req, res) {
    const noticia = req.body;
    const error = validarNoticia(noticia);

    if (error) {
        return res.status(400).json({ error });
    }

    if (!noticia.titulo || !noticia.descripcion || !noticia.deporte_id) {
        return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    const resultado = noticiasService.crear(noticia);

    res.status(201).json({
        mensaje: 'Noticia creada',
        id: resultado.lastInsertRowid
    });
}

function actualizar(req, res) {
    const id = Number(req.params.id);
    const noticia = req.body;
    const error = validarNoticia(noticia);

    if (error) {
        return res.status(400).json({ error });
    }

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'ID no válido' });
    }

    if (!noticia.titulo || !noticia.descripcion || !noticia.deporte_id) {
        return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    const resultado = noticiasService.actualizar(id, noticia);

    if (resultado.changes === 0) {
        return res.status(404).json({ error: 'Noticia no encontrada' });
    }

    res.json({ mensaje: 'Noticia actualizada' });
}

function eliminar(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'ID no válido' });
    }

    const resultado = noticiasService.eliminar(id);

    if (resultado.changes === 0) {
        return res.status(404).json({ error: 'Noticia no encontrada' });
    }

    res.json({ mensaje: 'Noticia eliminada' });
}

module.exports = {
    obtenerTodas,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};
