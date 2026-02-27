const mongoose = require('mongoose');

const recursoSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    tipo: { type: String, enum: ['video', 'pdf', 'enlace', 'presentacion'], required: true },
    url: { type: String, required: true },
    curso: { type: String, required: true },
    descargas: { type: Number, default: 0 }
});

module.exports = mongoose.model('RecursoDigital', recursoSchema);