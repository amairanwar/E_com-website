import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, addProduct, deleteProduct } from "../redux/slices/productSlice";
import { fetchAdminBlogs, deleteBlog, createBlog, updateBlog, fetchBlogStats } from "../redux/slices/blogSlice";
import { FaEdit, FaTrash, FaPlus, FaUsers, FaBox, FaDollarSign, FaEye, FaClock } from "react-icons/fa";
import toast from "react-hot-toast";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { items: products } = useSelector((state) => state.products);
  const { adminBlogs: blogs, stats: blogStats, loading: blogLoading } = useSelector((state) => state.blogs);
  const { user } = useSelector((state) => state.auth);
  
  const [activeTab, setActiveTab] = useState("products");
  
  // Product States
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "", description: "", price: "", category: "", image: "", stock: 0
  });
  
  // Blog States
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [blogFormData, setBlogFormData] = useState({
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
  const [blogPreviewImages, setBlogPreviewImages] = useState([]);

  const categories = ["Technology", "Fashion", "Food", "Travel", "Lifestyle", "Business", "General"];
  const tagsList = ["Trending", "New", "Featured", "Popular", "Exclusive", "Hot", "Sale"];

  useEffect(() => {
    dispatch(fetchProducts());
    if (user?.isAdmin) {
      dispatch(fetchAdminBlogs());
      dispatch(fetchBlogStats());
    }
  }, [dispatch, user]);

  // Product Handlers
  const handleAddProduct = async (e) => {
    e.preventDefault();
    await dispatch(addProduct(newProduct)).unwrap();
    toast.success("Product added!");
    setShowAddModal(false);
    setNewProduct({ name: "", description: "", price: "", category: "", image: "", stock: 0 });
  };

  // Blog Handlers
  const resetBlogForm = () => {
    setBlogFormData({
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
    setBlogPreviewImages([]);
  };

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    if (editingBlog) {
      await dispatch(updateBlog({ id: editingBlog._id, blogData: blogFormData }));
      toast.success("Blog updated successfully!");
    } else {
      await dispatch(createBlog(blogFormData));
      toast.success("Blog created successfully!");
    }
    setShowBlogModal(false);
    resetBlogForm();
    dispatch(fetchAdminBlogs());
    dispatch(fetchBlogStats());
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setBlogFormData({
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
    setShowBlogModal(true);
  };

  const handleDeleteBlog = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      await dispatch(deleteBlog(id));
      toast.success("Blog deleted successfully!");
      dispatch(fetchAdminBlogs());
      dispatch(fetchBlogStats());
    }
  };

  const handleBlogImageChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (type === "featured") {
      setBlogFormData({ ...blogFormData, featuredImage: files[0] });
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setBlogFormData({ ...blogFormData, images: [...blogFormData.images, ...files] });
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setBlogPreviewImages([...blogPreviewImages, ...newPreviews]);
    }
  };

  const handleTagToggle = (tag) => {
    if (blogFormData.tags.includes(tag)) {
      setBlogFormData({ ...blogFormData, tags: blogFormData.tags.filter(t => t !== tag) });
    } else {
      setBlogFormData({ ...blogFormData, tags: [...blogFormData.tags, tag] });
    }
  };

  const removePreviewImage = (index) => {
    const newPreviews = blogPreviewImages.filter((_, i) => i !== index);
    const newImages = blogFormData.images.filter((_, i) => i !== index);
    setBlogPreviewImages(newPreviews);
    setBlogFormData({ ...blogFormData, images: newImages });
  };

  const stats = [
    { title: "Total Products", value: products.length, icon: <FaBox />, color: "bg-blue-500" },
    { title: "Total Orders", value: "156", icon: <FaDollarSign />, color: "bg-green-500" },
    { title: "Total Users", value: "42", icon: <FaUsers />, color: "bg-purple-500" },
  ];

  const blogStatsCards = blogStats ? [
    { title: "Total Blogs", value: blogStats.totalBlogs, icon: <FaBox />, color: "bg-indigo-500" },
    { title: "Published", value: blogStats.publishedBlogs, icon: <FaEye />, color: "bg-green-500" },
    { title: "Drafts", value: blogStats.draftBlogs, icon: <FaClock />, color: "bg-yellow-500" },
    { title: "Total Views", value: blogStats.totalViews, icon: <FaEye />, color: "bg-purple-500" },
  ] : [];

  const chartData = [
    { name: "Jan", sales: 4000 },
    { name: "Feb", sales: 3000 },
    { name: "Mar", sales: 5000 },
    { name: "Apr", sales: 7000 },
    { name: "May", sales: 6000 },
    { name: "Jun", sales: 8000 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-black text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-300 mt-2">Manage your store and content efficiently</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6 border-b bg-white rounded-t-lg px-6">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === "products"
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📦 Products
          </button>
          <button
            onClick={() => setActiveTab("blogs")}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === "blogs"
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📝 Blogs
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === "analytics"
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📊 Analytics
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === "products" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-md flex items-center gap-4">
                  <div className={`${stat.color} p-4 rounded-full text-white text-2xl`}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-xl font-bold">Product Management</h2>
                <button onClick={() => setShowAddModal(true)} className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <FaPlus /> Add Product
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left">Image</th>
                      <th className="px-6 py-3 text-left">Name</th>
                      <th className="px-6 py-3 text-left">Price</th>
                      <th className="px-6 py-3 text-left">Stock</th>
                      <th className="px-6 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id} className="border-t">
                        <td className="px-6 py-3">
                          <img src={product.image || "https://via.placeholder.com/50"} alt={product.name} className="w-12 h-12 object-cover rounded" />
                        </td>
                        <td className="px-6 py-3 font-medium">{product.name}</td>
                        <td className="px-6 py-3">${product.price}</td>
                        <td className="px-6 py-3">{product.stock}</td>
                        <td className="px-6 py-3">
                          <button onClick={() => dispatch(deleteProduct(product._id))} className="text-red-500 hover:text-red-700">
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Blogs Tab */}
        {activeTab === "blogs" && (
          <>
            {blogStats && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {blogStatsCards.map((stat, i) => (
                  <div key={i} className="bg-white rounded-xl p-6 shadow-md flex items-center gap-4">
                    <div className={`${stat.color} p-4 rounded-full text-white text-2xl`}>
                      {stat.icon}
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">{stat.title}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b">
                <h2 className="text-xl font-bold">Blog Management</h2>
                <button onClick={() => { resetBlogForm(); setShowBlogModal(true); }} className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <FaPlus /> Create Blog Post
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left">Image</th>
                      <th className="px-6 py-3 text-left">Title</th>
                      <th className="px-6 py-3 text-left">Status</th>
                      <th className="px-6 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogLoading ? (
                      <tr><td colSpan="4" className="text-center py-8">Loading...</td></tr>
                    ) : blogs.map((blog) => (
                      <tr key={blog._id} className="border-t">
                        <td className="px-6 py-3">
                          {blog.featuredImage && <img src={blog.featuredImage.url} className="w-12 h-12 object-cover rounded" />}
                        </td>
                        <td className="px-6 py-3">{blog.title}</td>
                        <td className="px-6 py-3">
                          <span className={`px-2 py-1 rounded text-sm ${blog.status === "published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                            {blog.status}
                          </span>
                        </td>
                        <td className="px-6 py-3">
                          <div className="flex gap-3">
                            <button onClick={() => handleEditBlog(blog)} className="text-blue-500"><FaEdit /></button>
                            <button onClick={() => handleDeleteBlog(blog._id)} className="text-red-500"><FaTrash /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-4">Sales Overview</h2>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#000" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-4">Add New Product</h2>
            <form onSubmit={handleAddProduct}>
              <input type="text" placeholder="Product Name" className="w-full px-4 py-2 border rounded-lg mb-3" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} required />
              <textarea placeholder="Description" className="w-full px-4 py-2 border rounded-lg mb-3" rows="3" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} required />
              <input type="number" placeholder="Price" className="w-full px-4 py-2 border rounded-lg mb-3" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} required />
              <input type="text" placeholder="Category" className="w-full px-4 py-2 border rounded-lg mb-3" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} required />
              <input type="text" placeholder="Image URL" className="w-full px-4 py-2 border rounded-lg mb-3" value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} required />
              <input type="number" placeholder="Stock" className="w-full px-4 py-2 border rounded-lg mb-4" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} required />
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-black text-white py-2 rounded-lg">Add Product</button>
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 bg-gray-200 py-2 rounded-lg">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Blog Modal - Simple Textarea Version */}
      {showBlogModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">{editingBlog ? "Edit Blog" : "Create Blog"}</h2>
            <form onSubmit={handleBlogSubmit} className="space-y-4">
              <input type="text" placeholder="Title" className="w-full px-4 py-2 border rounded-lg" value={blogFormData.title} onChange={(e) => setBlogFormData({ ...blogFormData, title: e.target.value })} required />
              <textarea placeholder="Excerpt (Short summary)" className="w-full px-4 py-2 border rounded-lg" rows="2" value={blogFormData.excerpt} onChange={(e) => setBlogFormData({ ...blogFormData, excerpt: e.target.value })} required />
              <textarea placeholder="Content (Supports HTML: <b>bold</b>, <i>italic</i>, etc.)" className="w-full px-4 py-2 border rounded-lg font-mono" rows="12" value={blogFormData.content} onChange={(e) => setBlogFormData({ ...blogFormData, content: e.target.value })} required />
              
              <div className="grid grid-cols-2 gap-4">
                <select className="w-full px-4 py-2 border rounded-lg" value={blogFormData.category} onChange={(e) => setBlogFormData({ ...blogFormData, category: e.target.value })}>
                  {categories.map(cat => <option key={cat}>{cat}</option>)}
                </select>
                <select className="w-full px-4 py-2 border rounded-lg" value={blogFormData.status} onChange={(e) => setBlogFormData({ ...blogFormData, status: e.target.value })}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
              
              <div>
                <label className="block mb-2">Tags</label>
                <div className="flex flex-wrap gap-2">
                  {tagsList.map(tag => (
                    <button type="button" key={tag} onClick={() => handleTagToggle(tag)} className={`px-3 py-1 rounded-full text-sm ${blogFormData.tags.includes(tag) ? "bg-black text-white" : "bg-gray-200"}`}>
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block mb-2">Featured Image</label>
                <input type="file" accept="image/*" onChange={(e) => handleBlogImageChange(e, "featured")} />
                {previewImage && <img src={previewImage} className="mt-2 w-32 h-32 object-cover rounded" />}
              </div>
              
              <div>
                <label className="block mb-2">Gallery Images</label>
                <input type="file" accept="image/*" multiple onChange={(e) => handleBlogImageChange(e, "gallery")} />
                <div className="flex gap-2 mt-2 flex-wrap">
                  {blogPreviewImages.map((img, idx) => (
                    <img key={idx} src={img} className="w-16 h-16 object-cover rounded" />
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-black text-white py-2 rounded-lg">{editingBlog ? "Update" : "Create"}</button>
                <button type="button" onClick={() => { setShowBlogModal(false); resetBlogForm(); }} className="flex-1 bg-gray-200 py-2 rounded-lg">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}