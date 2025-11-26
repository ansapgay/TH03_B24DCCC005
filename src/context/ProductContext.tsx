import React, { createContext, useReducer, ReactNode } from 'react';
import { Product, ProductState, ProductAction } from '../types';

const CATEGORY_COLORS: Record<string, string> = {
  'Điện tử': '#3498db',
  'Quần áo': '#e74c3c',
  'Đồ ăn': '#f39c12',
  'Sách': '#9b59b6',
  'Khác': '#95a5a6'
};

const createPlaceholderImage = (productName: string, category: string, price?: number): string => {
  try {
    const bgColor = CATEGORY_COLORS[category] || '#95a5a6';
    const darkColor = adjustBrightness(bgColor, -20);
    
    const icons: Record<string, string> = {
      'Điện tử': '📱',
      'Quần áo': '👕',
      'Đồ ăn': '🍔',
      'Sách': '📚',
      'Khác': '📦'
    };

    const icon = icons[category] || '📦';
    const displayPrice = price ? `${(price / 1000000).toFixed(1)}M` : '';
    
    const svg = `
      <svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${darkColor};stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#grad)"/>
        <text x="150" y="100" font-size="60" text-anchor="middle" dominant-baseline="middle">${icon}</text>
        <text x="150" y="160" font-size="16" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle" font-family="Arial">
          ${productName.substring(0, 20)}
        </text>
        ${displayPrice ? `<text x="150" y="270" font-size="18" font-weight="bold" fill="#FFD700" text-anchor="middle" dominant-baseline="middle" font-family="Arial">${displayPrice} VND</text>` : ''}
      </svg>
    `;
    
    const dataUrl = 'data:image/svg+xml;base64,' + btoa(svg);
    return dataUrl;
  } catch (error) {
    console.error('Error creating placeholder image:', error);
    return '';
  }
};

const adjustBrightness = (color: string, percent: number): string => {
  const num = parseInt(color.replace('#', ''), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + percent));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + percent));
  const b = Math.max(0, Math.min(255, (num & 0x0000FF) + percent));
  return '#' + (0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1);
};


const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 1,
    ten: 'iPhone 15 Pro',
    danhMuc: 'Điện tử',
    gia: 25000000,
    soLuong: 10,
    moTa: 'Smartphone hàng đầu với chip A17 Pro mạnh mẽ',
    hinhAnh: '/images/products/iphone15.jpg'
  },
  {
    id: 2,
    ten: 'Áo Thun Nam',
    danhMuc: 'Quần áo',
    gia: 150000,
    soLuong: 50,
    moTa: 'Áo thun cotton 100% thoáng mát',
    hinhAnh: '/images/products/ao-thun.jpg'
  },
  {
    id: 3,
    ten: 'Laptop Dell XPS 13',
    danhMuc: 'Điện tử',
    gia: 30000000,
    soLuong: 8,
    moTa: 'Laptop siêu mỏng và nhẹ với hiệu suất cao',
    hinhAnh: '/images/products/laptop.jpg'
  },
  {
    id: 4,
    ten: 'Quần Jeans Nữ',
    danhMuc: 'Quần áo',
    gia: 350000,
    soLuong: 45,
    moTa: 'Quần jeans kiểu dáng hiện đại, bó sát',
    hinhAnh: '/images/products/jeans.jpg'
  },
  {
    id: 5,
    ten: 'Cà Phê Arabica',
    danhMuc: 'Đồ ăn',
    gia: 250000,
    soLuong: 100,
    moTa: 'Cà phê Arabica nguyên chất từ Đà Lạt',
    hinhAnh: '/images/products/coffee.jpg'
  },
  {
    id: 6,
    ten: 'Clean Code',
    danhMuc: 'Sách',
    gia: 180000,
    soLuong: 30,
    moTa: 'Sách hay về lập trình và viết code sạch',
    hinhAnh: '/images/products/clean-code.jpg'
  },
  {
    id: 7,
    ten: 'Tai nghe Sony WH-1000XM5',
    danhMuc: 'Điện tử',
    gia: 8000000,
    soLuong: 15,
    moTa: 'Tai nghe chống ồn hàng đầu thế giới',
    hinhAnh: '/images/products/headphone.jpg'
  },
  {
    id: 8,
    ten: 'Váy Maxi Nữ',
    danhMuc: 'Quần áo',
    gia: 450000,
    soLuong: 25,
    moTa: 'Váy maxi thoáng mát cho mùa hè',
    hinhAnh: '/images/products/vay-maxi.jpg'
  },
  {
    id: 9,
    ten: 'Bánh Mì Pháp',
    danhMuc: 'Đồ ăn',
    gia: 25000,
    soLuong: 200,
    moTa: 'Bánh mì truyền thống hảo hạng',
    hinhAnh: '/images/products/banh-mi.jpg'
  },
  {
    id: 10,
    ten: 'Design Patterns',
    danhMuc: 'Sách',
    gia: 250000,
    soLuong: 20,
    moTa: 'Sách kinh điển về mẫu thiết kế phần mềm',
    hinhAnh: '/images/products/design-patterns.jpg'
  },
  {
    id: 11,
    ten: 'Samsung Galaxy Watch 6',
    danhMuc: 'Điện tử',
    gia: 6000000,
    soLuong: 12,
    moTa: 'Đồng hồ thông minh với tính năng sức khỏe',
    hinhAnh: '/images/products/smartwatch.jpg'
  },
  {
    id: 12,
    ten: 'Giày Thể Thao Nike',
    danhMuc: 'Quần áo',
    gia: 2500000,
    soLuong: 40,
    moTa: 'Giày thể thao chính hãng Nike',
    hinhAnh: '/images/products/nike-shoes.jpg'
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

  // Initialize product images on component mount
  React.useEffect(() => {
    const productsWithImages = SAMPLE_PRODUCTS.map(product => ({
      ...product,
      hinhAnh: createPlaceholderImage(product.ten, product.danhMuc, product.gia)
    }));
    dispatch({ type: 'SET_PRODUCTS', payload: productsWithImages });
  }, []);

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
