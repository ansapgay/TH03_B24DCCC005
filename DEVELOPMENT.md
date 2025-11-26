# DEVELOPMENT.md - Hướng dẫn Phát triển

## Bắt đầu nhanh

```bash
# Cài đặt dependencies
npm install --legacy-peer-deps

# Chạy development server
npm start

# Build production
npm run build

# Chạy tests
npm test
```

## Cấu trúc thư mục chi tiết

```
project-root/
│
├── public/
│   └── index.html              # File HTML chính
│
├── src/
│   ├── components/             # Reusable components
│   │   ├── Header.tsx
│   │   ├── SearchBar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductForm.tsx
│   │   └── Pagination.tsx
│   │
│   ├── pages/                  # Page components
│   │   ├── HomePage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── AddProductPage.tsx
│   │   └── EditProductPage.tsx
│   │
│   ├── context/                # State management
│   │   └── ProductContext.tsx
│   │
│   ├── types/                  # TypeScript types
│   │   └── index.ts
│   │
│   ├── styles/                 # CSS files
│   │   ├── App.css
│   │   ├── Header.css
│   │   ├── SearchBar.css
│   │   ├── ProductCard.css
│   │   ├── Pagination.css
│   │   ├── ProductForm.css
│   │   ├── HomePage.css
│   │   ├── ProductDetail.css
│   │   ├── AddProductPage.css
│   │   └── EditProductPage.css
│   │
│   ├── App.tsx                 # Main app component
│   ├── index.tsx               # Entry point
│   └── react-app-env.d.ts      # TypeScript declarations
│
├── .gitignore                  # Git ignore rules
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── README.md                   # Project documentation
├── DEVELOPMENT.md              # This file
└── LICENSE                     # License file
```

## Các thành phần chính

### 1. ProductContext (State Management)

**Vị trí:** `src/context/ProductContext.tsx`

Quản lý trạng thái toàn cục của danh sách sản phẩm sử dụng Context API + useReducer.

```typescript
// Các action types
'ADD_PRODUCT' - Thêm sản phẩm mới
'UPDATE_PRODUCT' - Cập nhật sản phẩm
'DELETE_PRODUCT' - Xóa sản phẩm
'SET_PRODUCTS' - Thiết lập danh sách sản phẩm
```

### 2. Components

#### Header.tsx
- Hiển thị tiêu đề và navigation
- Links tới trang chủ và trang thêm sản phẩm

#### SearchBar.tsx
- Tìm kiếm theo tên (real-time)
- Lọc theo danh mục
- Lọc theo khoảng giá
- Nút đặt lại

#### ProductCard.tsx
- Hiển thị thông tin sản phẩm
- Actions: View detail, Edit, Delete
- Responsive design

#### ProductForm.tsx
- Form để thêm/chỉnh sửa sản phẩm
- Validation fields
- Error messages
- Support cho mode add/edit

#### Pagination.tsx
- Điều khiển phân trang
- Previous/Next buttons
- Page numbers
- Thông tin trang hiện tại

### 3. Pages

#### HomePage.tsx
- Danh sách sản phẩm với phân trang
- Tích hợp SearchBar, ProductCard, Pagination

#### ProductDetailPage.tsx
- Hiển thị chi tiết sản phẩm
- Actions: Edit, Delete

#### AddProductPage.tsx
- Form thêm sản phẩm
- Redirect tới trang chủ sau khi thêm

#### EditProductPage.tsx
- Form chỉnh sửa sản phẩm
- Redirect tới chi tiết sản phẩm sau khi update

## Luồng Dữ liệu

```
ProductContext (Global State)
    ↓
    ├─→ HomePage
    │    ├─→ SearchBar (get filters)
    │    ├─→ ProductCard (display products)
    │    └─→ Pagination (pagination logic)
    │
    ├─→ ProductDetailPage (read product)
    │
    ├─→ AddProductPage (create product)
    │    └─→ ProductForm
    │
    └─→ EditProductPage (update product)
         └─→ ProductForm
```

## Thêm tính năng mới

### Ví dụ: Thêm bộ lọc nâng cao

1. **Cập nhật types**
```typescript
// types/index.ts
export interface AdvancedFilters {
  inStock: boolean;
  rating: number;
}
```

2. **Tạo component mới**
```typescript
// components/AdvancedFilter.tsx
export const AdvancedFilter: React.FC<AdvancedFilterProps> = ({ ... }) => {
  // Implementation
};
```

3. **Integrate vào HomePage**
```typescript
// pages/HomePage.tsx
import { AdvancedFilter } from '../components/AdvancedFilter';
```

## Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
Có thể thêm Cypress:
```bash
npm install cypress --save-dev
npx cypress open
```

## Performance Tips

1. **Optimize re-renders**
   - Sử dụng React.memo cho components
   - useMemo cho expensive calculations
   - useCallback cho functions

2. **Code splitting**
   - Sử dụng React.lazy() cho pages
   - Dynamic imports cho components

3. **Bundle size**
   ```bash
   npm install --save-dev webpack-bundle-analyzer
   ```

## Debugging

### Redux DevTools
Có thể integrate Redux DevTools cho Context:
```bash
npm install @redux-devtools/extension
```

### React DevTools
```bash
# Chrome: https://chrome.google.com/webstore/detail/react-developer-tools
# Firefox: https://addons.mozilla.org/en-US/firefox/addon/react-devtools/
```

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop build folder to Netlify
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Update package.json:
# "homepage": "https://username.github.io/repo-name"
# "predeploy": "npm run build"
# "deploy": "gh-pages -d build"
npm run deploy
```

## Quy chuẩn Code

### Naming Convention
- **Components**: PascalCase (ProductCard.tsx)
- **Files**: kebab-case cho styles, PascalCase cho components
- **Variables/Functions**: camelCase
- **Types/Interfaces**: PascalCase

### File Organization
- 1 component chính = 1 file
- Styles cùng thư mục hoặc `styles/` folder
- Tests bên cạnh components

### Code Style
- Sử dụng Prettier (tùy chọn)
- ESLint config có sẵn từ create-react-app
- TypeScript strict mode bật

## Environment Variables

```bash
# .env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_DEBUG=false
```

Truy cập trong code:
```typescript
const apiUrl = process.env.REACT_APP_API_URL;
```

## Git Workflow

```bash
# Clone project
git clone <repo-url>

# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/new-feature

# Create Pull Request
```

### Commit Messages
- feat: Tính năng mới
- fix: Bug fix
- docs: Documentation
- style: Code style
- refactor: Code refactoring
- test: Tests
- chore: Dependencies, build

## Troubleshooting

### Issue: "Cannot find module X"
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Issue: Port 3000 in use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Issue: Build fails
```bash
npm audit fix --force
npm run build
```

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [React Router Documentation](https://reactrouter.com)
- [Create React App Documentation](https://create-react-app.dev)

## Liên hệ

Nếu gặp vấn đề, vui lòng tạo issue trên GitHub hoặc liên hệ với maintainers.
