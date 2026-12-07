const express = require('express');
const router = express.Router();

const noticiasController = require('../controllers/noticias.controller');

router.get('/', noticiasController.obtenerTodas);
router.get('/:id', noticiasController.obtenerPorId);
router.post('/', noticiasController.crear);
router.put('/:id', noticiasController.actualizar);
router.delete('/:id', noticiasController.eliminar);

module.exports = router;