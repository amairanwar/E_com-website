import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcAmex,
  FaApplePay,
  FaGooglePay,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaHeadset,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-20">
      

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1 - Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-4">UrbanMart</h2>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Your one-stop destination for premium quality products at unbeatable prices. 
              Shop with confidence and experience the best online shopping experience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition">
                <FaFacebook className="text-xl" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-blue-400 transition">
                <FaTwitter className="text-xl" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition">
                <FaInstagram className="text-xl" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-blue-700 transition">
                <FaLinkedin className="text-xl" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition">
                <FaYoutube className="text-xl" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white transition block">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition block">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-white transition block">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/track-order" className="text-gray-400 hover:text-white transition block">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-400 hover:text-white transition block">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-400 hover:text-white transition block">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-white transition block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-white transition block">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-gray-400 mt-1" />
                <span className="text-gray-400">123 Business Street, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-gray-400" />
                <a href="mailto:support@urbanmart.com" className="text-gray-400 hover:text-white transition">
                  support@urbanmart.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-gray-400" />
                <a href="tel:+1234567890" className="text-gray-400 hover:text-white transition">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <FaTruck className="text-2xl text-gray-400" />
            <div>
              <h4 className="font-semibold">Free Shipping</h4>
              <p className="text-gray-400 text-sm">On orders over $50</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaShieldAlt className="text-2xl text-gray-400" />
            <div>
              <h4 className="font-semibold">Secure Payment</h4>
              <p className="text-gray-400 text-sm">100% secure transactions</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaUndo className="text-2xl text-gray-400" />
            <div>
              <h4 className="font-semibold">Easy Returns</h4>
              <p className="text-gray-400 text-sm">30-day return policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaHeadset className="text-2xl text-gray-400" />
            <div>
              <h4 className="font-semibold">24/7 Support</h4>
              <p className="text-gray-400 text-sm">Dedicated customer service</p>
            </div>
          </div>
        </div>

       
      </div>
    </footer>
  );
}