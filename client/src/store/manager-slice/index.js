import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/api/api";

const initialState = {
  isLoading: false,
  stats: null,
  orders: [],
};

export const getManagerStats = createAsyncThunk(
  "manager/getManagerStats",
  async ({ period = "daily", date }) => {
    const result = await api.get(
      `/manager/stats?period=${period}&date=${date}`,
    );
    return result.data;
  },
);

export const getOrdersForManager = createAsyncThunk(
  "manager/getOrdersForManager",
  async () => {
    const result = await api.get("/manager/orders");
    return result.data;
  },
);

const managerSlice = createSlice({
  name: "managerSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getManagerStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getManagerStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload.stats; // ← FIXED HERE
      })
      .addCase(getManagerStats.rejected, (state) => {
        state.isLoading = false;
        state.stats = null;
      })
      .addCase(getOrdersForManager.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOrdersForManager.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.data;
      })
      .addCase(getOrdersForManager.rejected, (state) => {
        state.isLoading = false;
        state.orders = [];
      });
  },
});

export default managerSlice.reducer;
