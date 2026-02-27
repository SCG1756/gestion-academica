const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const apiRoutes = require('./routes/api');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a la BD');
        console.log('Base de datos:', mongoose.connection.name);
    })
    .catch(err => {
        console.error('Error conectando a la BD:', err);
        process.exit(1);
    });

// Rutas
app.use('/api', apiRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ 
        message: '🎓 Sistema de Gestión Académica',
        colecciones: ['Estudiantes', 'Cursos', 'Profesores', 'Evaluaciones', 'RecursosDigitales']
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});