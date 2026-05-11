import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchBlogById, likeBlog, addComment } from "../redux/slices/blogSlice";
import { FaHeart, FaRegHeart, FaUser, FaCalendar, FaEye, FaClock } from "react-icons/fa";
import toast from "react-hot-toast";

export default function BlogDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentBlog: blog, loading } = useSelector((state) => state.blogs);
  const { user } = useSelector((state) => state.auth);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    dispatch(fetchBlogById(id));
  }, [dispatch, id]);

  const handleLike = () => {
    if (!user) {
      toast.error("Please login to like posts");
      return;
    }
    dispatch(likeBlog(id));
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    const commentData = user
      ? { content: comment }
      : { content: comment, name, email };
    
    await dispatch(addComment({ id, commentData }));
    setComment("");
    setName("");
    setEmail("");
    dispatch(fetchBlogById(id));
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!blog) {
    return <div className="text-center py-12">Blog not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Featured Image */}
      {blog.featuredImage && (
        <img
          src={blog.featuredImage.url}
          alt={blog.title}
          className="w-full h-96 object-cover rounded-xl mb-8"
        />
      )}

      {/* Title & Meta */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4">{blog.title}</h1>
      
      <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-8 pb-4 border-b">
        <div className="flex items-center gap-2">
          <FaUser className="text-gray-400" />
          <span>{blog.author?.name || "Anonymous"}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaCalendar className="text-gray-400" />
          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaEye className="text-gray-400" />
          <span>{blog.views} views</span>
        </div>
        <div className="flex items-center gap-2">
          <FaClock className="text-gray-400" />
          <span>{blog.readingTime} min read</span>
        </div>
        <button
          onClick={handleLike}
          className="flex items-center gap-2 text-red-500 hover:text-red-600"
        >
          {blog.liked ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
          <span>{blog.likesCount || 0} likes</span>
        </button>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {blog.tags?.map(tag => (
          <span key={tag} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
            #{tag}
          </span>
        ))}
      </div>

      {/* Content */}
      <div
        className="prose prose-lg max-w-none mb-12"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      {/* Gallery Images */}
      {blog.images && blog.images.length > 0 && (
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-4">Gallery</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {blog.images.map((img, idx) => (
              <img
                key={idx}
                src={img.url}
                alt={img.caption || `Gallery ${idx + 1}`}
                className="w-full h-48 object-cover rounded-lg"
              />
            ))}
          </div>
        </div>
      )}

      {/* Comments Section */}
      <div className="border-t pt-8">
        <h3 className="text-2xl font-bold mb-6">
          Comments ({blog.comments?.length || 0})
        </h3>

        {/* Comment Form */}
        <form onSubmit={handleComment} className="mb-8">
          {!user && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="input-field"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-field"
              />
            </div>
          )}
          <textarea
            placeholder="Write your comment..."
            rows="4"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            className="input-field mb-4"
          />
          <button type="submit" className="btn-primary">
            Post Comment
          </button>
        </form>

        {/* Comments List */}
        <div className="space-y-6">
          {blog.comments?.map((comment, idx) => (
            <div key={idx} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <FaUser className="text-gray-500" />
                </div>
                <div>
                  <p className="font-semibold">{comment.name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <p className="text-gray-700">{comment.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}