import React, { useState, useMemo } from 'react';
import { SearchBar } from '../components/SearchBar';
import { ProductCard } from '../components/ProductCard';
import { Pagination } from '../components/Pagination';
import { useProducts } from '../context/ProductContext';
import { Category } from '../types';
import '../styles/HomePage.css';

const ITEMS_PER_PAGE = 6;

export const HomePage: React.FC = () => {
  const { state, dispatch } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | ''>('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000000);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    return state.products.filter(product => {
      const matchesSearch = product.ten
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || product.danhMuc === selectedCategory;
      const matchesPrice = product.gia >= minPrice && product.gia <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [state.products, searchTerm, selectedCategory, minPrice, maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const handleDelete = (id: number) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: id });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: Category | '') => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePriceChange = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
    setCurrentPage(1);
  };

  return (
    <div className="home-page">
      <div className="page-header">
        <h2>Danh sách sản phẩm</h2>
        <p>Quản lý và tìm kiếm các sản phẩm</p>
      </div>

      <SearchBar
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        onPriceChange={handlePriceChange}
      />

      {filteredProducts.length === 0 ? (
        <div className="no-results">
          <p>Không tìm thấy sản phẩm phù hợp</p>
        </div>
      ) : (
        <>
          <div className="products-grid">
            {currentProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onDelete={handleDelete}
              />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredProducts.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};
