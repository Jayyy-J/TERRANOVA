const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuario.controller');
const authMiddleware = require('../middleware/auth.middleware');
const { esAdmin } = require('../middleware/role.middleware');

// Todas las rutas de gestión de usuarios requieren ser administrador
router.use(authMiddleware, esAdmin);

// Rutas
router.route('/')
    .get(usuarioController.obtenerUsuarios);

router.route('/:id/rol')
    .put(usuarioController.actualizarRol);

module.exports = router;
