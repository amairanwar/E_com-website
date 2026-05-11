import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  name: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true
  },
  images: [{
    type: String
  }],
  helpful: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const productSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: [true, "Product name is required"],
    trim: true,
    maxlength: [200, "Product name cannot exceed 200 characters"]
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    index: true
  },
  description: {
    type: String,
    required: [true, "Product description is required"],
    trim: true
  },
  shortDescription: {
    type: String,
    maxlength: [300, "Short description cannot exceed 300 characters"]
  },
  
  // Pricing
  price: {
    type: Number,
    required: [true, "Product price is required"],
    min: [0, "Price cannot be negative"]
  },
  compareAtPrice: {
    type: Number,
    min: [0, "Compare at price cannot be negative"],
    default: null
  },
  costPerItem: {
    type: Number,
    default: 0
  },
  discount: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  
  // Inventory
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: [0, "Stock cannot be negative"]
  },
  sku: {
    type: String,
    unique: true,
    sparse: true
  },
  barcode: {
    type: String,
    unique: true,
    sparse: true
  },
  trackQuantity: {
    type: Boolean,
    default: true
  },
  continueSellingWhenOutOfStock: {
    type: Boolean,
    default: false
  },
  lowStockThreshold: {
    type: Number,
    default: 5
  },
  
  // Images
  image: {
    type: String,
    required: [true, "Product image is required"]
  },
  images: [{
    url: String,
    altText: String,
    isFeatured: {
      type: Boolean,
      default: false
    }
  }],
  
  // Categories & Tags
  category: {
    type: String,
    required: [true, "Product category is required"],
    index: true
  },
  subCategory: {
    type: String,
    index: true
  },
  tags: [{
    type: String,
    index: true
  }],
  collections: [{
    type: String,
    enum: ["featured", "bestseller", "new-arrivals", "sale", "trending"]
  }],
  
  // Variants (Size, Color, etc.)
  sizes: [{
    type: String,
    enum: ["XS", "S", "M", "L", "XL", "XXL", "XXXL", "4XL", "5XL"]
  }],
  colors: [{
    name: {
      type: String,
      required: true
    },
    code: {
      type: String,
      required: true
    },
    image: String
  }],
  
  // Product Variants (for products with multiple options)
  variants: [{
    name: String,
    sku: String,
    price: Number,
    compareAtPrice: Number,
    stock: Number,
    image: String,
    options: {
      size: String,
      color: String,
      material: String
    }
  }],
  
  // Shipping
  weight: {
    value: Number,
    unit: {
      type: String,
      enum: ["kg", "g", "lb", "oz"],
      default: "kg"
    }
  },
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
    unit: {
      type: String,
      enum: ["cm", "in"],
      default: "cm"
    }
  },
  requiresShipping: {
    type: Boolean,
    default: true
  },
  freeShipping: {
    type: Boolean,
    default: false
  },
  shippingProfile: {
    type: String,
    default: "default"
  },
  
  // Ratings & Reviews
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
    set: (val) => Math.round(val * 10) / 10
  },
  numReviews: {
    type: Number,
    default: 0
  },
  reviews: [reviewSchema],
  
  // SEO
  seoTitle: {
    type: String,
    maxlength: [70, "SEO title cannot exceed 70 characters"]
  },
  seoDescription: {
    type: String,
    maxlength: [160, "SEO description cannot exceed 160 characters"]
  },
  seoKeywords: [String],
  
  // Status & Visibility
  status: {
    type: String,
    enum: ["active", "draft", "archived", "out-of-stock"],
    default: "active",
    index: true
  },
  visibility: {
    type: String,
    enum: ["visible", "hidden", "password-protected"],
    default: "visible"
  },
  password: {
    type: String,
    select: false
  },
  publishedAt: {
    type: Date,
    default: Date.now
  },
  
  // Sales & Promotions
  isOnSale: {
    type: Boolean,
    default: false
  },
  salePrice: {
    type: Number,
    min: 0
  },
  saleStartDate: Date,
  saleEndDate: Date,
  
  // Featured Product
  featured: {
    type: Boolean,
    default: false
  },
  featuredOrder: {
    type: Number,
    default: 0
  },
  
  // Statistics
  views: {
    type: Number,
    default: 0
  },
  purchases: {
    type: Number,
    default: 0
  },
  wishlistCount: {
    type: Number,
    default: 0
  },
  
  // Vendor Information (for multi-vendor)
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  brand: {
    type: String
  },
  
  // Additional Information
  material: {
    type: String
  },
  careInstructions: {
    type: String
  },
  warranty: {
    type: String
  },
  returnPolicy: {
    type: String
  },
  
  // Custom Fields
  customFields: [{
    name: String,
    value: String
  }],
  
  // Product Questions & Answers
  questions: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    name: String,
    email: String,
    question: String,
    answer: String,
    answeredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    answeredAt: Date,
    helpful: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }],
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Related Products
  relatedProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  }],
  
  // Upsell & Cross-sell
  upsellProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  }],
  crossSellProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
