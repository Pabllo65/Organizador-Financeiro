const express = require('express');
const router = express.Router();

const DesesasController = require('../controllers/DespesasController');

router.get('/', DesesasController.listar);
router.post('/', DesesasController.criar);
router.delete('/:id', DesesasController.deletar);

module.exports = router;