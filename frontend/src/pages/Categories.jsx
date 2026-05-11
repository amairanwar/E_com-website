import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import toast from "react-hot-toast";
import {
  FaLaptop,
  FaMobile,
  FaTshirt,
  FaShoePrints,
  FaHome,
  FaGamepad,
  FaBook,
  FaBabyCarriage,
  FaShoppingCart,
  FaHeart,
  FaStar,
} from "react-icons/fa";

export default function Categories() {
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Categories data
  const categories = [
    { id: "electronics", name: "Electronics", icon: <FaLaptop />, color: "bg-blue-500" },
    { id: "mobiles", name: "Mobiles", icon: <FaMobile />, color: "bg-green-500" },
    { id: "fashion", name: "Fashion", icon: <FaTshirt />, color: "bg-pink-500" },
    { id: "footwear", name: "Footwear", icon: <FaShoePrints />, color: "bg-purple-500" },
    { id: "home", name: "Home & Living", icon: <FaHome />, color: "bg-orange-500" },
    { id: "gaming", name: "Gaming", icon: <FaGamepad />, color: "bg-red-500" },
    { id: "books", name: "Books", icon: <FaBook />, color: "bg-indigo-500" },
    { id: "toys", name: "Toys & Baby", icon: <FaBabyCarriage />, color: "bg-yellow-500" },
  ];

  // Products data by category
  const products = {
    electronics: [
      { id: 1, name: "Wireless Headphones", price: 99.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300", rating: 4.5, stock: 15 },
      { id: 2, name: "Smart Watch", price: 199.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300", rating: 4.8, stock: 8 },
      { id: 3, name: "Bluetooth Speaker", price: 79.99, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300", rating: 4.3, stock: 20 },
      { id: 4, name: "Laptop", price: 999.99, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300", rating: 4.9, stock: 5 },
    ],
    mobiles: [
      { id: 5, name: "Smartphone Pro", price: 699.99, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300", rating: 4.7, stock: 12 },
      { id: 6, name: "Phone Case", price: 19.99, image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=300", rating: 4.2, stock: 50 },
    ],
    fashion: [
      { id: 7, name: "Men's T-Shirt", price: 29.99, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300", rating: 4.4, stock: 30 },
      { id: 8, name: "Women's Dress", price: 49.99, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300", rating: 4.6, stock: 18 },
      { id: 9, name: "Jeans", price: 59.99, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300", rating: 4.5, stock: 25 },
    ],
    footwear: [
      { id: 10, name: "Sports Shoes", price: 89.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300", rating: 4.7, stock: 10 },
      { id: 11, name: "Casual Sneakers", price: 69.99, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300", rating: 4.4, stock: 22 },
    ],
    home: [
      { id: 12, name: "Lamp", price: 39.99, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300", rating: 4.3, stock: 15 },
      { id: 13, name: "Coffee Table", price: 149.99, image: "https://images.unsplash.com/photo-1532372320978-9b4d4a3a2f5c?w=300", rating: 4.6, stock: 7 },
    ],
    gaming: [
      { id: 14, name: "Gaming Mouse", price: 49.99, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300", rating: 4.8, stock: 20 },
      { id: 15, name: "Keyboard", price: 89.99, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300", rating: 4.7, stock: 12 },
    ],
    books: [
      { id: 16, name: "Fiction Novel", price: 24.99, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300", rating: 4.5, stock: 40 },
      { id: 17, name: "Self Help Book", price: 19.99, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300", rating: 4.6, stock: 35 },
    ],
    toys: [
      { id: 18, name: "Building Blocks", price: 34.99, image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=300", rating: 4.4, stock: 28 },
      { id: 19, name: "Stuffed Toy", price: 24.99, image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=300", rating: 4.7, stock: 32 },
    ],
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };

  const getDisplayedProducts = () => {
    if (selectedCategory === "all") {
      return Object.values(products).flat();
    }
    return products[selectedCategory] || [];
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop by Categories</h1>
          <p className="text-lg md:text-xl opacity-90">Find exactly what you're looking for</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Categories Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Browse Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`p-4 rounded-xl text-center transition-all transform hover:scale-105 ${
                selectedCategory === "all"
                  ? "bg-black text-white shadow-lg"
                  : "bg-white text-gray-700 hover:shadow-md"
              }`}
            >
              <div className="text-2xl mb-2">📦</div>
              <span className="text-sm font-medium">All</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`p-4 rounded-xl text-center transition-all transform hover:scale-105 ${
                  selectedCategory === cat.id
                    ? `${cat.color} text-white shadow-lg`
                    : "bg-white text-gray-700 hover:shadow-md"
                }`}
              >
                <div className="text-2xl mb-2">{cat.icon}</div>
                <span className="text-sm font-medium">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {selectedCategory === "all" 
                ? "All Products" 
                : categories.find(c => c.id === selectedCategory)?.name || "Products"}
            </h2>
            <span className="text-gray-500">{getDisplayedProducts().length} products</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {getDisplayedProducts().map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  {hoveredProduct === product.id && (
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center gap-4">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
                      >
                        Add to Cart
                      </button>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"} size={14} />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-2">({product.rating})</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-black text-white p-2 rounded-full hover:bg-gray-800 transition"
                    >
                      <FaShoppingCart />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}