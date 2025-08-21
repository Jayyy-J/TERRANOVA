import React, { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/auth.service';
import { jwtDecode } from 'jwt-decode'; // Necesitaré esta librería para decodificar el token

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [usuario, setUsuario] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const tokenGuardado = localStorage.getItem('token');
        if (tokenGuardado) {
            try {
                const decodedUser = jwtDecode(tokenGuardado);
                // Aquí podrías añadir una verificación de si el token ha expirado
                setUsuario(decodedUser.usuario);
                setToken(tokenGuardado);
                setIsAuthenticated(true);
            } catch (error) {
                // Si el token es inválido
                logout();
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await authService.login(email, password);
            const { token: newToken } = response.data;
            localStorage.setItem('token', newToken);
            const decodedUser = jwtDecode(newToken);
            setUsuario(decodedUser.usuario);
            setToken(newToken);
            setIsAuthenticated(true);
            return true; // Indica que el login fue exitoso
        } catch (error) {
            console.error("Error en el login:", error);
            setIsAuthenticated(false);
            return false; // Indica que el login falló
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUsuario(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ token, usuario, isAuthenticated, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
