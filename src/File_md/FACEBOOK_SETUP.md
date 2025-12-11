# Hướng dẫn chi tiết lấy Facebook App Credentials

## ⚠️ QUAN TRỌNG: App Secret KHÔNG được expose ra client-side!

## Bước 1: Tạo Facebook App

1. Truy cập [Meta for Developers](https://developers.facebook.com/)
2. Đăng nhập bằng tài khoản Facebook của bạn
3. Click vào **"My Apps"** ở góc trên bên phải
4. Click **"Create App"**
5. Chọn loại app: **"Business"** hoặc **"Other"**
6. Điền thông tin:
   - **App Name**: Tên ứng dụng của bạn (ví dụ: "AI Autoposter")
   - **App Contact Email**: Email của bạn
7. Click **"Create App"**

## Bước 2: Thêm Facebook Login Product

1. Trong dashboard của app, tìm **"Add Products"** hoặc **"Products"**
2. Tìm **"Facebook Login"** và click **"Set Up"**
3. Chọn **"Web"** platform
4. Click **"Continue"**

## Bước 3: Cấu hình OAuth Redirect URI

1. Trong **Facebook Login > Settings**
2. Tìm phần **"Valid OAuth Redirect URIs"**
3. Thêm các URI sau:
   ```
   http://localhost:3000/api/auth
   https://yourdomain.com/api/auth  (nếu deploy)
   ```
4. Click **"Save Changes"**

## Bước 4: Lấy App ID và App Secret

1. Vào **Settings > Basic** trong dashboard
2. Tìm **"App ID"** - Copy giá trị này
3. Tìm **"App Secret"** - Click **"Show"** và copy giá trị này
   - ⚠️ **QUAN TRỌNG**: App Secret phải được giữ bí mật!

## Bước 5: Cấu hình Permissions (Quyền)

1. Vào **App Review > Permissions and Features**
2. Thêm các permissions sau:
   - `pages_manage_posts` - Quản lý bài đăng trên Page
   - `pages_read_engagement` - Đọc tương tác trên Page
3. Nếu app ở chế độ Development Mode:
   - Bạn có thể test với chính tài khoản của mình
   - Cần submit để review nếu muốn public

## Bước 6: Cấu hình App Roles (Nếu cần)

1. Vào **Roles > Roles**
2. Thêm tài khoản của bạn làm **Administrator** hoặc **Developer**

## Bước 7: Cấu hình trong .env.local

Tạo file `.env.local` trong thư mục gốc của project:

```env
# Facebook/Meta App Credentials
# App ID - có thể dùng NEXT_PUBLIC_ vì nó public
NEXT_PUBLIC_META_APP_ID=your_app_id_here

# App Secret - KHÔNG được dùng NEXT_PUBLIC_ vì nó là secret!
META_APP_SECRET=your_app_secret_here

# Redirect URI
NEXT_PUBLIC_FACEBOOK_REDIRECT_URI=http://localhost:3000/api/auth
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## ⚠️ Lưu ý quan trọng:

1. **App Secret** KHÔNG được đặt trong biến `NEXT_PUBLIC_*` vì nó sẽ bị expose ra client-side
2. **App ID** có thể dùng `NEXT_PUBLIC_*` vì nó là public
3. Đảm bảo Redirect URI trong Facebook App Settings khớp với URI trong code
4. Nếu deploy lên production, cần thêm domain mới vào Valid OAuth Redirect URIs

## Kiểm tra lỗi thường gặp:

### Lỗi 1: "Invalid OAuth redirect_uri"
- **Nguyên nhân**: Redirect URI không khớp với cấu hình trong Facebook App
- **Giải pháp**: Kiểm tra lại Redirect URI trong Facebook App Settings

### Lỗi 2: "Invalid App ID or App Secret"
- **Nguyên nhân**: App ID hoặc App Secret sai
- **Giải pháp**: Kiểm tra lại giá trị trong `.env.local`

### Lỗi 3: "Missing permissions"
- **Nguyên nhân**: Chưa cấp đủ quyền `pages_manage_posts` và `pages_read_engagement`
- **Giải pháp**: Thêm permissions trong App Review

### Lỗi 4: "No pages found"
- **Nguyên nhân**: Tài khoản Facebook chưa có Page hoặc chưa được cấp quyền quản lý Page
- **Giải pháp**: Tạo Page trên Facebook hoặc được thêm làm Admin của Page

