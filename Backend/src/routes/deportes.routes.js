const express = require('express');
const router = express.Router();

const deportesController = require('../controllers/deportes.controller');

router.get('/', deportesController.obtenerTodos);
router.get('/:id', deportesController.obtenerPorId);
router.post('/', deportesController.crear);
router.put('/:id', deportesController.actualizar);
router.delete('/:id', deportesController.eliminar);

module.exports = router;