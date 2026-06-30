import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../services/blockchain/supplyChain';
import { Product } from '../types/product';

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProduct = async () => {
            if (!id) {
                setError('Product id is missing from the route');
                setLoading(false);
                return;
            }
            try {
                if (Number.isNaN(Number(id))) {
                    throw new Error('Product id must be a number');
                }
                const data = await getProduct(Number(id));
                setProduct(data as Product);
            } catch (err: any) {
                setError(err?.message || 'Failed to load product details');
            } finally {
                setLoading(false);
            }
        };
        loadProduct();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!product) return <div>Product not found</div>;

    return (
        <div>
            <Link to="/products" className="back-link">← Back to Products</Link>
            <h1>{product.name}</h1>
            <div className="card detail-card">
                <h3>Asset Details</h3>
                <p className="text-muted">{product.description}</p>
                <div className="detail-meta">
                    <p><strong>Owner:</strong> <span className="mono detail-owner">{product.owner}</span></p>
                    <p><strong>Status:</strong> <span className="status-badge">{product.status}</span></p>
                </div>
            </div>
            
            <div className="section-gap">
                <h2>History & Timeline</h2>
                <div className="timeline card">
                    <div className="timeline-item">
                        <div className="timeline-date">Today at 10:30 AM</div>
                        <h4 className="timeline-title">Created on Ledger</h4>
                        <p className="timeline-note">Asset originated by {product.owner}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ProductDetail;