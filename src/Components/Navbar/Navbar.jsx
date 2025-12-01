import React, { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = async () => {
    try {
      await logOut();
      toast.success("Logged Out Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const Links = (
    <>
      <li>
        <Link to="/" className="font-medium hover:text-blue-600 transition">
          Home
        </Link>
      </li>
      <li>
        <Link
          to="/allProducts"
          className="font-medium hover:text-blue-600 transition"
        >
          All Products
        </Link>
      </li>
      {user && (
        <>
          <li>
            <Link
              to="/myProducts"
              className="font-medium hover:text-blue-600 transition"
            >
              My Products
            </Link>
          </li>
          <li>
            <Link
              to="/myBids"
              className="font-medium hover:text-blue-600 transition"
            >
              My Bids
            </Link>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="navbar sticky top-0 z-50">
      <div
        className="
        
        navbar 
        backdrop-blur-xl 
        bg-white/65 
        border border-white/20 
        rounded-2xl 
        shadow-2xl 
        shadow-black/20
      "
      >
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul className="menu menu0sm dropdown-content bg-white text-gray-800 rounded-box z-10 mt-3 w-52 p-4 shadow-lg">
              {Links}
            </ul>
          </div>
          <a className="btn btn-ghost text-2xl font-bold tracking-tight">
            Smart Deals
          </a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-8 text-lg font-medium">
            {Links}
          </ul>
        </div>

        <div className="navbar-end gap-3">
          {user ? (
            <button
              onClick={handleLogOut}
              className="btn bg-white text-purple-700 border-0 hover:bg-gray-100 font-semibold shadow-md"
            >
              Log Out
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="btn bg-white text-blue-600 hover:bg-gray-100 font-semibold shadow-md"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn bg-gradient-to-r from-pink-500 to-purple-600 text-white border-0 hover:from-pink-600 hover:to-purple-700 font-bold shadow-lg"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
