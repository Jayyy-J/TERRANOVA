const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { check } = require('express-validator'); // Usaré express-validator para validaciones básicas

// Ruta para registrar un nuevo usuario
// POST api/auth/registrar
router.post('/registrar',
    [
        // Validaciones básicas para el registro
        check('nombre', 'El nombre es obligatorio').not().isEmpty(),
        check('email', 'Agrega un email válido').isEmail(),
        check('password', 'La contraseña debe ser de al menos 6 caracteres').isLength({ min: 6 })
    ],
    authController.registrarUsuario
);

// Ruta para autenticar un usuario (login)
// POST api/auth/login
router.post('/login',
    authController.autenticarUsuario
);

module.exports = router;
