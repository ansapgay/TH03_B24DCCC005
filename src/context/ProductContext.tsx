import React, { createContext, useReducer, ReactNode } from 'react';
import { Product, ProductState, ProductAction } from '../types';

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 1,
    ten: 'iPhone 15 Pro',
    danhMuc: 'Điện tử',
    gia: 25000000,
    soLuong: 10,
    moTa: 'Smartphone hàng đầu với chip A17 Pro mạnh mẽ'
  },
  {
    id: 2,
    ten: 'Áo Thun Nam',
    danhMuc: 'Quần áo',
    gia: 150000,
    soLuong: 50,
    moTa: 'Áo thun cotton 100% thoáng mát'
  },
  {
    id: 3,
    ten: 'Laptop Dell XPS 13',
    danhMuc: 'Điện tử',
    gia: 30000000,
    soLuong: 8,
    moTa: 'Laptop siêu mỏng và nhẹ với hiệu suất cao'
  },
  {
    id: 4,
    ten: 'Quần Jeans Nữ',
    danhMuc: 'Quần áo',
    gia: 350000,
    soLuong: 45,
    moTa: 'Quần jeans kiểu dáng hiện đại, bó sát'
  },
  {
    id: 5,
    ten: 'Cà Phê Arabica',
    danhMuc: 'Đồ ăn',
    gia: 250000,
    soLuong: 100,
    moTa: 'Cà phê Arabica nguyên chất từ Đà Lạt'
  },
  {
    id: 6,
    ten: 'Clean Code',
    danhMuc: 'Sách',
    gia: 180000,
    soLuong: 30,
    moTa: 'Sách hay về lập trình và viết code sạch'
  },
  {
    id: 7,
    ten: 'Tai nghe Sony WH-1000XM5',
    danhMuc: 'Điện tử',
    gia: 8000000,
    soLuong: 15,
    moTa: 'Tai nghe chống ồn hàng đầu thế giới'
  },
  {
    id: 8,
    ten: 'Váy Maxi Nữ',
    danhMuc: 'Quần áo',
    gia: 450000,
    soLuong: 25,
    moTa: 'Váy maxi thoáng mát cho mùa hè'
  },
  {
    id: 9,
    ten: 'Bánh Mì Pháp',
    danhMuc: 'Đồ ăn',
    gia: 25000,
    soLuong: 200,
    moTa: 'Bánh mì truyền thống hảo hạng'
  },
  {
    id: 10,
    ten: 'Design Patterns',
    danhMuc: 'Sách',
    gia: 250000,
    soLuong: 20,
    moTa: 'Sách kinh điển về mẫu thiết kế phần mềm'
  },
  {
    id: 11,
    ten: 'Samsung Galaxy Watch 6',
    danhMuc: 'Điện tử',
    gia: 6000000,
    soLuong: 12,
    moTa: 'Đồng hồ thông minh với tính năng sức khỏe'
  },
  {
    id: 12,
    ten: 'Giày Thể Thao Nike',
    danhMuc: 'Quần áo',
    gia: 2500000,
    soLuong: 40,
    moTa: 'Giày thể thao chính hãng Nike'
  }
];

interface ProductContextType {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
}

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      const newId = Math.max(...state.products.map(p => p.id), 0) + 1;
      return {
        products: [...state.products, { ...action.payload, id: newId }]
      };
    }
    case 'UPDATE_PRODUCT': {
      return {
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        )
      };
    }
    case 'DELETE_PRODUCT': {
      return {
        products: state.products.filter(p => p.id !== action.payload)
      };
    }
    case 'SET_PRODUCTS': {
      return {
        products: action.payload
      };
    }
    default:
      return state;
  }
};

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, {
    products: SAMPLE_PRODUCTS
  });

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = React.useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};
