import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { getCategoryColor } from '../utils/imageUtils';
import '../styles/ProductDetail.css';

const formatPrice = (price: number): string => {
  return price.toLocaleString('vi-VN') + ' VNĐ';
};

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useProducts();

  const product = state.products.find(p => p.id === parseInt(id || '0', 10));

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="not-found">
          <h2>Sản phẩm không tìm thấy</h2>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.ten}"?`)) {
      dispatch({ type: 'DELETE_PRODUCT', payload: product.id });
      navigate('/');
    }
  };

  return (
    <div className="product-detail-page">
      <div className="detail-container">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Quay lại
        </button>

        <div className="detail-content">
          <div className="detail-image">
            <img 
              src={product.hinhAnh} 
              alt={product.ten}
              className="detail-product-img"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.classList.add('no-image');
              }}
            />
            <div className="detail-image-fallback" style={{
              backgroundColor: getCategoryColor(product.danhMuc)
            }}>
              {product.danhMuc}
            </div>
          </div>

          <div className="detail-info">
            <h1 className="product-name">{product.ten}</h1>

            <div className="category-section">
              <span 
                className="category-badge" 
                style={{ backgroundColor: getCategoryColor(product.danhMuc) }}
              >
                {product.danhMuc}
              </span>
            </div>

            <div className="price-section">
              <span className="price-label">Giá:</span>
              <span className="price-value">{formatPrice(product.gia)}</span>
            </div>

            <div className="quantity-section">
              <span className="quantity-label">Số lượng có sẵn:</span>
              <span className={`quantity-value ${product.soLuong === 0 ? 'out-of-stock' : ''}`}>
                {product.soLuong} {product.soLuong === 0 ? '(Hết hàng)' : 'cái'}
              </span>
            </div>

            <div className="description-section">
              <h3>Mô tả sản phẩm</h3>
              <p>{product.moTa}</p>
            </div>

            <div className="detail-actions">
              <button
                className="btn btn-edit"
                onClick={() => navigate(`/edit/${product.id}`)}
              >
                Chỉnh sửa
              </button>
              <button
                className="btn btn-delete"
                onClick={handleDelete}
              >
                Xóa sản phẩm
              </button>
            </div>

            <div className="product-stats">
              <div className="stat">
                <span className="stat-label">ID sản phẩm:</span>
                <span className="stat-value">{product.id}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
