# Redux Store Structure

Cấu trúc Redux store được tổ chức để quản lý state và API calls cho ứng dụng.

## Cấu trúc thư mục

```
store/
├── index.ts              # Store configuration
├── hooks.ts              # Typed Redux hooks
├── StoreProvider.tsx     # Redux Provider component
└── slices/
    ├── authSlice.ts      # Authentication state
    ├── postSlice.ts      # Post operations state
    ├── uploadSlice.ts    # Image upload state
    └── uiSlice.ts        # UI state (modals, toggles)
```

## Slices

### 1. Auth Slice (`authSlice.ts`)

Quản lý trạng thái xác thực và thông tin Facebook Page.

**State:**

- `pageInfo`: Thông tin Facebook Page (id, name)
- `isAuthenticated`: Trạng thái đăng nhập
- `isLoading`: Đang kiểm tra đăng nhập
- `error`: Lỗi xác thực

**Actions:**

- `checkAuth()`: Async thunk để kiểm tra đăng nhập
- `logout()`: Async thunk để đăng xuất
- `setPageInfo(pageInfo)`: Set thông tin page
- `clearError()`: Xóa lỗi

**Usage:**

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { checkAuth, logout } from "@/store/slices/authSlice";

const dispatch = useAppDispatch();
const { pageInfo, isAuthenticated } = useAppSelector((state) => state.auth);

// Check auth
dispatch(checkAuth());

// Logout
dispatch(logout());
```

### 2. Post Slice (`postSlice.ts`)

Quản lý các thao tác liên quan đến bài đăng: tạo, chỉnh sửa, đăng bài.

**State:**

- `topic`: Chủ đề bài đăng
- `requirement`: Yêu cầu bài đăng
- `aiContent`: Nội dung AI tạo ra
- `finalContent`: Nội dung cuối cùng để đăng
- `chatHistory`: Lịch sử chat với AI
- `publishedPosts`: Danh sách bài đã đăng
- `loadingGenerate`: Đang tạo nội dung
- `loadingEdit`: Đang chỉnh sửa
- `loadingPublish`: Đang đăng bài
- `loadingHistory`: Đang tải lịch sử
- `error`: Lỗi
- `successMessage`: Thông báo thành công

**Actions:**

- `generatePost({ topic, requirement })`: Tạo nội dung bằng AI
- `editPost({ editInstruction, chatHistory })`: Chỉnh sửa nội dung
- `publishPost({ content, pageId, photoId? })`: Đăng bài lên Facebook
- `fetchPublishedPosts()`: Lấy danh sách bài đã đăng
- `setTopic(topic)`: Set chủ đề
- `setRequirement(requirement)`: Set yêu cầu
- `setFinalContent(content)`: Set nội dung cuối cùng
- `resetPostState()`: Reset state về ban đầu

**Usage:**

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { generatePost, publishPost, setTopic } from "@/store/slices/postSlice";

const dispatch = useAppDispatch();
const { aiContent, loadingGenerate } = useAppSelector((state) => state.post);

// Generate post
dispatch(generatePost({ topic: "Chủ đề", requirement: "Yêu cầu" }));

// Publish post
dispatch(
  publishPost({
    content: "Nội dung",
    pageId: "page-id",
    photoId: "photo-id", // optional
  })
);
```

### 3. Upload Slice (`uploadSlice.ts`)

Quản lý upload và quản lý hình ảnh.

**State:**

- `uploadedImages`: Danh sách ảnh đã upload
- `uploading`: Đang upload
- `error`: Lỗi upload

**Actions:**

- `uploadImage(file)`: Upload ảnh (async thunk)
- `removeImage(imageId)`: Xóa ảnh khỏi danh sách
- `clearUploadedImages()`: Xóa tất cả ảnh
- `clearError()`: Xóa lỗi

**Usage:**

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { uploadImage, removeImage } from "@/store/slices/uploadSlice";

const dispatch = useAppDispatch();
const { uploadedImages, uploading } = useAppSelector((state) => state.upload);

// Upload image
const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    dispatch(uploadImage(file));
  }
};

// Remove image
dispatch(removeImage("image-id"));
```

### 4. UI Slice (`uiSlice.ts`)

Quản lý trạng thái UI: modals, toggles, messages.

**State:**

- `isModalOpen`: Modal đang mở
- `showAiSuggestion`: Hiển thị AI suggestion
- `showAiImageEditor`: Hiển thị AI image editor
- `aiImageUrl`: URL ảnh cho AI editor
- `loginSuccessMessage`: Thông báo đăng nhập thành công

**Actions:**

- `openModal()`: Mở modal
- `closeModal()`: Đóng modal
- `toggleAiSuggestion()`: Toggle AI suggestion
- `toggleAiImageEditor()`: Toggle AI image editor
- `setAiImageUrl(url)`: Set URL ảnh
- `setLoginSuccessMessage(message)`: Set thông báo đăng nhập

**Usage:**

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  openModal,
  closeModal,
  toggleAiSuggestion,
} from "@/store/slices/uiSlice";

const dispatch = useAppDispatch();
const { isModalOpen, showAiSuggestion } = useAppSelector((state) => state.ui);

// Open modal
dispatch(openModal());

// Toggle AI suggestion
dispatch(toggleAiSuggestion());
```

## Typed Hooks

Sử dụng typed hooks thay vì hooks mặc định của React Redux:

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";

// Thay vì:
// import { useDispatch, useSelector } from "react-redux";
```

## Ví dụ sử dụng trong component

```typescript
"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { checkAuth } from "@/store/slices/authSlice";
import { generatePost, setTopic } from "@/store/slices/postSlice";
import { uploadImage } from "@/store/slices/uploadSlice";
import { openModal } from "@/store/slices/uiSlice";

export default function MyComponent() {
  const dispatch = useAppDispatch();

  // Select state
  const { pageInfo, isAuthenticated } = useAppSelector((state) => state.auth);
  const { aiContent, loadingGenerate } = useAppSelector((state) => state.post);
  const { uploadedImages } = useAppSelector((state) => state.upload);
  const { isModalOpen } = useAppSelector((state) => state.ui);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  const handleGenerate = () => {
    dispatch(generatePost({
      topic: "Chủ đề",
      requirement: "Yêu cầu"
    }));
    dispatch(openModal());
  };

  return (
    // Your component JSX
  );
}
```

## Lưu ý

1. Tất cả API calls được xử lý thông qua async thunks trong các slices
2. State được quản lý tập trung, dễ dàng debug với Redux DevTools
3. TypeScript types được định nghĩa đầy đủ cho type safety
4. Sử dụng `useAppDispatch` và `useAppSelector` thay vì hooks mặc định để có type safety tốt hơn
