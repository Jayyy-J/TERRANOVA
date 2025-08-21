const mongoose = require('mongoose');
const { Schema } = mongoose;

const animalSchema = new Schema({
    codigoUnico: {
        type: String,
        required: [true, 'El código único es obligatorio'],
        unique: true,
        trim: true
    },
    nombre: {
        type: String,
        required: [true, 'El nombre del animal es obligatorio'],
        trim: true
    },
    raza: {
        type: String,
        trim: true
    },
    edad: {
        type: Number,
        min: 0
    },
    peso: {
        type: Number,
        min: 0
    },
    fotoUrl: {
        type: String,
        trim: true
    },
    // Relación con el empleado que lo tiene a cargo
    empleadoAsignado: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario'
    },
    // Relación con su historial clínico
    historialClinico: [{
        type: Schema.Types.ObjectId,
        ref: 'HistorialClinico'
    }]
}, {
    timestamps: true
});

const Animal = mongoose.model('Animal', animalSchema);

module.exports = Animal;
