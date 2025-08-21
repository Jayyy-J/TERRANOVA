import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import AnimalesPage from './pages/AnimalesPage';
import AnimalDetailPage from './pages/AnimalDetailPage';
import GestionUsuariosPage from './pages/GestionUsuariosPage';
import CrearAnimalPage from './pages/CrearAnimalPage';

import { useAuth } from './context/AuthContext';

// Componente para proteger rutas que requieren autenticación
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <MainLayout>{children}</MainLayout>;
};

// Componente para proteger rutas que requieren rol de administrador
const AdminRoute = ({ children }) => {
    const { usuario, loading } = useAuth();

    if (loading) {
        return <div>Cargando...</div>;
    }

    if (usuario?.rol !== 'administrador') {
        // Redirige al dashboard si no es admin
        return <Navigate to="/" replace />;
    }

    return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas Protegidas */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/animales"
          element={
            <ProtectedRoute>
              <AnimalesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/animales/:id"
          element={
            <ProtectedRoute>
              <AnimalDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gestion-usuarios"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <GestionUsuariosPage />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/animales/crear"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <CrearAnimalPage />
              </AdminRoute>
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  )
}

export default App;
