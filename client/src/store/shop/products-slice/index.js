import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/api/api";

const initialState = {
  isLoading: false,
  productList: [],
  todaysDeals: [],
  productDetails: null,
  filteredProductsRequestId: null,
}

export const fetchAllFilteredProducts = createAsyncThunk(
  "/products/fetchAllProducts",
  async ({ filterParams, sortParams }) => {
   // console.log(fetchAllFilteredProducts, "fetchAllFilteredProducts");

    const query = new URLSearchParams({
      ...filterParams,
      sortBy: sortParams,
    });

    const result = await api.get(`/shop/products/get?${query}`);

    //console.log(result);

    return result?.data;
  },
);

export const fetchProductDetails = createAsyncThunk(
  "/products/fetchProductDetails",
  async (id) => {
    const result = await api.get(`/shop/products/get/${id}`);

    return result?.data;
  },
);

export const fetchTodaysDeals = createAsyncThunk(
  '/products/fetchTodaysDeals',
  async () => {
    const result = await api.get('/admin/products/todays-deals')

    return result?.data
  },
)

const shoppingProductSlice = createSlice({
  name: "shoppingProducts",
  initialState,
  reducers: {
    setProductDetails: (state) => {
      state.productDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllFilteredProducts.pending, (state, action) => {
        state.isLoading = true;
        state.filteredProductsRequestId = action.meta.requestId;
      })
      .addCase(fetchAllFilteredProducts.fulfilled, (state, action) => {
        if (state.filteredProductsRequestId !== action.meta.requestId) return;
        state.isLoading = false;
        state.productList = action.payload.data;
        state.filteredProductsRequestId = null;
      })
      .addCase(fetchAllFilteredProducts.rejected, (state, action) => {
        if (state.filteredProductsRequestId !== action.meta.requestId) return;
        state.isLoading = false;
        state.productList = [];
        state.filteredProductsRequestId = null;
      })
      .addCase(fetchProductDetails.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productDetails = action.payload.data;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.productDetails = null;
      })
      .addCase(fetchTodaysDeals.fulfilled, (state, action) => {
        state.isLoading = false
  state.todaysDeals = action.payload.data;
})
  },
});

export const { setProductDetails } = shoppingProductSlice.actions;

export default shoppingProductSlice.reducer;
