# Facebook AI Autoposter

Ứng dụng Next.js để tạo và đăng bài lên Facebook tự động bằng AI (Google Gemini).

## Tính năng

- ✅ Đăng nhập Facebook OAuth
- ✅ Lưu trữ token Facebook trong Firestore
- ✅ Tạo nội dung bài đăng tự động bằng AI (Gemini)
- ✅ Đăng bài trực tiếp lên Facebook Page
- ✅ UI/UX hiện đại và thân thiện

## Cài đặt

### 1. Cài đặt dependencies

```bash
pnpm install
# hoặc
npm install
# hoặc
yarn install
```

### 2. Cấu hình biến môi trường

Tạo file `.env.local` với các biến sau:

```env
# Facebook/Meta App Credentials
META_APP_ID=your_meta_app_id
META_APP_SECRET=your_meta_app_secret
NEXT_PUBLIC_META_APP_ID=your_meta_app_id
NEXT_PUBLIC_FACEBOOK_REDIRECT_URI=http://localhost:3000/api/auth
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_service_account_email@your-project.iam.gserviceaccount.com

# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Cấu hình Facebook App

1. Tạo Facebook App tại [Meta for Developers](https://developers.facebook.com/)
2. Thêm Facebook Login product
3. Cấu hình OAuth Redirect URI: `http://localhost:3000/api/auth`
4. Thêm quyền: `pages_manage_posts`, `pages_read_engagement`
5. Lấy App ID và App Secret

### 4. Cấu hình Firebase

1. Tạo Firebase project
2. Tạo Service Account và tải file JSON
3. Lấy các thông tin: `project_id`, `private_key`, `client_email`
4. Tạo Firestore database

### 5. Cấu hình Google Gemini API

1. Truy cập [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Tạo API key mới
3. Thêm vào `.env.local`

## Chạy ứng dụng

```bash
pnpm dev
# hoặc
npm run dev
# hoặc
yarn dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

## Cấu trúc dự án

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── route.ts          # Xử lý OAuth callback
│   │   └── post/
│   │       ├── check-auth/
│   │       │   └── route.ts     # Kiểm tra authentication
│   │       └── create/
│   │           └── route.ts     # Tạo và đăng bài
│   ├── create-post/
│   │   └── page.tsx             # Trang tạo bài đăng
│   ├── login/
│   │   └── page.tsx             # Trang đăng nhập
│   └── page.tsx                 # Trang chủ
└── utils/
    ├── auth.ts                  # Utilities cho authentication
    └── firebase.ts              # Firebase Admin SDK config
```

## Sử dụng

1. Truy cập trang chủ và click "Đăng nhập Facebook"
2. Cấp quyền cho ứng dụng
3. Chuyển đến trang "Tạo bài đăng"
4. Nhập chủ đề và click "Tạo và Đăng ngay!"
5. AI sẽ tạo nội dung và đăng lên Facebook Page của bạn

## Lưu ý

- Token được lưu trong Firestore và cookie (30 ngày)
- Ứng dụng sẽ lấy Page đầu tiên từ danh sách Pages của bạn
- Cần có quyền quản lý Page trên Facebook

## Công nghệ sử dụng

- Next.js 14
- React 18
- Firebase Admin SDK
- Google Gemini AI
- Facebook Graph API
- TypeScript
