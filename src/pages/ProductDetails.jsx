import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const { theme } = useTheme();

  useEffect(() => {
    fetchProductById(id).then(setProduct);
  }, [id]);

  if (!product) return <div className="text-center p-10">Loading...</div>;

  return (
    <div className={`min-h-screen p-8 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-[#f8f9fa] text-gray-900'}`}>
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
        <img src={product.thumbnail} alt={product.title} className="w-full md:w-1/2 rounded-2xl object-cover" />
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <p className="text-gray-500 mb-4">{product.brand}</p>
          <p className="text-2xl font-bold mb-4">${product.price}</p>
          <p className="mb-4 text-gray-600">{product.description}</p>
          <button onClick={() => addToCart(product)} className="bg-indigo-600 text-white px-6 py-3 rounded-xl w-full hover:bg-indigo-700 transition">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;