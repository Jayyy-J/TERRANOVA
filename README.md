# AgroGestión - Aplicación de Gestión Agronómica

AgroGestión es una aplicación web fullstack diseñada para la gestión moderna y eficiente de ganado. Permite a los empleados y administradores de fincas agronómicas llevar un control detallado de cada animal, su historial clínico y su estado general.

## 🎨 Características Principales

- **Arquitectura Fullstack**: Backend con Node.js/Express y Frontend con React, completamente desacoplados.
- **Roles de Usuario**: Sistema de autenticación con JWT que diferencia entre roles de `administrador` y `empleado`.
- **Dashboard Intuitivo**: Interfaz moderna y responsiva para visualizar y buscar animales.
- **Gestión de Animales**: CRUD completo para animales, incluyendo datos como raza, peso, edad y foto.
- **Historial Clínico**: Posibilidad de registrar y consultar el historial de tratamientos y observaciones de cada animal.
- **Panel de Administrador**: Funcionalidades exclusivas para administradores, como la gestión de roles de usuario y la asignación de animales a empleados.
- **Subida de Imágenes**: Carga de fotos para cada animal.
- **Exportación de Datos**: Exporta la lista de animales a un archivo Excel (.xlsx).
- **Modo Oscuro/Claro**: Interruptor para cambiar el tema de la interfaz según la preferencia del usuario.

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js**: Entorno de ejecución para JavaScript.
- **Express**: Framework para la creación de la API REST.
- **MongoDB**: Base de datos NoSQL para el almacenamiento de datos.
- **Mongoose**: ODM para modelar los datos de la aplicación.
- **JSON Web Tokens (JWT)**: Para la autenticación y autorización.
- **Bcrypt.js**: Para el hasheo de contraseñas.
- **Multer**: Para la gestión de subida de archivos (imágenes).

### Frontend
- **React**: Librería para la construcción de la interfaz de usuario.
- **Vite**: Herramienta de desarrollo para un frontend moderno y rápido.
- **Tailwind CSS**: Framework de CSS para un diseño rápido y personalizable.
- **React Router DOM**: Para la gestión de rutas en el lado del cliente.
- **Axios**: Para realizar peticiones HTTP al backend.
- **SheetJS (xlsx)**: Para la generación de reportes en formato Excel.

---

## 🚀 Instalación y Ejecución

Asegúrate de tener instalado **Node.js** (v16 o superior) y acceso a una instancia de **MongoDB**.

### 1. Configuración del Backend

```bash
# 1. Clona el repositorio
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_PROYECTO>

# 2. Navega a la carpeta del backend
cd backend

# 3. Instala las dependencias
npm install

# 4. Configura las variables de entorno
# Crea un archivo .env a partir del ejemplo
cp .env.example .env

# Abre el archivo .env y añade tus credenciales:
# MONGODB_URI=tu_string_de_conexion_a_mongodb
# JWT_SECRET=un_secreto_muy_largo_y_seguro
# PORT=4000 (opcional, por defecto es 4000)

# 5. Inicia el servidor del backend
npm start
```
El servidor del backend estará corriendo en `http://localhost:4000`.

### 2. Configuración del Frontend

```bash
# 1. Desde la raíz del proyecto, navega a la carpeta del frontend
cd frontend

# 2. Instala las dependencias
npm install

# 3. Configura las variables de entorno
# El frontend espera que el backend esté en http://localhost:4000.
# Si has cambiado el puerto del backend, crea un archivo .env en esta carpeta
# y añade la siguiente línea:
# VITE_API_URL=http://localhost:<TU_PUERTO_DE_BACKEND>

# 4. Inicia la aplicación de React
npm run dev
```
La aplicación del frontend estará disponible en `http://localhost:5173` (o el puerto que Vite indique).
