const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { crearReserva } = require('../controllers/reservaController');

// Ruta protegida para crear reserva
router.post('/', auth.validateToken, crearReserva);

// Ruta para actualizar reserva
router.put('/:id/update', auth.validateToken, require('../controllers/reservaController').actualizarReserva);

// Ruta para ver datos de una reserva
router.get('/:id', auth.validateToken, require('../controllers/reservaController').verDatosReserva);

// Ruta para eliminar una reserva
router.delete('/:id/delete', auth.validateToken, require('../controllers/reservaController').eliminarReserva);

module.exports = router;
