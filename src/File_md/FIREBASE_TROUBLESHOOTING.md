# Khắc phục lỗi Firebase/Firestore

## 🔍 Vấn đề: Lỗi không xác định sau khi đăng nhập Facebook

### Nguyên nhân có thể:

1. **Firebase chưa được cấu hình** - Thiếu biến môi trường
2. **Firestore chưa được tạo** - Database chưa được khởi tạo
3. **Service Account chưa đúng** - Credentials sai hoặc thiếu quyền
4. **Firestore path sai** - Cấu trúc collection không đúng

## ✅ Giải pháp đã áp dụng

Code đã được cải thiện để:
- ✅ **Không throw error** khi Firebase chưa cấu hình
- ✅ **Tiếp tục hoạt động** với cookies ngay cả khi Firestore lỗi
- ✅ **Log chi tiết** để dễ debug
- ✅ **Graceful degradation** - App vẫn hoạt động, chỉ mất tính năng lưu lâu dài

## 🔧 Cách kiểm tra và sửa

### Bước 1: Kiểm tra biến môi trường

Đảm bảo file `.env.local` có đầy đủ:

```env
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour key here\n-----END PRIVATE KEY-----\n"
```

### Bước 2: Kiểm tra Firebase Console

1. Truy cập [Firebase Console](https://console.firebase.google.com/)
2. Chọn project của bạn
3. Vào **Firestore Database**
4. Đảm bảo database đã được tạo
5. Kiểm tra **Rules** cho phép read/write (tạm thời có thể set cho development)

### Bước 3: Kiểm tra Service Account

1. Vào [Google Cloud Console](https://console.cloud.google.com/)
2. Chọn project của bạn
3. Vào **IAM & Admin > Service Accounts**
4. Tìm service account email (giống `FIREBASE_CLIENT_EMAIL`)
5. Đảm bảo có quyền **Firebase Admin SDK Administrator Service Agent**

### Bước 4: Kiểm tra Private Key format

Private key trong `.env.local` phải có format đúng:

```env
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...\n-----END PRIVATE KEY-----\n"
```

**Lưu ý quan trọng:**
- Phải có dấu ngoặc kép `"`
- Phải có `\n` giữa các dòng
- Hoặc có thể dùng format nhiều dòng (nếu editor hỗ trợ)

### Bước 5: Test Firestore connection

Thêm code test tạm thời trong `src/utils/auth.ts`:

```typescript
// Test connection
try {
  const testDoc = await adminDb.collection("test").doc("test").get();
  console.log("✅ Firestore connection OK");
} catch (error) {
  console.error("❌ Firestore connection failed:", error);
}
```

## 📊 Cấu trúc Firestore

Token được lưu tại path:

```
artifacts/
  └── {FIREBASE_PROJECT_ID}/
      └── public/
          └── data/
              └── tokens/
                  └── {pageId}/
                      ├── userId: string
                      ├── pageId: string
                      ├── pageAccessToken: string
                      ├── pageName: string
                      └── updatedAt: Timestamp
```

## 🚨 Lỗi thường gặp

### Lỗi 1: "Missing FIREBASE_PROJECT_ID"
- **Nguyên nhân**: Chưa set biến môi trường
- **Giải pháp**: Thêm vào `.env.local` và restart server

### Lỗi 2: "Invalid private key"
- **Nguyên nhân**: Private key format sai
- **Giải pháp**: Kiểm tra lại format, đảm bảo có `\n` giữa các dòng

### Lỗi 3: "Permission denied"
- **Nguyên nhân**: Service account không có quyền
- **Giải pháp**: Cấp quyền trong Google Cloud Console

### Lỗi 4: "Collection not found"
- **Nguyên nhân**: Firestore chưa được tạo hoặc path sai
- **Giải pháp**: Tạo Firestore database và kiểm tra path

## 💡 Workaround tạm thời

Nếu không muốn cấu hình Firestore ngay:

1. **App vẫn hoạt động** với cookies (30 ngày)
2. **Chỉ mất tính năng** lưu lâu dài
3. **Có thể cấu hình sau** khi cần

## 🔍 Debug

Xem console log khi đăng nhập:

```
💾 Đang lưu token vào Firestore...
   - Project ID: your_project_id
   - Page ID: page_123
   - Page Name: My Page
✅ Đã lưu token vào Firestore thành công!
```

Nếu thấy:
- `⚠️ Firebase credentials chưa được cấu hình` → Thiếu biến môi trường
- `❌ Lỗi khi lưu vào Firestore` → Xem chi tiết lỗi trong log

