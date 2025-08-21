const Usuario = require('../models/usuario.model');

// @desc    Obtener todos los usuarios
// @route   GET /api/usuarios
// @access  Private (Admin)
exports.obtenerUsuarios = async (req, res) => {
    try {
        // Excluimos el password del resultado por seguridad
        const usuarios = await Usuario.find().select('-password');
        res.json(usuarios);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al obtener los usuarios.' });
    }
};

// @desc    Actualizar el rol de un usuario
// @route   PUT /api/usuarios/:id/rol
// @access  Private (Admin)
exports.actualizarRol = async (req, res) => {
    const { rol } = req.body;

    // Validación simple del rol
    if (!['empleado', 'administrador'].includes(rol)) {
        return res.status(400).json({ msg: 'Rol no válido.' });
    }

    try {
        let usuario = await Usuario.findById(req.params.id);
        if (!usuario) {
            return res.status(404).json({ msg: 'Usuario no encontrado.' });
        }

        usuario.rol = rol;
        await usuario.save();

        // Devolvemos el usuario actualizado sin el password
        const usuarioActualizado = await Usuario.findById(req.params.id).select('-password');
        res.json(usuarioActualizado);

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al actualizar el rol.' });
    }
};
