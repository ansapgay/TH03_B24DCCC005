import React, { useState } from 'react';
import { Category } from '../types';
import '../styles/SearchBar.css';

interface SearchBarProps {
  onSearch: (searchTerm: string) => void;
  onCategoryChange: (category: Category | '') => void;
  onPriceChange: (minPrice: number, maxPrice: number) => void;
}

const CATEGORIES: (Category | '')[] = ['', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onCategoryChange,
  onPriceChange
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | ''>('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000000);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as Category | '';
    setSelectedCategory(value);
    onCategoryChange(value);
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10) || 0;
    setMinPrice(value);
    onPriceChange(value, maxPrice);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10) || 100000000;
    setMaxPrice(value);
    onPriceChange(minPrice, value);
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setMinPrice(0);
    setMaxPrice(100000000);
    onSearch('');
    onCategoryChange('');
    onPriceChange(0, 100000000);
  };

  return (
    <div className="search-bar-container">
      <div className="search-section">
        <input
          type="text"
          className="search-input"
          placeholder="Tìm kiếm sản phẩm..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      <div className="filter-section">
        <div className="filter-group">
          <label>Danh mục</label>
          <select
            className="category-select"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            {CATEGORIES.map(cat => (
              <option key={cat || 'all'} value={cat}>
                {cat || 'Tất cả'}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Giá từ (VNĐ)</label>
          <input
            type="number"
            className="price-input"
            value={minPrice}
            onChange={handleMinPriceChange}
            min="0"
          />
        </div>

        <div className="filter-group">
          <label>Giá đến (VNĐ)</label>
          <input
            type="number"
            className="price-input"
            value={maxPrice}
            onChange={handleMaxPriceChange}
            min="0"
          />
        </div>

        <button className="reset-btn" onClick={handleReset}>
          Đặt lại
        </button>
      </div>
    </div>
  );
};
