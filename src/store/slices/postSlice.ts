// /Users/user/Documents/self-training/tool_create_post/front-end/src/store/slices/postSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export type GeminiChatHistory = Array<{
  role: "user" | "model";
  parts: Array<{ text: string }>;
}>;

export interface PublishedPost {
  id: string;
  content: string;
  fbPostId: string;
  fbPostUrl: string;
  createdAt: string;
  pageName: string;
}

interface PostState {
  topic: string;
  requirement: string;
  aiContent: string;
  imageContent: string;
  finalContent: string;
  finalImage: string | null;
  generatedImages: string[];
  chatHistory: GeminiChatHistory;
  publishedPosts: PublishedPost[];
  result: any | null;
  loadingGenerate: boolean;
  loadingEdit: boolean;
  loadingPublish: boolean;
  loadingImage: boolean;
  loadingHistory: boolean;
  error: string | null;
  successMessage: string | null;
  loginSuccessMessage: string | null;
}

const initialState: PostState = {
  topic: "",
  requirement: "",
  aiContent: "",
  imageContent: "",
  finalContent: "",
  finalImage: null,
  generatedImages: [],
  chatHistory: [],
  publishedPosts: [],
  result: null,
  loadingGenerate: false,
  loadingEdit: false,
  loadingPublish: false,
  loadingImage: false,
  loadingHistory: false,
  error: null,
  successMessage: null,
  loginSuccessMessage: null,
};

// Async thunk for generating AI content
export const generatePost = createAsyncThunk(
  "post/generatePost",
  async (
    { topic, requirement }: { topic: string; requirement: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch("/api/post/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, requirement }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error);
      }

      return {
        aiContent: data.aiContent,
        chatHistory: data.chatHistory || [],
      };
    } catch (error: any) {
      return rejectWithValue(error.message || "Lỗi khi tạo nội dung");
    }
  }
);

// Async thunk for editing post
export const editPost = createAsyncThunk(
  "post/editPost",
  async (
    {
      editInstruction,
      chatHistory,
    }: { editInstruction: string; chatHistory: GeminiChatHistory },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch("/api/post/edit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          editInstruction,
          chatHistory,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error);
      }

      return {
        newContent: data.newContent,
        chatHistory: data.chatHistory,
      };
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Đã xảy ra lỗi khi chỉnh sửa nội dung."
      );
    }
  }
);

// Async thunk for publishing post
export const publishPost = createAsyncThunk(
  "post/publishPost",
  async (
    {
      content,
      pageId,
      pageName,
      photoId,
    }: {
      content: string;
      pageId: string;
      pageName?: string;
      photoId?: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";
      const res = await fetch(`${backendUrl}/api/post/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          content,
          pageId,
          photoId,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error);
      }

      return {
        ...data,
        postContent: content,
        pageName,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || "Lỗi khi đăng bài");
    }
  }
);

// Async thunk for fetching published posts
export const fetchPublishedPosts = createAsyncThunk(
  "post/fetchPublishedPosts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/post/published");
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error);
      }
      return data.posts || [];
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Không tải được lịch sử bài đăng"
      );
    }
  }
);

// Async thunk for generating AI images from final content
export const generateImagesFromContent = createAsyncThunk(
  "post/generateImagesFromContent",
  async ({ prompt }: { prompt: string }, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/post/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Không tạo được ảnh");
      }

      return data.images as string[];
    } catch (error: any) {
      return rejectWithValue(error.message || "Lỗi khi tạo ảnh");
    }
  }
);

const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    setTopic: (state, action: PayloadAction<string>) => {
      state.topic = action.payload;
      state.error = null;
    },
    setRequirement: (state, action: PayloadAction<string>) => {
      state.requirement = action.payload;
      state.error = null;
    },
    setImageContent: (state, action: PayloadAction<string>) => {
      state.imageContent = action.payload;
    },
    setFinalContent: (state, action: PayloadAction<string>) => {
      state.finalContent = action.payload;
    },
    setFinalImage: (state, action: PayloadAction<string | null>) => {
      state.finalImage = action.payload;
    },
    setChatHistory: (state, action: PayloadAction<GeminiChatHistory>) => {
      state.chatHistory = action.payload;
    },
    setLoginSuccessMessage: (state, action: PayloadAction<string | null>) => {
      state.loginSuccessMessage = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    resetPostState: () => {
      return { ...initialState };
    },
  },
  extraReducers: (builder) => {
    builder
      // Generate post
      .addCase(generatePost.pending, (state) => {
        state.loadingGenerate = true;
        state.error = null;
        state.result = null;
      })
      .addCase(generatePost.fulfilled, (state, action) => {
        state.loadingGenerate = false;
        state.aiContent = action.payload.aiContent;
        state.chatHistory = action.payload.chatHistory;
        state.error = null;
      })
      .addCase(generatePost.rejected, (state, action) => {
        state.loadingGenerate = false;
        state.error = action.payload as string;
      })
      // Edit post
      .addCase(editPost.pending, (state) => {
        state.loadingEdit = true;
        state.error = null;
      })
      .addCase(editPost.fulfilled, (state, action) => {
        state.loadingEdit = false;
        state.aiContent = action.payload.newContent;
        state.chatHistory = action.payload.chatHistory;
        state.error = null;
      })
      .addCase(editPost.rejected, (state, action) => {
        state.loadingEdit = false;
        state.error = action.payload as string;
      })
      // Publish post
      .addCase(publishPost.pending, (state) => {
        state.loadingPublish = true;
        state.error = null;
      })
      .addCase(publishPost.fulfilled, (state, action) => {
        state.loadingPublish = false;
        state.result = action.payload;
        state.successMessage = "Đăng bài lên Facebook thành công!";
        state.error = null;
        // Add to published posts list
        state.publishedPosts = [
          {
            id: action.payload.postId,
            content: action.payload.postContent,
            fbPostId: action.payload.postId,
            fbPostUrl: action.payload.url,
            createdAt: action.payload.postedAt,
            pageName: action.payload.pageName || "",
          },
          ...state.publishedPosts,
        ];
      })
      .addCase(publishPost.rejected, (state, action) => {
        state.loadingPublish = false;
        state.error = action.payload as string;
        state.successMessage = null;
      })
      // Generate images
      .addCase(generateImagesFromContent.pending, (state) => {
        state.loadingImage = true;
        state.error = null;
      })
      .addCase(generateImagesFromContent.fulfilled, (state, action) => {
        state.loadingImage = false;
        state.generatedImages = action.payload;
        state.error = null;
      })
      .addCase(generateImagesFromContent.rejected, (state, action) => {
        state.loadingImage = false;
        state.error = action.payload as string;
      })
      // Fetch published posts
      .addCase(fetchPublishedPosts.pending, (state) => {
        state.loadingHistory = true;
      })
      .addCase(fetchPublishedPosts.fulfilled, (state, action) => {
        state.loadingHistory = false;
        state.publishedPosts = action.payload;
      })
      .addCase(fetchPublishedPosts.rejected, (state, action) => {
        state.loadingHistory = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setTopic,
  setRequirement,
  setImageContent,
  setFinalContent,
  setFinalImage,
  setChatHistory,
  clearError,
  clearSuccessMessage,
  resetPostState,
  setLoginSuccessMessage,
  setError,
} = postSlice.actions;
export default postSlice.reducer;
