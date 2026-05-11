import Blog from "../models/blog.model.js";
import cloudinary from "../config/cloudinary.js";

// Get all published blogs (public)
export const getAllBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, tag } = req.query;
    const query = { status: "published" };
    
    if (category) query.category = category;
    if (tag) query.tags = tag;
    
    const blogs = await Blog.find(query)
      .populate("author", "name email avatar")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Blog.countDocuments(query);
    
    res.json({
      blogs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single blog by slug or id
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate("author", "name email avatar")
      .populate("comments.user", "name avatar");
    
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    
    // Increment views
    blog.views += 1;
    await blog.save();
    
    // Get related blogs
    const relatedBlogs = await Blog.find({
      _id: { $ne: blog._id },
      status: "published",
      $or: [
        { category: blog.category },
        { tags: { $in: blog.tags } }
      ]
    })
      .limit(3)
      .populate("author", "name");
    
    res.json({ blog, relatedBlogs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// Delete blog (admin only)
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    
    // Delete featured image from cloudinary
    if (blog.featuredImage?.public_id) {
      await cloudinary.uploader.destroy(blog.featuredImage.public_id);
    }
    
    // Delete all gallery images from cloudinary
    for (const image of blog.images) {
      if (image.public_id) {
        await cloudinary.uploader.destroy(image.public_id);
      }
    }
    
    await blog.deleteOne();
    
    res.json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete single image from blog gallery
export const deleteBlogImage = async (req, res) => {
  try {
    const { blogId, imageId } = req.params;
    const blog = await Blog.findById(blogId);
    
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    
    const image = blog.images.id(imageId);
    if (image) {
      await cloudinary.uploader.destroy(image.public_id);
      image.deleteOne();
      await blog.save();
    }
    
    res.json({
      success: true,
      message: "Image deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add comment to blog
export const addComment = async (req, res) => {
  try {
    const { content, name, email } = req.body;
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    
    const comment = {
      user: req.user?._id || null,
      name: name || req.user?.name,
      email: email || req.user?.email,
      content,
    };
    
    blog.comments.push(comment);
    await blog.save();
    
    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      comment: blog.comments[blog.comments.length - 1],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Like/Unlike blog
export const toggleLike = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    
    const likeIndex = blog.likes.indexOf(req.user._id);
    
    if (likeIndex === -1) {
      blog.likes.push(req.user._id);
    } else {
      blog.likes.splice(likeIndex, 1);
    }
    
    await blog.save();
    
    res.json({
      success: true,
      liked: likeIndex === -1,
      likesCount: blog.likes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all blogs (admin)
export const getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });
    
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get blog stats (admin)
export const getBlogStats = async (req, res) => {
  try {
    const totalBlogs = await Blog.countDocuments();
    const publishedBlogs = await Blog.countDocuments({ status: "published" });
    const draftBlogs = await Blog.countDocuments({ status: "draft" });
    const totalViews = await Blog.aggregate([
      { $group: { _id: null, total: { $sum: "$views" } } }
    ]);
    
    const popularBlogs = await Blog.find({ status: "published" })
      .sort({ views: -1 })
      .limit(5)
      .select("title views likes");
    
    res.json({
      totalBlogs,
      publishedBlogs,
      draftBlogs,
      totalViews: totalViews[0]?.total || 0,
      popularBlogs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// Create blog (admin only) - Updated to handle both field names
export const createBlog = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    console.log("Request files:", req.files);
    
    const { title, content, excerpt, tags, category, status } = req.body;
    
    // Parse tags if it's a string
    const tagsArray = typeof tags === "string" ? tags.split(",").map(t => t.trim()) : tags;
    
    const blogData = {
      title,
      content,
      excerpt,
      tags: tagsArray || [],
      category: category || "General",
      status: status || "draft",
      author: req.user._id,
    };
    
    // Handle featured image from different possible field names
    let featuredImageFile = null;
    if (req.file) {
      featuredImageFile = req.file;
    } else if (req.files) {
      if (req.files.featuredImage && req.files.featuredImage[0]) {
        featuredImageFile = req.files.featuredImage[0];
      } else if (req.files.image && req.files.image[0]) {
        featuredImageFile = req.files.image[0];
      }
    }
    
    // Add featured image if uploaded
    if (featuredImageFile) {
      blogData.featuredImage = {
        public_id: featuredImageFile.filename,
        url: featuredImageFile.path,
      };
    }
    
    // Handle gallery images
    let galleryImages = [];
    if (req.files && req.files.images && req.files.images.length > 0) {
      galleryImages = req.files.images;
    } else if (req.files && Array.isArray(req.files)) {
      // If multiple files uploaded without field grouping
      galleryImages = req.files;
    }
    
    if (galleryImages.length > 0) {
      blogData.images = galleryImages.map(file => ({
        public_id: file.filename,
        url: file.path,
        caption: "",
      }));
    }
    
    const blog = await Blog.create(blogData);
    await blog.populate("author", "name email avatar");
    
    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    console.error("Blog creation error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Update blog (admin only) - Updated version
export const updateBlog = async (req, res) => {
  try {
    const { title, content, excerpt, tags, category, status } = req.body;
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    
    const updateData = {
      title: title || blog.title,
      content: content || blog.content,
      excerpt: excerpt || blog.excerpt,
      tags: tags ? (typeof tags === "string" ? tags.split(",").map(t => t.trim()) : tags) : blog.tags,
      category: category || blog.category,
      status: status || blog.status,
    };
    
    // Handle featured image update
    let featuredImageFile = null;
    if (req.file) {
      featuredImageFile = req.file;
    } else if (req.files) {
      if (req.files.featuredImage && req.files.featuredImage[0]) {
        featuredImageFile = req.files.featuredImage[0];
      } else if (req.files.image && req.files.image[0]) {
        featuredImageFile = req.files.image[0];
      }
    }
    
    if (featuredImageFile) {
      // Delete old image from cloudinary
      if (blog.featuredImage?.public_id) {
        await cloudinary.uploader.destroy(blog.featuredImage.public_id);
      }
      updateData.featuredImage = {
        public_id: featuredImageFile.filename,
        url: featuredImageFile.path,
      };
    }
    
    // Handle gallery images update
    let galleryImages = [];
    if (req.files && req.files.images && req.files.images.length > 0) {
      galleryImages = req.files.images;
    } else if (req.files && Array.isArray(req.files)) {
      galleryImages = req.files;
    }
    
    if (galleryImages.length > 0) {
      const newImages = galleryImages.map(file => ({
        public_id: file.filename,
        url: file.path,
        caption: "",
      }));
      updateData.images = [...blog.images, ...newImages];
    }
    
    const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, updateData, { new: true })
      .populate("author", "name email avatar");
    
    res.json({
      success: true,
      message: "Blog updated successfully",
      blog: updatedBlog,
    });
  } catch (error) {
    console.error("Blog update error:", error);
    res.status(500).json({ message: error.message });
  }
};
