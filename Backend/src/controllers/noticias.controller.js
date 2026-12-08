const noticiasService = require('../services/noticias.service');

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