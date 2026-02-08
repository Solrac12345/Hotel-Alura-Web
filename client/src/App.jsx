import { createContext, useContext, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './i18n';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ReservaForm from './pages/ReservaForm';
import HuespedForm from './pages/HuespedForm';
import Busqueda from './pages/Busqueda';
import Exito from './pages/Exito';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [usuario, setUsuario] = useState(localStorage.getItem('usuario'));

  const login = (newToken, user) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('usuario', user);
    setToken(newToken);
    setUsuario(user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setToken(null);
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ token, usuario, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

function AppLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1 ml-64 p-8">
        <Routes>
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/reservas/nueva" element={<ProtectedRoute><ReservaForm /></ProtectedRoute>} />
          <Route path="/huespedes/nuevo/:reservaId" element={<ProtectedRoute><HuespedForm /></ProtectedRoute>} />
          <Route path="/busqueda" element={<ProtectedRoute><Busqueda /></ProtectedRoute>} />
          <Route path="/exito" element={<ProtectedRoute><Exito /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/*" element={<ProtectedRoute><AppLayout /></ProtectedRoute>} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
