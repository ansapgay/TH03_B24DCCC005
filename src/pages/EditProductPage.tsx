import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductForm } from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types';
import '../styles/EditProductPage.css';

export const EditProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useProducts();

  const product = state.products.find(p => p.id === parseInt(id || '0', 10));

  if (!product) {
    return (
      <div className="edit-product-page">
        <div className="not-found">
          <h2>Sản phẩm không tìm thấy</h2>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (formData: Product | Omit<Product, 'id'>) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: formData as Product });
    navigate(`/products/${product.id}`);
  };

  const handleCancel = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="edit-product-page">
      <div className="page-header">
        <h2>Chỉnh sửa sản phẩm</h2>
        <p>Cập nhật thông tin sản phẩm: {product.ten}</p>
      </div>

      <div className="form-container">
        <ProductForm
          product={product}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};
