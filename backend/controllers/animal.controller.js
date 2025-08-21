const Animal = require('../models/animal.model');
const { nanoid } = require('nanoid');

// @desc    Crear un nuevo animal
// @route   POST /api/animales
// @access  Private (Admin)
exports.crearAnimal = async (req, res) => {
    const { nombre, raza, edad, peso, fotoUrl } = req.body;

    try {
        // Generar un código único para el animal
        const codigoUnico = `AGRO-${nanoid(5).toUpperCase()}`;

        const nuevoAnimal = new Animal({
            codigoUnico,
            nombre,
            raza,
            edad,
            peso,
            fotoUrl
            // empleadoAsignado y historialClinico se gestionarán por separado
        });

        const animalGuardado = await nuevoAnimal.save();
        res.status(201).json(animalGuardado);

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al crear el animal.' });
    }
};

// @desc    Obtener todos los animales
// @route   GET /api/animales
// @access  Private
exports.obtenerAnimales = async (req, res) => {
    try {
        let animales;
        // Si es admin, trae todos. Si es empleado, solo los asignados a él.
        if (req.usuario.rol === 'administrador') {
            animales = await Animal.find().populate('empleadoAsignado', 'nombre email');
        } else {
            animales = await Animal.find({ empleadoAsignado: req.usuario.id }).populate('empleadoAsignado', 'nombre email');
        }
        res.json(animales);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al obtener los animales.' });
    }
};

// @desc    Obtener un animal por ID
// @route   GET /api/animales/:id
// @access  Private
exports.obtenerAnimalPorId = async (req, res) => {
    try {
        const animal = await Animal.findById(req.params.id)
            .populate('empleadoAsignado', 'nombre email')
            .populate('historialClinico');

        if (!animal) {
            return res.status(404).json({ msg: 'Animal no encontrado.' });
        }
        res.json(animal);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor.' });
    }
};

// @desc    Actualizar un animal
// @route   PUT /api/animales/:id
// @access  Private (Admin)
exports.actualizarAnimal = async (req, res) => {
    const { nombre, raza, edad, peso, fotoUrl } = req.body;
    const datosActualizados = { nombre, raza, edad, peso, fotoUrl };

    try {
        let animal = await Animal.findById(req.params.id);
        if (!animal) {
            return res.status(404).json({ msg: 'Animal no encontrado.' });
        }

        animal = await Animal.findByIdAndUpdate(
            req.params.id,
            { $set: datosActualizados },
            { new: true }
        );
        res.json({ animal });

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al actualizar.' });
    }
};

// @desc    Eliminar un animal
// @route   DELETE /api/animales/:id
// @access  Private (Admin)
exports.eliminarAnimal = async (req, res) => {
    try {
        let animal = await Animal.findById(req.params.id);
        if (!animal) {
            return res.status(404).json({ msg: 'Animal no encontrado.' });
        }

        // Aquí también se debería eliminar el historial clínico asociado,
        // lo manejaré más adelante con hooks de Mongoose o una transacción.
        await Animal.findByIdAndRemove(req.params.id);
        res.json({ msg: 'Animal eliminado correctamente.' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al eliminar.' });
    }
};

// @desc    Asignar un animal a un empleado
// @route   PUT /api/animales/:id/asignar
// @access  Private (Admin)
exports.asignarEmpleado = async (req, res) => {
    const { empleadoId } = req.body;

    try {
        let animal = await Animal.findById(req.params.id);
        if (!animal) {
            return res.status(404).json({ msg: 'Animal no encontrado.' });
        }

        // Aquí se podría añadir una validación para asegurar que el empleadoId es válido
        // y corresponde a un usuario con rol 'empleado'.

        animal.empleadoAsignado = empleadoId;
        await animal.save();

        res.json({ msg: 'Empleado asignado correctamente.', animal });

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al asignar empleado.' });
    }
};
