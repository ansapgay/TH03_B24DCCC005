import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductForm } from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types';
import '../styles/AddProductPage.css';

export const AddProductPage: React.FC = () => {
  const navigate = useNavigate();
  const { dispatch } = useProducts();

  const handleSubmit = (formData: Omit<Product, 'id'> | Product) => {
    dispatch({ type: 'ADD_PRODUCT', payload: formData as Product });
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="add-product-page">
      <div className="page-header">
        <h2>Thêm sản phẩm mới</h2>
        <p>Nhập thông tin chi tiết để thêm sản phẩm vào danh sách</p>
      </div>

      <div className="form-container">
        <ProductForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};
