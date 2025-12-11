// /Users/user/Documents/self-training/tool_create_post/front-end/src/store/slices/authSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface PageInfo {
  id: string;
  name: string;
}

interface AuthState {
  pageInfo: PageInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  pageInfo: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Async thunk for checking authentication
export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/post/check-auth");
      const data = await res.json();

      if (data.authenticated) {
        return {
          pageInfo: { id: data.pageId, name: data.pageName },
          isAuthenticated: true,
        };
      } else {
        return rejectWithValue("Chưa đăng nhập");
      }
    } catch (error: any) {
      return rejectWithValue(error.message || "Lỗi khi kiểm tra đăng nhập");
    }
  }
);

// Async thunk for logout
export const logout = createAsyncThunk("auth/logout", async () => {
  // Gọi API logout để xóa các httpOnly cookies trên server
  await fetch("/api/post/logout", { method: "POST", credentials: "include" });
  // Clear any non-httpOnly cookies on client (nếu có)
  document.cookie =
    "fb_page_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie =
    "fb_user_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie =
    "fb_access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  return true;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setPageInfo: (state, action: PayloadAction<PageInfo>) => {
      state.pageInfo = action.payload;
      state.isAuthenticated = true;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetAuthState: (state) => {
      state.pageInfo = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Check auth
      .addCase(checkAuth.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pageInfo = action.payload.pageInfo;
        state.isAuthenticated = action.payload.isAuthenticated;
        state.error = null;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.pageInfo = null;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.pageInfo = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const { setPageInfo, clearError, resetAuthState } = authSlice.actions;
export default authSlice.reducer;
