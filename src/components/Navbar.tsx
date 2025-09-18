import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import toast from "react-hot-toast";

// Icons
import { LuShoppingCart } from "react-icons/lu";
import { LuUser } from "react-icons/lu";
import { LuBookmark } from "react-icons/lu";
import { LuAlignRight } from "react-icons/lu";
import { LuX } from "react-icons/lu";
import { LuLogIn } from "react-icons/lu";
import { LuLogOut } from "react-icons/lu";

import NavLink from "./NavLink";
import type { RootState } from "../redux/store";
import { auth } from "../firebase/config";
import { logout } from "../redux/slices/userSlice";

const Navbar = () => {
  const [nav, setNav] = useState<boolean>(false);

  const uid = useSelector((state: RootState) => state.user.uid);
  const cart = useSelector((state: RootState) => state.cart.cart);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
      toast.success("Logged out");
    } catch (error) {}
  };

  return (
    <div className="sticky top-0 z-50 bg-red-500 text-white">
      <section className="mx-auto max-w-screen-xl">
        {/* Navbar */}
        <nav className="flex justify-between items-center w-full">
          <div className="px-5 xl:px-12 py-6 flex items-center w-full">
            <button
              onClick={() => navigate("/home")}
              className="text-3xl font-bold font-heading"
            >
              E-Cart
            </button>
            {/* Nav Links */}
            <ul className="hidden md:flex px-4 mx-auto font-semibold font-heading space-x-12">
              <NavLink name="Home" />
              <NavLink name="Categories" />
              <NavLink name="Collections" />
            </ul>
            {/* Header Icons */}
            <div className="hidden md:flex items-center space-x-5">
              {uid && (
                <button className="hover:text-gray-200">
                  <LuBookmark className="text-2xl" />
                </button>
              )}
              {uid && (
                <button className="flex items-center hover:text-gray-200 relative">
                  <LuShoppingCart
                    onClick={() => navigate("/cart")}
                    className="text-2xl"
                  />
                  {cart.length > 0 && (
                    <span className="flex absolute -top-2 left-4">
                      <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                    </span>
                  )}
                </button>
              )}
              {uid ? (
                <button className="flex items-center hover:text-gray-200">
                  <LuUser
                    onClick={() => navigate("/profile")}
                    className="text-2xl"
                  />
                </button>
              ) : (
                <button className="flex items-center hover:text-gray-200">
                  <LuLogIn
                    onClick={() => navigate("/login")}
                    className="text-2xl"
                  />
                </button>
              )}
              {uid && (
                <button onClick={onLogout} className="hover:text-gray-200">
                  <LuLogOut className="text-2xl" />
                </button>
              )}
            </div>
          </div>
          {/* Responsive Navbar Icons */}
          <div className="md:hidden flex items-center space-x-5">
            {uid && (
              <button className="flex items-center hover:text-gray-200 relative">
                <LuShoppingCart
                  onClick={() => navigate("/cart")}
                  className="text-2xl"
                />
                {cart.length > 0 && (
                  <span className="flex absolute -top-2 left-4">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                  </span>
                )}
              </button>
            )}
            {uid && (
              <button className="hover:text-gray-200">
                <LuUser
                  onClick={() => navigate("/profile")}
                  className="text-2xl"
                />
              </button>
            )}
            <button
              onClick={() => setNav(true)}
              className="hover:text-gray-200 mr-6"
            >
              <LuAlignRight className="text-2xl" />
            </button>
          </div>
        </nav>
      </section>

      {/* Mobile Menu */}
      {nav && (
        <div className="md:hidden fixed inset-0 z-50 bg-red-500 text-white flex flex-col">
          <div className="flex justify-between items-center w-full px-5 py-6">
            <button
              onClick={() => navigate("/home")}
              className="text-3xl font-bold font-heading"
            >
              E-Cart
            </button>
            <button onClick={() => setNav(false)}>
              <LuX className="text-2xl" />
            </button>
          </div>
          <ul className="flex flex-col gap-6 items-center justify-center font-semibold flex-1">
            <NavLink name="Home" />
            <NavLink name="Categories" />
            <NavLink name="Collections" />
          </ul>
          <div className="flex justify-between items-center w-full px-5 py-6">
            {uid ? (
              <button
                onClick={onLogout}
                className="py-2 px-4 rounded bg-blue-500 hover:bg-blue-600"
              >
                Logout
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={() => navigate("/login")}
                  className="py-2 px-4 rounded bg-blue-500 hover:bg-blue-600"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="py-2 px-4 rounded bg-blue-500 hover:bg-blue-600"
                >
                  Register
                </button>
              </div>
            )}
            {uid && (
              <div className="flex space-x-5">
                <button className="hover:text-gray-200">
                  <LuBookmark className="text-2xl" />
                </button>
                <button className="flex items-center hover:text-gray-200 relative">
                  <LuShoppingCart
                    onClick={() => navigate("/cart")}
                    className="text-2xl"
                  />
                  {cart.length > 0 && (
                    <span className="flex absolute -top-2 left-4">
                      <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                    </span>
                  )}
                </button>
                <button className="hover:text-gray-200">
                  <LuUser
                    onClick={() => navigate("/profile")}
                    className="text-2xl"
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
