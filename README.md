# 📦 Ứng dụng Quản lý Danh sách Sản phẩm

## Mô tả

Ứng dụng web được xây dựng bằng **React + TypeScript** với đầy đủ các tính năng CRUD (Create, Read, Update, Delete), tìm kiếm, lọc theo danh mục và khoảng giá, cũng như phân trang.

## Tính năng chính

### 1. **Quản lý Sản phẩm (CRUD)**
- ✅ **Create**: Thêm sản phẩm mới qua form với validation
- ✅ **Read**: Hiển thị danh sách và chi tiết sản phẩm
- ✅ **Update**: Chỉnh sửa thông tin sản phẩm
- ✅ **Delete**: Xóa sản phẩm với xác nhận

### 2. **Tìm kiếm và Lọc**
- 🔍 Tìm kiếm theo tên sản phẩm (real-time search)
- 📂 Lọc theo danh mục (Điện tử, Quần áo, Đồ ăn, Sách, Khác)
- 💰 Lọc theo khoảng giá (min-max)
- 🔄 Đặt lại bộ lọc

### 3. **Phân trang**
- 📄 Hiển thị 6 sản phẩm mỗi trang
- ◀ ▶ Nút Previous/Next và số trang
- 📊 Hiển thị tổng số sản phẩm và trang hiện tại

### 4. **State Management**
- 📦 Sử dụng `useContext` + `useReducer`
- 🔗 Quản lý state toàn cục cho danh sách sản phẩm
- 💾 Actions: ADD_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT, SET_PRODUCTS

### 5. **Validation Form**
- ✔️ Tên sản phẩm: Bắt buộc, tối thiểu 3 ký tự
- ✔️ Giá: Bắt buộc, phải là số dương
- ✔️ Số lượng: Bắt buộc, phải là số nguyên dương
- ✔️ Danh mục: Bắt buộc chọn
- 💬 Hiển thị thông báo lỗi rõ ràng

### 6. **Hình ảnh Sản phẩm** 🎨
- 🖼️ Tự động tạo ảnh placeholder theo danh mục
- 📤 Hỗ trợ upload ảnh tùy chỉnh từ máy tính
- 👁️ Preview ảnh trước khi lưu
- 💾 Lưu trữ ảnh dưới dạng Base64 data URL
- 📱 Responsive image display (zoom on hover)

## Cấu trúc Dự án

```
src/
├── components/          # Các component tái sử dụng
│   ├── Header.tsx
│   ├── SearchBar.tsx
│   ├── ProductCard.tsx
│   ├── ProductForm.tsx
│   └── Pagination.tsx
├── pages/              # Các trang chính
│   ├── HomePage.tsx
│   ├── ProductDetailPage.tsx
│   ├── AddProductPage.tsx
│   └── EditProductPage.tsx
├── context/            # State Management
│   └── ProductContext.tsx
├── types/              # TypeScript Types
│   └── index.ts
├── utils/              # Utility Functions
│   └── imageUtils.ts   # Image & placeholder utilities
├── styles/             # CSS Styles
│   ├── App.css
│   ├── Header.css
│   ├── SearchBar.css
│   ├── ProductCard.css
│   ├── Pagination.css
│   ├── ProductForm.css
│   ├── HomePage.css
│   ├── ProductDetail.css
│   ├── AddProductPage.css
│   └── EditProductPage.css
├── App.tsx
└── index.tsx
```

## Routing

| Đường dẫn | Mô tả |
|----------|--------|
| `/` | Trang chủ - Danh sách sản phẩm |
| `/products/:id` | Chi tiết sản phẩm |
| `/add` | Thêm sản phẩm mới |
| `/edit/:id` | Chỉnh sửa sản phẩm |

## Thông tin Sản phẩm

Mỗi sản phẩm chứa:
- **ID**: Tự động tạo (không trùng lặp)
- **Tên sản phẩm**: Chuỗi ký tự
- **Danh mục**: Một trong (Điện tử, Quần áo, Đồ ăn, Sách, Khác)
- **Giá**: Số dương (VNĐ)
- **Số lượng**: Số nguyên dương
- **Mô tả**: Chuỗi ký tự

## Dữ liệu Mẫu

Ứng dụng được khởi tạo với 12 sản phẩm mẫu từ các danh mục khác nhau:

```typescript
// Ví dụ:
{ id: 1, ten: 'iPhone 15 Pro', danhMuc: 'Điện tử', gia: 25000000, soLuong: 10, moTa: '...' }
{ id: 2, ten: 'Áo Thun Nam', danhMuc: 'Quần áo', gia: 150000, soLuong: 50, moTa: '...' }
```

