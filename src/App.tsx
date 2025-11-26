import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AddProductPage } from './pages/AddProductPage';
import { EditProductPage } from './pages/EditProductPage';
import './styles/App.css';

function App() {
  return (
    <Router>
      <ProductProvider>
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/add" element={<AddProductPage />} />
              <Route path="/edit/:id" element={<EditProductPage />} />
            </Routes>
          </main>
          <footer className="footer">
            <p>&copy; 2025 Ứng dụng Quản lý Sản phẩm. Tất cả quyền được bảo lưu.</p>
          </footer>
        </div>
      </ProductProvider>
    </Router>
  );
}

export default App;
