import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminBlogs, deleteBlog, createBlog, updateBlog, fetchBlogStats } from "../../redux/slices/blogSlice";
import { FaEdit, FaTrash, FaPlus, FaEye, FaImage, FaTags, FaClock } from "react-icons/fa";
import toast from "react-hot-toast";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const categories = ["Technology", "Fashion", "Food", "Travel", "Lifestyle", "Business", "General"];
const tagsList = ["Trending", "New", "Featured", "Popular", "Exclusive"];

export default function AdminBlogManager() {
  const dispatch = useDispatch();
  const { adminBlogs: blogs, stats, loading } = useSelector((state) => state.blogs);
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    category: "General",
    tags: [],
    status: "draft",
    featuredImage: null,
    images: [],
  });
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    dispatch(fetchAdminBlogs());
    dispatch(fetchBlogStats());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingBlog) {
      await dispatch(updateBlog({ id: editingBlog._id, blogData: formData }));
    } else {
      await dispatch(createBlog(formData));
    }
    setShowModal(false);
    resetForm();
    dispatch(fetchAdminBlogs());
    dispatch(fetchBlogStats());
  };

  const resetForm = () => {
    setFormData({
      title: "",
      content: "",
      excerpt: "",
      category: "General",
      tags: [],
      status: "draft",
      featuredImage: null,
      images: [],
    });
    setEditingBlog(null);
    setPreviewImage(null);
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title,
      content: blog.content,
      excerpt: blog.excerpt,
      category: blog.category,
      tags: blog.tags,
      status: blog.status,
      featuredImage: null,
      images: [],
    });
    setPreviewImage(blog.featuredImage?.url);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      await dispatch(deleteBlog(id));
      dispatch(fetchAdminBlogs());
      dispatch(fetchBlogStats());
    }
  };

  const handleImageChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (type === "featured") {
      setFormData({ ...formData, featuredImage: files[0] });
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, images: [...formData.images, ...files] });
    }
  };

  const handleTagToggle = (tag) => {
    if (formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
    } else {
      setFormData({ ...formData, tags: [...formData.tags, tag] });
    }
  };

  return (
    <div className="p-6">
      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="text-gray-500 text-sm">Total Blogs</h3>
            <p className="text-2xl font-bold">{stats.totalBlogs}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="text-gray-500 text-sm">Published</h3>
            <p className="text-2xl font-bold text-green-600">{stats.publishedBlogs}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="text-gray-500 text-sm">Drafts</h3>
            <p className="text-2xl font-bold text-yellow-600">{stats.draftBlogs}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="text-gray-500 text-sm">Total Views</h3>
            <p className="text-2xl font-bold text-blue-600">{stats.totalViews}</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Blog Management</h2>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800"
        >
          <FaPlus /> Create Blog Post
        </button>
      </div>

      {/* Blogs Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">Image</th>
              <th className="px-6 py-3 text-left">Title</th>
              <th className="px-6 py-3 text-left">Category</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Views</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" className="text-center py-4">Loading...</td></tr>
            ) : (
              blogs.map((blog) => (
                <tr key={blog._id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-3">
                    {blog.featuredImage && (
                      <img src={blog.featuredImage.url} alt={blog.title} className="w-12 h-12 object-cover rounded" />
                    )}
                  </td>
                  <td className="px-6 py-3 font-medium">{blog.title}</td>
                  <td className="px-6 py-3">
                    <span className="px-2 py-1 bg-gray-100 rounded text-sm">{blog.category}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-1 rounded text-sm ${
                      blog.status === "published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {blog.status}
                    </span>
                  </td>
                  <td className="px-6 py-3">{blog.views}</td>
                  <td className="px-6 py-3">{new Date(blog.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-3">
                    <div className="flex gap-3">
                      <button onClick={() => handleEdit(blog)} className="text-blue-500 hover:text-blue-700">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleDelete(blog._id)} className="text-red-500 hover:text-red-700">
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">{editingBlog ? "Edit Blog" : "Create New Blog"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Blog Title"
                className="input-field"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              
              <textarea
                placeholder="Short Excerpt (Summary)"
                className="input-field"
                rows="2"
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                required
              />
              
              <div className="grid grid-cols-2 gap-4">
                <select
                  className="input-field"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                
                <select
                  className="input-field"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Tags</label>
                <div className="flex flex-wrap gap-2">
                  {tagsList.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagToggle(tag)}
                      className={`px-3 py-1 rounded-full text-sm ${
                        formData.tags.includes(tag)
                          ? "bg-black text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Featured Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, "featured")}
                  className="input-field"
                />
                {previewImage && (
                  <img src={previewImage} alt="Preview" className="mt-2 w-32 h-32 object-cover rounded" />
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Gallery Images (Multiple)</label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleImageChange(e, "gallery")}
                  className="input-field"
                />
                {formData.images.length > 0 && (
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {formData.images.map((img, idx) => (
                      <img key={idx} src={URL.createObjectURL(img)} alt={`Gallery ${idx}`} className="w-16 h-16 object-cover rounded" />
                    ))}
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Content</label>
                <ReactQuill
                  theme="snow"
                  value={formData.content}
                  onChange={(value) => setFormData({ ...formData, content: value })}
                  className="h-64 mb-12"
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  {editingBlog ? "Update Blog" : "Create Blog"}
                </button>
                <button type="button" onClick={() => {
                  setShowModal(false);
                  resetForm();
                }} className="btn-secondary flex-1">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}