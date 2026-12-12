import { Navigate, useLocation } from 'react-router-dom';
import { ROLE_HOME_ROUTES, useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ allowedRoles = [], message = '', children }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        state={{
          from: `${location.pathname}${location.search}`,
          message: message || 'Please sign in to access this page.',
        }}
        replace
      />
    );
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to={ROLE_HOME_ROUTES[user.role] || '/'} replace />;
  }

  return children;
}
