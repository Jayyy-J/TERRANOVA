import api from './api';

const getUsuarios = () => {
    return api.get('/usuarios');
};

const actualizarRol = (userId, rol) => {
    return api.put(`/usuarios/${userId}/rol`, { rol });
};

const usuarioService = {
    getUsuarios,
    actualizarRol,
};

export default usuarioService;
