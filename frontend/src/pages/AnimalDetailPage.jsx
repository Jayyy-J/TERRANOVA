import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import animalService from '../services/animal.service';
import { useAuth } from '../context/AuthContext';
import AsignarEmpleado from '../components/AsignarEmpleado';

const AnimalDetailPage = () => {
    const { id } = useParams();
    const { usuario } = useAuth();
    const [animal, setAnimal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchAnimal = async () => {
        try {
            setLoading(true);
            const response = await animalService.getAnimalById(id);
            setAnimal(response.data);
        } catch (err) {
            setError('No se pudo cargar la información del animal.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnimal();
    }, [id]);

    const handleAsignacionExitosa = () => {
        // Volver a cargar los datos del animal para reflejar el nuevo empleado asignado
        fetchAnimal();
    };

    if (loading) return <div className="text-center mt-8">Cargando datos del animal...</div>;
    if (error) return <div className="text-center mt-8 text-red-600">{error}</div>;
    if (!animal) return <div className="text-center mt-8">Animal no encontrado.</div>;

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-6">
                <img
                    src={animal.fotoUrl || 'https://via.placeholder.com/150'}
                    alt={animal.nombre}
                    className="w-32 h-32 rounded-full object-cover mr-6"
                />
                <div>
                    <h1 className="text-4xl font-bold text-gray-800">{animal.nombre}</h1>
                    <p className="text-lg text-gray-600 font-mono bg-gray-200 px-3 py-1 rounded-full inline-block mt-2">{animal.codigoUnico}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-green-900">Raza</h3>
                    <p>{animal.raza || 'No especificada'}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-green-900">Edad (años)</h3>
                    <p>{animal.edad || 'No especificada'}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-green-900">Peso (kg)</h3>
                    <p>{animal.peso || 'No especificado'}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-green-900">Empleado Asignado</h3>
                    <p>{animal.empleadoAsignado ? animal.empleadoAsignado.nombre : 'No asignado'}</p>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Historial Clínico</h2>
                {animal.historialClinico && animal.historialClinico.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border">
                            <thead className="bg-green-800 text-white">
                                <tr>
                                    <th className="py-2 px-4 text-left">Fecha</th>
                                    <th className="py-2 px-4 text-left">Observaciones</th>
                                    <th className="py-2 px-4 text-left">Tratamiento</th>
                                </tr>
                            </thead>
                            <tbody>
                                {animal.historialClinico.map(registro => (
                                    <tr key={registro._id} className="border-t hover:bg-gray-100">
                                        <td className="py-2 px-4">{new Date(registro.fecha).toLocaleDateString()}</td>
                                        <td className="py-2 px-4">{registro.observaciones}</td>
                                        <td className="py-2 px-4">{registro.tratamiento || 'N/A'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-gray-500">No hay registros en el historial clínico.</p>
                )}
            </div>

            {/* Panel de asignación para administradores */}
            {usuario && usuario.rol === 'administrador' && (
                <AsignarEmpleado animalId={animal._id} onAsignacionExitosa={handleAsignacionExitosa} />
            )}
        </div>
    );
};

export default AnimalDetailPage;
