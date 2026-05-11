import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../redux/slices/authSlice";

import {
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { HiOutlineHand } from "react-icons/hi";

export default function Navbar() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const { items } = useSelector((state) => state.cart);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  const cartCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="bg-black py-2 text-white sticky top-0 z-50 shadow-lg">

      <div className="container mx-auto px-4 py-4">

        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link
            to="/"
            className="text-3xl font-bold tracking-wide hover:text-gray-300 transition"
          >
            <span className="text-4xl font-bold text-yellow-500">Mushy</span> Mart
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-lg">

            <Link
              to="/"
              className="hover:text-yellow-400 transition"
            >
              Home
            </Link>

            <Link
              to="/products"
              className="hover:text-yellow-400 transition"
            >
              Products
            </Link>

            <Link
              to="/categories"
              className="hover:text-yellow-400 transition"
            >
              Categories
            </Link>

            <Link
              to="/about"
              className="hover:text-yellow-400 transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="hover:text-yellow-400 transition"
            >
              Contact
            </Link>

            {user?.isAdmin && (
              <Link
                to="/admin"
                className="hover:text-yellow-400 transition"
              >
                Admin
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-6">

            {/* Cart */}
            <Link
              to="/cart"
              className="relative"
            >
              <FaShoppingCart className="text-2xl hover:text-yellow-400 transition" />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            {user ? (

              <div className="flex items-center gap-4">

               <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-semibold shadow-md border border-yellow-300 flex items-center gap-2 hover:scale-105 transition duration-300">
  


  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-semibold shadow-md border border-yellow-300 flex items-center gap-2 hover:scale-105 transition duration-300">

  <HiOutlineHand className="text-xl animate-bounce" />

  <span>
  Welcome,{" "}
  
  <span className="font-bold capitalize">
    {user?.name}
  </span>

</span>

</span>

</span>

                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
                >
                  Logout
                </button>

              </div>

            ) : (

              <Link
                to="/login"
                className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                Login
              </Link>

            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (

          <div className="md:hidden mt-5 bg-gray-900 rounded-lg p-4 space-y-4">

            <Link
              to="/"
              className="block hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/products"
              className="block hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </Link>

            <Link
              to="/categories"
              className="block hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Categories
            </Link>

            <Link
              to="/about"
              className="block hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>

            <Link
              to="/contact"
              className="block hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>

            {user?.isAdmin && (
              <Link
                to="/admin"
                className="block hover:text-yellow-400"
                onClick={() => setIsMenuOpen(false)}
              >
                Admin
              </Link>
            )}

            <Link
              to="/cart"
              className="block hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Cart ({cartCount})
            </Link>

            {user ? (

              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="w-full bg-red-500 py-2 rounded-lg"
              >
                Logout
              </button>

            ) : (

              <Link
                to="/login"
                className="block bg-white text-black text-center py-2 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>

            )}

          </div>

        )}

      </div>

    </nav>
  );
}