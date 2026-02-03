const Reserva = require('../models/Reserva');
const service = require('../services/reservaService');

// Crear nueva reserva
exports.crearReserva = async (req, res) => {
  try {
    await service.validarReserva(req.body);
    const reserva = new Reserva({ ...req.body, userId: req.user.id });
    await reserva.save();
    res.status(201).json({ msg: 'Reserva creada' });
  } catch (err) {
    res.status(err.options || 500).json({ error: err.message });
  }
};

exports.actualizarReserva = async (req, res) => {
  try {
    const updatedReserva = await Reserva.findOneAndUpdate({ reservaId: req.params.id }, { ...req.body}, { new: true });
    if(!updatedReserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.status(200).json({ msg: 'Reserva actualizada', updatedReserva });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
};

exports.verDatosReserva = async (req, res) => {
  try {
    const reserva = await Reserva.findOne({ reservaId: req.params.id });
    if(!reserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.status(200).json(reserva);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.eliminarReserva = async (req, res) => {
  try {
    const deletedReserva = await Reserva.findOneAndDelete({ reservaId: req.params.id });
    if(!deletedReserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.status(200).json({ msg: 'Reserva eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}