productSchema.index({ name: "text", description: "text", tags: "text" });
productSchema.index({ price: 1 });
productSchema.index({ rating: -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ status: 1, visibility: 1 });
productSchema.index({ category: 1, status: 1 });
productSchema.index({ featured: 1, featuredOrder: 1 });

// Generate slug from name before saving
productSchema.pre("save", function(next) {
  if (!this.isModified("name")) return next();
  
  // Create slug
  this.slug = this.name
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  
  // Calculate discount percentage if compareAtPrice exists
  if (this.compareAtPrice && this.compareAtPrice > this.price) {
    this.discount = Math.round(((this.compareAtPrice - this.price) / this.compareAtPrice) * 100);
    this.isOnSale = true;
    this.salePrice = this.price;
  } else {
    this.discount = 0;
    this.isOnSale = false;
    this.salePrice = null;
  }
  
  // Set published date if status is active and wasn't published before
  if (this.status === "active" && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  
  next();
});

// Calculate average rating when a new review is added
productSchema.methods.calculateAverageRating = async function() {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.numReviews = 0;
  } else {
    const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
    this.rating = totalRating / this.reviews.length;
    this.numReviews = this.reviews.length;
  }
  await this.save();
};

// Virtual for discounted price
productSchema.virtual("discountedPrice").get(function() {
  if (this.isOnSale && this.salePrice) {
    return this.salePrice;
  }
  if (this.compareAtPrice && this.compareAtPrice > this.price) {
    return this.price;
  }
  return this.price;
});

// Virtual for discount percentage
productSchema.virtual("discountPercentage").get(function() {
  if (this.compareAtPrice && this.compareAtPrice > this.price) {
    return Math.round(((this.compareAtPrice - this.price) / this.compareAtPrice) * 100);
  }
  return 0;
});

// Virtual for isInStock
productSchema.virtual("isInStock").get(function() {
  if (!this.trackQuantity) return true;
  return this.stock > 0;
});

// Virtual for stock status text
productSchema.virtual("stockStatus").get(function() {
  if (!this.trackQuantity) return "In Stock";
  if (this.stock <= 0) return "Out of Stock";
  if (this.stock <= this.lowStockThreshold) return "Low Stock";
  return "In Stock";
});

// Check if product is on sale
productSchema.virtual("isOnSaleActive").get(function() {
  if (!this.isOnSale || !this.salePrice) return false;
  
  const now = new Date();
  if (this.saleStartDate && now < this.saleStartDate) return false;
  if (this.saleEndDate && now > this.saleEndDate) return false;
  
  return true;
});

// Static method to get featured products
productSchema.statics.getFeaturedProducts = async function(limit = 8) {
  return this.find({ featured: true, status: "active", visibility: "visible" })
    .sort({ featuredOrder: 1, createdAt: -1 })
    .limit(limit);
};

// Static method to get bestsellers
productSchema.statics.getBestsellers = async function(limit = 8) {
  return this.find({ status: "active", visibility: "visible" })
    .sort({ purchases: -1, views: -1 })
    .limit(limit);
};

// Static method to get new arrivals
productSchema.statics.getNewArrivals = async function(limit = 8) {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  return this.find({ 
    status: "active", 
    visibility: "visible",
    createdAt: { $gte: thirtyDaysAgo }
  })
    .sort({ createdAt: -1 })
    .limit(limit);
};

// Static method to get products on sale
productSchema.statics.getSaleProducts = async function(limit = 8) {
  const now = new Date();
  return this.find({
    status: "active",
    visibility: "visible",
    isOnSale: true,
    salePrice: { $exists: true, $ne: null },
    $or: [
      { saleStartDate: { $lte: now } },
      { saleStartDate: { $exists: false } }
    ],
    $or: [
      { saleEndDate: { $gte: now } },
      { saleEndDate: { $exists: false } }
    ]
  })
    .sort({ discountPercentage: -1 })
    .limit(limit);
};

// Method to check stock availability for a quantity
productSchema.methods.checkStock = async function(requestedQuantity) {
  if (!this.trackQuantity) return true;
  return this.stock >= requestedQuantity;
};

// Method to reduce stock when purchased
productSchema.methods.reduceStock = async function(quantity) {
  if (this.trackQuantity) {
    this.stock -= quantity;
    if (this.stock <= 0) {
      this.status = "out-of-stock";
    }
    await this.save();
  }
};

// Method to increase stock (for returns/cancellations)
productSchema.methods.increaseStock = async function(quantity) {
  if (this.trackQuantity) {
    this.stock += quantity;
    if (this.status === "out-of-stock" && this.stock > 0) {
      this.status = "active";
    }
    await this.save();
  }
};

// Method to increment view count
productSchema.methods.incrementViews = async function() {
  this.views += 1;
  await this.save();
};

// Method to increment purchase count
productSchema.methods.incrementPurchases = async function(quantity = 1) {
  this.purchases += quantity;
  await this.save();
};

const Product = mongoose.model("Product", productSchema);

export default Product;