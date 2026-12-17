import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/api/api";

const initialState = {
  isLoading: false,
  searchResults: [],
  hasError: false,
  currentRequestId: null,
};

export const getSearchResults = createAsyncThunk(
  "/order/getSearchResults",
  async ({ keyword, categories = [] }) => {
    const response = await api.get("/shop/search", {
      params: {
        keyword,
        category: categories.join(",") || undefined,
      },
    });

    return response.data;
  },
);

const searchSlice = createSlice({
  name: "searchSlice",
  initialState,
  reducers: {
    resetSearchResults: (state) => {
      state.searchResults = [];
      state.isLoading = false;
      state.hasError = false;
      state.currentRequestId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSearchResults.pending, (state, action) => {
        state.isLoading = true;
        state.hasError = false;
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(getSearchResults.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.isLoading = false;
        state.searchResults = action.payload.data;
        state.currentRequestId = null;
      })
      .addCase(getSearchResults.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.isLoading = false;
        state.searchResults = [];
        state.hasError = true;
        state.currentRequestId = null;
      });
  },
});

export const { resetSearchResults } = searchSlice.actions;

export default searchSlice.reducer;
