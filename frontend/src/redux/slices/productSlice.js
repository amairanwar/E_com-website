import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const { data } = await axios.get(`${API_URL}/products`);
  return data;
});

export const addProduct = createAsyncThunk("products/add", async (product, { getState }) => {
  const { auth } = getState();
  const { data } = await axios.post(`${API_URL}/products`, product, {
    headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem("userInfo")).token}` }
  });
  return data;
});

export const deleteProduct = createAsyncThunk("products/delete", async (id, { getState }) => {
  await axios.delete(`${API_URL}/products/${id}`, {
    headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem("userInfo")).token}` }
  });
  return id;
});

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p._id !== action.payload);
      });
  },
});

export default productSlice.reducer;