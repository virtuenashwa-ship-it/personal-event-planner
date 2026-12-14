import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Guards private routes (Dashboard and Add/Edit Event) so unauthenticated
// visitors are redirected to /login instead of seeing protected views.
export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}