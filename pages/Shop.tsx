import * as React from 'react';
import { useState } from 'react';
import { Link } from "react-router-dom";
import { MessageCircle, SlidersHorizontal, Search } from 'lucide-react';
import { PRODUCTS, WHATSAPP_NUMBER } from '../constants';

const Shop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Loafers', 'Boots', 'Heels', 'Sandals', 'Casual'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleWhatsAppOrder = (productName: string) => {
    const message = encodeURIComponent(`Hello Stride Shoes, I'm interested in ordering the ${productName}. Do you have it in stock?`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="pt-40 pb-32 px-6 min-h-screen bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-12">
          <div className="space-y-4">
            <p className="gold-accent text-[10px] tracking-[0.5em] uppercase font-black">Atelier Catalog</p>
            <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tight">The Gallery</h1>
          </div>
          
          <div className="mt-12 md:mt-0 flex flex-col items-end space-y-6">
            <div className="flex flex-wrap justify-end gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 text-[9px] tracking-[0.3em] uppercase font-black transition-all duration-500 ${
                    activeCategory === cat 
                      ? 'bg-gold text-black shadow-lg shadow-gold/10 scale-105' 
                      : 'border border-white/10 text-white/40 hover:text-white hover:border-gold/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative flex flex-col">
              <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-[#0d0d0d] mb-10 shadow-2xl">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
                <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                   <div className="bg-black/40 backdrop-blur-md px-4 py-1 border border-gold/20 text-[8px] tracking-[0.4em] uppercase font-black text-gold">
                      {product.category}
                   </div>
                </div>
              </Link>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <Link to={`/product/${product.id}`} className="flex-1">
                    <h3 className="text-2xl font-serif font-bold group-hover:text-gold transition-colors duration-500 tracking-tight leading-none mb-2">
                      {product.name}
                    </h3>
                    <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold italic">Ref: {product.color}</p>
                  </Link>
                  <p className="text-xl font-serif font-bold text-beige ml-4">{product.price} MAD</p>
                </div>
                
                <button 
                  onClick={() => handleWhatsAppOrder(product.name)}
                  className="w-full py-4 border border-white/5 bg-white/5 flex items-center justify-center space-x-3 hover:bg-gold hover:text-black transition-all duration-500"
                >
                  <MessageCircle size={14} />
                  <span className="text-[9px] font-black uppercase tracking-[0.4em]">Order on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;