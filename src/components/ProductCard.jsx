import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const { theme } = useTheme();
  const isWishlisted = wishlist.find(item => item.id === product.id);

  // Generate Stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) stars.push(<i key={i} className="fa-solid fa-star text-yellow-400"></i>);
      else if (i === Math.ceil(rating)) stars.push(<i key={i} className="fa-solid fa-star-half-stroke text-yellow-400"></i>);
      else stars.push(<i key={i} className="fa-regular fa-star text-gray-300"></i>);
    }
    return stars;
  };

  return (
    <div className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden">
        <img src={product.thumbnail} alt={product.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className={`font-semibold truncate ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{product.title}</h3>
          <button onClick={() => toggleWishlist(product)} className={`${isWishlisted ? 'text-red-500' : 'text-gray-400'} hover:text-red-500`}>
            <i className={`${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
          </button>
        </div>
        <div className="flex items-center gap-1 mb-2">
          {renderStars(product.rating)}
          <span className="text-xs text-gray-500 ml-1">{product.rating}</span>
        </div>
        <div className="flex justify-between items-center mt-3">
          <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>${product.price}</p>
          <button onClick={() => addToCart(product)} className="bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;