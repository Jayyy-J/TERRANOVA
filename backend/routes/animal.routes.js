const express = require('express');
const router = express.Router();
const animalController = require('../controllers/animal.controller');
const authMiddleware = require('../middleware/auth.middleware');
const { esAdmin } = require('../middleware/role.middleware');

// Todas las rutas de aquí en adelante requieren autenticación
router.use(authMiddleware);

// Rutas para animales
router.route('/')
    .get(animalController.obtenerAnimales)
    .post(esAdmin, animalController.crearAnimal);

router.route('/:id')
    .get(animalController.obtenerAnimalPorId)
    .put(esAdmin, animalController.actualizarAnimal)
    .delete(esAdmin, animalController.eliminarAnimal);

router.route('/:id/asignar')
    .put(esAdmin, animalController.asignarEmpleado);

// Rutas anidadas para el historial clínico
const historialRouter = require('./historial.routes');
router.use('/:animalId/historial', historialRouter);


module.exports = router;
