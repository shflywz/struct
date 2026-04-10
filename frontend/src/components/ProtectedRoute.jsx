import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from './LoadingSpinner'; // Sesuaikan path

export const ProtectedRoute = ({ children, guest = false }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  if (guest && user) {
    return <Navigate to="/dashboard" replace />;
  }

  if (!guest && !user) {
    return <Navigate to="/login" />;
  }

  return children;
};