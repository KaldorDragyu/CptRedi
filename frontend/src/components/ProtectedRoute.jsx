import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('adminToken');
  
  if (!token) {
    // Se não tem token, manda pro login
    return <Navigate to="/login" replace />;
  }

  return children;
}