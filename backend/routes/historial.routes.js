const express = require('express');
// mergeParams: true es necesario para acceder a los params de la ruta padre (ej: :animalId)
const router = express.Router({ mergeParams: true });

const historialController = require('../controllers/historial.controller');
const authMiddleware = require('../middleware/auth.middleware');

// Todas las rutas de aquí en adelante requieren autenticación
router.use(authMiddleware);

router.route('/')
    .post(historialController.agregarRegistro)
    .get(historialController.obtenerHistorialPorAnimal);

module.exports = router;
