const mongoose = require('mongoose');

const estudianteSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    matricula: { type: String, required: true, unique: true },
    carrera: { type: String, required: true },
    semestre: { type: Number, required: true }
});

module.exports = mongoose.model('Estudiante', estudianteSchema);