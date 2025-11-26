# 🚀 Hướng dẫn Cài đặt và Chạy Ứng dụng

## Yêu cầu Hệ thống

### Bắt buộc
- **Node.js** >= 16.x LTS
  - [Download Node.js](https://nodejs.org/)
  - Kiểm tra: `node --version`
  
- **npm** >= 8.x (đi kèm Node.js)
  - Kiểm tra: `npm --version`

### Tùy chọn
- **Git** để clone repository
  - [Download Git](https://git-scm.com/)
  - Kiểm tra: `git --version`

- **VS Code** hoặc code editor khác
  - [Download VS Code](https://code.visualstudio.com/)

## Cài đặt Dự án

### Bước 1: Clone hoặc Download Repository

**Cách 1: Sử dụng Git (Khuyến nghị)**
```bash
git clone https://github.com/[username]/TH03_[StudentID].git
cd TH03_[StudentID]
```

**Cách 2: Download ZIP**
1. Click nút "Code" → "Download ZIP"
2. Giải nén file ZIP
3. Mở Terminal/PowerShell tại thư mục project

### Bước 2: Cài đặt Dependencies

```bash
npm install --legacy-peer-deps
```

⏳ Quá trình sẽ mất từ 2-5 phút tùy tốc độ internet

**Lỗi thường gặp:**
```bash
# Nếu gặp lỗi peer dependencies
npm install --force

# Nếu gặp lỗi permission (macOS/Linux)
sudo npm install --legacy-peer-deps
```

### Bước 3: Xác nhận Cài đặt

```bash
npm run build
```

Nếu không có lỗi, project đã sẵn sàng chạy! ✅

## Chạy Ứng dụng

### Development Mode (Phát triển)

```bash
npm start
```

Ứng dụng sẽ tự động mở tại: **http://localhost:3000**

**Đặc điểm:**
- Auto-reload khi có thay đổi file
- Hot Module Replacement (HMR)
- Chi tiết error hiển thị trong browser/console
- Chậm hơn production mode

### Production Build (Phát hành)

```bash
npm run build
```

Tạo folder `build/` với ứng dụng tối ưu hóa

**Đặc điểm:**
- Code minified & optimized
- Kích thước file nhỏ nhất
- Hiệu suất cao nhất

## Mở Ứng dụng

### Tùy chọn 1: Sử dụng npm start (Khuyến nghị)

```bash
npm start
```
- Browser tự động mở ứng dụng
- Development server chạy background
- Auto-reload khi code thay đổi

### Tùy chọn 2: Mở thủ công

1. Chạy server:
```bash
npm start
```

2. Mở browser:
   - Địa chỉ: `http://localhost:3000`
   - hoặc `http://127.0.0.1:3000`

3. Nếu port 3000 bị dùng:
```bash
PORT=3001 npm start
```

## Sử dụng Ứng dụng

### Trang chủ
- URL: `http://localhost:3000/`
- Hiển thị danh sách sản phẩm
- Tìm kiếm, lọc, phân trang

### Chi tiết sản phẩm
- Click "Chi tiết" trên card sản phẩm
- Xem toàn bộ thông tin
- Chỉnh sửa hoặc xóa sản phẩm

### Thêm sản phẩm
- Click "+ Thêm sản phẩm" trên header
- Điền form
- Upload ảnh (tùy chọn)
- Click "Thêm sản phẩm"

### Chỉnh sửa sản phẩm
- Click "Chi tiết" → "Chỉnh sửa"
- Thay đổi thông tin
- Thay đổi ảnh (tùy chọn)
- Click "Cập nhật"

## Dừng Ứng dụng

Nhấn `Ctrl + C` trong Terminal

```
^C
```

## Các Lệnh Khác

| Lệnh | Mô tả |
|------|-------|
| `npm start` | Chạy dev server |
| `npm run build` | Build production |
| `npm test` | Chạy unit tests |
| `npm run eject` | Expose config (không thể hoàn tác) |

## Xử lý Sự cố

### Port 3000 đã bị sử dụng

**Cách 1: Sử dụng port khác**
```bash
PORT=3001 npm start
```

**Cách 2: Kill process (Windows)**
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Cách 3: Kill process (macOS/Linux)**
```bash
lsof -ti:3000 | xargs kill -9
```

### Dependencies Lỗi

**Xóa cache & cài đặt lại**
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Ứng dụng không mở trong browser

```bash
# Mở thủ công
# Windows
start http://localhost:3000

# macOS
open http://localhost:3000

# Linux
xdg-open http://localhost:3000
```

### Build Lỗi

```bash
# Clear npm cache
npm cache clean --force

# Xóa node_modules
rm -rf node_modules

# Cài đặt lại
npm install --legacy-peer-deps

# Build again
npm run build
```

### Memory Issues

Nếu gặp lỗi memory:
```bash
# Windows
set NODE_OPTIONS=--max_old_space_size=4096
npm start

# macOS/Linux
NODE_OPTIONS=--max_old_space_size=4096 npm start
```

## Cấu hình Nâng cao

### Environment Variables

Tạo file `.env` trong thư mục root:
```env
REACT_APP_DEBUG=false
REACT_APP_API_URL=http://localhost:3001
SKIP_PREFLIGHT_CHECK=true
```

### Thay đổi Port

```bash
PORT=4000 npm start
```

### Enable Verbose Output

```bash
npm start -- --verbose
```

## Development Tools

### React DevTools
- [Chrome Extension](https://chrome.google.com/webstore/detail/react-developer-tools)
- [Firefox Extension](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

### TypeScript Checking
```bash
# Check TypeScript errors
npx tsc --noEmit
```

### Code Quality
```bash
# Lint code (nếu cài ESLint)
npm run lint

# Format code (nếu cài Prettier)
npm run format
```

## Deployment

### Deploy lên Vercel (Khuyến nghị)
```bash
npm install -g vercel
vercel
```

### Deploy lên Netlify
1. Build: `npm run build`
2. Drag `build/` folder vào Netlify

### Deploy lên GitHub Pages
```bash
npm install --save-dev gh-pages
# Thêm vào package.json:
# "homepage": "https://username.github.io/repo-name"
# "deploy": "gh-pages -d build"
npm run build
npm run deploy
```

## Testing

### Chạy Unit Tests
```bash
npm test
```

### Tạo Coverage Report
```bash
npm test -- --coverage
```

## Performance Tips

1. **Giảm bundle size**
   ```bash
   npm run build -- --analyze
   ```

2. **Enable source maps**
   - Đã enabled trong development

3. **Optimize images**
   - Sử dụng format WebP
   - Nén ảnh trước upload

## Browser Compatibility

| Browser | Hỗ trợ |
|---------|--------|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 14+ | ✅ |
| Edge 90+ | ✅ |
| IE 11 | ❌ |

## Hỗ trợ & Liên hệ

Nếu gặp vấn đề:
1. Kiểm tra [DEVELOPMENT.md](./DEVELOPMENT.md)
2. Kiểm tra [IMAGES.md](./IMAGES.md)
3. Xem [README.md](./README.md)
4. Tìm kiếm issue trên GitHub
5. Tạo issue mới với chi tiết lỗi

## Tài liệu Tham khảo

- [React Documentation](https://react.dev)
- [Create React App Docs](https://create-react-app.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://nodejs.org/en/docs/guides/)

---

🎉 Ứng dụng sẵn sàng sử dụng! Vui lòng report lỗi hoặc gợi ý cải tiến.
