import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/api/api";

const initialState = {
  orderList: [],
  orderDetails: null,
};

export const getAllOrdersForAdmin = createAsyncThunk(
  "/order/getAllOrdersForAdmin",
  async () => {
    const response = await api.get(`/admin/orders/get`);

    return response.data;
  },
);

export const getOrderDetailsForAdmin = createAsyncThunk(
  "/order/getOrderDetailsForAdmin",
  async (id) => {
    const response = await api.get(`/admin/orders/details/${id}`);

    return response.data;
  },
);

export const updateOrderStatuses = createAsyncThunk(
  "/order/updateOrderStatus",
  async ({ id, orderStatus, paymentStatus, followUp }) => {
    const response = await api.put(`/admin/orders/update/${id}`, {
      orderStatus,
      paymentStatus,
      followUp,
    });

    return response.data;
  },
);

export const getTopSellingProducts = createAsyncThunk(
  "/order/getTopSellingProducts",
  async () => {
    const response = await api.get(`/admin/orders/top-selling-products`);
    // console.log("Top Selling Products Response", response.data);
    return response.data;
  },
);

export const getTopEarningProducts = createAsyncThunk(
  "/order/getTopEarningProducts",
  async () => {
    const response = await api.get(`/admin/orders/top-earning-products`);
    // console.log("Top Earning Products Response", response.data);
    return response.data;
  },
);

const adminOrderSlice = createSlice({
  name: "adminOrderSlice",
  initialState,
  reducers: {
    resetOrderDetails: (state) => {
      // console.log("resetOrderDetails");

      state.orderDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllOrdersForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllOrdersForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderList = action.payload.data;
      })
      .addCase(getAllOrdersForAdmin.rejected, (state) => {
        state.isLoading = false;
        state.orderList = [];
      })
      .addCase(getOrderDetailsForAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOrderDetailsForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderDetails = action.payload.data;
      })
      .addCase(getOrderDetailsForAdmin.rejected, (state) => {
        state.isLoading = false;
        state.orderDetails = null;
      })
      .addCase(getTopSellingProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTopSellingProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.topSellingProducts = action.payload.data;
      })
      .addCase(getTopSellingProducts.rejected, (state) => {
        state.isLoading = false;
        state.topSellingProducts = [];
      })
      .addCase(getTopEarningProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTopEarningProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.topEarningProducts = action.payload.data;
      })
      .addCase(getTopEarningProducts.rejected, (state) => {
        state.isLoading = false;
        state.topEarningProducts = [];
      });
  },
});

export const { resetOrderDetails } = adminOrderSlice.actions;

export default adminOrderSlice.reducer;
