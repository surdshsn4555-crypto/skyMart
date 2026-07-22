import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      
      {/* Product Image */}
      <div className="h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-52 object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        {/* Category */}
        <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="text-lg font-bold text-gray-800 line-clamp-2 h-14">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-2 line-clamp-3 h-16">
          {product.description}
        </p>

        {/* Price & Rating */}
        <div className="flex items-center justify-between mt-5">
          <h3 className="text-2xl font-bold text-green-600">
            ${product.price}
          </h3>

          <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
            ⭐
            <span className="font-semibold">{product.rating.rate}</span>
            <span className="text-gray-500 text-sm">
              ({product.rating.count})
            </span>
          </div>
        </div>

        {/* Button */}
        <button
        onClick={() => addToCart(product)}
        className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition duration-300">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;