## Cài đặt

### Yêu cầu
- Node.js >= 16.x
- npm >= 8.x

### Bước cài đặt

1. **Clone repository**
   ```bash
   git clone https://github.com/[username]/TH03_[StudentID].git
   cd TH03_[StudentID]
   ```

2. **Cài đặt dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Chạy ứng dụng**
   ```bash
   npm start
   ```

4. **Build production**
   ```bash
   npm build
   ```

## Công nghệ sử dụng

- **React 19.2.0** - UI Library
- **TypeScript 5.9** - Type-safe JavaScript
- **React Router 7.9** - Client-side routing
- **React Scripts** - Build tools

## Tính năng nâng cao

### State Management với Context API
```typescript
// ProductContext.tsx
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Actions
type ProductAction = 
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number }
  | { type: 'SET_PRODUCTS'; payload: Product[] };
```

### Form Validation
- Real-time validation feedback
- Error messages rõ ràng
- Field-level validation
- Touch tracking

### Responsive Design
- Mobile-first approach
- Tương thích với máy tính để bàn, tablet, mobile
- Grid layout tự động

### Image Support
- Canvas-based placeholder image generation
- Tự động tạo ảnh theo danh mục sản phẩm
- Hỗ trợ upload ảnh tùy chỉnh (PNG, JPG, GIF, etc.)
- Preview ảnh trong form trước khi lưu
- Xử lý lỗi tải ảnh tự động

## Hướng dẫn sử dụng tính năng hình ảnh

Xem chi tiết tại [`IMAGES.md`](./IMAGES.md)

### Tóm tắt nhanh
- **Placeholder tự động**: Mỗi sản phẩm có ảnh placeholder theo danh mục
- **Upload ảnh**: Click vào ô upload trong form thêm/chỉnh sửa sản phẩm
- **Preview**: Xem trước ảnh trước khi lưu
- **Hỗ trợ định dạng**: JPG, PNG, GIF, WebP, etc.

## Hướng dẫn sử dụng

### Tìm kiếm sản phẩm
1. Nhập tên sản phẩm vào ô tìm kiếm
2. Kết quả sẽ cập nhật real-time

### Lọc sản phẩm
1. Chọn danh mục từ dropdown
2. Nhập giá tối thiểu và tối đa
3. Click "Đặt lại" để xóa bộ lọc

### Thêm sản phẩm với ảnh
1. Click nút "+ Thêm sản phẩm" trên header
2. Điền các thông tin bắt buộc
3. **(Tùy chọn)** Chọn ảnh từ máy tính
4. Xem preview ảnh (nếu chọn)
5. Click "Thêm sản phẩm" để lưu

### Chỉnh sửa sản phẩm
1. Click "Chi tiết" trên sản phẩm
2. Click nút "Chỉnh sửa"
3. Cập nhật thông tin
4. Click "Cập nhật"

### Xóa sản phẩm
1. Click nút "Xóa" trên card sản phẩm
2. Xác nhận trong dialog
3. Sản phẩm sẽ bị xóa

## API Endpoints (Nếu có Backend)

```
GET /api/products              # Lấy danh sách sản phẩm
GET /api/products/:id          # Lấy chi tiết sản phẩm
POST /api/products             # Thêm sản phẩm
PUT /api/products/:id          # Cập nhật sản phẩm
DELETE /api/products/:id       # Xóa sản phẩm
```

## Troubleshooting

### Lỗi: "Cannot find module"
```bash
npm install --legacy-peer-deps
```

### Port 3000 đã bị sử dụng
```bash
npm start -- --port 3001
```

### Clear cache
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## Cách đóng góp

1. Fork repository
2. Tạo branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -am 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Tạo Pull Request

## License

MIT

## Tác giả

Sinh viên: [Tên sinh viên]
Mã sinh viên: [Mã sinh viên]
Lớp: [Tên lớp]
Trường: [Tên trường]

## Ghi chú

- Ứng dụng sử dụng localStorage để lưu dữ liệu (tùy chọn)
- Dữ liệu được reset khi refresh page (nếu không sử dụng localStorage)
- Tất cả ID được tự động tạo và không trùng lặp
- Form validation chạy real-time

## Liên hệ

Nếu có câu hỏi hoặc gợi ý, vui lòng liên hệ:
- Email: [email]
- GitHub: [github-profile]

---

**Cập nhật lần cuối:** November 26, 2025
