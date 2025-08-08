import React from 'react';
import { Navigate } from 'react-router-dom';

// Placeholder for checking authentication state
const isAdminAuthenticated = () => {
  // TODO: Implement more robust auth check (e.g., validate token with backend)
  const token = localStorage.getItem('adminAuthToken');
  // Simple check if token exists for now
  return !!token; 
};

const ProtectedRoute = ({ children }) => {
  if (!isAdminAuthenticated()) {
    // User not authenticated, redirect to login page
    console.log('Admin not authenticated, redirecting to login.');
    return <Navigate to="/admin-login" replace />;
  }

  // User is authenticated, render the requested component
  return children;
};

export default ProtectedRoute;

