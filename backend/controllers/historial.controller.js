const HistorialClinico = require('../models/historial-clinico.model');
const Animal = require('../models/animal.model');

// @desc    Agregar un nuevo registro al historial clínico de un animal
// @route   POST /api/animales/:animalId/historial
// @access  Private
exports.agregarRegistro = async (req, res) => {
    const { animalId } = req.params;
    const { fecha, observaciones, tratamiento } = req.body;

    try {
        // Verificar que el animal existe
        const animal = await Animal.findById(animalId);
        if (!animal) {
            return res.status(404).json({ msg: 'Animal no encontrado.' });
        }

        // Crear el nuevo registro de historial
        const nuevoRegistro = new HistorialClinico({
            fecha,
            observaciones,
            tratamiento,
            animal: animalId
        });

        const registroGuardado = await nuevoRegistro.save();

        // Añadir la referencia del nuevo registro al array en el documento del animal
        animal.historialClinico.push(registroGuardado._id);
        await animal.save();

        res.status(201).json(registroGuardado);

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al añadir el registro.' });
    }
};

// @desc    Obtener todo el historial clínico de un animal
// @route   GET /api/animales/:animalId/historial
// @access  Private
exports.obtenerHistorialPorAnimal = async (req, res) => {
    const { animalId } = req.params;

    try {
        // Verificar que el animal existe
        const animal = await Animal.findById(animalId);
        if (!animal) {
            return res.status(404).json({ msg: 'Animal no encontrado.' });
        }

        const historial = await HistorialClinico.find({ animal: animalId }).sort({ fecha: -1 });
        res.json(historial);

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor al obtener el historial.' });
    }
};
