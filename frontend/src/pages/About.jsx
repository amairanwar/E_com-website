import React from "react";
import { FaTruck, FaShieldAlt, FaUndo, FaHeadset, FaUsers, FaGlobe, FaAward, FaRocket } from "react-icons/fa";

export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black to-gray-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About UrbanMart</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Revolutionizing online shopping with quality products and exceptional service
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600"
              alt="Our Team"
              className="rounded-2xl shadow-xl w-full"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 2020, UrbanMart started with a simple mission: to provide high-quality products 
              at affordable prices with exceptional customer service. What began as a small online store 
              has grown into a trusted marketplace serving thousands of happy customers worldwide.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We believe that shopping should be enjoyable, convenient, and secure. That's why we've 
              curated a diverse collection of products from trusted brands and sellers, ensuring that 
              every item meets our strict quality standards.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our team is dedicated to continuously improving your shopping experience, from easy 
              navigation to fast delivery and hassle-free returns.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center p-8 border rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To empower customers with access to quality products at competitive prices, 
                delivered with speed, care, and transparency.
              </p>
            </div>
            <div className="text-center p-8 border rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">👁️</div>
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-gray-600">
                To become the most trusted and customer-centric online marketplace, 
                setting new standards for e-commerce excellence.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose UrbanMart?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaTruck className="text-3xl text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-500">Free shipping on orders over $50</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShieldAlt className="text-3xl text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
            <p className="text-gray-500">100% secure transactions</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaUndo className="text-3xl text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
            <p className="text-gray-500">30-day return policy</p>
          </div>
          <div className="text-center">
            <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaHeadset className="text-3xl text-red-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
            <p className="text-gray-500">Dedicated customer service</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="opacity-90">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="opacity-90">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="opacity-90">Brands</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="opacity-90">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Meet Our Leadership</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "John Smith", role: "CEO & Founder", image: "https://randomuser.me/api/portraits/men/1.jpg" },
            { name: "Sarah Johnson", role: "Head of Operations", image: "https://randomuser.me/api/portraits/women/2.jpg" },
            { name: "Mike Chen", role: "Technical Director", image: "https://randomuser.me/api/portraits/men/3.jpg" },
          ].map((member, i) => (
            <div key={i} className="text-center">
              <img src={member.image} alt={member.name} className="w-40 h-40 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}