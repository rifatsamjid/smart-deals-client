import React from "react";
import { Link } from "react-router";

const Product = ({ product }) => {
  const {_id, title, price_min, price_max, image } = product;
  return (
    <div>
      <div className="bg-white border-2 rounded-2xl shadow-lg overflow-hidden p-8 hover:shadow-2xl transition-all duration-300">
        <img src={image} alt={title} className="w-full h-56 object-cover" />

        <div className="p-4 text-center">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">{title}</h2>
          <p className="text-gray-600">
            <span className="font-medium text-gray-900">{price_min}৳</span> -{" "}
            <span className="font-medium text-gray-900">{price_max}৳</span>
          </p>
        </div>
        <Link to={`/productDetails/${_id}`} className="btn w-full p-4">View Details</Link>
      </div>
    </div>
  );
};

export default Product;
