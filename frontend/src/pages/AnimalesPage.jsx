import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as XLSX from 'xlsx';
import animalService from '../services/animal.service';
import AnimalCard from '../components/AnimalCard';
import { useAuth } from '../context/AuthContext';

const AnimalesPage = () => {
    const { usuario } = useAuth();
    const [animales, setAnimales] = useState([]);
    const [filteredAnimales, setFilteredAnimales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchAnimales = async () => {
            try {
                const response = await animalService.getAnimales();
                setAnimales(response.data);
                setFilteredAnimales(response.data);
            } catch (err) {
                setError('No se pudieron cargar los animales.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnimales();
    }, []);

    useEffect(() => {
        const results = animales.filter(animal =>
            animal.codigoUnico.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredAnimales(results);
    }, [searchTerm, animales]);

    if (loading) return <div className="text-center mt-8">Cargando animales...</div>;
    if (error) return <div className="text-center mt-8 text-red-600">{error}</div>;

    const handleExport = () => {
        const worksheet = XLSX.utils.json_to_sheet(animales.map(a => ({
            'Código Único': a.codigoUnico,
            'Nombre': a.nombre,
            'Raza': a.raza,
            'Edad': a.edad,
            'Peso (kg)': a.peso,
            'Empleado Asignado': a.empleadoAsignado?.nombre || 'No asignado'
        })));
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Animales");
        XLSX.writeFile(workbook, "ReporteAnimales.xlsx");
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <h1 className="text-3xl font-bold text-gray-800">Lista de Animales</h1>
                <div className="flex items-center gap-4">
                    <button onClick={handleExport} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Exportar a Excel
                    </button>
                    {usuario && usuario.rol === 'administrador' && (
                        <Link to="/animales/crear" className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800">
                            + Crear Animal
                        </Link>
                    )}
                </div>
            </div>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Buscar por código único..."
                    className="w-full max-w-sm px-4 py-2 border rounded-lg"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {filteredAnimales.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredAnimales.map(animal => (
                        <AnimalCard key={animal._id} animal={animal} />
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-500 mt-8">
                    No se encontraron animales o no tienes ninguno asignado.
                </p>
            )}
        </div>
    );
};

export default AnimalesPage;
