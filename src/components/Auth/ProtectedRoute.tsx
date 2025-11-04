import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { state } = useAppContext();
  const [showTimeout, setShowTimeout] = useState(false);

  useEffect(() => {
    if (state.isLoading) {
      const timeoutId = setTimeout(() => {
        setShowTimeout(true);
      }, 4000);

      return () => clearTimeout(timeoutId);
    } else {
      setShowTimeout(false);
    }
  }, [state.isLoading]);

  if (state.isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-bolt-blue-600 mx-auto mb-6"></div>
          <div className="space-y-2">
            <p className="text-lg font-medium text-gray-900">Obra Gestor</p>
            <p className="text-gray-600">Verificando autenticação...</p>
          </div>

          {showTimeout && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800 mb-3">
                A verificação está demorando mais que o esperado.
              </p>
              <button
                onClick={() => window.location.href = '/login'}
                className="px-4 py-2 bg-bolt-blue-600 text-white rounded-lg hover:bg-bolt-blue-700 transition-colors text-sm font-medium"
              >
                Ir para Login
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!state.isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;