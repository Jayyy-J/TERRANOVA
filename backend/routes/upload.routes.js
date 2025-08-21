const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const authMiddleware = require('../middleware/auth.middleware');

// Configuración de almacenamiento de Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        // Genera un nombre de archivo único para evitar colisiones
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

// Filtro para aceptar solo ciertos tipos de imágenes
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const mimetype = allowedTypes.test(file.mimetype);
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
        return cb(null, true);
    }
    cb('Error: ¡Solo se permiten archivos de imagen (jpeg, jpg, png, gif)!');
};

const upload = multer({
    storage: storage,
    limits: { fileSize: 1024 * 1024 * 5 }, // Límite de 5MB
    fileFilter: fileFilter
});

// @route   POST /api/upload
// @desc    Sube una imagen
// @access  Private
router.post('/', authMiddleware, upload.single('imagen'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: 'No se ha subido ningún archivo.' });
        }
        // Devolvemos la ruta donde se guardó el archivo
        // El frontend la usará para mostrar la imagen
        res.json({ filePath: `/uploads/${req.file.filename}` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al subir la imagen.' });
    }
});

module.exports = router;
