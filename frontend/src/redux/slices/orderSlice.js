import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = "http://localhost:5000/api";

// Create new order
export const createOrder = createAsyncThunk(
  "orders/create",
  async (orderData, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
          "Content-Type": "application/json",
        },
      };
      
      const { data } = await axios.post(`${API_URL}/orders`, orderData, config);
      toast.success("Order placed successfully!");
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Order failed");
      return rejectWithValue(error.response?.data);
    }
  }
);

// Get user's orders
export const getUserOrders = createAsyncThunk(
  "orders/getUserOrders",
  async (_, { getState, rejectWithValue }) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
        },
      };
      
      const { data } = await axios.get(`${API_URL}/orders/my-orders`, config);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Get all orders (admin only)
export const getAllOrders = createAsyncThunk(
  "orders/getAllOrders",
  async (_, { getState, rejectWithValue }) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
        },
      };
      
      const { data } = await axios.get(`${API_URL}/orders`, config);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Update order status (admin only)
export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ orderId, status }, { getState, rejectWithValue }) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
          "Content-Type": "application/json",
        },
      };
      
      const { data } = await axios.put(`${API_URL}/orders/${orderId}/status`, { status }, config);
      toast.success(`Order status updated to ${status}`);
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
      return rejectWithValue(error.response?.data);
    }
  }
);

// Get single order by ID
export const getOrderById = createAsyncThunk(
  "orders/getById",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
        },
      };
      
      const { data } = await axios.get(`${API_URL}/orders/${orderId}`, config);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Cancel order
export const cancelOrder = createAsyncThunk(
  "orders/cancel",
  async (orderId, { getState, rejectWithValue }) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
        },
      };
      
      const { data } = await axios.put(`${API_URL}/orders/${orderId}/cancel`, {}, config);
      toast.success("Order cancelled successfully");
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancellation failed");
      return rejectWithValue(error.response?.data);
    }
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    currentOrder: null,
    loading: false,
    error: null,
    totalOrders: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
  },
  reducers: {
    clearOrderError: (state) => {
      state.error = null;
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
    calculateOrderStats: (state) => {
      state.totalOrders = state.orders.length;
      state.pendingOrders = state.orders.filter(
        (order) => order.status === "pending" || order.status === "processing"
      ).length;
      state.deliveredOrders = state.orders.filter(
        (order) => order.status === "delivered"
      ).length;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
        state.orders.unshift(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Get User Orders
      .addCase(getUserOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(getUserOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Get All Orders (Admin)
      .addCase(getAllOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(getAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update Order Status
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const index = state.orders.findIndex(
          (order) => order._id === action.payload._id
        );
        if (index !== -1) {
          state.orders[index] = action.payload;
        }
        if (state.currentOrder?._id === action.payload._id) {
          state.currentOrder = action.payload;
        }
      })
      
      // Get Order By ID
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.currentOrder = action.payload;
      })
      
      // Cancel Order
      .addCase(cancelOrder.fulfilled, (state, action) => {
        const index = state.orders.findIndex(
          (order) => order._id === action.payload._id
        );
        if (index !== -1) {
          state.orders[index] = action.payload;
        }
      });
  },
});

export const { clearOrderError, clearCurrentOrder, calculateOrderStats } = orderSlice.actions;
export default orderSlice.reducer;