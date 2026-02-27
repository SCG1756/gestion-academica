const mongoose = require('mongoose');

const profesorSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    departamento: { type: String, required: true },
    experiencia: { type: Number, required: true },
    especialidad: { type: String, required: true }
});

module.exports = mongoose.model('Profesor', profesorSchema);