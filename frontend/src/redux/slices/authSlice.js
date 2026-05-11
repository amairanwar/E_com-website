import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = "http://localhost:5000/api";

// ================= REGISTER =================
export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ name, email, password }, thunkAPI) => {
    try {

      const { data } = await axios.post(
        `${API_URL}/auth/register`,
        {
          name,
          email,
          password,
        }
      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify(data)
      );

      toast.success("Registration successful!");

      return data;

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Register Failed"
      );

      return thunkAPI.rejectWithValue(
        error.response?.data
      );

    }
  }
);

// ================= LOGIN =================
export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, thunkAPI) => {
    try {

      const { data } = await axios.post(
        `${API_URL}/auth/login`,
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify(data)
      );

      toast.success("Login successful!");

      return data;

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Login Failed"
      );

      return thunkAPI.rejectWithValue(
        error.response?.data
      );

    }
  }
);

// ================= GOOGLE LOGIN =================
export const googleLogin = createAsyncThunk(
  "auth/googleLogin",
  async (userData, thunkAPI) => {

    try {

      // Direct Save
      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          user: userData,
        })
      );

      toast.success("Google Login Successful!");

      return {
        user: userData,
      };

    } catch (error) {

      return thunkAPI.rejectWithValue(error);

    }

  }
);

// ================= LOGOUT =================
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {

    localStorage.removeItem("userInfo");

    toast.success("Logged out successfully");

  }
);

// ================= GET USER =================
export const getUserFromStorage = createAsyncThunk(
  "auth/getUser",
  async () => {

    const userInfo =
      localStorage.getItem("userInfo");

    if (userInfo) {

      return JSON.parse(userInfo);

    }

    return null;

  }
);

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    loading: false,
  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })

      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })

      // Google Login
      .addCase(googleLogin.fulfilled, (state, action) => {
        state.user = action.payload.user;
      })

      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      })

      // Storage
      .addCase(getUserFromStorage.fulfilled, (state, action) => {
        state.user = action.payload?.user || null;
      });

  },
});

export default authSlice.reducer;