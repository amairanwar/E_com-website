import express from "express";
import {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  addComment,
  toggleLike,
  getAllBlogsAdmin,
  getBlogStats,
  deleteBlogImage,
} from "../controllers/blog.controller.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";
import { uploadBlogImages, uploadSingle, uploadMultipleImages } from "../middleware/upload.middleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllBlogs);
router.get("/stats", getBlogStats);
router.get("/:id", getBlogById);
router.post("/:id/comments", addComment);
router.post("/:id/like", protect, toggleLike);

// Admin routes
router.get("/admin/all", protect, adminOnly, getAllBlogsAdmin);

// Use uploadBlogImages for handling both fields
router.post("/", protect, adminOnly, uploadBlogImages, createBlog);
router.put("/:id", protect, adminOnly, uploadBlogImages, updateBlog);
router.delete("/:id", protect, adminOnly, deleteBlog);
router.delete("/:blogId/images/:imageId", protect, adminOnly, deleteBlogImage);

export default router;