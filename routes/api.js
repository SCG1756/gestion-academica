const express = require('express');
const router = express.Router();
const Estudiante = require('../models/Estudiante');
const Curso = require('../models/Curso');
const Profesor = require('../models/Profesor');
const Evaluacion = require('../models/Evaluacion');
const RecursoDigital = require('../models/RecursoDigital');

// ============ CRUD ESTUDIANTES ============
// Crear estudiante
router.post('/estudiantes', async (req, res) => {
    try {
        const estudiante = new Estudiante(req.body);
        await estudiante.save();
        res.status(201).json(estudiante);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Obtener todos los estudiantes
router.get('/estudiantes', async (req, res) => {
    try {
        const estudiantes = await Estudiante.find();
        res.json(estudiantes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Obtener un estudiante por ID
router.get('/estudiantes/:id', async (req, res) => {
    try {
        const estudiante = await Estudiante.findById(req.params.id);
        if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
        res.json(estudiante);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Actualizar estudiante
router.put('/estudiantes/:id', async (req, res) => {
    try {
        const estudiante = await Estudiante.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
        res.json(estudiante);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar estudiante
router.delete('/estudiantes/:id', async (req, res) => {
    try {
        const estudiante = await Estudiante.findByIdAndDelete(req.params.id);
        if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
        res.json({ message: 'Estudiante eliminado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============ CONSULTA SENCILLA ============
router.get('/consultas/estudiantes-por-carrera/:carrera', async (req, res) => {
    try {
        const estudiantes = await Estudiante.find({ carrera: req.params.carrera });
        res.json({
            carrera: req.params.carrera,
            total: estudiantes.length,
            estudiantes: estudiantes
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============ CRUD CURSOS ============
router.post('/cursos', async (req, res) => {
    try {
        const curso = new Curso(req.body);
        await curso.save();
        res.status(201).json(curso);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.get('/cursos', async (req, res) => {
    try {
        const cursos = await Curso.find();
        res.json(cursos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/cursos/:id', async (req, res) => {
    try {
        const curso = await Curso.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(curso);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/cursos/:id', async (req, res) => {
    try {
        await Curso.findByIdAndDelete(req.params.id);
        res.json({ message: 'Curso eliminado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============ CRUD PROFESORES ============
router.post('/profesores', async (req, res) => {
    try {
        const profesor = new Profesor(req.body);
        await profesor.save();
        res.status(201).json(profesor);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.get('/profesores', async (req, res) => {
    try {
        const profesores = await Profesor.find();
        res.json(profesores);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/profesores/:id', async (req, res) => {
    try {
        const profesor = await Profesor.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(profesor);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/profesores/:id', async (req, res) => {
    try {
        await Profesor.findByIdAndDelete(req.params.id);
        res.json({ message: 'Profesor eliminado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============ CRUD EVALUACIONES ============
router.post('/evaluaciones', async (req, res) => {
    try {
        const evaluacion = new Evaluacion(req.body);
        await evaluacion.save();
        res.status(201).json(evaluacion);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.get('/evaluaciones', async (req, res) => {
    try {
        const evaluaciones = await Evaluacion.find();
        res.json(evaluaciones);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/evaluaciones/:id', async (req, res) => {
    try {
        const evaluacion = await Evaluacion.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(evaluacion);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/evaluaciones/:id', async (req, res) => {
    try {
        await Evaluacion.findByIdAndDelete(req.params.id);
        res.json({ message: 'Evaluación eliminada' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============ CRUD RECURSOS DIGITALES ============
router.post('/recursos', async (req, res) => {
    try {
        const recurso = new RecursoDigital(req.body);
        await recurso.save();
        res.status(201).json(recurso);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.get('/recursos', async (req, res) => {
    try {
        const recursos = await RecursoDigital.find();
        res.json(recursos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/recursos/:id', async (req, res) => {
    try {
        const recurso = await RecursoDigital.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(recurso);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/recursos/:id', async (req, res) => {
    try {
        await RecursoDigital.findByIdAndDelete(req.params.id);
        res.json({ message: 'Recurso eliminado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;