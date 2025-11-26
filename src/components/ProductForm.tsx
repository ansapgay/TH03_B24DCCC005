import React, { useState, useEffect } from 'react';
import { Product, Category } from '../types';
import '../styles/ProductForm.css';

interface ProductFormProps {
  product?: Product;
  onSubmit: (product: Omit<Product, 'id'> | Product) => void;
  onCancel: () => void;
}

interface FormErrors {
  ten?: string;
  gia?: string;
  soLuong?: string;
  danhMuc?: string;
}

const CATEGORIES: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

export const ProductForm: React.FC<ProductFormProps> = ({
  product,
  onSubmit,
  onCancel
}) => {
  const [formData, setFormData] = useState<Product>(
    product || {
      id: 0,
      ten: '',
      danhMuc: 'Điện tử',
      gia: 0,
      soLuong: 0,
      moTa: '',
      hinhAnh: ''
    }
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.ten.trim()) {
      newErrors.ten = 'Tên sản phẩm không được để trống';
    } else if (formData.ten.trim().length < 3) {
      newErrors.ten = 'Tên sản phẩm phải tối thiểu 3 ký tự';
    }

    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }

    if (formData.gia <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }

    if (formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTouched(prev => new Set([...prev, name]));

    if (name === 'gia' || name === 'soLuong') {
      const numValue = parseFloat(value) || 0;
      setFormData(prev => ({
        ...prev,
        [name]: numValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setFormData(prev => ({
          ...prev,
          hinhAnh: result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      if (product) {
        onSubmit({ ...formData, id: product.id });
      } else {
        onSubmit(formData);
      }
    }
  };

  const isFieldTouched = (fieldName: string) => touched.has(fieldName);
  const getFieldError = (fieldName: string) => 
    isFieldTouched(fieldName) ? errors[fieldName as keyof FormErrors] : undefined;

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="ten">Tên sản phẩm *</label>
        <input
          id="ten"
          type="text"
          name="ten"
          value={formData.ten}
          onChange={handleChange}
          onBlur={() => setTouched(prev => new Set([...prev, 'ten']))}
          className={`form-input ${getFieldError('ten') ? 'error' : ''}`}
          placeholder="Nhập tên sản phẩm"
        />
        {getFieldError('ten') && (
          <span className="error-message">{getFieldError('ten')}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="danhMuc">Danh mục *</label>
        <select
          id="danhMuc"
          name="danhMuc"
          value={formData.danhMuc}
          onChange={handleChange}
          onBlur={() => setTouched(prev => new Set([...prev, 'danhMuc']))}
          className={`form-input ${getFieldError('danhMuc') ? 'error' : ''}`}
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {getFieldError('danhMuc') && (
          <span className="error-message">{getFieldError('danhMuc')}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="gia">Giá (VNĐ) *</label>
          <input
            id="gia"
            type="number"
            name="gia"
            value={formData.gia || ''}
            onChange={handleChange}
            onBlur={() => setTouched(prev => new Set([...prev, 'gia']))}
            className={`form-input ${getFieldError('gia') ? 'error' : ''}`}
            placeholder="0"
            min="0"
          />
          {getFieldError('gia') && (
            <span className="error-message">{getFieldError('gia')}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="soLuong">Số lượng *</label>
          <input
            id="soLuong"
            type="number"
            name="soLuong"
            value={formData.soLuong || ''}
            onChange={handleChange}
            onBlur={() => setTouched(prev => new Set([...prev, 'soLuong']))}
            className={`form-input ${getFieldError('soLuong') ? 'error' : ''}`}
            placeholder="0"
            min="0"
          />
          {getFieldError('soLuong') && (
            <span className="error-message">{getFieldError('soLuong')}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="moTa">Mô tả</label>
        <textarea
          id="moTa"
          name="moTa"
          value={formData.moTa}
          onChange={handleChange}
          className="form-input"
          placeholder="Nhập mô tả sản phẩm"
          rows={4}
        />
      </div>

      <div className="form-group">
        <label htmlFor="hinhAnh">Hình ảnh sản phẩm</label>
        <div className="image-upload-section">
          <input
            id="hinhAnh"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="file-input"
          />
          {formData.hinhAnh && (
            <div className="image-preview">
              <img src={formData.hinhAnh} alt="Preview" className="preview-img" />
            </div>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {product ? 'Cập nhật' : 'Thêm sản phẩm'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Hủy
        </button>
      </div>
    </form>
  );
};
