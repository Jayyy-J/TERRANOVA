const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const conectarDB = require('./config/db');

// Cargar variables de entorno
dotenv.config();

// Conectar a la base de datos
conectarDB();

// Crear el servidor de express
const app = express();

// Habilitar CORS
app.use(cors());

// Habilitar express.json para leer datos del body
app.use(express.json({ extended: true }));

// Hacer la carpeta de uploads pública
app.use('/uploads', express.static('uploads'));

// Puerto de la app
const PORT = process.env.PORT || 4000;

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('API funcionando');
});

// Definir rutas
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/animales', require('./routes/animal.routes'));
app.use('/api/usuarios', require('./routes/usuario.routes'));
app.use('/api/upload', require('./routes/upload.routes'));

// Arrancar la app
app.listen(PORT, () => {
    console.log(`El servidor está funcionando en el puerto ${PORT}`);
});
