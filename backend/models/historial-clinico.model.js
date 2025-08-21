const mongoose = require('mongoose');
const { Schema } = mongoose;

const historialClinicoSchema = new Schema({
    fecha: {
        type: Date,
        required: [true, 'La fecha del registro es obligatoria'],
        default: Date.now
    },
    observaciones: {
        type: String,
        required: [true, 'Las observaciones son obligatorias'],
        trim: true
    },
    tratamiento: {
        type: String,
        trim: true
    },
    // Relación con el animal al que pertenece este historial
    animal: {
        type: Schema.Types.ObjectId,
        ref: 'Animal',
        required: true
    }
}, {
    timestamps: true
});

const HistorialClinico = mongoose.model('HistorialClinico', historialClinicoSchema);

module.exports = HistorialClinico;
