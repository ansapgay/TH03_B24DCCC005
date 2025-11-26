# 📸 Hướng dẫn Sử dụng Tính năng Hình ảnh Sản phẩm

## Tổng quan

Ứng dụng hỗ trợ **2 cách** để thêm hình ảnh cho sản phẩm:

### 1. Ảnh Tự động (Placeholder Images)
- **Tự động tạo** khi khởi tạo ứng dụng
- Sử dụng **Canvas API** để sinh ảnh động
- Màu sắc theo **danh mục sản phẩm**
- Không cần chuẩn bị file ảnh

### 2. Upload Ảnh Tùy chỉnh
- Upload ảnh từ máy tính
- Hỗ trợ định dạng: **JPG, PNG, GIF, etc.**
- Lưu dưới dạng **Base64** (data URL)
- Hiển thị preview trước khi lưu

## Hình ảnh Placeholder theo Danh mục

| Danh mục | Màu sắc | Mã Hex |
|----------|---------|--------|
| Điện tử | Xanh dương | #3498db |
| Quần áo | Đỏ | #e74c3c |
| Đồ ăn | Cam | #f39c12 |
| Sách | Tím | #9b59b6 |
| Khác | Xám | #95a5a6 |

## Cách sử dụng

### Thêm sản phẩm với ảnh placeholder

1. Click nút **"+ Thêm sản phẩm"** trên header
2. Điền thông tin sản phẩm (bắt buộc)
3. Phần "Hình ảnh sản phẩm" là **tùy chọn**
4. Click **"Thêm sản phẩm"** để lưu
5. Nếu không chọn ảnh, sẽ tự động sinh ảnh placeholder

### Thêm sản phẩm với ảnh tùy chỉnh

1. Click nút **"+ Thêm sản phẩm"** trên header
2. Điền thông tin sản phẩm
3. Bấm vào ô **"Hình ảnh sản phẩm"** để chọn file
4. Chọn ảnh từ máy tính
5. Xem **preview** ảnh dưới ô input
6. Click **"Thêm sản phẩm"** để lưu

### Chỉnh sửa ảnh sản phẩm

1. Truy cập trang **chi tiết sản phẩm**
2. Click **"Chỉnh sửa"**
3. Thay đổi ảnh bằng cách:
   - Click vào ô upload ảnh
   - Chọn ảnh mới từ máy tính
   - Xem preview
4. Click **"Cập nhật"** để lưu

## Cấu trúc File

```
src/
├── utils/
│   └── imageUtils.ts          # Utility cho ảnh
├── components/
│   ├── ProductCard.tsx        # Hiển thị ảnh trong card
│   └── ProductForm.tsx        # Upload ảnh trong form
├── pages/
│   └── ProductDetailPage.tsx  # Hiển thị ảnh chi tiết
└── public/
    └── images/
        └── products/          # Thư mục ảnh (tùy chọn)
```

## Mã Code Chính

### imageUtils.ts - Tạo Placeholder
```typescript
export const generatePlaceholderImage = (text: string, bgColor: string): string => {
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 300;
  
  const ctx = canvas.getContext('2d');
  // Draw background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw text
  ctx.fillStyle = 'white';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  
  return canvas.toDataURL('image/png');
};
```

### ProductForm.tsx - Upload Ảnh
```typescript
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
```

### ProductCard.tsx - Hiển thị Ảnh
```typescript
<img 
  src={product.hinhAnh} 
  alt={product.ten}
  className="product-img"
  onError={(e) => {
    // Fallback nếu ảnh không tải được
    e.currentTarget.style.display = 'none';
    e.currentTarget.parentElement!.classList.add('no-image');
  }}
/>
```

## Quy cách Ảnh

- **Kích thước**: 400x300 pixels (aspect ratio 4:3)
- **Định dạng**: PNG, JPG, GIF, WebP
- **Lưu trữ**: Base64 data URL (trong localStorage hoặc state)
- **Tối ưu**: Tự động nén khi lưu (tùy chọn)

## Xử lý Lỗi

### Ảnh không tải được
```typescript
// Component sẽ hiển thị placeholder fallback
// Lớp CSS "no-image" sẽ được thêm vào
// Ảnh placeholder theo danh mục sẽ hiển thị
```

### File quá lớn
- Giới hạn khuyến nghị: **5MB**
- Browser sẽ tự động cắt theo kích thước lớn nhất

### Định dạng không hợp lệ
- Chỉ hỗ trợ ảnh
- Input type="file" accept="image/*"
- Các định dạng khác sẽ bị từ chối

## Styling CSS

### Product Card Image
```css
.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-img {
  transform: scale(1.05);  /* Zoom on hover */
}
```

### Image Upload Input
```css
.file-input {
  padding: 0.75rem;
  border: 2px dashed #667eea;
  border-radius: 4px;
  background-color: #f8f9fa;
  cursor: pointer;
}

.file-input:hover {
  border-color: #764ba2;
  background-color: #ede7f6;
}
```

### Image Preview
```css
.image-preview {
  max-width: 300px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.preview-img {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
}
```

## Tính năng Nâng cao (Tùy chọn)

### 1. Lưu trữ ảnh trong localStorage
```typescript
// Lưu vào localStorage
localStorage.setItem('product_' + id, JSON.stringify(productWithImage));

// Lấy từ localStorage
const saved = localStorage.getItem('product_' + id);
```

### 2. Nén ảnh trước khi lưu
```typescript
const compressImage = (dataUrl: string, quality: number): string => {
  const img = new Image();
  img.src = dataUrl;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx?.drawImage(img, 0, 0);
  return canvas.toDataURL('image/jpeg', quality);
};
```

### 3. Tải ảnh từ URL
```typescript
const loadImageFromUrl = async (url: string): Promise<string> => {
  const response = await fetch(url);
  const blob = await response.blob();
  const reader = new FileReader();
  reader.readAsDataURL(blob);
  return new Promise((resolve) => {
    reader.onload = () => resolve(reader.result as string);
  });
};
```

## Khắc phục sự cố

### Ảnh hiển thị bị dãn/co
- Sử dụng `object-fit: cover` trong CSS
- Đảm bảo container có kích thước cố định

### Ảnh tải chậm
- Nén ảnh trước khi upload
- Sử dụng format WebP (nếu hỗ trợ)
- Implement lazy loading

### Placeholder không hiển thị
- Kiểm tra browser hỗ trợ Canvas API
- Fallback về màu nền với text
- Kiểm tra console cho lỗi

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Canvas API | ✅ | ✅ | ✅ | ✅ |
| FileReader API | ✅ | ✅ | ✅ | ✅ |
| Base64 Data URL | ✅ | ✅ | ✅ | ✅ |
| object-fit | ✅ | ✅ | ✅ | ✅ |

## Tài liệu Tham khảo

- [Canvas API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [File API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/File)
- [Image Optimization - Web.dev](https://web.dev/image-optimization/)
- [React Image Upload - React Docs](https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable)
