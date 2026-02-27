const mongoose = require('mongoose');

const cursoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    codigo: { type: String, required: true, unique: true },
    profesor: { type: String, required: true },
    creditos: { type: Number, required: true },
    modalidad: { type: String, enum: ['virtual', 'hibrido', 'presencial'], default: 'virtual' }
});

module.exports = mongoose.model('Curso', cursoSchema);