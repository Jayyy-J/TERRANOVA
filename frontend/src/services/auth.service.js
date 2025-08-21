import api from './api';

const registrar = (nombre, email, password) => {
    return api.post('/auth/registrar', {
        nombre,
        email,
        password,
    });
};

const login = (email, password) => {
    return api.post('/auth/login', {
        email,
        password,
    });
};

const authService = {
    registrar,
    login,
};

export default authService;
