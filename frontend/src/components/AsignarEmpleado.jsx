import React, { useState, useEffect } from 'react';
import usuarioService from '../services/usuario.service';
import animalService from '../services/animal.service';

const AsignarEmpleado = ({ animalId, onAsignacionExitosa }) => {
    const [empleados, setEmpleados] = useState([]);
    const [selectedEmpleado, setSelectedEmpleado] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchEmpleados = async () => {
            try {
                const response = await usuarioService.getUsuarios();
                // Filtramos para obtener solo empleados
                const empleadosFiltrados = response.data.filter(u => u.rol === 'empleado');
                setEmpleados(empleadosFiltrados);
            } catch (error) {
                console.error("Error al cargar empleados", error);
            }
        };
        fetchEmpleados();
    }, []);

    const handleAsignar = async () => {
        if (!selectedEmpleado) {
            setMessage('Por favor, selecciona un empleado.');
            return;
        }
        try {
            await animalService.asignarEmpleado(animalId, selectedEmpleado);
            setMessage('¡Animal asignado correctamente!');
            // Opcional: llamar a una función del padre para actualizar el estado
            if (onAsignacionExitosa) {
                onAsignacionExitosa();
            }
        } catch (error) {
            setMessage('Error al asignar el animal.');
            console.error(error);
        }
    };

    return (
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mt-8">
            <h3 className="text-xl font-bold text-yellow-900 mb-4">Asignar a Empleado</h3>
            {message && <p className="mb-4">{message}</p>}
            <div className="flex items-center space-x-4">
                <select
                    value={selectedEmpleado}
                    onChange={(e) => setSelectedEmpleado(e.target.value)}
                    className="flex-grow p-2 border rounded"
                >
                    <option value="">-- Selecciona un empleado --</option>
                    {empleados.map(emp => (
                        <option key={emp._id} value={emp._id}>{emp.nombre} ({emp.email})</option>
                    ))}
                </select>
                <button
                    onClick={handleAsignar}
                    className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
                >
                    Asignar
                </button>
            </div>
        </div>
    );
};

export default AsignarEmpleado;
