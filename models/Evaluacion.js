const mongoose = require('mongoose');

const evaluacionSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    curso: { type: String, required: true },
    tipo: { type: String, enum: ['examen', 'tarea', 'proyecto', 'participacion'], required: true },
    fecha: { type: Date, required: true },
    ponderacion: { type: Number, required: true }
});

module.exports = mongoose.model('Evaluacion', evaluacionSchema);