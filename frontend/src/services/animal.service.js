import api from './api';

const getAnimales = () => {
    return api.get('/animales');
};

const getAnimalById = (id) => {
    return api.get(`/animales/${id}`);
};

const asignarEmpleado = (animalId, empleadoId) => {
    return api.put(`/animales/${animalId}/asignar`, { empleadoId });
};

const crearAnimal = (animalData) => {
    return api.post('/animales', animalData);
};

// Se añadirán más funciones (crear, actualizar, etc.) según se necesiten
const animalService = {
    getAnimales,
    getAnimalById,
    asignarEmpleado,
    crearAnimal,
};

export default animalService;
