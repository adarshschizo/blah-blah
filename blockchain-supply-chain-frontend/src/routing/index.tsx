import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';

const Connect = lazy(() => import('../pages/Connect'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Products = lazy(() => import('../pages/Products'));
const ProductDetail = lazy(() => import('../pages/ProductDetail'));
const CreateProduct = lazy(() => import('../pages/CreateProduct'));
const Shipments = lazy(() => import('../pages/Shipments'));
const TransferOwnership = lazy(() => import('../pages/TransferOwnership'));
const Verify = lazy(() => import('../pages/Verify'));
const Roles = lazy(() => import('../pages/Roles'));
const NotFound = lazy(() => import('../pages/NotFound'));

const Routing = () => {
  return (
    <Suspense fallback={<div className="loading-container">Loading page...</div>}>
      <Routes>
        <Route path="/" element={<Connect />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/create-product" element={<CreateProduct />} />
          <Route path="/shipments" element={<Shipments />} />
          <Route path="/transfer-ownership" element={<TransferOwnership />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/roles" element={<Roles />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default Routing;