import React from 'react';
import { Link } from 'react-router-dom';

// Placeholder para imagen si no hay fotoUrl
const placeholderImage = 'https://via.placeholder.com/300x200.png?text=Sin+Foto';

const AnimalCard = ({ animal }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
            <Link to={`/animales/${animal._id}`}>
                <img
                    src={animal.fotoUrl || placeholderImage}
                    alt={`Foto de ${animal.nombre}`}
                    className="w-full h-48 object-cover"
                />
                <div className="p-4">
                    <h3 className="text-xl font-bold text-green-800 dark:text-green-300">{animal.nombre}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 font-mono bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full inline-block mt-2">
                        {animal.codigoUnico}
                    </p>
                </div>
            </Link>
        </div>
    );
};

export default AnimalCard;
