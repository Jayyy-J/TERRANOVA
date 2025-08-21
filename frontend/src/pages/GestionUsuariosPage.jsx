import React, { useState, useEffect } from 'react';
import usuarioService from '../services/usuario.service';

const GestionUsuariosPage = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsuarios();
    }, []);

    const fetchUsuarios = async () => {
        try {
            const response = await usuarioService.getUsuarios();
            setUsuarios(response.data);
        } catch (err) {
            setError('No se pudieron cargar los usuarios. ¿Tienes permisos de administrador?');
        } finally {
            setLoading(false);
        }
    };

    const handleRolChange = async (userId, newRol) => {
        try {
            await usuarioService.actualizarRol(userId, newRol);
            // Actualizar la lista de usuarios para reflejar el cambio
            setUsuarios(usuarios.map(u => u._id === userId ? { ...u, rol: newRol } : u));
        } catch (err) {
            alert('Error al actualizar el rol.');
        }
    };

    if (loading) return <div className="text-center mt-8">Cargando usuarios...</div>;
    if (error) return <div className="text-center mt-8 text-red-600">{error}</div>;

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Gestión de Usuarios</h1>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border">
                    <thead className="bg-green-800 text-white">
                        <tr>
                            <th className="py-2 px-4 text-left">Nombre</th>
                            <th className="py-2 px-4 text-left">Email</th>
                            <th className="py-2 px-4 text-left">Rol</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map(usuario => (
                            <tr key={usuario._id} className="border-t hover:bg-gray-100">
                                <td className="py-2 px-4">{usuario.nombre}</td>
                                <td className="py-2 px-4">{usuario.email}</td>
                                <td className="py-2 px-4">
                                    <select
                                        value={usuario.rol}
                                        onChange={(e) => handleRolChange(usuario._id, e.target.value)}
                                        className="p-1 border rounded"
                                    >
                                        <option value="empleado">Empleado</option>
                                        <option value="administrador">Administrador</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default GestionUsuariosPage;
