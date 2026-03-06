import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';

export default function AdminRouteGuard({ children }) {
  const { state } = useAppState();
  const location = useLocation();
  const isLoginPage = location.pathname === '/admin/login';

  if (!state.currentAdmin && !isLoginPage) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }
  return children;
}
