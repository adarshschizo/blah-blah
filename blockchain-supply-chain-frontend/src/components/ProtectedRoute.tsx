import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useWalletContext } from '../context/WalletContext';

interface ProtectedRouteProps {
  children?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { walletAddress } = useWalletContext();

  if (!walletAddress) {
    return <Navigate to="/" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;