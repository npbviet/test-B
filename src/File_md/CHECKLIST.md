# Checklist kiểm tra cấu hình Facebook OAuth

## ✅ Kiểm tra file .env.local

Đảm bảo file `.env.local` có các biến sau:

```env
# ✅ App ID - có thể dùng NEXT_PUBLIC_
NEXT_PUBLIC_META_APP_ID=your_app_id_here

# ✅ App Secret - KHÔNG được dùng NEXT_PUBLIC_!
META_APP_SECRET=your_app_secret_here

# ✅ Redirect URI
NEXT_PUBLIC_FACEBOOK_REDIRECT_URI=http://localhost:3000/api/auth
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## ✅ Kiểm tra Facebook App Settings

1. **App ID và App Secret đúng chưa?**
   - Vào [Meta for Developers](https://developers.facebook.com/)
   - Chọn app của bạn
   - Vào Settings > Basic
   - So sánh App ID và App Secret với file `.env.local`

2. **OAuth Redirect URI đã cấu hình chưa?**
   - Vào Facebook Login > Settings
   - Kiểm tra "Valid OAuth Redirect URIs" có chứa:
     - `http://localhost:3000/api/auth`
   - Nếu không có, thêm vào và Save

3. **Permissions đã thêm chưa?**
   - Vào App Review > Permissions and Features
   - Kiểm tra có 2 permissions:
     - `pages_manage_posts`
     - `pages_read_engagement`
   - Nếu chưa có, thêm vào

4. **App đang ở chế độ nào?**
   - Development Mode: Chỉ test được với tài khoản của bạn
   - Live Mode: Cần submit để review

## ✅ Kiểm tra code

1. **Restart server sau khi sửa .env.local**
   ```bash
   # Dừng server (Ctrl+C)
   # Chạy lại
   pnpm dev
   ```

2. **Kiểm tra console log**
   - Mở terminal chạy `pnpm dev`
   - Xem có lỗi gì không khi click "Đăng nhập với Facebook"

3. **Kiểm tra Network tab**
   - Mở DevTools (F12)
   - Vào tab Network
   - Click "Đăng nhập với Facebook"
   - Xem request đến `/api/auth` có lỗi gì không

## ✅ Các lỗi thường gặp và cách sửa

### ❌ Lỗi: "Missing NEXT_PUBLIC_META_APP_ID"
- **Nguyên nhân**: Chưa set biến môi trường
- **Giải pháp**: Kiểm tra file `.env.local` có đúng tên biến không

### ❌ Lỗi: "Missing META_APP_SECRET"
- **Nguyên nhân**: Chưa set App Secret hoặc đặt sai tên biến
- **Giải pháp**: 
  - Đảm bảo dùng `META_APP_SECRET` (KHÔNG có NEXT_PUBLIC_)
  - Restart server sau khi sửa

### ❌ Lỗi: "Invalid OAuth redirect_uri"
- **Nguyên nhân**: Redirect URI không khớp
- **Giải pháp**: 
  - Kiểm tra Redirect URI trong Facebook App Settings
  - Phải khớp chính xác: `http://localhost:3000/api/auth`

### ❌ Lỗi: "Invalid App ID or App Secret"
- **Nguyên nhân**: App ID hoặc App Secret sai
- **Giải pháp**: 
  - Copy lại App ID và App Secret từ Facebook App Settings
  - Đảm bảo không có khoảng trắng thừa

### ❌ Lỗi: "No pages found"
- **Nguyên nhân**: Tài khoản chưa có Page hoặc chưa được cấp quyền
- **Giải pháp**: 
  - Tạo Page trên Facebook
  - Hoặc được thêm làm Admin của Page

## 🔍 Debug steps

1. **Kiểm tra biến môi trường có load không:**
   ```bash
   # Trong terminal chạy server, thêm log tạm thời
   # Hoặc check trong code
   ```

2. **Test OAuth URL trực tiếp:**
   - Mở URL: `https://www.facebook.com/v20.0/dialog/oauth?client_id=YOUR_APP_ID&redirect_uri=http://localhost:3000/api/auth&scope=pages_manage_posts,pages_read_engagement&response_type=code`
   - Thay `YOUR_APP_ID` bằng App ID thực tế
   - Xem có redirect về đúng không

3. **Kiểm tra server logs:**
   - Xem terminal chạy `pnpm dev`
   - Tìm các dòng log bắt đầu bằng "=== Facebook OAuth Error ==="
   - Đọc chi tiết lỗi để biết nguyên nhân

