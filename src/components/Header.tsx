import React from 'react';
import '../styles/Header.css';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-title">
          <h1>📦 Quản lý Sản phẩm</h1>
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link">Trang chủ</Link>
          <Link to="/add" className="nav-link btn-add-product">
            + Thêm sản phẩm
          </Link>
        </nav>
      </div>
    </header>
  );
};
