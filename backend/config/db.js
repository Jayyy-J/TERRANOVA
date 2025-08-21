const mongoose = require('mongoose');

const conectarDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Base de datos conectada exitosamente');
    } catch (error) {
        console.error('Error al conectar con la base de datos:', error);
        process.exit(1); // Detiene la aplicación si no se puede conectar a la DB
    }
};

module.exports = conectarDB;
