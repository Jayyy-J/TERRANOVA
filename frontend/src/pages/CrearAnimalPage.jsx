import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import animalService from '../services/animal.service';
import uploadService from '../services/upload.service';

const CrearAnimalPage = () => {
    const [formData, setFormData] = useState({
        nombre: '',
        raza: '',
        edad: '',
        peso: '',
    });
    const [fotoFile, setFotoFile] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFotoFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let fotoUrl = '';
            if (fotoFile) {
                const uploadResponse = await uploadService.uploadImagen(fotoFile);
                // Construir la URL completa para la imagen
                fotoUrl = `${import.meta.env.VITE_API_URL}${uploadResponse.data.filePath}`;
            }

            const animalData = { ...formData, fotoUrl };
            await animalService.crearAnimal(animalData);

            navigate('/animales');
        } catch (err) {
            setError('Error al crear el animal. Revisa los datos e inténtalo de nuevo.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Crear Nuevo Animal</h1>
            {error && <p className="bg-red-200 text-red-800 p-2 rounded mb-4">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="nombre">Nombre</label>
                    <input type="text" name="nombre" id="nombre" value={formData.nombre} onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="raza">Raza</label>
                    <input type="text" name="raza" id="raza" value={formData.raza} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="edad">Edad (años)</label>
                    <input type="number" name="edad" id="edad" value={formData.edad} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="peso">Peso (kg)</label>
                    <input type="number" name="peso" id="peso" value={formData.peso} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2" htmlFor="foto">Foto del Animal</label>
                    <input type="file" name="foto" id="foto" onChange={handleFileChange} className="w-full px-3 py-2 border rounded" />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800 disabled:bg-green-400">
                    {loading ? 'Creando...' : 'Crear Animal'}
                </button>
            </form>
        </div>
    );
};

export default CrearAnimalPage;
