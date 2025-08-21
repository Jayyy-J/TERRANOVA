const mongoose = require('mongoose');
const { Schema } = mongoose;

const usuarioSchema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'El correo electrónico es obligatorio'],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria']
    },
    rol: {
        type: String,
        enum: ['empleado', 'administrador'],
        default: 'empleado'
    }
}, {
    timestamps: true // Añade createdAt y updatedAt automáticamente
});

const Usuario = mongoose.model('Usuario', usuarioSchema);

module.exports = Usuario;
