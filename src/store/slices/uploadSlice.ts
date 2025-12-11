// /Users/user/Documents/self-training/tool_create_post/front-end/src/store/slices/uploadSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface UploadedImage {
  id: string;
  photoId: string;
  preview: string;
}

interface UploadState {
  uploadedImages: UploadedImage[];
  uploading: boolean;
  error: string | null;
}

const initialState: UploadState = {
  uploadedImages: [],
  uploading: false,
  error: null,
};

// Async thunk for uploading image
export const uploadImage = createAsyncThunk(
  "upload/uploadImage",
  async (file: File, { rejectWithValue }) => {
    try {
      // Validate file
      if (!file.type.startsWith("image/")) {
        throw new Error("Chỉ chấp nhận file hình ảnh");
      }

      if (file.size > 10 * 1024 * 1024) {
        throw new Error("File quá lớn. Vui lòng chọn file nhỏ hơn 10MB");
      }

      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("/api/upload/image", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Lỗi khi upload ảnh");
      }

      // Create preview
      const reader = new FileReader();
      return new Promise<{ photoId: string; preview: string }>(
        (resolve, reject) => {
          reader.onload = (e) => {
            const preview = e.target?.result as string;
            resolve({
              photoId: data.photoId,
              preview: preview,
            });
          };
          reader.onerror = () => {
            reject(new Error("Lỗi khi đọc file"));
          };
          reader.readAsDataURL(file);
        }
      );
    } catch (error: any) {
      return rejectWithValue(error.message || "Đã xảy ra lỗi khi upload ảnh");
    }
  }
);

const uploadSlice = createSlice({
  name: "upload",
  initialState,
  reducers: {
    removeImage: (state, action: PayloadAction<string>) => {
      state.uploadedImages = state.uploadedImages.filter(
        (img) => img.id !== action.payload
      );
      state.error = null;
    },
    clearUploadedImages: (state) => {
      state.uploadedImages = [];
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadImage.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadImage.fulfilled, (state, action) => {
        state.uploading = false;
        const imageId = Date.now().toString();
        state.uploadedImages.push({
          id: imageId,
          photoId: action.payload.photoId,
          preview: action.payload.preview,
        });
        state.error = null;
      })
      .addCase(uploadImage.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload as string;
      });
  },
});

export const { removeImage, clearUploadedImages, clearError } =
  uploadSlice.actions;
export default uploadSlice.reducer;
