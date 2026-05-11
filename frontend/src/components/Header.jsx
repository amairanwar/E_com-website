import React from "react";

import { useDispatch, useSelector } from "react-redux";

import { logoutUser } from "../redux/slices/authSlice";

import { FaShoppingCart, FaUserCircle } from "react-icons/fa";

export default function Header() {

  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  return (
    <header className="bg-black text-white px-8 py-4">

      <div className="flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          E-Commerce
        </h1>

        <nav className="flex items-center gap-6">

          <button className="text-2xl">
            <FaShoppingCart />
          </button>

          {user ? (

            <div className="flex items-center gap-4">

              <img
                src={
                  user.image ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt=""
                className="w-10 h-10 rounded-full"
              />

              <button
                onClick={() => dispatch(logoutUser())}
                className="bg-red-500 px-4 py-2 rounded"
              >
                Logout
              </button>

            </div>

          ) : (

            <FaUserCircle className="text-3xl" />

          )}

        </nav>

      </div>

    </header>
  );
}