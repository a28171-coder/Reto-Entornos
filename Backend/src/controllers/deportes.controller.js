const deportesService = require('../services/deportes.service');
function validarDeporte(deporte) {
    if (!deporte.nombre || !deporte.nombre.trim()) {
        return 'El nombre es obligatorio';
    }

    if (deporte.descripcion && typeof deporte.descripcion !== 'string') {
        return 'La descripción debe ser texto';
    }

    if (deporte.categoria && typeof deporte.categoria !== 'string') {
        return 'La categoría debe ser texto';
    }

    if (deporte.imagen && typeof deporte.imagen !== 'string') {
        return 'La imagen debe ser texto';
    }

    return null;
}
function obtenerTodos(req, res) {
    const deportes = deportesService.obtenerTodos();
    res.json(deportes);
}

function obtenerPorId(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'ID no válido' });
    }

    const deporte = deportesService.obtenerPorId(id);

    if (!deporte) {
        return res.status(404).json({ error: 'Deporte no encontrado' });
    }

    res.json(deporte);
}

function crear(req, res) {
    const deporte = req.body;
    const error = validarDeporte(deporte);

    if (error) {
        return res.status(400).json({ error });
    }
    if (!deporte.nombre || !deporte.nombre.trim()) {
        return res.status(400).json({ error: 'El nombre es obligatorio' });
    }

    try {
        const resultado = deportesService.crear(deporte);

        res.status(201).json({
            mensaje: 'Deporte creado',
            id: resultado.lastInsertRowid
        });
    } catch (error) {
        res.status(400).json({ error: 'No se pudo crear el deporte' });
    }
}

function actualizar(req, res) {
    const id = Number(req.params.id);
    const deporte = req.body;
    const error = validarDeporte(deporte);

    if (error) {
        return res.status(400).json({ error });
    }
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'ID no válido' });
    }

    if (!deporte.nombre || !deporte.nombre.trim()) {
        return res.status(400).json({ error: 'El nombre es obligatorio' });
    }

    try {
        const resultado = deportesService.actualizar(id, deporte);

        if (resultado.changes === 0) {
            return res.status(404).json({ error: 'Deporte no encontrado' });
        }

        res.json({ mensaje: 'Deporte actualizado' });
    } catch (error) {
        res.status(400).json({ error: 'No se pudo actualizar el deporte' });
    }
}

function eliminar(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'ID no válido' });
    }

    try {
        const resultado = deportesService.eliminar(id);

        if (resultado.changes === 0) {
            return res.status(404).json({ error: 'Deporte no encontrado' });
        }

        res.json({ mensaje: 'Deporte eliminado' });
    } catch (error) {
        res.status(409).json({
            error: 'No se puede eliminar un deporte que tiene noticias asociadas'
        });
    }
}

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};