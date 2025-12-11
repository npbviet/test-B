// /Users/user/Documents/self-training/tool_create_post/front-end/src/store/slices/uiSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UiState {

  aiImageUrl: string;
  loginSuccessMessage: string | null;
}

const initialState: UiState = {

  aiImageUrl: "",
  loginSuccessMessage: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {

    setAiImageUrl: (state, action: PayloadAction<string>) => {
      state.aiImageUrl = action.payload;
    },
    setLoginSuccessMessage: (state, action: PayloadAction<string | null>) => {
      state.loginSuccessMessage = action.payload;
    },
  },
});

export const {

  setAiImageUrl,
  setLoginSuccessMessage,
} = uiSlice.actions;
export default uiSlice.reducer;
