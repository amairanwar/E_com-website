import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchBlogs } from "../redux/slices/blogSlice";
import { FaCalendar, FaEye, FaClock, FaUser, FaTag, FaHeart, FaComment } from "react-icons/fa";

export default function Blog() {
  const dispatch = useDispatch();
  const { blogs, loading, totalPages, currentPage, totalBlogs } = useSelector((state) => state.blogs);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  useEffect(() => {
    dispatch(fetchBlogs({ page: currentPage, category: selectedCategory, tag: selectedTag }));
  }, [dispatch, currentPage, selectedCategory, selectedTag]);

  const categories = ["All", "Technology", "Fashion", "Food", "Travel", "Lifestyle", "Business", "General"];

  // Get unique tags from blogs
  const allTags = [...new Set(blogs.flatMap(blog => blog.tags || []))].slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-black text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Discover the latest insights, stories, and updates from our team
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Stats Bar */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-8 flex justify-between items-center flex-wrap gap-4">
          <div className="text-gray-600">
            📚 <span className="font-semibold">{totalBlogs}</span> articles published
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-gray-600 hover:text-black transition-colors"
            >
              🔄 Refresh
            </button>
          </div>
        </div>

        {/* Categories Filter */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Categories</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === "All" ? "" : cat)}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  (cat === "All" && !selectedCategory) || selectedCategory === cat
                    ? "bg-black text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tags Filter */}
        {allTags.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <FaTag className="text-gray-500" /> Popular Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
                  className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                    selectedTag === tag
                      ? "bg-black text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Blog Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">No blogs found</p>
            <p className="text-gray-400 mt-2">Check back later for new content!</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <Link 
                  to={`/blog/${blog._id}`} 
                  key={blog._id} 
                  className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  {/* Featured Image */}
                  {blog.featuredImage && (
                    <div className="h-56 overflow-hidden bg-gray-200">
                      <img
                        src={blog.featuredImage.url}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  
                  <div className="p-6">
                    {/* Category Badge */}
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 bg-gray-100 text-xs font-semibold text-gray-600 rounded-full">
                        {blog.category}
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h2 className="text-xl font-bold mb-2 group-hover:text-gray-600 transition-colors line-clamp-2">
                      {blog.title}
                    </h2>
                    
                    {/* Excerpt */}
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {blog.excerpt}
                    </p>
                    
                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <FaUser className="text-xs" />
                        <span>{blog.author?.name || "Anonymous"}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaCalendar className="text-xs" />
                        <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaClock className="text-xs" />
                        <span>{blog.readingTime} min read</span>
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <FaEye className="text-xs" />
                          <span>{blog.views} views</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaHeart className="text-xs" />
                          <span>{blog.likes?.length || 0} likes</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaComment className="text-xs" />
                          <span>{blog.comments?.length || 0} comments</span>
                        </div>
                      </div>
                      <span className="text-black font-medium text-sm group-hover:underline">
                        Read More →
                      </span>
                    </div>
                    
                    {/* Tags */}
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3 pt-2">
                        {blog.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-xs text-gray-400">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                <button
                  onClick={() => {
                    if (currentPage > 1) {
                      dispatch(fetchBlogs({ page: currentPage - 1, category: selectedCategory, tag: selectedTag }));
                    }
                  }}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === 1
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-gray-700 hover:bg-black hover:text-white"
                  }`}
                >
                  Previous
                </button>
                
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => dispatch(fetchBlogs({ page: pageNum, category: selectedCategory, tag: selectedTag }))}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        pageNum === currentPage
                          ? "bg-black text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => {
                    if (currentPage < totalPages) {
                      dispatch(fetchBlogs({ page: currentPage + 1, category: selectedCategory, tag: selectedTag }));
                    }
                  }}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === totalPages
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-gray-700 hover:bg-black hover:text-white"
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}