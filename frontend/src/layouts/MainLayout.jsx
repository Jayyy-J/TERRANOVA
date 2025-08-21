import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';

// El prop 'children' recibirá el componente de la página actual a renderizar
const MainLayout = ({ children }) => {
    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Header />
                <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
