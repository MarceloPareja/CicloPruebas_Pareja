const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

// Esquema para las reservas de salas
const reservaSchema = new mongoose.Schema({
  reservaId: { type: Number, unique: true }, // ID autoincremental
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fecha: String,
  hora_inicio: String,
  hora_fin: String,
  sala: String
});

// Plugin para autoincrementar el ID de la reserva
reservaSchema.plugin(AutoIncrement, { inc_field: 'reservaId' });
// Exporta el modelo Reserva
module.exports = mongoose.model('Reserva', reservaSchema);
