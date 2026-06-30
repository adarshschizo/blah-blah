import React from 'react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const formatAddress = (addr: string) => addr ? `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}` : 'Unknown';

  return (
    <div className="card product-card" onClick={onClick}>
      <div className="product-card-header">
        <h3 className="product-card-title">{product.name || `Product #${product.id}`}</h3>
        <span className="status-badge">{product.status || 'Active'}</span>
      </div>
      
      <p className="product-card-description">
        {product.description || 'No description available'}
      </p>
      
      <div className="product-meta">
        <div className="product-meta-row product-meta-row-gap">
          <span>Owner:</span>
          <span className="mono">{formatAddress(product.owner)}</span>
        </div>
        <div className="product-meta-row">
          <span>ID:</span>
          <span className="product-id">#{product.id}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;