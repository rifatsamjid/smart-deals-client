import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Layout/Root.jsx";
import AllProducts from "./Components/AllProducts/AllProducts.jsx";
import Home from "./Components/Home/Home.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import MyProducts from "./Components/MyProducts/MyProducts.jsx";
import MyBids from "./Components/MyBids/MyBids.jsx";
import LogIn from "./Components/LogIn/LogIn.jsx";
import Register from "./Components/Register/Register.jsx";
import ProductDetails from "./Components/ProductDetails/ProductDetails.jsx";
import { Toaster } from "react-hot-toast";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <Home />,
        path: "/home",
      },
      {
        path: "/allProducts",
        element: <AllProducts />,
      },
      {
        path: "/myProducts",
        element: <MyProducts></MyProducts>,
      },
      {
        path: "/myBids",
        element: <MyBids></MyBids>,
      },
      {
        path: "/login",
        Component: LogIn,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/productDetails/:id",
        Component: ProductDetails,
        loader: ({ params }) =>
          fetch(
            `https://smart-deals-server-22q2.onrender.com/products/${params.id}`
          ),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 4000,
          style: {
            background: "#363636",
            color: "#fff",
            fontSize: "16px",
          },
          success: {
            duration: 3000,
            icon: "Success",
          },
        }}
      />
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
