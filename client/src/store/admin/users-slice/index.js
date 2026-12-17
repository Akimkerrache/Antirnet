import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import api from "@/api/api";

const initialState = {
  users: [],
  clients: [],
  isLoading: true,
  user: null,
};

export const getAllUsers = createAsyncThunk("/auth/getAllUsers", async () => {
  const result = await api.get("/admin/users/get");
  return result.data;
});

export const getAllClients = createAsyncThunk(
  "/auth/getAllClients",
  async () => {
    const result = await api.get("/admin/users/clients/get");
    return result.data;
  },
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllUsers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;
      })
      .addCase(getAllUsers.rejected, (state) => {
        state.isLoading = false;
        state.users = [];
      })
      .addCase(getAllClients.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllClients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.clients = action.payload;
      })
      .addCase(getAllClients.rejected, (state) => {
        state.isLoading = false;
        state.clients = [];
      });
  },
});
export default usersSlice.reducer;
