import { useEffect, useState } from 'react';
import { getProducts } from '../services/blockchain/supplyChain';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types/product';

const Products = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await getProducts(20);
                setProducts(data as Product[]);
            } catch (err: any) {
                setError(err.message || 'Failed to load products');
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    if (loading) return <div className="loading-container">Loading products from ledger...</div>;
    if (error) return <div className="error-message">Error: {error}</div>;

    return (
        <div>
            <div className="page-top-row">
                <h1>All Products</h1>
                <button className="btn-primary" onClick={() => navigate('/create-product')}>
                    + New Product
                </button>
            </div>
            
            {products.length === 0 ? (
                <div className="card">No products found. Create your first product to get started.</div>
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

export default Products;