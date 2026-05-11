import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = "http://localhost:5000/api";

// Fetch all published blogs
export const fetchBlogs = createAsyncThunk(
  "blogs/fetchAll",
  async ({ page = 1, category = "", tag = "" } = {}) => {
    const { data } = await axios.get(`${API_URL}/blogs`, {
      params: { page, category, tag }
    });
    return data;
  }
);

// Fetch single blog
export const fetchBlogById = createAsyncThunk(
  "blogs/fetchById",
  async (id) => {
    const { data } = await axios.get(`${API_URL}/blogs/${id}`);
    return data;
  }
);

// Create blog (admin) - Fixed version
export const createBlog = createAsyncThunk(
  "blogs/create",
  async (blogData, { getState, rejectWithValue }) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      const formData = new FormData();
      
      // Add all text fields
      formData.append('title', blogData.title);
      formData.append('content', blogData.content);
      formData.append('excerpt', blogData.excerpt);
      formData.append('category', blogData.category);
      formData.append('status', blogData.status);
      
      // Add tags as comma-separated string
      if (blogData.tags && blogData.tags.length > 0) {
        formData.append('tags', blogData.tags.join(','));
      }
      
      // Add featured image - use 'featuredImage' field name
      if (blogData.featuredImage && blogData.featuredImage instanceof File) {
        formData.append('featuredImage', blogData.featuredImage);
      }
      
      // Add gallery images - use 'images' field name
      if (blogData.images && blogData.images.length > 0) {
        blogData.images.forEach((image, index) => {
          if (image instanceof File) {
            formData.append('images', image);
          }
        });
      }
      
      const { data } = await axios.post(`${API_URL}/blogs`, formData, {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      
      toast.success("Blog created successfully!");
      return data.blog;
    } catch (error) {
      console.error("Create blog error:", error.response?.data);
      toast.error(error.response?.data?.message || "Failed to create blog");
      return rejectWithValue(error.response?.data);
    }
  }
);

// Update blog (admin) - Fixed version
export const updateBlog = createAsyncThunk(
  "blogs/update",
  async ({ id, blogData }, { getState, rejectWithValue }) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      const formData = new FormData();
      
      // Add all text fields
      formData.append('title', blogData.title);
      formData.append('content', blogData.content);
      formData.append('excerpt', blogData.excerpt);
      formData.append('category', blogData.category);
      formData.append('status', blogData.status);
      
      // Add tags as comma-separated string
      if (blogData.tags && blogData.tags.length > 0) {
        formData.append('tags', blogData.tags.join(','));
      }
      
      // Add featured image if it's a new file
      if (blogData.featuredImage && blogData.featuredImage instanceof File) {
        formData.append('featuredImage', blogData.featuredImage);
      }
      
      // Add new gallery images
      if (blogData.images && blogData.images.length > 0) {
        blogData.images.forEach((image, index) => {
          if (image instanceof File) {
            formData.append('images', image);
          }
        });
      }
      
      const { data } = await axios.put(`${API_URL}/blogs/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${userInfo?.token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      
      toast.success("Blog updated successfully!");
      return data.blog;
    } catch (error) {
      console.error("Update blog error:", error.response?.data);
      toast.error(error.response?.data?.message || "Failed to update blog");
      return rejectWithValue(error.response?.data);
    }
  }
);

// Delete blog (admin)
export const deleteBlog = createAsyncThunk(
  "blogs/delete",
  async (id, { getState }) => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    await axios.delete(`${API_URL}/blogs/${id}`, {
      headers: { Authorization: `Bearer ${userInfo?.token}` },
    });
    toast.success("Blog deleted successfully!");
    return id;
  }
);

// Like blog
export const likeBlog = createAsyncThunk(
  "blogs/like",
  async (id, { getState }) => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const { data } = await axios.post(`${API_URL}/blogs/${id}/like`, {}, {
      headers: { Authorization: `Bearer ${userInfo?.token}` },
    });
    return { id, liked: data.liked, likesCount: data.likesCount };
  }
);

// Add comment
export const addComment = createAsyncThunk(
  "blogs/addComment",
  async ({ id, commentData }) => {
    const { data } = await axios.post(`${API_URL}/blogs/${id}/comments`, commentData);
    toast.success("Comment added!");
    return data.comment;
  }
);

// Fetch admin blogs
export const fetchAdminBlogs = createAsyncThunk(
  "blogs/fetchAdmin",
  async (_, { getState }) => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const { data } = await axios.get(`${API_URL}/blogs/admin/all`, {
      headers: { Authorization: `Bearer ${userInfo?.token}` },
    });
    return data;
  }
);

// Fetch blog stats
export const fetchBlogStats = createAsyncThunk(
  "blogs/fetchStats",
  async () => {
    const { data } = await axios.get(`${API_URL}/blogs/stats`);
    return data;
  }
);

const blogSlice = createSlice({
  name: "blogs",
  initialState: {
    blogs: [],
    currentBlog: null,
    adminBlogs: [],
    stats: null,
    loading: false,
    totalPages: 0,
    currentPage: 1,
    totalBlogs: 0,
  },
  reducers: {
    clearCurrentBlog: (state) => {
      state.currentBlog = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch blogs
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload.blogs;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
        state.totalBlogs = action.payload.total;
      })
      .addCase(fetchBlogs.rejected, (state) => {
        state.loading = false;
      })
      
      // Fetch single blog
      .addCase(fetchBlogById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBlogById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentBlog = action.payload.blog;
      })
      
      // Create blog
      .addCase(createBlog.fulfilled, (state, action) => {
        state.adminBlogs.unshift(action.payload);
        state.blogs.unshift(action.payload);
      })
      
      // Update blog
      .addCase(updateBlog.fulfilled, (state, action) => {
        const index = state.adminBlogs.findIndex(b => b._id === action.payload._id);
        if (index !== -1) state.adminBlogs[index] = action.payload;
        if (state.currentBlog?._id === action.payload._id) state.currentBlog = action.payload;
      })
      
      // Delete blog
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.adminBlogs = state.adminBlogs.filter(b => b._id !== action.payload);
        state.blogs = state.blogs.filter(b => b._id !== action.payload);
        if (state.currentBlog?._id === action.payload) state.currentBlog = null;
      })
      
      // Like blog
      .addCase(likeBlog.fulfilled, (state, action) => {
        if (state.currentBlog && state.currentBlog._id === action.payload.id) {
          state.currentBlog.liked = action.payload.liked;
          state.currentBlog.likesCount = action.payload.likesCount;
        }
      })
      
      // Add comment
      .addCase(addComment.fulfilled, (state, action) => {
        if (state.currentBlog) {
          state.currentBlog.comments.push(action.payload);
        }
      })
      
      // Fetch admin blogs
      .addCase(fetchAdminBlogs.fulfilled, (state, action) => {
        state.adminBlogs = action.payload;
      })
      
      // Fetch stats
      .addCase(fetchBlogStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      });
  },
});

export const { clearCurrentBlog } = blogSlice.actions;
export default blogSlice.reducer;