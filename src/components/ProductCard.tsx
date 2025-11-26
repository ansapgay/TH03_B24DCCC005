import React from 'react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import '../styles/ProductCard.css';

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

const formatPrice = (price: number): string => {
  return price.toLocaleString('vi-VN') + ' VNĐ';
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.ten}"?`)) {
      onDelete(product.id);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.hinhAnh} 
          alt={product.ten}
          className="product-img"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement!.classList.add('no-image');
          }}
        />
        <div className="product-image-fallback">{product.danhMuc}</div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.ten}</h3>
        
        <div className="product-category">
          <span className="category-badge">{product.danhMuc}</span>
        </div>
        
        <p className="product-description">{product.moTa}</p>
        
        <div className="product-details">
          <div className="detail-item">
            <span className="detail-label">Giá:</span>
            <span className="detail-value price">{formatPrice(product.gia)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Số lượng:</span>
            <span className="detail-value">{product.soLuong} cái</span>
          </div>
        </div>

        <div className="product-actions">
          <Link to={`/products/${product.id}`} className="btn btn-view">
            Chi tiết
          </Link>
          <Link to={`/edit/${product.id}`} className="btn btn-edit">
            Chỉnh sửa
          </Link>
          <button className="btn btn-delete" onClick={handleDelete}>
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};
