import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const linkClasses = "block p-2 rounded transition-colors";
const activeLinkClasses = "bg-green-200 text-green-900 font-bold";
const inactiveLinkClasses = "hover:bg-green-100 hover:text-green-800";

const Sidebar = () => {
    const { usuario } = useAuth();

    return (
        <aside className="w-64 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 p-4 shadow-lg">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-green-800 dark:text-green-300">Navegación</h2>
            </div>
            <nav>
                <ul>
                    <li className="mb-4">
                        <NavLink to="/" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>
                            Dashboard
                        </NavLink>
                    </li>
                    <li className="mb-4">
                        <NavLink to="/animales" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>
                            Animales
                        </NavLink>
                    </li>

                    {/* Admin-only link */}
                    {usuario && usuario.rol === 'administrador' && (
                         <li className="mb-4">
                            <NavLink to="/gestion-usuarios" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>
                                Gestión de Usuarios
                            </NavLink>
                        </li>
                    )}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;
