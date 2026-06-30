import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/blockchain/supplyChain';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types/product';

const Dashboard: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await getProducts(4);
                setProducts(data as Product[]);
            } catch (err: any) {
                setError(err?.message || 'Failed to load dashboard products');
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    return (
        <div>
            <h1>Dashboard</h1>
            <p className="page-intro">
                Overview of your supply chain operations and recent products.
            </p>
            
            <div className="stats-grid">
                <div className="card">
                    <h3>Total Assets</h3>
                    <p className="metric-value metric-value-primary">{products.length}</p>
                </div>
                <div className="card">
                    <h3>In Transit</h3>
                    <p className="metric-value metric-value-warning">-</p>
                </div>
                <div className="card">
                    <h3>Verifications</h3>
                    <p className="metric-value metric-value-success">-</p>
                </div>
            </div>

            <h2>Recent Products</h2>
            {loading ? (
                <div className="loading-container">Loading blockchain data...</div>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : products.length === 0 ? (
                <div className="card">No products were found on-chain yet.</div>
            ) : (
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard 
                            key={product.id} 
                            product={product} 
                            onClick={() => navigate(`/products/${product.id}`)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;