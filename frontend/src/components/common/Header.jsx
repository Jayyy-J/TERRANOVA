import React from 'react';
import ThemeToggleButton from './ThemeToggleButton';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
    const { usuario, logout } = useAuth();

    return (
        <header className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-md p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-green-800 dark:text-green-300">AgroGestión</h1>
            <div className="flex items-center gap-4">
                <ThemeToggleButton />
                {usuario && (
                    <>
                        <span>Bienvenido, {usuario.nombre || 'Usuario'}</span>
                        <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                            Salir
                        </button>
                    </>
                )}
            </div>
        </header>
    );
};

export default Header;
