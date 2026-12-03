import React, { useState, useEffect } from 'react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const { theme } = useTheme();

  useEffect(() => {
    fetchProducts().then(data => setFeatured(data.slice(0, 4)));
  }, []);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-[#f8f9fa] text-gray-900'}`}>
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className={`rounded-3xl overflow-hidden flex flex-col md:flex-row items-center ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="p-10 md:w-1/2">
            <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-2 block">Autumn Studio Collection</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">Quiet objects for focused living.</h1>
            <p className="text-gray-500 mb-8 max-w-md">Precision-milled desk lighting, acoustic speakers, and tactile workspace essentials crafted in anodized aluminum, natural oak, and matte stoneware.</p>
            <div className="flex gap-4">
              <a href="/products" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition">Shop Now →</a>
              <button className={`px-6 py-3 rounded-xl font-medium ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-800'} hover:bg-gray-200 transition`}>Explore Featured</button>
            </div>
          </div>
          <div className="md:w-1/2 h-64 md:h-auto">
            <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop" alt="Hero" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <p className="text-gray-500 text-sm">Our most loved pieces for desk and home.</p>
          </div>
          <a href="/products" className="text-sm font-medium text-indigo-600 hover:underline">View All →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </div>
  );
};

export default Home;