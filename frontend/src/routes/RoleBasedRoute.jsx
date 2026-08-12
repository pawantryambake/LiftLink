import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/common/Spinner';

export const RoleBasedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-lift-bg">
        <Spinner size="lg" color="primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/choose-experience" replace />;
  }

  // Normalize role matching (gymOwner vs gym-owner)
  const normalizedUserRole = user.role === 'gymOwner' ? 'gym-owner' : user.role;
  const isAllowed = allowedRoles.some(
    (role) => role === user.role || role === normalizedUserRole || (role === 'gymOwner' && user.role === 'gym-owner')
  );

  if (!isAllowed) {
    // Redirect user to their designated module dashboard
    if (user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    if (user.role === 'gymOwner' || user.role === 'gym-owner') {
      return <Navigate to="/owner/dashboard" replace />;
    }
    return <Navigate to="/user/dashboard" replace />;
  }

  return children;
};

export default RoleBasedRoute;
