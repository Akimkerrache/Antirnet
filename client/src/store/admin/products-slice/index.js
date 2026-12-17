import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/api/api";

const initialState = {
  isLoading: false,
  productList: [],
  productStats: null,
  isStatsLoading: false,
};

export const addNewProduct = createAsyncThunk(
  "/products/addnewproduct",
  async (formData) => {
    const result = await api.post("/admin/products/add", formData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return result?.data;
  },
);

export const fetchAllProducts = createAsyncThunk(
  "/products/fetchAllProducts",
  async () => {
    const result = await api.get("/admin/products/get");

    return result?.data;
  },
);

export const fetchProductStats = createAsyncThunk(
  "/products/fetchProductStats",
  async ({ id, year, month }) => {
    const result = await api.get(
      `/admin/products/stats/${id}?year=${year}&month=${month}`,
    );
    return result?.data;
  },
);

export const editProduct = createAsyncThunk(
  "/products/editProduct",
  async ({ id, formData }) => {
    const result = await api.put(`/admin/products/edit/${id}`, formData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return result?.data;
  },
);

export const deleteProduct = createAsyncThunk(
  "/products/deleteProduct",
  async (id) => {
    const result = await api.delete(`/admin/products/delete/${id}`);

    return result?.data;
  },
);

const AdminProductsSlice = createSlice({
  name: "adminProducts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productList = action.payload.data;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.productList = [];
      })
      .addCase(fetchProductStats.pending, (state) => {
        state.isStatsLoading = true;
      })
      .addCase(fetchProductStats.fulfilled, (state, action) => {
        state.isStatsLoading = false;
        state.productStats = action.payload;
      })
      .addCase(fetchProductStats.rejected, (state) => {
        state.isStatsLoading = false;
        state.productStats = null;
      });
  },
});

export default AdminProductsSlice.reducer;
