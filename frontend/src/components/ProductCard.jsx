import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, updateQuantity } from "../redux/slices/cartSlice";
import { FaShoppingCart, FaHeart, FaRegHeart, FaEye, FaStar, FaStarHalfAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  
  // Get cart items to check if product is already in cart
  const cartItems = useSelector((state) => state.cart.items);
  const cartItem = cartItems.find(item => item._id === product._id);
  const cartQuantity = cartItem?.quantity || 0;

  // Calculate rating (example - you can replace with actual product rating)
  const rating = product.rating || 4.5;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const reviews = product.reviews || 128;

  // Check if product is in stock
  const inStock = product.stock > 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  const handleAddToCart = () => {
    if (!inStock) {
      toast.error(`${product.name} is out of stock!`);
      return;
    }
    
    // Add product with selected options
    const productToAdd = {
      ...product,
      quantity: quantity,
      selectedSize: selectedSize,
      selectedColor: selectedColor,
    };
    
    dispatch(addToCart(productToAdd));
    toast.success(`${quantity} x ${product.name} added to cart!`);
    setQuantity(1); // Reset quantity
  };

  const handleBuyNow = () => {
    if (!inStock) {
      toast.error(`${product.name} is out of stock!`);
      return;
    }
    handleAddToCart();
    // Navigate to checkout or cart page
    window.location.href = "/cart";
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(
      isWishlisted 
        ? `${product.name} removed from wishlist` 
        : `${product.name} added to wishlist`
    );
  };

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value);
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    } else if (newQuantity > product.stock) {
      toast.error(`Only ${product.stock} items available`);
    }
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    } else {
      toast.error(`Only ${product.stock} items available`);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // Available sizes (example - you can add to product model)
  const sizes = product.sizes || ["S", "M", "L", "XL"];
  
  // Available colors (example)
  const colors = product.colors || [
    { name: "Black", code: "#000000" },
    { name: "White", code: "#FFFFFF" },
    { name: "Red", code: "#FF0000" },
    { name: "Blue", code: "#0000FF" },
  ];

  return (
    <>
      <div className="card group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
        {/* Image Container with Overlay */}
        <div className="relative overflow-hidden">
          <img 
            src={product.image || "https://via.placeholder.com/300"} 
            alt={product.name} 
            className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {!inStock && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">Out of Stock</span>
            )}
            {lowStock && inStock && (
              <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">Low Stock</span>
            )}
            {product.discount && (
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                -{product.discount}% OFF
              </span>
            )}
          </div>
          
          {/* Action Buttons */}
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleWishlist}
              className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
            >
              {isWishlisted ? (
                <FaHeart className="text-red-500" size={16} />
              ) : (
                <FaRegHeart className="text-gray-600" size={16} />
              )}
            </button>
            <button
              onClick={() => setShowQuickView(true)}
              className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
            >
              <FaEye className="text-gray-600" size={16} />
            </button>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="p-4">
          {/* Category/Tag */}
          {product.category && (
            <p className="text-xs text-gray-500 mb-1">{product.category}</p>
          )}
          
          {/* Title */}
          <h3 className="font-semibold text-lg mb-1 line-clamp-1 hover:text-gray-600 transition">
            <Link to={`/product/${product._id}`}>{product.name}</Link>
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex text-yellow-400">
              {[...Array(fullStars)].map((_, i) => (
                <FaStar key={i} size={12} />
              ))}
              {hasHalfStar && <FaStarHalfAlt size={12} />}
            </div>
            <span className="text-xs text-gray-500">({reviews} reviews)</span>
          </div>
          
          {/* Description */}
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
          
          {/* Price */}
          <div className="flex items-center justify-between mb-3">
            <div>
              {product.discount ? (
                <div>
                  <span className="text-2xl font-bold text-black">
                    ${(product.price - (product.price * product.discount / 100)).toFixed(2)}
                  </span>
                  <span className="text-sm text-gray-400 line-through ml-2">
                    ${product.price}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-bold text-black">${product.price}</span>
              )}
            </div>
            <span className="text-sm text-gray-500">
              {inStock ? `${product.stock} left` : "Out of stock"}
            </span>
          </div>
          
          {/* Size Selector */}
          {sizes && sizes.length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-gray-600 mb-1">Size:</p>
              <div className="flex gap-1 flex-wrap">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-8 h-8 text-xs rounded border transition ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "border-gray-300 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Color Selector */}
          {colors && colors.length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-gray-600 mb-1">Color:</p>
              <div className="flex gap-2">
                {colors.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-6 h-6 rounded-full border-2 transition ${
                      selectedColor === color.name ? "border-black scale-110" : "border-gray-300"
                    }`}
                    style={{ backgroundColor: color.code }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}
          
          {/* Quantity Selector */}
          {inStock && (
            <div className="mb-3">
              <p className="text-xs text-gray-600 mb-1">Quantity:</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  className="w-8 h-8 border rounded hover:bg-gray-100 disabled:opacity-50"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={handleQuantityChange}
                  min="1"
                  max={product.stock}
                  className="w-16 text-center border rounded py-1"
                />
                <button
                  onClick={incrementQuantity}
                  disabled={quantity >= product.stock}
                  className="w-8 h-8 border rounded hover:bg-gray-100 disabled:opacity-50"
                >
                  +
                </button>
              </div>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              disabled={!inStock}
              className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition ${
                inStock
                  ? "bg-black text-white hover:bg-gray-800"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              <FaShoppingCart size={14} />
              <span>{cartQuantity > 0 ? `Add More` : "Add to Cart"}</span>
            </button>
            
            {inStock && (
              <button
                onClick={handleBuyNow}
                className="px-4 py-2 border-2 border-black rounded-lg hover:bg-black hover:text-white transition"
              >
                Buy Now
              </button>
            )}
          </div>
          
          {/* Already in cart indicator */}
          {cartQuantity > 0 && (
            <p className="text-xs text-green-600 mt-2 text-center">
              {cartQuantity} item(s) already in cart
            </p>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      {showQuickView && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center">
              <h2 className="text-2xl font-bold">Quick View</h2>
              <button
                onClick={() => setShowQuickView(false)}
                className="text-gray-500 hover:text-black"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full rounded-lg"
                />
                <div>
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="text-3xl font-bold mb-4">${product.price}</div>
                  <button
                    onClick={() => {
                      handleAddToCart();
                      setShowQuickView(false);
                    }}
                    className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}