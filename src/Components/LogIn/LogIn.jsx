import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";

const LogIn = () => {
  const { signInUser, singInWithGoogle } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log({ email, password });
    try {
      const userCredential = await signInUser(email, password);
      const user = userCredential.user;

      const newUser = {
        name: user.displayName || "No Name",
        email: user.email,
        image: user.photoURL || "",
      };
      await fetch("https://smart-deals-server-22q2.onrender.com/users", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(newUser),
      });
      toast.success("LogIn Success !");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || "LogIn Failed!");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await singInWithGoogle();
      const user = result.user;

      const newUser = {
        name: user.displayName || "No Name",
        email: user.email,
        image: user.photoURL,
      };

      await fetch("https://smart-deals-server-22q2.onrender.com/users", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(newUser),
      });
      toast.success("Google LogIn Success!");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || "Google Login Failed");
    } finally {
      setLoading(false);
    }
    console.log("Google Login Clicked");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Login to Your Account
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              required
              className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-all"
          >
            {loading ? "LogIn..." : "LogIn"}
          </button>
        </form>

        <div className="mt-6 flex items-center">
          <div className="flex-1 h-px bg-gray-300"></div>
          <p className="px-3 text-sm text-gray-500">or</p>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <button
          disabled={loading}
          onClick={handleGoogleLogin}
          className="mt-4 w-full border border-gray-400 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition-all"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          <span className="text-gray-700 font-medium">Sign in with Google</span>
        </button>

        <p className="text-sm text-center text-gray-500 mt-4">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LogIn;
